import { SKILL_MAP } from "@/data/skills";
import { LESSON_TITLES, SUBJECT_NAMES, TRAP_OBSERVATION } from "@/data/pedagogy";
import { computeAllSkillMetrics } from "@/lib/metrics";
import { computeRecommendations } from "@/lib/recommendation";
import { sessionPosition } from "@/lib/training";
import type {
  ActiveExamSession,
  ActiveTrainingSession,
  PriorityRecommendation,
  UserState,
} from "@/types/domain";

export function lessonTitle(skillId: string | undefined): string {
  if (!skillId) return "Séance d’entraînement";
  return LESSON_TITLES[skillId] ?? SKILL_MAP[skillId]?.shortTitle ?? "Séance";
}

export type TodayPlan =
  | { kind: "first" }
  | {
      kind: "resume-training";
      session: ActiveTrainingSession;
      title: string;
      position: { next: number; total: number; answered: number };
    }
  | { kind: "resume-exam"; exam: ActiveExamSession; title: string }
  | {
      kind: "recommendation";
      rec: PriorityRecommendation;
      heading: "À travailler aujourd’hui" | "Point de départ conseillé";
      title: string;
      observation: string;
    };

function sessionTitle(session: ActiveTrainingSession): string {
  if (session.kind === "diagnostic") return "Le diagnostic";
  return lessonTitle(session.targetSkillId);
}

/**
 * Constat court et vérifiable qui accompagne la recommandation de l’accueil.
 * Il s’appuie uniquement sur la sortie du moteur et l’historique réel.
 */
export function observationFor(
  rec: PriorityRecommendation,
  state: UserState,
  nowMs: number = Date.now(),
): string {
  const lastTrap = [...state.attempts]
    .reverse()
    .find((a) => a.skillId === rec.skillId && !a.correct && a.trapTag)?.trapTag;
  const trapTag = rec.trapTag ?? lastTrap;

  switch (rec.trigger) {
    case "repeated_trap":
    case "consolidation":
    case "diagnostic_lead":
      if (trapTag) return TRAP_OBSERVATION[trapTag];
      break;
    default:
      break;
  }

  const m = computeAllSkillMetrics(state.attempts, nowMs)[rec.skillId];
  const skill = SKILL_MAP[rec.skillId];
  switch (rec.trigger) {
    case "prerequisite_gap":
      return "Cette base bloque une compétence que tu travailles.";
    case "accurate_but_slow":
      return m?.medianSeconds
        ? `Juste, mais ${m.medianSeconds} s par question pour un repère de ${skill.targetSeconds} s.`
        : "Juste, mais encore lent.";
    case "diagnostic_lead":
      return "Deux erreurs au diagnostic : une piste à vérifier.";
    case "spaced_review":
      return "Un rappel court pour garder le réflexe.";
    case "consolidation":
      if (m && m.wrongCount > 0 && m.autonomousUnseenCorrect === 0) {
        return "Une erreur à compenser sur un exercice neuf.";
      }
      return "Il reste à réussir seul un exercice neuf.";
    case "exploration":
      return `Pas encore assez de réponses en ${SUBJECT_NAMES[rec.subtest]}.`;
    case "starter_default":
    default:
      return "Le premier pas du parcours conseillé.";
  }
}

export function computeTodayPlan(
  state: UserState,
  nowMs: number = Date.now(),
): TodayPlan {
  if (state.activeTraining) {
    const session = state.activeTraining;
    return {
      kind: "resume-training",
      session,
      title: sessionTitle(session),
      position: sessionPosition(session),
    };
  }
  if (state.activeExam && !state.activeExam.finished) {
    const exam = state.activeExam;
    const block = exam.blocks[exam.currentBlockIndex];
    return {
      kind: "resume-exam",
      exam,
      title:
        exam.mode === "full"
          ? `Examen complet · ${SUBJECT_NAMES[block.subtest]}`
          : `Sous-test · ${SUBJECT_NAMES[block.subtest]}`,
    };
  }
  if (state.attempts.length === 0) {
    return { kind: "first" };
  }

  const rec = computeRecommendations(state, state.preferredMinutes, nowMs)[0];
  const enoughData =
    rec.trigger !== "starter_default" && rec.trigger !== "exploration";
  return {
    kind: "recommendation",
    rec,
    heading: enoughData ? "À travailler aujourd’hui" : "Point de départ conseillé",
    title: lessonTitle(rec.skillId),
    observation: observationFor(rec, state, nowMs),
  };
}
