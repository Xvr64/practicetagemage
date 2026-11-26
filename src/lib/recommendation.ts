import { OFFICIAL_SUBTESTS, SUBTEST_MAP } from "@/data/official-format";
import {
  DIAGNOSTIC_QUESTIONS,
  TRAINING_BY_SKILL,
  TRAINING_BY_SUBTEST,
  TRAINING_QUESTIONS,
} from "@/data/questions";
import {
  DEFAULT_STARTER_ORDER,
  DEFAULT_STARTER_STAGES,
  SKILL_MAP,
  SKILLS,
} from "@/data/skills";
import { computeAllSkillMetrics, computeSubtestMetrics } from "@/lib/metrics";
import type {
  ActiveTrainingSession,
  AttemptRecord,
  DurationBudget,
  PriorityRecommendation,
  SessionKind,
  SkillMetrics,
  UserState,
} from "@/types/domain";

function questionCountForBudget(
  budget: DurationBudget,
  kind: SessionKind,
): number {
  if (kind === "speed") {
    return budget === 5 ? 4 : budget === 10 ? 7 : 11;
  }
  if (budget === 5) return 3;
  if (budget === 10) return 6;
  return 10;
}

function durationLabelForBudget(
  budget: DurationBudget,
  includeIntro: boolean,
  kind: SessionKind,
): number {
  if (kind === "speed") return budget;
  if (budget === 5 && includeIntro) return 6;
  return budget;
}

/**
 * Selects training-only questions for a target skill while respecting:
 * - STRICT exclusion of exam-pool questions
 * - Priority to UNSEEN questions on the target skill
 * - Then unseen questions from the same subtest or complementary verbal/exploration skills
 * - Never returns duplicates
 */
export function selectTrainingQuestions(
  targetSkillId: string,
  budget: DurationBudget,
  kind: SessionKind,
  attempts: AttemptRecord[],
  preferredFirstId?: string,
): string[] {
  const count = questionCountForBudget(budget, kind);
  const seenIds = new Set(attempts.map((a) => a.questionId));
  const wrongIds = new Set(
    attempts.filter((a) => !a.correct).map((a) => a.questionId),
  );
  const targetSkill = SKILL_MAP[targetSkillId];
  const chosen: string[] = [];
  const used = new Set<string>();

  const pushUnique = (id: string) => {
    if (chosen.length >= count || used.has(id)) return;
    used.add(id);
    chosen.push(id);
  };

  if (preferredFirstId && !seenIds.has(preferredFirstId)) {
    pushUnique(preferredFirstId);
  }

  const skillPool = TRAINING_BY_SKILL[targetSkillId] ?? [];
  const unseenOnSkill = skillPool.filter((q) => !seenIds.has(q.id));

  // 1. Unseen questions on the exact target skill
  for (const q of unseenOnSkill) {
    pushUnique(q.id);
  }

  // 1b. If all training questions of this exact target skill have been seen and the user
  //     explicitly targets/revises this skill, include its missed/existing items FIRST
  //     instead of silently serving only unrelated skills.
  if (unseenOnSkill.length === 0 && kind !== "exploration") {
    for (const q of skillPool) {
      if (wrongIds.has(q.id)) pushUnique(q.id);
    }
    for (const q of skillPool) {
      pushUnique(q.id);
    }
  }

  // 2. Same subtest unseen questions
  const subtestPool = TRAINING_BY_SUBTEST[targetSkill.subtest] ?? [];
  for (const q of subtestPool) {
    if (!seenIds.has(q.id)) pushUnique(q.id);
  }

  // 3. For 10 or 20 min sessions, mix in verbal/exploration unseen questions so sessions stay balanced
  if (chosen.length < count) {
    const verbalUnseen = [
      ...TRAINING_BY_SUBTEST.comprehension,
      ...TRAINING_BY_SUBTEST.expression,
    ].filter((q) => !seenIds.has(q.id));
    for (const q of verbalUnseen) {
      if (chosen.length >= count) break;
      pushUnique(q.id);
    }
  }

  // 4. Other unseen training questions across remaining subtests
  if (chosen.length < count) {
    for (const q of TRAINING_QUESTIONS) {
      if (!seenIds.has(q.id)) pushUnique(q.id);
    }
  }

  // 5. Fallback if user has already seen almost all training questions:
  //    revisit target skill questions (prioritizing previously missed ones), then rest of subtest
  if (chosen.length < count) {
    for (const q of skillPool) {
      if (wrongIds.has(q.id)) pushUnique(q.id);
    }
    for (const q of skillPool) {
      pushUnique(q.id);
    }
    for (const q of subtestPool) {
      pushUnique(q.id);
    }
    for (const q of TRAINING_QUESTIONS) {
      pushUnique(q.id);
    }
  }

  return chosen;
}

interface Candidate {
  score: number;
  skillId: string;
  trigger: PriorityRecommendation["trigger"];
  sessionKind: SessionKind;
  includeMethodIntro: boolean;
  reason: string;
  trapTag?: PriorityRecommendation["trapTag"];
  preferredSlot?: "now" | "next" | "review";
}

function buildStarterRecommendations(
  starterOrder: Array<1 | 2 | 3 | 4 | 5>,
  budget: DurationBudget,
  attempts: AttemptRecord[],
): PriorityRecommendation[] {
  const order =
    starterOrder.length === 5 ? starterOrder : DEFAULT_STARTER_ORDER;
  const stageMap = new Map(DEFAULT_STARTER_STAGES.map((s) => [s.stage, s]));

  const firstStage = stageMap.get(order[0]) ?? DEFAULT_STARTER_STAGES[0];
  const secondStage = stageMap.get(order[1]) ?? DEFAULT_STARTER_STAGES[1];
  // Always ensure Compréhension / Expression appears early in starter visibility if not already in 1-2
  const verbalStage = stageMap.get(5) ?? DEFAULT_STARTER_STAGES[4];
  const thirdStage =
    firstStage.stage === 5 || secondStage.stage === 5
      ? (stageMap.get(order[2]) ?? DEFAULT_STARTER_STAGES[2])
      : verbalStage;

  const firstSkill = SKILL_MAP[firstStage.skillIds[0]];
  const secondSkill = SKILL_MAP[secondStage.skillIds[0]];
  const thirdSkill = SKILL_MAP[thirdStage.skillIds[0]];

  return [
    {
      slot: "now",
      slotLabel: "À travailler maintenant",
      skillId: firstSkill.id,
      subtest: firstSkill.subtest,
      skillTitle: firstSkill.title,
      durationMinutes: durationLabelForBudget(budget, true, "targeted"),
      sessionKind: "targeted",
      trigger: "starter_default",
      reason: `Point de départ conseillé : ${firstSkill.actionSummary} Parcours modifiable à tout moment.`,
      includeMethodIntro: true,
      questionIds: selectTrainingQuestions(
        firstSkill.id,
        budget,
        "targeted",
        attempts,
      ),
      unseenSkillCount: (TRAINING_BY_SKILL[firstSkill.id] ?? []).length,
      variantsExhausted: false,
    },
    {
      slot: "next",
      slotLabel: "Ensuite",
      skillId: secondSkill.id,
      subtest: secondSkill.subtest,
      skillTitle: secondSkill.title,
      durationMinutes: budget,
      sessionKind: "targeted",
      trigger: "starter_default",
      reason: `${secondStage.title} : ${secondSkill.actionSummary}`,
      includeMethodIntro: true,
      questionIds: selectTrainingQuestions(
        secondSkill.id,
        budget,
        "targeted",
        attempts,
      ),
      unseenSkillCount: (TRAINING_BY_SKILL[secondSkill.id] ?? []).length,
      variantsExhausted: false,
    },
    {
      slot: "review",
      slotLabel: "À revoir bientôt",
      skillId: thirdSkill.id,
      subtest: thirdSkill.subtest,
      skillTitle: thirdSkill.title,
      durationMinutes: Math.min(budget, 10),
      sessionKind: "exploration",
      trigger: "exploration",
      reason: `Pour équilibrer dès le début : ${thirdSkill.actionSummary}`,
      includeMethodIntro: false,
      questionIds: selectTrainingQuestions(
        thirdSkill.id,
        budget === 20 ? 10 : 5,
        "exploration",
        attempts,
      ),
      unseenSkillCount: (TRAINING_BY_SKILL[thirdSkill.id] ?? []).length,
      variantsExhausted: false,
    },
  ];
}

function buildTrapReason(
  metrics: SkillMetrics,
  unseenCount: number,
  totalInSkill: number,
): string {
  const trap = metrics.repeatedTrap!;
  const countWord =
    trap.distinctQuestionCount === 2
      ? "deux exercices"
      : `${trap.distinctQuestionCount} exercices`;

  if (unseenCount === 0) {
    return `Sur ${countWord}, le même piège revient (${trap.label}). Toutes les variantes d’entraînement de cette compétence (${totalInSkill}/${totalInSkill}) ont déjà été jouées : on reprend la méthode et tes exercices manqués (ou passe en Examen blanc pour des énoncés inédits).`;
  }

  if (trap.tag === "pourcentage-addition-variations") {
    return `Sur ${countWord}, tu as additionné les variations. On va apprendre à les enchaîner, puis vérifier avec un nouveau problème.`;
  }
  if (trap.tag === "pourcentage-mauvaise-base") {
    return `Sur ${countWord}, tu as appliqué le pourcentage à la mauvaise base. On pose la règle du 100 %, puis tu valides sur un exercice inédit.`;
  }
  if (trap.tag === "conditions-oubli-contre-exemple") {
    return `Sur ${countWord}, un contre-exemple négatif ou limite a manqué. On revoit le réflexe en 2 minutes puis on teste sur un cas neuf.`;
  }
  if (trap.tag === "logique-critere-incomplet") {
    return `Sur ${countWord} de Logique, un critère secondaire t’a échappé. On structure la méthode étape par étape, puis on vérifie avec une série inédite.`;
  }
  if (trap.tag === "logique-intersection-partielle") {
    return `Sur ${countWord} de Logique, une seule des deux séries a été vérifiée. On revoit la méthode d’intersection puis on applique sur un nouvel exercice.`;
  }
  if (trap.tag === "logique-sens-rotation") {
    return `Sur ${countWord} de Logique spatiale, le sens de rotation a été inversé. On revoit le repérage paramètre par paramètre avant un nouvel exercice.`;
  }

  return `Sur ${countWord} différents, le même piège revient (${trap.label}). On revoit la méthode courte puis on vérifie avec un exercice inédit.`;
}

/**
 * Core signature engine: "Quoi apprendre en premier ?"
 * Returns at most 3 concrete, explainable priorities grounded in the user's real history.
 */
export function computeRecommendations(
  state: UserState,
  budget: DurationBudget = state.preferredMinutes,
  nowMs: number = Date.now(),
): PriorityRecommendation[] {
  // Beginner without history → editable starter path
  if (state.attempts.length === 0) {
    return buildStarterRecommendations(state.starterOrder, budget, []);
  }

  const skillMetrics = computeAllSkillMetrics(state.attempts, nowMs);
  const subtestMetrics = computeSubtestMetrics(state.attempts, nowMs);
  const seenQuestionIds = new Set(state.attempts.map((a) => a.questionId));
  const unseenCountForSkill = (skillId: string) =>
    (TRAINING_BY_SKILL[skillId] ?? []).filter((q) => !seenQuestionIds.has(q.id))
      .length;
  const totalCountForSkill = (skillId: string) =>
    (TRAINING_BY_SKILL[skillId] ?? []).length;

  const candidates: Candidate[] = [];
  const seenSkillCandidate = new Set<string>();

  const addCandidate = (c: Candidate) => {
    // Keep highest-priority trigger per skillId
    const existingIdx = candidates.findIndex((x) => x.skillId === c.skillId);
    if (existingIdx >= 0) {
      if (c.score > candidates[existingIdx].score) {
        candidates[existingIdx] = c;
      }
      return;
    }
    seenSkillCandidate.add(c.skillId);
    candidates.push(c);
  };

  // Rule 1: Prerequisite gap (highest priority when blocking on a dependent skill)
  for (const skill of SKILLS) {
    const m = skillMetrics[skill.id];
    const isBlocked =
      m.status === "fragile" &&
      (m.wrongCount >= 2 || (m.wrongCount >= 1 && m.autonomousUnseenCorrect === 0));
    if (!isBlocked || skill.prerequisiteIds.length === 0) continue;

    for (const prereqId of skill.prerequisiteIds) {
      const pm = skillMetrics[prereqId];
      const prereqSkill = SKILL_MAP[prereqId];
      const prereqIsFragile =
        pm.status === "fragile" ||
        (pm.status !== "mastered" && pm.wrongCount >= 1);

      if (prereqIsFragile) {
        const prereqUnseen = unseenCountForSkill(prereqId);
        const prereqTotal = totalCountForSkill(prereqId);
        const prereqDetail =
          pm.wrongCount > 0
            ? `${pm.wrongCount} erreur${pm.wrongCount > 1 ? "s" : ""} relevée${pm.wrongCount > 1 ? "s" : ""}`
            : "non encore validé";
        addCandidate({
          score: 110 + m.wrongCount * 5,
          skillId: prereqId,
          trigger: "prerequisite_gap",
          sessionKind: "targeted",
          includeMethodIntro: true,
          reason:
            prereqUnseen > 0
              ? `Tu bloques sur « ${skill.shortTitle} », et son prérequis « ${prereqSkill.shortTitle} » reste fragile (${prereqDetail}). On sécurise d’abord cette base avant de revenir dessus.`
              : `Tu bloques sur « ${skill.shortTitle} », et son prérequis « ${prereqSkill.shortTitle} » reste fragile (${prereqDetail}). Toutes les variantes d’entraînement de ce prérequis (${prereqTotal}/${prereqTotal}) ont déjà été jouées : on reprend la fiche méthode et les exercices manqués.`,
          preferredSlot: "now",
        });
      }
    }
  }

  // Rule 2: Repeated error pattern across distinct questions → micro-lesson + unseen variant (or honest review if exhausted)
  for (const skill of SKILLS) {
    const m = skillMetrics[skill.id];
    if (m.repeatedTrap) {
      const unseen = unseenCountForSkill(skill.id);
      const total = totalCountForSkill(skill.id);
      addCandidate({
        score: 100 + m.repeatedTrap.distinctQuestionCount * 8,
        skillId: skill.id,
        trigger: "repeated_trap",
        sessionKind: "targeted",
        includeMethodIntro: true,
        reason: buildTrapReason(m, unseen, total),
        trapTag: m.repeatedTrap.tag,
        preferredSlot: "now",
      });
    }
  }

  // Rule 3: Diagnostic errors (honest phrasing: "une piste à vérifier", especially with 2 errors)
  for (const subMeta of OFFICIAL_SUBTESTS) {
    const sm = subtestMetrics[subMeta.id];
    if (sm.diagnosticErrors >= 2 && sm.totalAttempts <= 3) {
      const targetSkill =
        SKILLS.filter((s) => s.subtest === subMeta.id).sort(
          (a, b) =>
            skillMetrics[b.id].diagnosticErrors -
            skillMetrics[a.id].diagnosticErrors,
        )[0] ?? SKILLS.find((s) => s.subtest === subMeta.id)!;

      const unseen = unseenCountForSkill(targetSkill.id);
      addCandidate({
        score: 88,
        skillId: targetSkill.id,
        trigger: "diagnostic_lead",
        sessionKind: "targeted",
        includeMethodIntro: true,
        reason:
          unseen > 0
            ? `Deux erreurs en ${subMeta.shortTitle} pendant le diagnostic donnent une piste à vérifier. On revoit la méthode puis on teste sur des exercices inédits.`
            : `Deux erreurs en ${subMeta.shortTitle} pendant le diagnostic donnent une piste à vérifier. On reprend la méthode et les exercices déjà rencontrés sur cette compétence.`,
        preferredSlot: "now",
      });
    }
  }

  // Rule 4: Fragile skill without repeated trap (e.g., 1+ error not yet validated autonomously on a new item)
  for (const skill of SKILLS) {
    const m = skillMetrics[skill.id];
    if (m.status === "fragile" && !seenSkillCandidate.has(skill.id)) {
      const subName = SUBTEST_MAP[skill.subtest].shortTitle;
      const unseen = unseenCountForSkill(skill.id);
      const total = totalCountForSkill(skill.id);
      const reason =
        unseen === 0
          ? `Tu as parcouru les ${total} variantes d’entraînement de « ${skill.shortTitle} » (${m.wrongCount} erreur${m.wrongCount > 1 ? "s" : ""}). Aucune variante inédite ne reste en entraînement : on reprend la méthode et les exercices manqués (ou passe en Examen blanc pour des énoncés inédits).`
          : m.diagnosticErrors > 0 && m.totalAttempts <= 2
            ? `Une erreur repérée en ${subName} lors du diagnostic : une piste à vérifier avec la méthode puis un nouvel exercice.`
            : m.hintAssistedCorrect > 0 || m.repeatedSeenCorrect > 0
              ? `Tu as réussi avec indice ou sur une question déjà vue : il reste à valider « ${skill.shortTitle} » seul sur un exercice inédit.`
              : `${m.wrongCount} erreur${m.wrongCount > 1 ? "s" : ""} sur « ${skill.shortTitle} » non encore compensée${m.wrongCount > 1 ? "s" : ""} par une réussite autonome sur une variante neuve.`;
      addCandidate({
        score: (unseen === 0 ? 72 : 80) + m.wrongCount * 4,
        skillId: skill.id,
        trigger: "consolidation",
        sessionKind: "targeted",
        includeMethodIntro: true,
        reason,
      });
    }
  }

  // Rule 5: Accurate but slow → Speed Sprint on an already-understood method
  for (const skill of SKILLS) {
    const m = skillMetrics[skill.id];
    if (m.isSlow && m.medianSeconds !== null) {
      const pct = Math.round((m.accuracy ?? 1) * 100);
      const unseen = unseenCountForSkill(skill.id);
      const total = totalCountForSkill(skill.id);
      addCandidate({
        score: 76 + Math.min(20, Math.round((m.medianSeconds - skill.targetSeconds) / 5)),
        skillId: skill.id,
        trigger: "accurate_but_slow",
        sessionKind: "speed",
        includeMethodIntro: false,
        reason:
          unseen > 0
            ? `Tu réponds juste (${pct} % sur ${m.totalAttempts} questions), mais en ${m.medianSeconds} s en médiane (repère : ${skill.targetSeconds} s). Sprint de rapidité sur une méthode déjà comprise.`
            : `Tu réponds juste (${pct} % sur ${m.totalAttempts} questions), mais en ${m.medianSeconds} s en médiane (repère : ${skill.targetSeconds} s). Les ${total} exercices d’entraînement de cette compétence ayant déjà été vus, ce sprint chronométré reprend les automatismes (complété par le même sous-test).`,
      });
    }
  }

  // Rule 6: Exploration for subtests with too few answers (< 2 attempts)
  const stageOrderIndex = (stage: 1 | 2 | 3 | 4 | 5) => {
    const idx = state.starterOrder.indexOf(stage);
    return idx === -1 ? stage : idx;
  };

  for (const subMeta of OFFICIAL_SUBTESTS) {
    const sm = subtestMetrics[subMeta.id];
    if (sm.totalAttempts < 2) {
      const firstSkill = SKILLS.find((s) => s.subtest === subMeta.id)!;
      const priorityOffset = 5 - stageOrderIndex(firstSkill.starterStage);
      addCandidate({
        score: 58 + priorityOffset,
        skillId: firstSkill.id,
        trigger: "exploration",
        sessionKind: "exploration",
        includeMethodIntro: false,
        reason:
          sm.totalAttempts === 0
            ? `Aucune réponse enregistrée en ${subMeta.officialTitle} : une séance courte d’exploration permettra d’ajuster tes priorités.`
            : `Une seule réponse en ${subMeta.officialTitle} : encore trop peu de recul pour conclure, on ajoute quelques questions d’exploration.`,
      });
    }
  }

  // Rule 7: Spaced review for mastered skills (ONLY surface due ones, or earliest upcoming in slot "review")
  const masteredSkills = SKILLS.filter(
    (s) => skillMetrics[s.id].status === "mastered",
  ).sort((a, b) => {
    const aDue = new Date(skillMetrics[a.id].nextReviewDueAt ?? 0).getTime();
    const bDue = new Date(skillMetrics[b.id].nextReviewDueAt ?? 0).getTime();
    return aDue - bDue;
  });

  const dueMastered = masteredSkills.filter(
    (s) => skillMetrics[s.id].isDueForReview,
  );
  if (dueMastered.length > 0) {
    const s = dueMastered[0];
    const m = skillMetrics[s.id];
    addCandidate({
      score: 68,
      skillId: s.id,
      trigger: "spaced_review",
      sessionKind: "review",
      includeMethodIntro: false,
      reason: `Compétence validée (${m.autonomousUnseenCorrect} réussites autonomes) : un rappel espacé de 5 minutes suffit pour ancrer le réflexe.`,
      preferredSlot: "review",
    });
  }

  // Rule 8: In-progress skills (not yet mastered, not fragile, not slow)
  for (const skill of SKILLS) {
    const m = skillMetrics[skill.id];
    if (
      (m.status === "in_progress" || m.status === "unseen") &&
      !seenSkillCandidate.has(skill.id)
    ) {
      const priorityOffset = 5 - stageOrderIndex(skill.starterStage);
      const unseen = unseenCountForSkill(skill.id);
      const total = totalCountForSkill(skill.id);
      const reason =
        m.status === "in_progress"
          ? unseen === 0
            ? `Tu as déjà parcouru les ${total} exercices d’entraînement de « ${skill.shortTitle} » (${m.autonomousUnseenCorrect} réussite${m.autonomousUnseenCorrect > 1 ? "s" : ""} autonome${m.autonomousUnseenCorrect > 1 ? "s" : ""}). Révision libre disponible, ou passe en Examen blanc pour des questions inédites.`
            : m.hintAssistedCorrect > 0 || m.repeatedSeenCorrect > 0
              ? `Réussite obtenue avec indice ou sur une question déjà vue : valide « ${skill.shortTitle} » sans aide sur un exercice neuf.`
              : `Déjà ${m.autonomousUnseenCorrect} bonne réponse autonome : une nouvelle question inédite permettra de confirmer la maîtrise.`
          : `Étape suivante du parcours : ${skill.actionSummary}`;

      addCandidate({
        score:
          (m.status === "in_progress" ? (unseen === 0 ? 22 : 45) : 30) +
          priorityOffset,
        skillId: skill.id,
        trigger: m.status === "in_progress" ? "consolidation" : "exploration",
        sessionKind: m.status === "in_progress" ? "targeted" : "exploration",
        includeMethodIntro: m.totalAttempts === 0,
        reason,
      });
    }
  }

  candidates.sort((a, b) => b.score - a.score);

  const selected: PriorityRecommendation[] = [];
  const usedSkills = new Set<string>();

  const toRec = (
    c: Candidate,
    slot: PriorityRecommendation["slot"],
  ): PriorityRecommendation => {
    const skill = SKILL_MAP[c.skillId];
    const slotLabel =
      slot === "now"
        ? "À travailler maintenant"
        : slot === "next"
          ? "Ensuite"
          : "À revoir bientôt";
    const slotBudget: DurationBudget =
      slot === "review" ? 5 : budget;
    const unseenSkillCount = unseenCountForSkill(skill.id);

    return {
      slot,
      slotLabel,
      skillId: skill.id,
      subtest: skill.subtest,
      skillTitle: skill.shortTitle,
      durationMinutes: durationLabelForBudget(
        slotBudget,
        c.includeMethodIntro,
        c.sessionKind,
      ),
      sessionKind: c.sessionKind,
      trigger: c.trigger,
      reason: c.reason,
      includeMethodIntro: c.includeMethodIntro,
      questionIds: selectTrainingQuestions(
        skill.id,
        slotBudget,
        c.sessionKind,
        state.attempts,
      ),
      unseenSkillCount,
      variantsExhausted: unseenSkillCount === 0,
      trapTag: c.trapTag,
    };
  };

  // Slot 1: "now" (highest score non-spaced-review unless only spaced review exists)
  const nowCandidate =
    candidates.find((c) => c.preferredSlot !== "review") ?? candidates[0];
  if (nowCandidate) {
    selected.push(toRec(nowCandidate, "now"));
    usedSkills.add(nowCandidate.skillId);
  }

  // Slot 2: "next" (prefer a different skill, ideally different subtest if close in score)
  const nextCandidate = candidates.find(
    (c) => !usedSkills.has(c.skillId) && c.preferredSlot !== "review",
  );
  if (nextCandidate) {
    selected.push(toRec(nextCandidate, "next"));
    usedSkills.add(nextCandidate.skillId);
  }

  // Slot 3: "review" (due spaced review first, or upcoming spaced review, or exploration/third candidate)
  const dueReviewCandidate = candidates.find(
    (c) => !usedSkills.has(c.skillId) && c.trigger === "spaced_review",
  );
  if (dueReviewCandidate) {
    selected.push(toRec(dueReviewCandidate, "review"));
    usedSkills.add(dueReviewCandidate.skillId);
  } else if (masteredSkills.length > 0 && !usedSkills.has(masteredSkills[0].id)) {
    const s = masteredSkills[0];
    const m = skillMetrics[s.id];
    const dueDays = m.nextReviewDueAt
      ? Math.max(
          1,
          Math.ceil(
            (new Date(m.nextReviewDueAt).getTime() - nowMs) /
              (24 * 60 * 60 * 1000),
          ),
        )
      : 2;
    const unseenReview = unseenCountForSkill(s.id);
    selected.push({
      slot: "review",
      slotLabel: "À revoir bientôt",
      skillId: s.id,
      subtest: s.subtest,
      skillTitle: s.shortTitle,
      durationMinutes: 5,
      sessionKind: "review",
      trigger: "spaced_review",
      reason: `Maîtrisée (${m.autonomousUnseenCorrect} réussites autonomes) : rappel espacé prévu dans ${dueDays} jour${dueDays > 1 ? "s" : ""} pour garder le temps disponible sur tes autres priorités.`,
      includeMethodIntro: false,
      questionIds: selectTrainingQuestions(s.id, 5, "review", state.attempts),
      unseenSkillCount: unseenReview,
      variantsExhausted: unseenReview === 0,
    });
    usedSkills.add(s.id);
  } else {
    const thirdCandidate = candidates.find((c) => !usedSkills.has(c.skillId));
    if (thirdCandidate) {
      selected.push(toRec(thirdCandidate, "review"));
      usedSkills.add(thirdCandidate.skillId);
    }
  }

  return selected.slice(0, 3);
}

export function createDiagnosticSession(): ActiveTrainingSession {
  const now = new Date().toISOString();
  return {
    id: `diag-${Date.now()}`,
    kind: "diagnostic",
    title: "Diagnostic rapide · 12 questions",
    reason:
      "Deux questions par sous-test pour repérer tes premières priorités et pistes à vérifier.",
    durationMinutes: 10,
    includeMethodIntro: false,
    methodIntroDismissed: true,
    questionIds: DIAGNOSTIC_QUESTIONS.map((q) => q.id),
    currentIndex: 0,
    answers: {},
    startedAt: now,
    updatedAt: now,
  };
}

export function createQuick5Session(
  attempts: AttemptRecord[],
): ActiveTrainingSession {
  const now = new Date().toISOString();
  const seen = new Set(attempts.map((a) => a.questionId));
  // Guided first 5-minute loop: starts with the signature 80 € +25% / -20% question + non-canceling variant + Conditions + Expression
  const curated = ["TR-CALC-04", "TR-CALC-05", "TR-COND-01", "TR-EXPR-01"];
  const unseenCurated = curated.filter((id) => !seen.has(id));
  const questionIds =
    unseenCurated.length >= 3
      ? curated
      : [
          ...unseenCurated,
          ...TRAINING_QUESTIONS.filter(
            (q) => !seen.has(q.id) && !unseenCurated.includes(q.id),
          )
            .slice(0, 4 - unseenCurated.length)
            .map((q) => q.id),
        ];

  return {
    id: `quick5-${Date.now()}`,
    kind: "quick5",
    title: "Séance guidée · 5 minutes",
    reason:
      "Comprendre une méthode clé (pourcentages successifs), essayer, corriger et valider sur une variante inédite, avec un aperçu verbal et conditions minimales.",
    targetSkillId: "calc-pourcentages-successifs",
    targetSubtest: "calcul",
    durationMinutes: 5,
    includeMethodIntro: true,
    methodIntroDismissed: false,
    questionIds: questionIds.length > 0 ? questionIds : curated,
    currentIndex: 0,
    answers: {},
    startedAt: now,
    updatedAt: now,
  };
}

export function createSessionFromRecommendation(
  rec: PriorityRecommendation,
): ActiveTrainingSession {
  const now = new Date().toISOString();
  const prefix =
    rec.sessionKind === "speed"
      ? "Sprint rapidité"
      : rec.sessionKind === "review"
        ? "Rappel espacé"
        : rec.sessionKind === "exploration"
          ? "Exploration"
          : "Séance ciblée";

  return {
    id: `sess-${rec.skillId}-${Date.now()}`,
    kind: rec.sessionKind,
    title: `${prefix} · ${rec.skillTitle}`,
    reason: rec.reason,
    targetSkillId: rec.skillId,
    targetSubtest: rec.subtest,
    durationMinutes: rec.durationMinutes,
    includeMethodIntro: rec.includeMethodIntro,
    methodIntroDismissed: !rec.includeMethodIntro,
    questionIds: rec.questionIds,
    currentIndex: 0,
    answers: {},
    startedAt: now,
    updatedAt: now,
  };
}

export function createSkillSession(
  skillId: string,
  budget: DurationBudget,
  attempts: AttemptRecord[],
  kind: SessionKind = "targeted",
  includeMethodIntro = true,
): ActiveTrainingSession {
  const skill = SKILL_MAP[skillId];
  const now = new Date().toISOString();
  return {
    id: `skill-${skillId}-${Date.now()}`,
    kind,
    title: `${kind === "speed" ? "Sprint rapidité" : "Atelier"} · ${skill.shortTitle}`,
    reason: skill.actionSummary,
    targetSkillId: skill.id,
    targetSubtest: skill.subtest,
    durationMinutes: budget,
    includeMethodIntro,
    methodIntroDismissed: !includeMethodIntro,
    questionIds: selectTrainingQuestions(skill.id, budget, kind, attempts),
    currentIndex: 0,
    answers: {},
    startedAt: now,
    updatedAt: now,
  };
}
