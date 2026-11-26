import { describe, expect, it } from "vitest";
import { OFFICIAL_SUBTESTS } from "@/data/official-format";
import { QUESTION_MAP } from "@/data/questions";
import { computeErrorNotebook } from "@/lib/errors";
import {
  buildCompletedExamSummary,
  createFullMockExam,
  EXAM_BLOCK_DURATION_SECONDS,
  finishCurrentExamBlock,
  setExamAnswer,
  syncExamClock,
} from "@/lib/exam";
import {
  createInitialUserState,
  exportUserStateJson,
  parseBackupJson,
} from "@/lib/storage";
import type { AttemptRecord, UserState } from "@/types/domain";

describe("Exam engine — official format, refresh-proof timer & score simulation", () => {
  it("builds a 90-question full mock exam in exact official subtest order", () => {
    const startMs = 1_700_000_000_000;
    const exam = createFullMockExam(startMs);
    expect(exam.blocks).toHaveLength(6);
    expect(exam.blocks.map((b) => b.subtest)).toEqual(
      OFFICIAL_SUBTESTS.map((s) => s.id),
    );
    for (const block of exam.blocks) {
      expect(block.questionIds).toHaveLength(15);
      for (const qId of block.questionIds) {
        expect(QUESTION_MAP[qId].pool).toBe("exam");
      }
    }
    expect(exam.blocks[0].endsAtMs).toBe(
      startMs + EXAM_BLOCK_DURATION_SECONDS * 1000,
    );
  });

  it("locks an exam block automatically when wall-clock time expires (refresh-proof) and prevents edits", () => {
    const startMs = 1_700_000_000_000;
    let exam = createFullMockExam(startMs);
    const firstQ = exam.blocks[0].questionIds[0];
    const secondQ = exam.blocks[0].questionIds[1];

    exam = setExamAnswer(exam, firstQ, 2, startMs + 30_000);
    expect(exam.blocks[0].answers[firstQ]).toBe(2);

    // Simulate reload after 20 min + 5 sec
    const afterExpiry = startMs + (EXAM_BLOCK_DURATION_SECONDS + 5) * 1000;
    exam = syncExamClock(exam, afterExpiry);
    expect(exam.blocks[0].locked).toBe(true);

    // Trying to answer after lock does nothing
    const attemptedEdit = setExamAnswer(exam, secondQ, 1, afterExpiry + 1000);
    expect(attemptedEdit.blocks[0].answers[secondQ]).toBeUndefined();
  });

  it("computes the official zero-penalty /600 score simulation and tracks unanswered questions", () => {
    let t = 1_700_000_000_000;
    let exam = createFullMockExam(t);

    // Answer 10 right, 3 wrong, 2 unanswered in every subtest → 60/90 correct, 12 unanswered
    // Each of the 3 categories gets 20/30 correct → 40/60 → avg 40 × 10 = 400/600
    for (let b = 0; b < 6; b++) {
      const qIds = exam.blocks[b].questionIds;
      for (let i = 0; i < 10; i++) {
        exam = setExamAnswer(exam, qIds[i], QUESTION_MAP[qIds[i]].correctIndex, t + 1000);
      }
      for (let i = 10; i < 13; i++) {
        exam = setExamAnswer(
          exam,
          qIds[i],
          (QUESTION_MAP[qIds[i]].correctIndex + 1) % 5,
          t + 2000,
        );
      }
      // Leave 13 and 14 unanswered
      t += 600_000;
      exam = finishCurrentExamBlock(exam, t);
    }

    expect(exam.finished).toBe(true);
    const summary = buildCompletedExamSummary(exam);
    expect(summary.totalQuestions).toBe(90);
    expect(summary.totalCorrect).toBe(60);
    expect(summary.totalAnswered).toBe(78);
    expect(summary.totalUnanswered).toBe(12);
    expect(summary.simulatedScore).toEqual({
      problemes60: 40,
      verbal60: 40,
      logique60: 40,
      total600: 400,
    });
  });
});

describe("Error notebook & JSON backup round-trip", () => {
  it("distinguishes to_review, reviewed, and method_validated (only via a different unseen autonomous success)", () => {
    const wrongAttempt: AttemptRecord = {
      id: "e1",
      questionId: "TR-CALC-04",
      subtest: "calcul",
      skillId: "calc-pourcentages-successifs",
      selectedIndex: 2,
      correct: false,
      usedHint: false,
      seenBefore: false,
      elapsedSeconds: 35,
      trapTag: "pourcentage-addition-variations",
      sessionKind: "quick5",
      timestamp: "2026-11-26T08:00:00Z",
    };

    const s1: UserState = {
      ...createInitialUserState(),
      attempts: [wrongAttempt],
    };
    expect(computeErrorNotebook(s1)[0].entries[0].status).toBe("to_review");

    // Reopening correction transitions to "reviewed", NOT "method_validated"
    const s2: UserState = {
      ...s1,
      reviewedErrorQuestionIds: ["TR-CALC-04"],
    };
    expect(computeErrorNotebook(s2)[0].entries[0].status).toBe("reviewed");

    // Redoing the SAME question TR-CALC-04 still does NOT validate the method!
    const s3: UserState = {
      ...s2,
      attempts: [
        wrongAttempt,
        {
          ...wrongAttempt,
          id: "e2",
          selectedIndex: 1,
          correct: true,
          seenBefore: true,
          timestamp: "2026-11-26T08:10:00Z",
        },
      ],
    };
    expect(computeErrorNotebook(s3)[0].entries[0].status).toBe("reviewed");

    // Solving a DIFFERENT unseen question (TR-CALC-05) autonomously validates the method!
    const s4: UserState = {
      ...s3,
      attempts: [
        ...s3.attempts,
        {
          id: "e3",
          questionId: "TR-CALC-05",
          subtest: "calcul",
          skillId: "calc-pourcentages-successifs",
          selectedIndex: 2,
          correct: true,
          usedHint: false,
          seenBefore: false,
          elapsedSeconds: 38,
          sessionKind: "targeted",
          timestamp: "2026-11-26T08:15:00Z",
        },
      ],
    };
    const entry = computeErrorNotebook(s4)[0].entries[0];
    expect(entry.status).toBe("method_validated");
    expect(entry.validatedByQuestionId).toBe("TR-CALC-05");
  });

  it("exports and imports valid JSON backups and rejects corrupted payloads", () => {
    const state: UserState = {
      ...createInitialUserState(),
      preferredMinutes: 20,
      starterOrder: [2, 1, 3, 4, 5],
      reviewedErrorQuestionIds: ["TR-CALC-04"],
    };

    const json = exportUserStateJson(state);
    const parsed = parseBackupJson(json);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.state.preferredMinutes).toBe(20);
      expect(parsed.state.starterOrder).toEqual([2, 1, 3, 4, 5]);
      expect(parsed.state.reviewedErrorQuestionIds).toEqual(["TR-CALC-04"]);
    }

    const bad = parseBackupJson("{ invalid json");
    expect(bad.ok).toBe(false);
    const wrongSchema = parseBackupJson(JSON.stringify({ schemaVersion: 99 }));
    expect(wrongSchema.ok).toBe(false);
  });
});
