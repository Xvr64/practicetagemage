import { OFFICIAL_SUBTESTS } from "@/data/official-format";
import { EXAM_BY_SUBTEST, QUESTION_MAP } from "@/data/questions";
import type {
  ActiveExamSession,
  CompletedExamSummary,
  ExamBlockState,
  SubtestId,
} from "@/types/domain";

export const EXAM_BLOCK_DURATION_SECONDS = 20 * 60; // 20 official minutes per subtest

function createBlock(subtest: SubtestId): ExamBlockState {
  const questions = EXAM_BY_SUBTEST[subtest];
  return {
    subtest,
    questionIds: questions.map((q) => q.id),
    answers: {},
    startedAt: null,
    endsAtMs: null,
    locked: false,
    completedAt: null,
    elapsedSeconds: 0,
  };
}

export function createFullMockExam(nowMs: number = Date.now()): ActiveExamSession {
  const blocks = OFFICIAL_SUBTESTS.map((s) => createBlock(s.id));
  // Start block 0 immediately
  blocks[0] = startExamBlock(blocks[0], nowMs);
  return {
    id: `exam-full-${nowMs}`,
    mode: "full",
    currentBlockIndex: 0,
    blocks,
    startedAt: new Date(nowMs).toISOString(),
    finished: false,
    finishedAt: null,
  };
}

export function createTimedSubtestExam(
  subtest: SubtestId,
  nowMs: number = Date.now(),
): ActiveExamSession {
  const block = startExamBlock(createBlock(subtest), nowMs);
  return {
    id: `exam-sub-${subtest}-${nowMs}`,
    mode: "subtest",
    currentBlockIndex: 0,
    blocks: [block],
    startedAt: new Date(nowMs).toISOString(),
    finished: false,
    finishedAt: null,
  };
}

export function startExamBlock(
  block: ExamBlockState,
  nowMs: number = Date.now(),
): ExamBlockState {
  if (block.startedAt && block.endsAtMs) return block;
  return {
    ...block,
    startedAt: new Date(nowMs).toISOString(),
    endsAtMs: nowMs + EXAM_BLOCK_DURATION_SECONDS * 1000,
    locked: false,
  };
}

export function getRemainingBlockSeconds(
  block: ExamBlockState,
  nowMs: number = Date.now(),
): number {
  if (block.locked || !block.endsAtMs) return 0;
  return Math.max(0, Math.ceil((block.endsAtMs - nowMs) / 1000));
}

export function lockExamBlock(
  block: ExamBlockState,
  nowMs: number = Date.now(),
): ExamBlockState {
  if (block.locked) return block;
  const startedMs = block.startedAt ? new Date(block.startedAt).getTime() : nowMs;
  const elapsed = Math.min(
    EXAM_BLOCK_DURATION_SECONDS,
    Math.max(0, Math.round((nowMs - startedMs) / 1000)),
  );
  return {
    ...block,
    locked: true,
    completedAt: new Date(nowMs).toISOString(),
    elapsedSeconds: elapsed,
  };
}

/**
 * Syncs an active exam against wall-clock time (survives page refresh or closing the tab).
 * Locks the current block automatically if its deadline has passed.
 */
export function syncExamClock(
  exam: ActiveExamSession,
  nowMs: number = Date.now(),
): ActiveExamSession {
  if (exam.finished) return exam;
  const block = exam.blocks[exam.currentBlockIndex];
  if (!block || block.locked || !block.endsAtMs) return exam;

  if (nowMs >= block.endsAtMs) {
    const updatedBlocks = exam.blocks.map((b, idx) =>
      idx === exam.currentBlockIndex ? lockExamBlock(b, block.endsAtMs!) : b,
    );
    return {
      ...exam,
      blocks: updatedBlocks,
    };
  }
  return exam;
}

export function setExamAnswer(
  exam: ActiveExamSession,
  questionId: string,
  choiceIndex: number | null,
  nowMs: number = Date.now(),
): ActiveExamSession {
  const synced = syncExamClock(exam, nowMs);
  const block = synced.blocks[synced.currentBlockIndex];
  if (!block || block.locked) return synced;
  if (!block.questionIds.includes(questionId)) return synced;

  const updatedBlocks = synced.blocks.map((b, idx) =>
    idx === synced.currentBlockIndex
      ? {
          ...b,
          answers: {
            ...b.answers,
            [questionId]: choiceIndex,
          },
        }
      : b,
  );
  return {
    ...synced,
    blocks: updatedBlocks,
  };
}

export function finishCurrentExamBlock(
  exam: ActiveExamSession,
  nowMs: number = Date.now(),
): ActiveExamSession {
  const updatedBlocks = exam.blocks.map((b, idx) =>
    idx === exam.currentBlockIndex ? lockExamBlock(b, nowMs) : b,
  );
  const isLastBlock = exam.currentBlockIndex >= exam.blocks.length - 1;
  if (isLastBlock) {
    return {
      ...exam,
      blocks: updatedBlocks,
      finished: true,
      finishedAt: new Date(nowMs).toISOString(),
    };
  }
  const nextIndex = exam.currentBlockIndex + 1;
  updatedBlocks[nextIndex] = startExamBlock(updatedBlocks[nextIndex], nowMs);
  return {
    ...exam,
    currentBlockIndex: nextIndex,
    blocks: updatedBlocks,
  };
}

/**
 * Computes official FNEGE-aligned simulation summary:
 * - No negative penalty for wrong or unanswered questions (verified 26 Nov 2026 on tagemage.fr)
 * - 3 official categories scored out of 60 (30 questions each → 2 pts per correct answer)
 * - Simulated global score out of 600 = ((Problemes + Verbal + Logique) / 3) * 10
 */
export function buildCompletedExamSummary(
  exam: ActiveExamSession,
): CompletedExamSummary {
  let totalQuestions = 0;
  let totalCorrect = 0;
  let totalAnswered = 0;
  let totalUnanswered = 0;
  let totalElapsedSeconds = 0;

  const answersByQuestionId: Record<string, number | null> = {};
  const questionIdsBySubtest: Record<string, string[]> = {};

  const subtestResults = exam.blocks.map((block) => {
    let correct = 0;
    let answered = 0;
    let unanswered = 0;

    questionIdsBySubtest[block.subtest] = [...block.questionIds];

    for (const qId of block.questionIds) {
      const q = QUESTION_MAP[qId];
      const ans = block.answers[qId] ?? null;
      answersByQuestionId[qId] = ans;

      if (ans === null || ans === undefined) {
        unanswered += 1;
      } else {
        answered += 1;
        if (q && ans === q.correctIndex) {
          correct += 1;
        }
      }
    }

    totalQuestions += block.questionIds.length;
    totalCorrect += correct;
    totalAnswered += answered;
    totalUnanswered += unanswered;
    totalElapsedSeconds += block.elapsedSeconds;

    return {
      subtest: block.subtest,
      correct,
      answered,
      unanswered,
      total: block.questionIds.length,
      elapsedSeconds: block.elapsedSeconds,
    };
  });

  let simulatedScore: CompletedExamSummary["simulatedScore"] = undefined;
  if (exam.mode === "full" && subtestResults.length === 6) {
    const bySub = Object.fromEntries(
      subtestResults.map((r) => [r.subtest, r.correct]),
    ) as Record<SubtestId, number>;

    const problemes60 = (bySub.calcul + bySub.conditions) * 2;
    const verbal60 = (bySub.comprehension + bySub.expression) * 2;
    const logique60 = (bySub.raisonnement + bySub.logique) * 2;
    const total600 = Math.round(((problemes60 + verbal60 + logique60) / 3) * 10);

    simulatedScore = {
      problemes60,
      verbal60,
      logique60,
      total600,
    };
  }

  return {
    id: exam.id,
    mode: exam.mode,
    completedAt: exam.finishedAt ?? new Date().toISOString(),
    totalQuestions,
    totalCorrect,
    totalAnswered,
    totalUnanswered,
    totalElapsedSeconds,
    subtestResults,
    simulatedScore,
    answersByQuestionId,
    questionIdsBySubtest,
  };
}
