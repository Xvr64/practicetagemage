import { describe, expect, it } from "vitest";
import { EXAM_QUESTIONS, QUESTION_MAP, TRAINING_BY_SKILL } from "@/data/questions";
import { SKILLS } from "@/data/skills";
import { computeSkillMetrics, isBreakthroughAttempt } from "@/lib/metrics";
import { computeRecommendations } from "@/lib/recommendation";
import { createInitialUserState } from "@/lib/storage";
import type { AttemptRecord, UserState } from "@/types/domain";

const EXAM_IDS = new Set(EXAM_QUESTIONS.map((q) => q.id));

function makeAttempt(
  partial: Partial<AttemptRecord> & Pick<AttemptRecord, "questionId" | "correct">,
): AttemptRecord {
  const q = QUESTION_MAP[partial.questionId];
  return {
    id: `att-${Math.random().toString(36).slice(2, 8)}`,
    subtest: q.subtest,
    skillId: q.skillId,
    selectedIndex: partial.correct ? q.correctIndex : (q.correctIndex + 1) % 5,
    usedHint: false,
    seenBefore: false,
    elapsedSeconds: 40,
    sessionKind: "targeted",
    timestamp: new Date("2026-11-26T10:00:00Z").toISOString(),
    ...partial,
  };
}

describe("Recommendation engine — 3 core profiles & pedagogical rules", () => {
  it("Profile 1: Débutant sans historique gets editable starter path and adapts to 5/10/20 min", () => {
    const state = createInitialUserState();
    const recs5 = computeRecommendations(state, 5);
    const recs20 = computeRecommendations(state, 20);

    expect(recs5.length).toBeLessThanOrEqual(3);
    expect(recs5[0].slot).toBe("now");
    expect(recs5[0].trigger).toBe("starter_default");
    expect(recs5[0].skillId).toBe("calc-base-pourcentage");
    expect(recs5[0].questionIds.length).toBeLessThan(recs20[0].questionIds.length);

    // Custom starter order changes recommendation
    const customState: UserState = { ...state, starterOrder: [4, 2, 1, 3, 5] };
    const customRecs = computeRecommendations(customState, 10);
    expect(customRecs[0].subtest).toBe("logique");

    // Never leaks exam questions
    for (const r of [...recs5, ...recs20, ...customRecs]) {
      for (const qId of r.questionIds) {
        expect(EXAM_IDS.has(qId)).toBe(false);
      }
      expect(r.reason).not.toMatch(/\+\d+\s*points/i);
    }
  });

  it("Profile 2: Candidat précis mais lent en Calcul gets a speed sprint without method intro", () => {
    const state: UserState = {
      ...createInitialUserState(),
      attempts: [
        makeAttempt({
          questionId: "TR-CALC-04",
          correct: true,
          elapsedSeconds: 105,
          timestamp: "2026-11-26T09:00:00Z",
        }),
        makeAttempt({
          questionId: "TR-CALC-05",
          correct: true,
          elapsedSeconds: 112,
          timestamp: "2026-11-26T09:02:00Z",
        }),
        makeAttempt({
          questionId: "TR-CALC-06",
          correct: true,
          elapsedSeconds: 98,
          timestamp: "2026-11-26T09:04:00Z",
        }),
      ],
    };

    const recs = computeRecommendations(state, 5);
    expect(recs[0].trigger).toBe("accurate_but_slow");
    expect(recs[0].sessionKind).toBe("speed");
    expect(recs[0].subtest).toBe("calcul");
    expect(recs[0].skillId).toBe("calc-pourcentages-successifs");
    expect(recs[0].includeMethodIntro).toBe(false);
    expect(recs[0].reason).toMatch(/rapidité/i);
    expect(recs[0].reason).toMatch(/105 s/);
  });

  it("Profile 3: Candidat rapide qui répète une erreur en Logique gets a micro-lesson + unseen variant", () => {
    const state: UserState = {
      ...createInitialUserState(),
      attempts: [
        makeAttempt({
          questionId: "TR-LOG-04",
          correct: false,
          selectedIndex: 0,
          trapTag: "logique-intersection-partielle",
          elapsedSeconds: 18,
          timestamp: "2026-11-26T09:10:00Z",
        }),
        makeAttempt({
          questionId: "TR-LOG-05",
          correct: false,
          selectedIndex: 0,
          trapTag: "logique-intersection-partielle",
          elapsedSeconds: 21,
          timestamp: "2026-11-26T09:11:00Z",
        }),
      ],
    };

    const recs = computeRecommendations(state, 5);
    expect(recs[0].trigger).toBe("repeated_trap");
    expect(recs[0].subtest).toBe("logique");
    expect(recs[0].skillId).toBe("log-intersection");
    expect(recs[0].includeMethodIntro).toBe(true);
    expect(recs[0].trapTag).toBe("logique-intersection-partielle");
    // Prioritizes the unseen variant TR-LOG-06 first!
    expect(recs[0].questionIds[0]).toBe("TR-LOG-06");
    expect(recs[0].reason).toMatch(/deux exercices/i);
  });

  it("produces genuinely different top recommendations across all 3 profiles", () => {
    const p1 = computeRecommendations(createInitialUserState(), 10)[0];
    const p2 = computeRecommendations(
      {
        ...createInitialUserState(),
        attempts: [
          makeAttempt({ questionId: "TR-CALC-04", correct: true, elapsedSeconds: 110 }),
          makeAttempt({ questionId: "TR-CALC-05", correct: true, elapsedSeconds: 100 }),
        ],
      },
      10,
    )[0];
    const p3 = computeRecommendations(
      {
        ...createInitialUserState(),
        attempts: [
          makeAttempt({
            questionId: "TR-LOG-04",
            correct: false,
            trapTag: "logique-intersection-partielle",
            elapsedSeconds: 20,
          }),
          makeAttempt({
            questionId: "TR-LOG-05",
            correct: false,
            trapTag: "logique-intersection-partielle",
            elapsedSeconds: 22,
          }),
        ],
      },
      10,
    )[0];

    const signatures = new Set([
      `${p1.trigger}:${p1.skillId}:${p1.sessionKind}`,
      `${p2.trigger}:${p2.skillId}:${p2.sessionKind}`,
      `${p3.trigger}:${p3.skillId}:${p3.sessionKind}`,
    ]);
    expect(signatures.size).toBe(3);
  });

  it("recommends the fragile prerequisite first when blocking on a dependent skill", () => {
    const state: UserState = {
      ...createInitialUserState(),
      attempts: [
        // Fragile prerequisite: calc-base-pourcentage
        makeAttempt({
          questionId: "TR-CALC-01",
          correct: false,
          trapTag: "pourcentage-mauvaise-base",
          timestamp: "2026-11-26T08:00:00Z",
        }),
        // Blocked dependent skill: calc-pourcentages-successifs
        makeAttempt({
          questionId: "TR-CALC-04",
          correct: false,
          trapTag: "pourcentage-addition-variations",
          timestamp: "2026-11-26T08:05:00Z",
        }),
      ],
    };

    const recs = computeRecommendations(state, 5);
    expect(recs[0].trigger).toBe("prerequisite_gap");
    expect(recs[0].skillId).toBe("calc-base-pourcentage");
    expect(recs[0].reason).toMatch(/prérequis/i);
  });

  it("never grants mastery from redoing a seen question or using a hint, and fires breakthrough only on first unseen autonomous success", () => {
    const firstError = makeAttempt({
      questionId: "TR-CALC-04",
      correct: false,
      selectedIndex: 2,
      trapTag: "pourcentage-addition-variations",
      timestamp: "2026-11-26T08:00:00Z",
    });

    // Redoing TR-CALC-04 from memory does NOT trigger breakthrough or mastery
    expect(
      isBreakthroughAttempt(
        [firstError],
        QUESTION_MAP["TR-CALC-04"],
        true,
        false,
        true,
      ),
    ).toBe(false);

    // Solving TR-CALC-05 WITH hint does NOT trigger breakthrough
    expect(
      isBreakthroughAttempt(
        [firstError],
        QUESTION_MAP["TR-CALC-05"],
        true,
        true,
        false,
      ),
    ).toBe(false);

    // Solving TR-CALC-05 ALONE without hint DOES trigger breakthrough!
    expect(
      isBreakthroughAttempt(
        [firstError],
        QUESTION_MAP["TR-CALC-05"],
        true,
        false,
        false,
      ),
    ).toBe(true);

    // Hint + repeated seen answers do not yield mastery
    const nonMasteredAttempts: AttemptRecord[] = [
      makeAttempt({
        questionId: "TR-CALC-04",
        correct: true,
        usedHint: true,
        seenBefore: false,
        timestamp: "2026-11-26T08:00:00Z",
      }),
      makeAttempt({
        questionId: "TR-CALC-04",
        correct: true,
        usedHint: false,
        seenBefore: true,
        timestamp: "2026-11-26T08:05:00Z",
      }),
    ];
    const m = computeSkillMetrics("calc-pourcentages-successifs", nonMasteredAttempts);
    expect(m.status).not.toBe("mastered");
    expect(m.autonomousUnseenCorrect).toBe(0);
  });

  it("spaces out mastered skills and frees the primary slot for other priorities", () => {
    const nowMs = new Date("2026-11-26T12:00:00Z").getTime();
    const state: UserState = {
      ...createInitialUserState(),
      attempts: [
        makeAttempt({
          questionId: "TR-CALC-01",
          correct: true,
          elapsedSeconds: 30,
          timestamp: "2026-11-26T11:00:00Z",
        }),
        makeAttempt({
          questionId: "TR-CALC-02",
          correct: true,
          elapsedSeconds: 35,
          timestamp: "2026-11-26T11:02:00Z",
        }),
      ],
    };

    const m = computeSkillMetrics("calc-base-pourcentage", state.attempts, nowMs);
    expect(m.status).toBe("mastered");
    expect(m.isDueForReview).toBe(false);

    const recs = computeRecommendations(state, 10, nowMs);
    expect(recs[0].skillId).not.toBe("calc-base-pourcentage");
    expect(recs.some((r) => r.slot === "review" && r.skillId === "calc-base-pourcentage")).toBe(
      true,
    );
  });

  it("provides at least one unseen variant after a single error for all 18 skills, and never promises an unseen variant when all skill variants are exhausted", () => {
    for (const skill of SKILLS) {
      const qs = TRAINING_BY_SKILL[skill.id];
      expect(qs.length).toBeGreaterThanOrEqual(3);

      // 1 error on first question → recommendation offers unseen variant(s) on this exact skill
      const afterOneErr: UserState = {
        ...createInitialUserState(),
        attempts: [
          makeAttempt({
            questionId: qs[0].id,
            correct: false,
            elapsedSeconds: 45,
          }),
        ],
      };
      const rec1 = computeRecommendations(afterOneErr, 5).find(
        (r) => r.skillId === skill.id,
      );
      expect(rec1).toBeDefined();
      expect(rec1!.variantsExhausted).toBe(false);
      expect(rec1!.unseenSkillCount).toBe(qs.length - 1);
      expect(
        rec1!.questionIds.some((id) => qs.some((q) => q.id === id) && id !== qs[0].id),
      ).toBe(true);

      // Exhaust ALL training questions of this skill with last one wrong
      const exhaustedState: UserState = {
        ...createInitialUserState(),
        attempts: qs.map((q, idx) =>
          makeAttempt({
            questionId: q.id,
            correct: idx < qs.length - 1,
            usedHint: idx < qs.length - 1,
            elapsedSeconds: 40,
            timestamp: new Date(Date.UTC(2026, 10, 26, 10, idx)).toISOString(),
          }),
        ),
      };
      const recExhausted = computeRecommendations(exhaustedState, 5).find(
        (r) => r.skillId === skill.id,
      );
      if (recExhausted) {
        expect(recExhausted.variantsExhausted).toBe(true);
        expect(recExhausted.unseenSkillCount).toBe(0);
        // Must NEVER falsely promise an unseen training variant when 0 remain
        expect(recExhausted.reason).not.toMatch(
          /un exercice inédit|un nouveau problème|une variante neuve|une nouvelle question inédite/i,
        );
        // Must actually include target skill's missed item for targeted revision
        expect(recExhausted.questionIds).toContain(qs[qs.length - 1].id);
      }
    }
  });
});
