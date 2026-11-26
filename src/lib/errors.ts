import { QUESTION_MAP } from "@/data/questions";
import { SKILL_MAP } from "@/data/skills";
import { findTrapForChoice } from "@/lib/metrics";
import type { Question, SubtestId, UserState } from "@/types/domain";

export type ErrorResolutionStatus =
  | "to_review"
  | "reviewed"
  | "method_validated";

export interface ErrorEntry {
  question: Question;
  selectedIndex: number;
  trapLabel: string | null;
  trapExplanation: string | null;
  lastMissedAt: string;
  missCount: number;
  isReviewed: boolean;
  /** True ONLY when the user later solved a DIFFERENT, UNSEEN question of the same skill autonomously without hint */
  isMethodValidated: boolean;
  validatedByQuestionId: string | null;
  status: ErrorResolutionStatus;
}

export interface ErrorSkillGroup {
  skillId: string;
  skillTitle: string;
  shortTitle: string;
  subtest: SubtestId;
  entries: ErrorEntry[];
  toReviewCount: number;
  reviewedCount: number;
  validatedCount: number;
}

export function computeErrorNotebook(state: UserState): ErrorSkillGroup[] {
  const reviewedSet = new Set(state.reviewedErrorQuestionIds);
  const sorted = [...state.attempts].sort(
    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
  );

  // Collect training/diagnostic errors keyed by questionId
  const wrongByQuestion = new Map<
    string,
    {
      selectedIndex: number;
      lastMissedAt: string;
      lastMissedMs: number;
      missCount: number;
    }
  >();

  for (const a of sorted) {
    const q = QUESTION_MAP[a.questionId];
    if (!q || q.pool !== "training") continue;
    if (!a.correct) {
      const prev = wrongByQuestion.get(a.questionId);
      wrongByQuestion.set(a.questionId, {
        selectedIndex: a.selectedIndex,
        lastMissedAt: a.timestamp,
        lastMissedMs: new Date(a.timestamp).getTime(),
        missCount: (prev?.missCount ?? 0) + 1,
      });
    }
  }

  const groupsMap = new Map<string, ErrorEntry[]>();

  for (const [questionId, info] of wrongByQuestion.entries()) {
    const question = QUESTION_MAP[questionId];
    if (!question) continue;
    const trap = findTrapForChoice(question, info.selectedIndex);
    const isReviewed = reviewedSet.has(questionId);

    // Check if user later solved a DIFFERENT, UNSEEN question of the SAME skill autonomously (no hint, not seen before)
    const validationAttempt = sorted.find(
      (a) =>
        a.skillId === question.skillId &&
        a.questionId !== questionId &&
        a.correct &&
        !a.usedHint &&
        !a.seenBefore &&
        new Date(a.timestamp).getTime() > info.lastMissedMs,
    );

    const isMethodValidated = Boolean(validationAttempt);
    const status: ErrorResolutionStatus = isMethodValidated
      ? "method_validated"
      : isReviewed
        ? "reviewed"
        : "to_review";

    const entry: ErrorEntry = {
      question,
      selectedIndex: info.selectedIndex,
      trapLabel: trap?.label ?? null,
      trapExplanation: trap?.explanation ?? null,
      lastMissedAt: info.lastMissedAt,
      missCount: info.missCount,
      isReviewed,
      isMethodValidated,
      validatedByQuestionId: validationAttempt?.questionId ?? null,
      status,
    };

    const list = groupsMap.get(question.skillId) ?? [];
    list.push(entry);
    groupsMap.set(question.skillId, list);
  }

  const groups: ErrorSkillGroup[] = [];
  for (const [skillId, entries] of groupsMap.entries()) {
    const skill = SKILL_MAP[skillId];
    if (!skill) continue;
    entries.sort(
      (a, b) =>
        new Date(b.lastMissedAt).getTime() - new Date(a.lastMissedAt).getTime(),
    );
    groups.push({
      skillId,
      skillTitle: skill.title,
      shortTitle: skill.shortTitle,
      subtest: skill.subtest,
      entries,
      toReviewCount: entries.filter((e) => e.status === "to_review").length,
      reviewedCount: entries.filter((e) => e.status === "reviewed").length,
      validatedCount: entries.filter((e) => e.status === "method_validated")
        .length,
    });
  }

  // Sort groups with unvalidated errors first, then most recent
  groups.sort((a, b) => {
    const aOpen = a.toReviewCount + a.reviewedCount;
    const bOpen = b.toReviewCount + b.reviewedCount;
    if (aOpen !== bOpen) return bOpen - aOpen;
    return (
      new Date(b.entries[0].lastMissedAt).getTime() -
      new Date(a.entries[0].lastMissedAt).getTime()
    );
  });

  return groups;
}
