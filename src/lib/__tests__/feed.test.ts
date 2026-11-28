import { describe, expect, it } from "vitest";
import {
  EXAM_QUESTIONS,
  QUESTION_MAP,
  TRAINING_BY_SUBTEST,
  TRAINING_QUESTIONS,
} from "@/data/questions";
import { extractPassageQuotes } from "@/lib/annotations";
import { computeErrorNotebook } from "@/lib/errors";
import {
  advanceFreeFeedState,
  applyFreeAnswer,
  DEFAULT_ENTRY_QUESTION_ID,
  exerciseLengthCategory,
  RETRY_DELAY_STEPS,
  selectNextFeedQuestion,
} from "@/lib/feed";
import { TouchGestureController, WheelGestureController } from "@/lib/gesture";
import { computeAllSkillMetrics } from "@/lib/metrics";
import { createInitialUserState } from "@/lib/storage";
import type { UserState } from "@/types/domain";

const EXAM_IDS = new Set(EXAM_QUESTIONS.map((q) => q.id));
const NOW = "2026-11-26T12:00:00.000Z";

describe("Fil libre — sélection, personnalisation et neutralité", () => {
  it("démarre immédiatement sur un exercice court inédit (80 € +25 % / −20 %) et ne fuit jamais la banque d’examen", () => {
    let state = createInitialUserState();
    const first = selectNextFeedQuestion(state, { sessionCardIndex: 0 });
    expect(first.question?.id).toBe(DEFAULT_ENTRY_QUESTION_ID);
    expect(first.question?.pool).toBe("training");
    expect(exerciseLengthCategory(first.question!)).toBe("short");
    expect(first.exhaustedUnseen).toBe(false);

    // Enchaîne 15 questions et vérifie la variété + l’isolation stricte de la banque d’examen
    const seenIds: string[] = [];
    const subtests: string[] = [];
    let current = first.question!;
    for (let step = 0; step < 15; step++) {
      expect(EXAM_IDS.has(current.id)).toBe(false);
      seenIds.push(current.id);
      subtests.push(current.subtest);
      const ans = applyFreeAnswer(
        state,
        {
          questionId: current.id,
          selectedIndex: current.correctIndex,
          usedHint: false,
          elapsedSeconds: 25,
          attemptKey: `k-${step}-${current.id}`,
        },
        new Date(Date.parse(NOW) + step * 30_000).toISOString(),
      );
      state = advanceFreeFeedState(ans.next, current);
      const next = selectNextFeedQuestion(state, {
        currentQuestionId: current.id,
        sessionCardIndex: step + 1,
      });
      expect(next.question).not.toBeNull();
      // Ne répète pas la même compétence deux fois d’affilée en mode « Pour moi »
      expect(next.question!.skillId).not.toBe(current.skillId);
      current = next.question!;
    }
    expect(new Set(seenIds).size).toBe(15);
    expect(new Set(subtests).size).toBeGreaterThanOrEqual(4);
  });

  it("sauvegarde chaque réponse une seule fois (idempotence par attemptKey)", () => {
    const start = createInitialUserState();
    const params = {
      questionId: "TR-CALC-04",
      selectedIndex: 1,
      usedHint: false,
      elapsedSeconds: 14,
      attemptKey: "card-0-TR-CALC-04",
    };

    const first = applyFreeAnswer(start, params, NOW);
    expect(first.next.attempts).toHaveLength(1);
    expect(first.result.correct).toBe(true);
    expect(first.result.alreadyRecorded).toBe(false);
    expect(first.next.attempts[0].sessionKind).toBe("free");

    const dup = applyFreeAnswer(first.next, params, NOW);
    expect(dup.next.attempts).toHaveLength(1);
    expect(dup.result.alreadyRecorded).toBe(true);
  });

  it("laisse une question passée totalement neutre dans les statistiques et le carnet d’erreurs", () => {
    let state = createInitialUserState();
    const skipped: string[] = [];
    let current = selectNextFeedQuestion(state, { sessionCardIndex: 0 }).question!;

    for (let i = 0; i < 4; i++) {
      skipped.push(current.id);
      state = advanceFreeFeedState(state, current);
      const next = selectNextFeedQuestion(state, {
        currentQuestionId: current.id,
        skippedIds: skipped,
        sessionCardIndex: i + 1,
      });
      expect(next.question).not.toBeNull();
      expect(next.question!.id).not.toBe(current.id);
      current = next.question!;
    }

    expect(state.attempts).toHaveLength(0);
    expect(computeErrorNotebook(state)).toHaveLength(0);
    const allMetrics = computeAllSkillMetrics(state.attempts);
    for (const m of Object.values(allMetrics)) {
      expect(m.totalAttempts).toBe(0);
      expect(m.wrongCount).toBe(0);
    }
  });

  it("repropose un exercice différent sur une méthode ratée quelques questions plus tard", () => {
    let state = createInitialUserState();
    const missedQ = QUESTION_MAP["TR-CALC-04"];
    // Réponse fausse (84 €) sur calc-pourcentages-successifs
    const wrong = applyFreeAnswer(
      state,
      {
        questionId: missedQ.id,
        selectedIndex: 2,
        usedHint: false,
        elapsedSeconds: 18,
        attemptKey: "fail-0",
      },
      NOW,
    );
    expect(wrong.result.correct).toBe(false);
    state = advanceFreeFeedState(wrong.next, missedQ);

    let reappearedWithDifferentQuestion: string | null = null;
    let currentId = missedQ.id;

    for (let step = 1; step <= RETRY_DELAY_STEPS + 2; step++) {
      const sel = selectNextFeedQuestion(state, {
        currentQuestionId: currentId,
        sessionCardIndex: step,
      });
      const q = sel.question!;
      if (q.skillId === missedQ.skillId) {
        expect(q.id).not.toBe(missedQ.id);
        reappearedWithDifferentQuestion = q.id;
        // La réussite autonome sur cet exercice différent déclenche le déclic
        const retryAns = applyFreeAnswer(
          state,
          {
            questionId: q.id,
            selectedIndex: q.correctIndex,
            usedHint: false,
            elapsedSeconds: 20,
            attemptKey: `retry-${step}`,
          },
          new Date(Date.parse(NOW) + step * 30_000).toISOString(),
        );
        expect(retryAns.result.isBreakthrough).toBe(true);
        state = advanceFreeFeedState(retryAns.next, q, sel.triggeredRetrySkillId);
        break;
      }
      state = advanceFreeFeedState(state, q);
      currentId = q.id;
    }

    expect(reappearedWithDifferentQuestion).not.toBeNull();
    expect(
      state.freeFeed?.retryQueue.some((r) => r.skillId === missedQ.skillId),
    ).toBe(false);
  });

  it("propose clairement de revoir des exercices déjà rencontrés quand les inédits d’une matière sont épuisés", () => {
    let state: UserState = createInitialUserState();
    const calcPool = TRAINING_BY_SUBTEST.calcul;
    calcPool.forEach((q, idx) => {
      state = applyFreeAnswer(
        state,
        {
          questionId: q.id,
          selectedIndex: idx === 0 ? (q.correctIndex + 1) % 5 : q.correctIndex,
          usedHint: false,
          elapsedSeconds: 20,
          attemptKey: `all-calc-${idx}`,
        },
        new Date(Date.parse(NOW) + idx * 10_000).toISOString(),
      ).next;
    });

    const exhausted = selectNextFeedQuestion(state, {
      filter: { kind: "subtest", subtest: "calcul" },
      includeSeen: false,
    });
    expect(exhausted.exhaustedUnseen).toBe(true);
    expect(exhausted.question).toBeNull();
    expect(exhausted.unseenRemaining).toBe(0);

    // En mode révision, privilégie la question manquée sans jamais toucher à l’examen
    const review = selectNextFeedQuestion(state, {
      filter: { kind: "subtest", subtest: "calcul" },
      includeSeen: true,
    });
    expect(review.exhaustedUnseen).toBe(false);
    expect(review.isReview).toBe(true);
    expect(review.question?.id).toBe(calcPool[0].id);
    expect(EXAM_IDS.has(review.question!.id)).toBe(false);
  });

  it("extrait au moins une citation exacte pour chaque question de compréhension d’entraînement (y compris guillemets imbriqués)", () => {
    const compTraining = TRAINING_QUESTIONS.filter((q) => q.subtest === "comprehension");
    expect(compTraining.length).toBeGreaterThanOrEqual(100);
    for (const q of compTraining) {
      const quotes = extractPassageQuotes(q);
      expect(quotes.length, q.id).toBeGreaterThan(0);
    }
  });

  it("simule 20 tirages successifs dans chaque matière sur un profil neuf sans répétition ni série monotone", () => {
    const subtests = [
      "comprehension",
      "calcul",
      "raisonnement",
      "conditions",
      "expression",
      "logique",
    ] as const;

    for (const subtest of subtests) {
      expect(TRAINING_BY_SUBTEST[subtest].length).toBeGreaterThanOrEqual(100);
      let state = createInitialUserState();
      const drawnIds: string[] = [];
      const families: string[] = [];
      const passages: string[] = [];
      let currentId: string | null = null;

      for (let step = 0; step < 20; step++) {
        const sel = selectNextFeedQuestion(state, {
          filter: { kind: "subtest", subtest },
          currentQuestionId: currentId,
          sessionCardIndex: step,
        });
        expect(sel.question, `${subtest} step ${step}`).not.toBeNull();
        const q = sel.question!;
        expect(q.subtest).toBe(subtest);
        expect(q.pool).toBe("training");
        expect(EXAM_IDS.has(q.id)).toBe(false);
        drawnIds.push(q.id);
        if (q.family) families.push(q.family);
        if (q.passageId) passages.push(q.passageId);

        const ans = applyFreeAnswer(
          state,
          {
            questionId: q.id,
            selectedIndex: q.correctIndex,
            usedHint: false,
            elapsedSeconds: 30,
            attemptKey: `sim-${subtest}-${step}-${q.id}`,
          },
          new Date(Date.parse(NOW) + step * 30_000).toISOString(),
        );
        state = advanceFreeFeedState(ans.next, q, sel.triggeredRetrySkillId);
        currentId = q.id;
      }

      // Aucune répétition exacte sur 20 tirages
      expect(new Set(drawnIds).size, `${subtest} unique IDs`).toBe(20);
      // Au moins 5 familles distinctes représentées sur 20 tirages
      expect(new Set(families).size, `${subtest} family diversity`).toBeGreaterThanOrEqual(5);
      // Aucune famille répétée deux fois d’affilée
      for (let i = 1; i < families.length; i++) {
        expect(families[i], `${subtest} consecutive family at ${i}`).not.toBe(families[i - 1]);
      }
      // En compréhension, jamais deux questions sur le même texte d’affilée
      if (subtest === "comprehension") {
        for (let i = 1; i < passages.length; i++) {
          expect(passages[i], `comprehension consecutive passage at ${i}`).not.toBe(passages[i - 1]);
        }
      }
    }
  });
});

describe("Moteur de gestes — inertie trackpad, lecture longue et glissement mobile", () => {
  it("absorbe l’inertie d’un seul coup de trackpad (40 événements) pour n’avancer que d’un seul exercice", () => {
    const ctrl = new WheelGestureController();
    const deltas = [
      22, 48, 56, 52, 46, 40, 34, 29, 24, 20,
      17, 14, 12, 10, 8, 7, 6, 5, 4, 4,
      3, 3, 2, 2, 2, 1, 1, 1, 1, 1,
      1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
    ];

    let advances = 0;
    let t = 1000;
    for (const dy of deltas) {
      const out = ctrl.processWheel({
        deltaY: dy,
        deltaX: 0,
        deltaMode: 0,
        nowMs: t,
        atBottom: true,
        canScrollDown: false,
      });
      if (out.action === "advance") advances += 1;
      t += 16;
    }
    expect(advances).toBe(1);

    // L’inertie résiduelle après un saut doit aussi être absorbée même si la nouvelle carte est défilable
    const nextCardInertia = ctrl.processWheel({
      deltaY: 30,
      deltaX: 0,
      deltaMode: 0,
      nowMs: t + 16,
      atBottom: false,
      canScrollDown: true,
    });
    expect(nextCardInertia.action).toBe("none");
    expect(nextCardInertia.preventDefault).toBe(true);

    // Après une pause franche (> 520 ms), un nouveau geste avance exactement d’un exercice
    t += 650;
    const second = ctrl.processWheel({
      deltaY: 110,
      deltaX: 0,
      deltaMode: 0,
      nowMs: t,
      atBottom: true,
      canScrollDown: false,
    });
    expect(second.action).toBe("advance");
  });

  it("laisse lire jusqu’en bas d’un long passage sans changer d’exercice à l’arrivée en bas", () => {
    const ctrl = new WheelGestureController();
    let t = 1000;

    // Descente dans un long texte (pas encore en bas)
    for (let i = 0; i < 6; i++) {
      const out = ctrl.processWheel({
        deltaY: 50,
        deltaX: 0,
        deltaMode: 0,
        nowMs: t,
        atBottom: false,
        canScrollDown: true,
      });
      expect(out.action).toBe("none");
      expect(out.preventDefault).toBe(false);
      t += 16;
    }

    // Arrive en bas pendant le même geste : ne doit PAS avancer !
    for (let i = 0; i < 5; i++) {
      const out = ctrl.processWheel({
        deltaY: 45,
        deltaX: 0,
        deltaMode: 0,
        nowMs: t,
        atBottom: true,
        canScrollDown: true,
      });
      expect(out.action).toBe("none");
      t += 16;
    }

    // L’utilisateur finit sa lecture puis fait un nouveau geste volontaire
    t += 400;
    const deliberate = ctrl.processWheel({
      deltaY: 100,
      deltaX: 0,
      deltaMode: 0,
      nowMs: t,
      atBottom: true,
      canScrollDown: true,
    });
    expect(deliberate.action).toBe("advance");
  });

  it("sur mobile, empêche un glissement démarré sur une réponse de la valider accidentellement", () => {
    const ctrl = new TouchGestureController();
    ctrl.onStart({ x: 180, y: 420, nowMs: 1000, atBottom: true });

    const m1 = ctrl.onMove({ x: 180, y: 390, nowMs: 1040, touchCount: 1 });
    expect(m1.suppressClick).toBe(true);
    expect(m1.pullOffset).toBeGreaterThan(0);

    const m2 = ctrl.onMove({ x: 180, y: 320, nowMs: 1120, touchCount: 1 });
    expect(m2.readyToAdvance).toBe(true);
    expect(m2.suppressClick).toBe(true);

    const end = ctrl.onEnd({ nowMs: 1150 });
    expect(end.action).toBe("advance");
    expect(end.suppressClick).toBe(true);
  });

  it("sur mobile, un glissement commencé avant le bas du texte fait défiler sans changer d’exercice", () => {
    const ctrl = new TouchGestureController();
    ctrl.onStart({ x: 180, y: 600, nowMs: 2000, atBottom: false });
    const move = ctrl.onMove({ x: 180, y: 200, nowMs: 2150, touchCount: 1 });
    expect(move.preventDefault).toBe(false);
    expect(move.pullOffset).toBe(0);
    expect(move.suppressClick).toBe(true);

    const end = ctrl.onEnd({ nowMs: 2200 });
    expect(end.action).toBe("none");
    expect(end.suppressClick).toBe(true);
  });

  it("sur mobile, un toucher bref sur une réponse n’est pas bloqué", () => {
    const ctrl = new TouchGestureController();
    ctrl.onStart({ x: 160, y: 420, nowMs: 3000, atBottom: true });
    const move = ctrl.onMove({ x: 161, y: 418, nowMs: 3030, touchCount: 1 });
    expect(move.suppressClick).toBe(false);
    const end = ctrl.onEnd({ nowMs: 3060 });
    expect(end.action).toBe("none");
    expect(end.suppressClick).toBe(false);
  });
});
