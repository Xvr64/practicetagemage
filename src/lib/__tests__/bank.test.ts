import { describe, expect, it } from "vitest";
import { METHOD_MAP } from "@/data/methods";
import {
  CONDITIONS_MINIMALES_CHOICES,
  OFFICIAL_SUBTESTS,
} from "@/data/official-format";
import { PASSAGE_MAP } from "@/data/passages";
import {
  ALL_QUESTIONS,
  DIAGNOSTIC_QUESTIONS,
  EXAM_QUESTIONS,
  QUESTION_MAP,
  TRAINING_QUESTIONS,
} from "@/data/questions";
import { SKILL_MAP, SKILLS } from "@/data/skills";

describe("Question bank integrity & mathematical verification", () => {
  it("contains 90 exam-only questions and at least 600 distinct training questions (100+ per subtest, 12 diagnostic)", () => {
    expect(EXAM_QUESTIONS).toHaveLength(90);
    expect(TRAINING_QUESTIONS.length).toBeGreaterThanOrEqual(600);
    expect(DIAGNOSTIC_QUESTIONS).toHaveLength(12);
    expect(ALL_QUESTIONS).toHaveLength(EXAM_QUESTIONS.length + TRAINING_QUESTIONS.length);

    for (const sub of OFFICIAL_SUBTESTS) {
      expect(EXAM_QUESTIONS.filter((q) => q.subtest === sub.id)).toHaveLength(15);
      expect(TRAINING_QUESTIONS.filter((q) => q.subtest === sub.id).length).toBeGreaterThanOrEqual(100);
      expect(DIAGNOSTIC_QUESTIONS.filter((q) => q.subtest === sub.id)).toHaveLength(2);
    }
  });

  it("enforces unique IDs and strict pool separation between training and exam", () => {
    const allIds = ALL_QUESTIONS.map((q) => q.id);
    expect(new Set(allIds).size).toBe(ALL_QUESTIONS.length);

    const trainingSet = new Set(TRAINING_QUESTIONS.map((q) => q.id));
    for (const ex of EXAM_QUESTIONS) {
      expect(trainingSet.has(ex.id)).toBe(false);
    }

    for (const q of ALL_QUESTIONS) {
      if (q.passageId) {
        expect(PASSAGE_MAP[q.passageId]?.pool).toBe(q.pool);
      }
    }
  });

  it("ensures every question has 5 distinct choices, valid single solution, corrections and valid traps", () => {
    for (const q of ALL_QUESTIONS) {
      expect(q.choices).toHaveLength(5);
      expect(new Set(q.choices).size).toBe(5);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThanOrEqual(4);
      expect(q.explanation.trim().length).toBeGreaterThan(10);
      expect(q.shortMethod.trim().length).toBeGreaterThan(5);
      expect(SKILL_MAP[q.skillId]?.subtest).toBe(q.subtest);

      if (q.traps) {
        for (const trap of q.traps) {
          expect(trap.choiceIndex).not.toBe(q.correctIndex);
          expect(trap.explanation.trim().length).toBeGreaterThan(10);
        }
      }

      if (q.subtest === "conditions") {
        expect(q.statements).toHaveLength(2);
        expect(q.choices).toEqual(CONDITIONS_MINIMALES_CHOICES);
      }

      if (q.visual) {
        expect(q.choiceVisuals).toHaveLength(5);
        const uniqueTiles = new Set(
          q.choiceVisuals!.map((t) => JSON.stringify({ ...t, ariaLabel: "" })),
        );
        expect(uniqueTiles.size).toBe(5);
      }
    }

    for (const skill of SKILLS) {
      expect(METHOD_MAP[skill.id]).toBeDefined();
    }
  });

  it("implements the mandatory 80 € (+25% / -20%) reference question verbatim with trap on 84 €", () => {
    const q = QUESTION_MAP["TR-CALC-04"];
    expect(q).toBeDefined();
    expect(q.pool).toBe("training");
    expect(q.prompt).toContain("80 €");
    expect(q.prompt).toContain("25 %");
    expect(q.prompt).toContain("20 %");
    expect(q.choices).toEqual(["76 €", "80 €", "84 €", "96 €", "100 €"]);
    expect(q.choices[q.correctIndex]).toBe("80 €");
    expect(q.explanation).toContain("80 × 1,25 = 100");
    expect(q.traps?.find((t) => t.choiceIndex === 2)?.tag).toBe(
      "pourcentage-addition-variations",
    );

    // Also verifies non-canceling variants exist in the same skill
    const variants = TRAINING_QUESTIONS.filter(
      (item) => item.skillId === "calc-pourcentages-successifs" && item.id !== "TR-CALC-04",
    );
    expect(variants.length).toBeGreaterThanOrEqual(3);
  });

  it("verifies arithmetic exactness on key Calcul problems", () => {
    expect(80 * 1.25 * 0.8).toBe(80);
    expect(150 * 1.2 * 0.9).toBe(162);
    expect(200 * 0.9 * 1.2).toBe(216);
    expect(600 * 1.1 * 1.1).toBeCloseTo(726, 6);
    expect(5000 * 1.1 * 1.1).toBeCloseTo(6050, 6);
    expect(1.2 * 0.85).toBeCloseTo(1.02, 6);
    expect(1 / (1 / 3 + 1 / 6)).toBe(2);
    expect(QUESTION_MAP["TR-CALC-05"].choices[QUESTION_MAP["TR-CALC-05"].correctIndex]).toBe("162 €");
    expect(QUESTION_MAP["TR-CALC-06"].choices[QUESTION_MAP["TR-CALC-06"].correctIndex]).toBe("216 €");
    expect(QUESTION_MAP["TR-CALC-07"].choices[QUESTION_MAP["TR-CALC-07"].correctIndex]).toBe("726 €");
  });
});
