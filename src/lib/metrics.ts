import { OFFICIAL_SUBTESTS } from "@/data/official-format";
import { QUESTION_MAP } from "@/data/questions";
import { SKILL_MAP, SKILLS } from "@/data/skills";
import type {
  AttemptRecord,
  Question,
  SkillMetrics,
  SubtestId,
  TrapTag,
} from "@/types/domain";

const DAY_MS = 24 * 60 * 60 * 1000;

export function median(values: number[]): number | null {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? Math.round((sorted[mid - 1] + sorted[mid]) / 2)
    : sorted[mid];
}

export function getTrapLabel(tag: TrapTag): string {
  const labels: Record<TrapTag, string> = {
    "pourcentage-addition-variations": "addition des variations en pourcentage",
    "pourcentage-mauvaise-base": "mauvaise base de départ d’un pourcentage",
    "ratio-confusion-part-total": "confusion entre une part et le total du ratio",
    "equation-inversion-rapport": "confusion de formule ou de conversion de durée",
    "conditions-melange-1-et-2": "mélange des informations (1) et (2)",
    "conditions-oubli-contre-exemple": "oubli d’un contre-exemple négatif ou nul",
    "conditions-confusion-c-et-e": "équations redondantes prises pour indépendantes",
    "conditions-confusion-d-et-c": "confusion entre C (ensemble) et D (chacune seule)",
    "raisonnement-confusion-premisse-conclusion":
      "confusion entre prémisse et conclusion",
    "raisonnement-extrapolation": "extrapolation hors du périmètre de l’argument",
    "raisonnement-inversion-implication": "inversion de la condition logique",
    "logique-critere-incomplet": "vérification d’un seul critère au lieu de tous",
    "logique-sens-rotation": "inversion du sens de rotation",
    "logique-intersection-partielle": "vérification d’une seule des deux séries",
    "comprehension-hors-texte": "affirmation hors-texte ou extrapolée",
    "comprehension-detail-pour-idee": "détail local pris pour l’idée principale",
    "comprehension-nuance-inversee": "contresens sur la nuance du texte",
    "expression-accord-fautif": "erreur d’accord ou de construction verbale",
    "expression-faux-sens": "glissement de sens ou paronyme",
    "expression-rupture-coherence": "rupture logique de connecteur",
  };
  return labels[tag];
}

export function computeSkillMetrics(
  skillId: string,
  allAttempts: AttemptRecord[],
  nowMs: number = Date.now(),
): SkillMetrics {
  const skill = SKILL_MAP[skillId];
  const attempts = allAttempts
    .filter((a) => a.skillId === skillId)
    .sort(
      (a, b) =>
        new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
    );

  if (attempts.length === 0) {
    return {
      skillId,
      subtest: skill.subtest,
      totalAttempts: 0,
      correctCount: 0,
      autonomousUnseenCorrect: 0,
      autonomousUnseenAttempts: 0,
      hintAssistedCorrect: 0,
      repeatedSeenCorrect: 0,
      wrongCount: 0,
      accuracy: null,
      medianSeconds: null,
      avgSeconds: null,
      isSlow: false,
      repeatedTrap: null,
      diagnosticErrors: 0,
      hasErrorHistory: false,
      validatedAfterError: false,
      lastAttemptAt: null,
      nextReviewDueAt: null,
      isDueForReview: false,
      status: "unseen",
    };
  }

  let correctCount = 0;
  let autonomousUnseenCorrect = 0;
  let autonomousUnseenAttempts = 0;
  let hintAssistedCorrect = 0;
  let repeatedSeenCorrect = 0;
  let wrongCount = 0;
  let diagnosticErrors = 0;
  let lastErrorTime = -1;
  const wrongQuestionIds = new Set<string>();
  const correctDurations: number[] = [];
  const trapDistinctQuestions = new Map<TrapTag, Set<string>>();

  for (const a of attempts) {
    const t = new Date(a.timestamp).getTime();
    const isAutonomousUnseen = !a.usedHint && !a.seenBefore;
    if (isAutonomousUnseen) {
      autonomousUnseenAttempts += 1;
    }

    if (a.correct) {
      correctCount += 1;
      if (isAutonomousUnseen) {
        autonomousUnseenCorrect += 1;
      } else if (a.usedHint) {
        hintAssistedCorrect += 1;
      } else if (a.seenBefore) {
        repeatedSeenCorrect += 1;
      }
      if (a.elapsedSeconds > 0) {
        correctDurations.push(a.elapsedSeconds);
      }
    } else {
      wrongCount += 1;
      lastErrorTime = Math.max(lastErrorTime, t);
      wrongQuestionIds.add(a.questionId);
      if (a.sessionKind === "diagnostic") {
        diagnosticErrors += 1;
      }
      if (a.trapTag) {
        const set = trapDistinctQuestions.get(a.trapTag) ?? new Set<string>();
        set.add(a.questionId);
        trapDistinctQuestions.set(a.trapTag, set);
      }
    }
  }

  // Has user solved a DIFFERENT, UNSEEN question autonomously AFTER their latest error?
  const validatedAfterError =
    wrongCount > 0 &&
    attempts.some((a) => {
      const t = new Date(a.timestamp).getTime();
      return (
        t > lastErrorTime &&
        a.correct &&
        !a.usedHint &&
        !a.seenBefore &&
        !wrongQuestionIds.has(a.questionId)
      );
    });

  // Identify most repeated trap across >= 2 distinct questions (if not yet validated after error)
  let repeatedTrap: SkillMetrics["repeatedTrap"] = null;
  if (!validatedAfterError) {
    for (const [tag, qSet] of trapDistinctQuestions.entries()) {
      if (
        qSet.size >= 2 &&
        (!repeatedTrap || qSet.size > repeatedTrap.distinctQuestionCount)
      ) {
        repeatedTrap = {
          tag,
          label: getTrapLabel(tag),
          distinctQuestionCount: qSet.size,
        };
      }
    }
  }

  const accuracy = correctCount / attempts.length;
  const medianSeconds = median(correctDurations);
  const avgSeconds =
    correctDurations.length > 0
      ? Math.round(
          correctDurations.reduce((sum, s) => sum + s, 0) /
            correctDurations.length,
        )
      : null;

  // Accurate but slow: >= 2 correct attempts, accuracy >= 75%, median duration > 1.45 * target
  const slowThreshold = Math.round(skill.targetSeconds * 1.45);
  const isSlow =
    correctCount >= 2 &&
    accuracy >= 0.75 &&
    medianSeconds !== null &&
    medianSeconds > slowThreshold;

  // Strict mastery rule:
  // - Must have >= 2 autonomous unseen correct answers (redoing seen questions or using hints NEVER suffices)
  // - If user previously had errors, must have validatedAfterError on a new unseen question
  // - Overall autonomous unseen accuracy >= 0.75 (or last 2 autonomous unseen attempts both correct)
  // - Must not be slow
  const autonomousUnseenList = attempts.filter(
    (a) => !a.usedHint && !a.seenBefore,
  );
  const lastTwoAutonomousCorrect =
    autonomousUnseenList.length >= 2 &&
    autonomousUnseenList.slice(-2).every((a) => a.correct);
  const autonomousAccuracy =
    autonomousUnseenAttempts > 0
      ? autonomousUnseenCorrect / autonomousUnseenAttempts
      : 0;

  const isMastered =
    autonomousUnseenCorrect >= 2 &&
    !isSlow &&
    (wrongCount === 0 || validatedAfterError) &&
    (autonomousAccuracy >= 0.75 || lastTwoAutonomousCorrect);

  const lastAttemptAt = attempts[attempts.length - 1].timestamp;
  const lastAttemptMs = new Date(lastAttemptAt).getTime();

  // Spaced repetition scheduling for mastered skills
  let nextReviewDueAt: string | null = null;
  let isDueForReview = false;
  if (isMastered) {
    const intervalDays =
      autonomousUnseenCorrect >= 4 ? 10 : autonomousUnseenCorrect === 3 ? 5 : 2;
    const dueMs = lastAttemptMs + intervalDays * DAY_MS;
    nextReviewDueAt = new Date(dueMs).toISOString();
    isDueForReview = nowMs >= dueMs;
  }

  let status: SkillMetrics["status"] = "in_progress";
  if (isMastered) {
    status = "mastered";
  } else if (
    repeatedTrap !== null ||
    (wrongCount >= 1 && !validatedAfterError) ||
    (attempts.length >= 2 && accuracy < 0.65)
  ) {
    status = "fragile";
  } else if (isSlow) {
    status = "slow";
  }

  return {
    skillId,
    subtest: skill.subtest,
    totalAttempts: attempts.length,
    correctCount,
    autonomousUnseenCorrect,
    autonomousUnseenAttempts,
    hintAssistedCorrect,
    repeatedSeenCorrect,
    wrongCount,
    accuracy,
    medianSeconds,
    avgSeconds,
    isSlow,
    repeatedTrap,
    diagnosticErrors,
    hasErrorHistory: wrongCount > 0,
    validatedAfterError,
    lastAttemptAt,
    nextReviewDueAt,
    isDueForReview,
    status,
  };
}

export function computeAllSkillMetrics(
  attempts: AttemptRecord[],
  nowMs: number = Date.now(),
): Record<string, SkillMetrics> {
  const result: Record<string, SkillMetrics> = {};
  for (const skill of SKILLS) {
    result[skill.id] = computeSkillMetrics(skill.id, attempts, nowMs);
  }
  return result;
}

export interface SubtestMetrics {
  subtest: SubtestId;
  totalAttempts: number;
  correctCount: number;
  accuracy: number | null;
  medianSeconds: number | null;
  masteredSkills: number;
  fragileSkills: number;
  slowSkills: number;
  totalSkills: number;
  diagnosticErrors: number;
  status: "unseen" | "fragile" | "slow" | "in_progress" | "mastered";
}

export function computeSubtestMetrics(
  attempts: AttemptRecord[],
  nowMs: number = Date.now(),
): Record<SubtestId, SubtestMetrics> {
  const skillMetrics = computeAllSkillMetrics(attempts, nowMs);
  const out = {} as Record<SubtestId, SubtestMetrics>;

  for (const meta of OFFICIAL_SUBTESTS) {
    const subAttempts = attempts.filter((a) => a.subtest === meta.id);
    const subSkills = SKILLS.filter((s) => s.subtest === meta.id).map(
      (s) => skillMetrics[s.id],
    );

    const correctCount = subAttempts.filter((a) => a.correct).length;
    const accuracy =
      subAttempts.length > 0 ? correctCount / subAttempts.length : null;
    const medianSeconds = median(
      subAttempts.filter((a) => a.elapsedSeconds > 0).map((a) => a.elapsedSeconds),
    );
    const masteredSkills = subSkills.filter((s) => s.status === "mastered").length;
    const fragileSkills = subSkills.filter((s) => s.status === "fragile").length;
    const slowSkills = subSkills.filter((s) => s.status === "slow").length;
    const diagnosticErrors = subSkills.reduce(
      (sum, s) => sum + s.diagnosticErrors,
      0,
    );

    let status: SubtestMetrics["status"] = "unseen";
    if (subAttempts.length === 0) {
      status = "unseen";
    } else if (masteredSkills === subSkills.length) {
      status = "mastered";
    } else if (fragileSkills > 0) {
      status = "fragile";
    } else if (slowSkills > 0) {
      status = "slow";
    } else {
      status = "in_progress";
    }

    out[meta.id] = {
      subtest: meta.id,
      totalAttempts: subAttempts.length,
      correctCount,
      accuracy,
      medianSeconds,
      masteredSkills,
      fragileSkills,
      slowSkills,
      totalSkills: subSkills.length,
      diagnosticErrors,
      status,
    };
  }

  return out;
}

/**
 * Determines whether answering `question` correctly right now qualifies as a
 * genuine "Déclic validé" breakthrough:
 * - correct, without hint, on a question never seen before
 * - user previously made an error on the same skill (on another question)
 * - user has not yet validated this skill autonomously since their latest error
 */
export function isBreakthroughAttempt(
  priorAttempts: AttemptRecord[],
  question: Question,
  correct: boolean,
  usedHint: boolean,
  seenBefore: boolean,
): boolean {
  if (!correct || usedHint || seenBefore) return false;
  const skillAttempts = priorAttempts
    .filter((a) => a.skillId === question.skillId)
    .sort(
      (a, b) =>
        new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
    );

  let lastErrorIdx = -1;
  const wrongIds = new Set<string>();
  for (let i = 0; i < skillAttempts.length; i++) {
    if (!skillAttempts[i].correct) {
      lastErrorIdx = i;
      wrongIds.add(skillAttempts[i].questionId);
    }
  }
  if (lastErrorIdx === -1) return false;
  if (wrongIds.has(question.id)) return false;

  // Check if user already had an autonomous unseen breakthrough since that error
  const alreadyValidatedSince = skillAttempts
    .slice(lastErrorIdx + 1)
    .some(
      (a) =>
        a.correct &&
        !a.usedHint &&
        !a.seenBefore &&
        !wrongIds.has(a.questionId),
    );

  return !alreadyValidatedSince;
}

export function findTrapForChoice(
  question: Question,
  selectedIndex: number,
) {
  return question.traps?.find((t) => t.choiceIndex === selectedIndex) ?? null;
}

export function hasSeenQuestionBefore(
  attempts: AttemptRecord[],
  questionId: string,
): boolean {
  return attempts.some((a) => a.questionId === questionId);
}

export function countDistinctTrainingSeen(attempts: AttemptRecord[]): number {
  const seen = new Set<string>();
  for (const a of attempts) {
    if (QUESTION_MAP[a.questionId]?.pool === "training") {
      seen.add(a.questionId);
    }
  }
  return seen.size;
}
