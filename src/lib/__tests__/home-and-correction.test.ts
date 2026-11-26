import { describe, expect, it } from "vitest";
import { WORKED_ANNOTATIONS } from "@/data/annotations";
import { PASSAGE_MAP } from "@/data/passages";
import { QUESTION_MAP, TRAINING_QUESTIONS } from "@/data/questions";
import { buildCorrection, extractPassageQuotes, parseAnnotationLine } from "@/lib/annotations";
import { createInitialUserState } from "@/lib/storage";
import { computeTodayPlan } from "@/lib/today";
import { applyTrainingAnswer, sessionPosition, startHomeSessionWithAnswer } from "@/lib/training";
import { fr } from "@/lib/typo";

const NOW = "2026-11-26T10:00:00.000Z";

describe("Accueil — première séance", () => {
  it("la première visite propose l’exercice d’accueil", () => {
    expect(computeTodayPlan(createInitialUserState()).kind).toBe("first");
  });

  it("enregistre la réponse et le temps une seule fois, même en cas de double validation", () => {
    const start = createInitialUserState();
    const params = { questionId: "TR-CALC-04", selectedIndex: 2, usedHint: false, elapsedSeconds: 12.4 };
    const first = startHomeSessionWithAnswer(start, params, NOW);

    expect(first.next.activeTraining?.questionIds[0]).toBe("TR-CALC-04");
    expect(first.next.attempts).toHaveLength(1);
    expect(first.next.attempts[0]).toMatchObject({
      questionId: "TR-CALC-04",
      selectedIndex: 2,
      correct: false,
      elapsedSeconds: 12,
    });
    expect(first.result.alreadyRecorded).toBe(false);

    const again = startHomeSessionWithAnswer(first.next, params, NOW);
    expect(again.next.attempts).toHaveLength(1);
    expect(again.result.alreadyRecorded).toBe(true);

    const viaSession = applyTrainingAnswer(first.next, { ...params, selectedIndex: 3 }, NOW);
    expect(viaSession.next.attempts).toHaveLength(1);
  });

  it("ignore une question qui n’appartient pas à la séance", () => {
    const { next } = startHomeSessionWithAnswer(
      createInitialUserState(),
      { questionId: "TR-CALC-04", selectedIndex: 1, usedHint: false, elapsedSeconds: 8 },
      NOW,
    );
    const stranger = TRAINING_QUESTIONS.find((q) => !next.activeTraining!.questionIds.includes(q.id))!;
    const r = applyTrainingAnswer(next, { questionId: stranger.id, selectedIndex: 0, usedHint: false, elapsedSeconds: 5 }, NOW);
    expect(r.next.attempts).toHaveLength(1);
  });

  it("après avoir quitté, l’accueil propose de reprendre à la vraie position", () => {
    const { next } = startHomeSessionWithAnswer(
      createInitialUserState(),
      { questionId: "TR-CALC-04", selectedIndex: 2, usedHint: false, elapsedSeconds: 9 },
      NOW,
    );
    const plan = computeTodayPlan(next);
    expect(plan.kind).toBe("resume-training");
    if (plan.kind !== "resume-training") return;
    expect(plan.title).toBe("Les pourcentages successifs");
    expect(plan.position.next).toBe(2);
    expect(plan.position.total).toBe(next.activeTraining!.questionIds.length);
    expect(sessionPosition(next.activeTraining!).answered).toBe(1);
  });

  it("au retour, une seule recommandation issue du moteur", () => {
    const { next } = startHomeSessionWithAnswer(
      createInitialUserState(),
      { questionId: "TR-CALC-04", selectedIndex: 2, usedHint: false, elapsedSeconds: 9 },
      NOW,
    );
    const plan = computeTodayPlan({ ...next, activeTraining: null }, Date.parse(NOW));
    expect(plan.kind).toBe("recommendation");
    if (plan.kind !== "recommendation") return;
    expect(["À travailler aujourd’hui", "Point de départ conseillé"]).toContain(plan.heading);
    expect(plan.title.length).toBeGreaterThan(0);
    expect(plan.observation.length).toBeGreaterThan(0);
  });
});

describe("Correction annotée", () => {
  it("80 € → 100 € → 80 € : opérations au-dessus des flèches et base soulignée", () => {
    const ann = WORKED_ANNOTATIONS["TR-CALC-04"];
    const segments = parseAnnotationLine(ann.line);
    expect(segments.map((s) => s.text).join("")).toBe("80 € → 100 € → 80 €");
    expect(segments.filter((s) => s.base).map((s) => s.text)).toEqual(["100 €"]);
    expect(ann.arrowLabels).toEqual(["+25 %", "−20 %"]);
  });

  it("84 € : une seule phrase sur la base des 20 %", () => {
    const q = QUESTION_MAP["TR-CALC-04"];
    expect(q.choices[2]).toMatch(/84/);
    expect(buildCorrection(q, 2).lead).toBe(
      "Les 20 % s’appliquent aux 100 €, pas aux 80 € de départ.",
    );
  });

  it("chaque annotation calculée est cohérente avec la bonne réponse", () => {
    for (const [id, a] of Object.entries(WORKED_ANNOTATIONS)) {
      const q = QUESTION_MAP[id];
      expect(q, id).toBeDefined();
      // La bonne réponse figure dans le calcul annoté (résultat final, ou base vérifiée)
      const numbersIn = (s: string) =>
        (s.replace(/(\d) (?=\d{3}\b)/g, "$1").match(/\d+(?:,\d+)?/g) ?? []).map((n) => n.replace(",", "."));
      const line = parseAnnotationLine(a.line).map((s) => s.text).join("");
      const answer = numbersIn(q.choices[q.correctIndex]);
      expect(answer.length, id).toBeGreaterThan(0);
      expect(numbersIn(line), id).toContain(answer[0]);
      for (const idx of Object.keys(a.trapNotes ?? {})) {
        expect(Number(idx), id).not.toBe(q.correctIndex);
      }
    }
  });

  it("les passages soulignés existent mot pour mot dans le texte", () => {
    const withPassage = TRAINING_QUESTIONS.filter((q) => q.passageId);
    let total = 0;
    for (const q of withPassage) {
      const passage = PASSAGE_MAP[q.passageId!];
      const full = passage.paragraphs.join(" ").replace(/\s+/g, " ").replace(/'/g, "’");
      for (const quote of extractPassageQuotes(q)) {
        total += 1;
        expect(full, q.id).toContain(quote.replace(/'/g, "’"));
      }
    }
    expect(total).toBeGreaterThan(0);
  });
});

describe("Typographie française", () => {
  it("insère les espaces insécables utiles", () => {
    expect(fr("80 € puis 20 % ?")).toBe("80 € puis 20 % ?");
    expect(fr("12 000 €")).toBe("12 000 €");
  });
});
