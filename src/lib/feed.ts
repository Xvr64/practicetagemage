import { OFFICIAL_SUBTESTS } from "@/data/official-format";
import {
  QUESTION_MAP,
  TRAINING_BY_SKILL,
  TRAINING_BY_SUBTEST,
  TRAINING_QUESTIONS,
} from "@/data/questions";
import { SKILL_MAP } from "@/data/skills";
import {
  computeAllSkillMetrics,
  findTrapForChoice,
  hasSeenQuestionBefore,
  isBreakthroughAttempt,
} from "@/lib/metrics";
import { computeRecommendations } from "@/lib/recommendation";
import type { TrainingAnswerParams, TrainingAnswerResult } from "@/lib/training";
import type {
  AttemptRecord,
  FeedFilter,
  FreeFeedState,
  Question,
  SubtestId,
  UserState,
} from "@/types/domain";

const SUBTEST_IDS = new Set<string>(OFFICIAL_SUBTESTS.map((s) => s.id));

/** Signature short opener for first visit: 80 € (+25 % / −20 %). */
export const DEFAULT_ENTRY_QUESTION_ID = "TR-CALC-04";

/** Number of exercises before re-proposing a different question on a missed method. */
export const RETRY_DELAY_STEPS = 3;

export function createInitialFreeFeedState(): FreeFeedState {
  return {
    filter: { kind: "for_me" },
    stepCount: 0,
    recentQuestionIds: [],
    recentSkillIds: [],
    retryQueue: [],
    reviewMode: false,
  };
}

export function normalizeFreeFeedState(raw: unknown): FreeFeedState {
  const fallback = createInitialFreeFeedState();
  if (!raw || typeof raw !== "object") return fallback;
  const obj = raw as Record<string, unknown>;

  let filter: FeedFilter = { kind: "for_me" };
  if (obj.filter && typeof obj.filter === "object") {
    const f = obj.filter as Record<string, unknown>;
    if (f.kind === "subtest" && typeof f.subtest === "string" && SUBTEST_IDS.has(f.subtest)) {
      filter = { kind: "subtest", subtest: f.subtest as SubtestId };
    } else if (f.kind === "skill" && typeof f.skillId === "string" && SKILL_MAP[f.skillId]) {
      filter = { kind: "skill", skillId: f.skillId };
    }
  }

  const stepCount =
    typeof obj.stepCount === "number" && Number.isFinite(obj.stepCount) && obj.stepCount >= 0
      ? Math.floor(obj.stepCount)
      : 0;

  const recentQuestionIds = Array.isArray(obj.recentQuestionIds)
    ? obj.recentQuestionIds.filter((x): x is string => typeof x === "string").slice(-20)
    : [];

  const recentSkillIds = Array.isArray(obj.recentSkillIds)
    ? obj.recentSkillIds.filter((x): x is string => typeof x === "string").slice(-10)
    : [];

  const retryQueue = Array.isArray(obj.retryQueue)
    ? obj.retryQueue
        .filter((item): item is FreeFeedState["retryQueue"][number] => {
          if (!item || typeof item !== "object") return false;
          const r = item as Record<string, unknown>;
          return (
            typeof r.skillId === "string" &&
            Boolean(SKILL_MAP[r.skillId]) &&
            Array.isArray(r.excludeQuestionIds) &&
            typeof r.dueAtStep === "number"
          );
        })
        .slice(0, 8)
    : [];

  const reviewMode = obj.reviewMode === true;

  return {
    filter,
    stepCount,
    recentQuestionIds,
    recentSkillIds,
    retryQueue,
    reviewMode,
  };
}

export function getFreeFeedState(state: UserState): FreeFeedState {
  return state.freeFeed ?? createInitialFreeFeedState();
}

export type ExerciseLength = "short" | "medium" | "long";

export function exerciseLengthCategory(q: Question): ExerciseLength {
  if (q.passageId) return "long";
  const maxChoice = Math.max(...q.choices.map((c) => c.length));
  if (!q.visual && !q.statements && q.prompt.length <= 210 && maxChoice <= 36) {
    return "short";
  }
  return "medium";
}

/**
 * Returns the eligible training pool for the active filter.
 * STRICT INVARIANT: never includes any exam-pool question.
 */
export function getFeedPool(filter: FeedFilter): Question[] {
  if (filter.kind === "subtest") {
    return TRAINING_BY_SUBTEST[filter.subtest] ?? [];
  }
  if (filter.kind === "skill") {
    return TRAINING_BY_SKILL[filter.skillId] ?? [];
  }
  return TRAINING_QUESTIONS;
}

export interface FeedSelection {
  question: Question | null;
  isReview: boolean;
  unseenRemaining: number;
  totalInFilter: number;
  exhaustedUnseen: boolean;
  triggeredRetrySkillId: string | null;
}

export interface SelectFeedOptions {
  filter?: FeedFilter;
  currentQuestionId?: string | null;
  skippedIds?: string[];
  includeSeen?: boolean;
  sessionCardIndex?: number;
  nowMs?: number;
}

function matchesFilter(q: Question, filter: FeedFilter): boolean {
  if (q.pool !== "training") return false;
  if (filter.kind === "for_me") return true;
  if (filter.kind === "subtest") return q.subtest === filter.subtest;
  return q.skillId === filter.skillId;
}

/**
 * Picks the next exercise for the free-mode feed:
 * - Training pool ONLY (exam questions strictly isolated)
 * - Personalized priorities in "Pour moi" mode via recommendation & metrics engines
 * - Slight preference for short exercises on entry to reduce friction
 * - Varies skills (and subtests in "Pour moi") between consecutive cards
 * - Re-proposes a DIFFERENT unseen question on a missed method a few steps later
 * - Skipped questions stay 100% neutral (never touch attempts/stats)
 * - Clearly signals when unseen items are exhausted so UI can offer review mode
 */
export function selectNextFeedQuestion(
  state: UserState,
  options: SelectFeedOptions = {},
): FeedSelection {
  const feed = getFreeFeedState(state);
  const filter = options.filter ?? feed.filter;
  const includeSeen = options.includeSeen ?? feed.reviewMode;
  const currentQuestionId = options.currentQuestionId ?? null;
  const skippedIds = options.skippedIds ?? [];
  const sessionCardIndex = options.sessionCardIndex ?? 0;
  const nowMs = options.nowMs ?? Date.now();

  const pool = getFeedPool(filter);
  const answeredIds = new Set(state.attempts.map((a) => a.questionId));
  const unseen = pool.filter((q) => !answeredIds.has(q.id));

  // Unseen pool exhausted for this filter
  if (unseen.length === 0) {
    if (!includeSeen || pool.length === 0) {
      return {
        question: null,
        isReview: false,
        unseenRemaining: 0,
        totalInFilter: pool.length,
        exhaustedUnseen: true,
        triggeredRetrySkillId: null,
      };
    }

    // Review mode: prioritize previously missed & least recently shown, varying skills
    const lastAttemptByQ = new Map<string, AttemptRecord>();
    for (const a of state.attempts) {
      const prev = lastAttemptByQ.get(a.questionId);
      if (!prev || Date.parse(a.timestamp) >= Date.parse(prev.timestamp)) {
        lastAttemptByQ.set(a.questionId, a);
      }
    }

    const lastSkillId =
      (currentQuestionId && QUESTION_MAP[currentQuestionId]?.skillId) ??
      feed.recentSkillIds[feed.recentSkillIds.length - 1] ??
      null;
    const recentSet = new Set(feed.recentQuestionIds.slice(-6));
    const skippedSet = new Set(skippedIds);

    const reviewCandidates =
      pool.length > 1 && currentQuestionId
        ? pool.filter((q) => q.id !== currentQuestionId)
        : pool;

    let best: Question = reviewCandidates[0];
    let bestScore = -Infinity;
    for (let i = 0; i < reviewCandidates.length; i++) {
      const q = reviewCandidates[i];
      const last = lastAttemptByQ.get(q.id);
      let score = 0;
      if (last && !last.correct) score += 30;
      if (last) {
        const ageHours = Math.max(0, (nowMs - Date.parse(last.timestamp)) / 3_600_000);
        score += Math.min(20, ageHours * 0.5);
      }
      if (q.skillId === lastSkillId && filter.kind !== "skill") score -= 25;
      if (recentSet.has(q.id)) score -= 35;
      if (skippedSet.has(q.id)) score -= 40;
      // Tie-breaker favoring earlier items deterministically
      score -= i * 0.001;
      if (score > bestScore) {
        bestScore = score;
        best = q;
      }
    }

    return {
      question: best,
      isReview: true,
      unseenRemaining: 0,
      totalInFilter: pool.length,
      exhaustedUnseen: false,
      triggeredRetrySkillId: null,
    };
  }

  // Filter out the currently displayed card if another unseen card exists
  const baseCandidates =
    unseen.length > 1 && currentQuestionId
      ? unseen.filter((q) => q.id !== currentQuestionId)
      : unseen;

  const skippedIndexMap = new Map<string, number>();
  skippedIds.forEach((id, idx) => skippedIndexMap.set(id, idx));

  const nonSkipped = baseCandidates.filter((q) => !skippedIndexMap.has(q.id));
  const candidates = nonSkipped.length > 0 ? nonSkipped : baseCandidates;

  const lastQuestion = currentQuestionId
    ? QUESTION_MAP[currentQuestionId]
    : feed.recentQuestionIds.length > 0
      ? QUESTION_MAP[feed.recentQuestionIds[feed.recentQuestionIds.length - 1]]
      : null;
  const lastSkillId =
    lastQuestion?.skillId ?? feed.recentSkillIds[feed.recentSkillIds.length - 1] ?? null;
  const lastSubtest = lastQuestion?.subtest ?? null;

  // 1. Check due retries for previously missed methods (must be a DIFFERENT unseen question, and not back-to-back!)
  for (const item of feed.retryQueue) {
    if (feed.stepCount < item.dueAtStep) continue;
    if (filter.kind !== "skill" && item.skillId === lastSkillId) continue;
    const missedQ =
      item.excludeQuestionIds.length > 0
        ? QUESTION_MAP[item.excludeQuestionIds[item.excludeQuestionIds.length - 1]]
        : undefined;
    const matchingSkill = candidates.filter(
      (q) =>
        q.skillId === item.skillId &&
        !item.excludeQuestionIds.includes(q.id) &&
        matchesFilter(q, filter),
    );
    // Prefer a targeted variant (same variantGroup or same family) before falling back to any unseen question on the skill
    const retryMatch =
      (missedQ?.variantGroup
        ? matchingSkill.find((q) => q.variantGroup === missedQ.variantGroup)
        : undefined) ??
      (missedQ?.family
        ? matchingSkill.find((q) => q.family === missedQ.family)
        : undefined) ??
      matchingSkill[0];
    if (retryMatch) {
      return {
        question: retryMatch,
        isReview: false,
        unseenRemaining: unseen.length,
        totalInFilter: pool.length,
        exhaustedUnseen: false,
        triggeredRetrySkillId: item.skillId,
      };
    }
  }

  // 2. First visit cold-start opener: crisp iconic short exercise (80 € +25% / −20%)
  if (
    filter.kind === "for_me" &&
    state.attempts.length === 0 &&
    sessionCardIndex === 0 &&
    feed.stepCount === 0 &&
    !skippedIndexMap.has(DEFAULT_ENTRY_QUESTION_ID)
  ) {
    const entry = candidates.find((q) => q.id === DEFAULT_ENTRY_QUESTION_ID);
    if (entry) {
      return {
        question: entry,
        isReview: false,
        unseenRemaining: unseen.length,
        totalInFilter: pool.length,
        exhaustedUnseen: false,
        triggeredRetrySkillId: null,
      };
    }
  }

  // 3. Personalized scoring with variety + light preference for short entry exercises
  const recs = computeRecommendations(state, 10, nowMs);
  const recWeights = new Map<string, number>();
  recs.forEach((rec, idx) => {
    recWeights.set(rec.skillId, idx === 0 ? 34 : idx === 1 ? 22 : 14);
  });

  const pendingFutureRetrySkills = new Set(
    feed.retryQueue
      .filter((r) => feed.stepCount < r.dueAtStep)
      .map((r) => r.skillId),
  );

  const skillMetrics = computeAllSkillMetrics(state.attempts, nowMs);

  const recentSkills = feed.recentSkillIds.slice(-3);
  const trailIds = [
    ...feed.recentQuestionIds,
    ...(currentQuestionId &&
    feed.recentQuestionIds[feed.recentQuestionIds.length - 1] !== currentQuestionId
      ? [currentQuestionId]
      : []),
  ];
  const recentTrailQuestions = trailIds
    .slice(-12)
    .map((id) => QUESTION_MAP[id])
    .filter((q): q is Question => Boolean(q));

  const recentSubtests = recentTrailQuestions.slice(-2).map((q) => q.subtest);
  const lastFamily = lastQuestion?.family ?? null;
  const recentFamilies3 = recentTrailQuestions
    .slice(-3)
    .map((q) => q.family)
    .filter((f): f is string => Boolean(f));
  const familyRecentCounts = new Map<string, number>();
  for (const rq of recentTrailQuestions) {
    if (rq.family) {
      familyRecentCounts.set(rq.family, (familyRecentCounts.get(rq.family) ?? 0) + 1);
    }
  }

  const lastPassageId = lastQuestion?.passageId ?? null;
  const recentPassageIds = new Set(
    recentTrailQuestions
      .slice(-5)
      .map((q) => q.passageId)
      .filter((p): p is string => Boolean(p)),
  );
  const recentVariantGroups = new Set(
    recentTrailQuestions
      .slice(-6)
      .map((q) => q.variantGroup)
      .filter((g): g is string => Boolean(g)),
  );
  const lastTwoDifficulties = recentTrailQuestions.slice(-2).map((q) => q.difficulty);

  let best: Question = candidates[0];
  let bestScore = -Infinity;

  for (let i = 0; i < candidates.length; i++) {
    const q = candidates[i];
    const m = skillMetrics[q.skillId];
    let score = 0;

    // Real priorities from recommendation engine (in "for_me" mode; inside a single subtest, let variety lead!)
    if (filter.kind === "for_me") {
      score += recWeights.get(q.skillId) ?? 0;
    } else {
      score += Math.round((recWeights.get(q.skillId) ?? 0) * 0.25);
    }

    // If a retry is already scheduled for a few steps ahead, hold off slightly so it lands at the planned spacing
    if (filter.kind === "for_me" && pendingFutureRetrySkills.has(q.skillId)) {
      score -= 48;
    }

    // Skill status signal
    if (m.status === "fragile") score += 22;
    else if (m.status === "slow") score += 14;
    else if (m.status === "in_progress") score += 10;
    else if (m.status === "unseen") score += 8;
    else if (m.status === "mastered") score += m.isDueForReview ? 10 : -18;

    // Slight preference for short exercises to ease entry into the feed
    const len = exerciseLengthCategory(q);
    if (filter.kind !== "subtest" || filter.subtest !== "comprehension") {
      if (len === "short") {
        score += sessionCardIndex === 0 ? 18 : sessionCardIndex === 1 ? 8 : 2;
      } else if (len === "medium") {
        score += sessionCardIndex === 0 ? 6 : 1;
      } else {
        score += sessionCardIndex === 0 ? -16 : sessionCardIndex === 1 ? -5 : 0;
      }
    }

    // Skill & subtest variety
    if (filter.kind !== "skill") {
      if (q.skillId === lastSkillId) score -= 45;
      else if (recentSkills.includes(q.skillId)) score -= 18;
    }
    if (filter.kind === "for_me") {
      if (q.subtest === lastSubtest) score -= 28;
      else if (recentSubtests.includes(q.subtest)) score -= 10;
    }

    // Fine-grained reasoning family variety (prevents monotonous streaks inside a subtest)
    if (q.family) {
      if (q.family === lastFamily) score -= 65;
      else if (recentFamilies3.includes(q.family)) score -= 30;
      const famCount = familyRecentCounts.get(q.family) ?? 0;
      if (famCount > 0) score -= famCount * 14;
    }

    // Space out questions sharing the same reading passage in Compréhension
    if (q.passageId) {
      if (q.passageId === lastPassageId) score -= 90;
      else if (recentPassageIds.has(q.passageId)) score -= 55;
    }

    // Space out numeric/structural variants belonging to the same variantGroup
    if (q.variantGroup && recentVariantGroups.has(q.variantGroup)) {
      score -= 70;
    }

    // Gentle difficulty curve on entry, then natural variation across 1 / 2 / 3
    if (sessionCardIndex === 0 && m.totalAttempts === 0) {
      if (q.difficulty === 1) score += 6;
      else if (q.difficulty === 2) score += 2;
    } else if (
      lastTwoDifficulties.length === 2 &&
      lastTwoDifficulties[0] === q.difficulty &&
      lastTwoDifficulties[1] === q.difficulty
    ) {
      score -= 12;
    }

    // If cycling back through previously skipped items, bring oldest-skipped first
    const skippedOrder = skippedIndexMap.get(q.id);
    if (skippedOrder !== undefined) {
      score -= 60 + skippedOrder * 5;
    }

    // Deterministic tie-breaker
    score -= i * 0.001;

    if (score > bestScore) {
      bestScore = score;
      best = q;
    }
  }

  return {
    question: best,
    isReview: false,
    unseenRemaining: unseen.length,
    totalInFilter: pool.length,
    exhaustedUnseen: false,
    triggeredRetrySkillId: null,
  };
}

export interface FreeAnswerParams extends TrainingAnswerParams {
  /** Unique card-instance token preventing accidental double-submission on the same rendered card */
  attemptKey?: string;
}

/**
 * Saves a free-mode answer immediately and once only (idempotent per attemptKey),
 * schedules a different unseen exercise a few questions later when missed,
 * and clears pending retries when the skill is solved autonomously.
 */
export function applyFreeAnswer(
  prev: UserState,
  params: FreeAnswerParams,
  nowIso: string = new Date().toISOString(),
): { next: UserState; result: TrainingAnswerResult } {
  const noop = {
    next: prev,
    result: { correct: false, isBreakthrough: false, alreadyRecorded: false },
  };

  const question = QUESTION_MAP[params.questionId];
  if (!question || question.pool !== "training") return noop;

  // Idempotency guard via attemptKey (prevents double clicks / rapid re-taps on the same card)
  if (params.attemptKey) {
    const existing = prev.attempts.find((a) => a.id === params.attemptKey);
    if (existing) {
      return {
        next: prev,
        result: {
          correct: existing.correct,
          isBreakthrough: Boolean(existing.isBreakthrough),
          trapTag: existing.trapTag,
          alreadyRecorded: true,
        },
      };
    }
  }

  const correct = params.selectedIndex === question.correctIndex;
  const seenBefore = hasSeenQuestionBefore(prev.attempts, question.id);
  const trap = correct ? null : findTrapForChoice(question, params.selectedIndex);
  const isBreakthrough = isBreakthroughAttempt(
    prev.attempts,
    question,
    correct,
    params.usedHint,
    seenBefore,
  );

  const attempt: AttemptRecord = {
    id:
      params.attemptKey ??
      `free-${Date.parse(nowIso)}-${Math.random().toString(36).slice(2, 7)}`,
    questionId: question.id,
    subtest: question.subtest,
    skillId: question.skillId,
    selectedIndex: params.selectedIndex,
    correct,
    usedHint: params.usedHint,
    seenBefore,
    elapsedSeconds: Math.max(1, Math.round(params.elapsedSeconds)),
    trapTag: trap?.tag,
    sessionKind: "free",
    timestamp: nowIso,
    isBreakthrough,
  };

  const prevFeed = getFreeFeedState(prev);
  let nextRetryQueue = [...prevFeed.retryQueue];

  if (!correct) {
    // Schedule a DIFFERENT exercise on the same skill a few questions later
    const existingIdx = nextRetryQueue.findIndex((r) => r.skillId === question.skillId);
    const dueAtStep = prevFeed.stepCount + RETRY_DELAY_STEPS;
    if (existingIdx >= 0) {
      const existing = nextRetryQueue[existingIdx];
      const mergedExcluded = existing.excludeQuestionIds.includes(question.id)
        ? existing.excludeQuestionIds
        : [...existing.excludeQuestionIds, question.id];
      nextRetryQueue[existingIdx] = {
        ...existing,
        excludeQuestionIds: mergedExcluded,
        dueAtStep: Math.min(existing.dueAtStep, dueAtStep),
      };
    } else {
      nextRetryQueue.push({
        skillId: question.skillId,
        excludeQuestionIds: [question.id],
        dueAtStep,
      });
    }
    nextRetryQueue = nextRetryQueue.slice(-8);
  } else if (!params.usedHint && !seenBefore) {
    // Autonomous success on an unseen question clears pending retry for this skill
    nextRetryQueue = nextRetryQueue.filter((r) => r.skillId !== question.skillId);
  }

  const nextRecentQuestions = [
    ...prevFeed.recentQuestionIds.filter((id) => id !== question.id),
    question.id,
  ].slice(-20);
  const nextRecentSkills = [...prevFeed.recentSkillIds, question.skillId].slice(-10);

  return {
    next: {
      ...prev,
      attempts: [...prev.attempts, attempt],
      freeFeed: {
        ...prevFeed,
        recentQuestionIds: nextRecentQuestions,
        recentSkillIds: nextRecentSkills,
        retryQueue: nextRetryQueue,
      },
    },
    result: {
      correct,
      isBreakthrough,
      trapTag: trap?.tag,
      alreadyRecorded: false,
    },
  };
}

/**
 * Advances the feed step counter and recency trail without recording any attempt
 * (so skipping a question remains 100% neutral in all statistics).
 */
export function advanceFreeFeedState(
  prev: UserState,
  shownQuestion: Question,
  triggeredRetrySkillId: string | null = null,
): UserState {
  const prevFeed = getFreeFeedState(prev);
  const nextStep = prevFeed.stepCount + 1;
  const nextRetryQueue = triggeredRetrySkillId
    ? prevFeed.retryQueue.filter((r) => r.skillId !== triggeredRetrySkillId)
    : prevFeed.retryQueue;

  return {
    ...prev,
    freeFeed: {
      ...prevFeed,
      stepCount: nextStep,
      recentQuestionIds: [
        ...prevFeed.recentQuestionIds.filter((id) => id !== shownQuestion.id),
        shownQuestion.id,
      ].slice(-20),
      recentSkillIds: [...prevFeed.recentSkillIds, shownQuestion.skillId].slice(-10),
      retryQueue: nextRetryQueue,
    },
  };
}
