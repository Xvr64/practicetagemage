import { QUESTION_MAP } from "@/data/questions";
import {
  findTrapForChoice,
  hasSeenQuestionBefore,
  isBreakthroughAttempt,
} from "@/lib/metrics";
import { createQuick5Session } from "@/lib/recommendation";
import type {
  ActiveTrainingSession,
  AttemptRecord,
  UserState,
} from "@/types/domain";

export interface TrainingAnswerParams {
  questionId: string;
  selectedIndex: number;
  usedHint: boolean;
  elapsedSeconds: number;
}

export interface TrainingAnswerResult {
  correct: boolean;
  isBreakthrough: boolean;
  trapTag?: AttemptRecord["trapTag"];
  alreadyRecorded: boolean;
}

/**
 * Enregistre une réponse dans la séance active ET dans l’historique, une seule fois.
 * Une deuxième soumission pour la même question est ignorée.
 */
export function applyTrainingAnswer(
  prev: UserState,
  params: TrainingAnswerParams,
  nowIso: string = new Date().toISOString(),
): { next: UserState; result: TrainingAnswerResult } {
  const session = prev.activeTraining;
  const noop = {
    next: prev,
    result: { correct: false, isBreakthrough: false, alreadyRecorded: false },
  };
  if (!session) return noop;

  const existing = session.answers[params.questionId];
  if (existing) {
    return {
      next: prev,
      result: {
        correct: existing.correct,
        isBreakthrough: existing.isBreakthrough,
        trapTag: existing.trapTag,
        alreadyRecorded: true,
      },
    };
  }

  const question = QUESTION_MAP[params.questionId];
  if (!question || !session.questionIds.includes(question.id)) return noop;

  const correct = params.selectedIndex === question.correctIndex;
  const seenBefore = hasSeenQuestionBefore(prev.attempts, question.id);
  const trap = correct ? null : findTrapForChoice(question, params.selectedIndex);
  const isBreakthrough = isBreakthroughAttempt(
    prev.attempts,
    question,
    correct,
    params.usedHint,
    seenBefore,
  );

  const attempt: AttemptRecord = {
    id: `att-${Date.parse(nowIso)}-${Math.random().toString(36).slice(2, 7)}`,
    questionId: question.id,
    subtest: question.subtest,
    skillId: question.skillId,
    selectedIndex: params.selectedIndex,
    correct,
    usedHint: params.usedHint,
    seenBefore,
    elapsedSeconds: Math.max(1, Math.round(params.elapsedSeconds)),
    trapTag: trap?.tag,
    sessionKind: session.kind,
    timestamp: nowIso,
    isBreakthrough,
  };

  return {
    next: {
      ...prev,
      attempts: [...prev.attempts, attempt],
      activeTraining: {
        ...session,
        answers: {
          ...session.answers,
          [question.id]: {
            selectedIndex: params.selectedIndex,
            correct,
            usedHint: params.usedHint,
            elapsedSeconds: attempt.elapsedSeconds,
            trapTag: trap?.tag,
            isBreakthrough,
            answeredAt: nowIso,
          },
        },
        updatedAt: nowIso,
      },
    },
    result: {
      correct,
      isBreakthrough,
      trapTag: trap?.tag,
      alreadyRecorded: false,
    },
  };
}

/**
 * La séance guidée de 5 minutes qui démarre directement sur l’accueil :
 * on répond d’abord, la méthode vient avec la correction.
 */
export function createHomeSession(attempts: AttemptRecord[]): ActiveTrainingSession {
  const session = createQuick5Session(attempts);
  return { ...session, includeMethodIntro: false, methodIntroDismissed: true };
}

/** Démarre la séance d’accueil et enregistre la première réponse en une seule opération. */
export function startHomeSessionWithAnswer(
  prev: UserState,
  params: TrainingAnswerParams,
  nowIso: string = new Date().toISOString(),
): { next: UserState; result: TrainingAnswerResult } {
  const base: UserState = prev.activeTraining
    ? prev
    : { ...prev, activeTraining: createHomeSession(prev.attempts) };
  return applyTrainingAnswer(base, params, nowIso);
}

/** Position réelle dans une séance : la prochaine question à traiter (1-based). */
export function sessionPosition(session: ActiveTrainingSession): {
  next: number;
  total: number;
  answered: number;
} {
  const total = session.questionIds.length;
  const answered = session.questionIds.filter((id) => session.answers[id]).length;
  const currentId = session.questionIds[session.currentIndex];
  const currentDone = currentId ? Boolean(session.answers[currentId]) : true;
  const next = Math.min(total, session.currentIndex + (currentDone ? 1 : 0) + 1);
  return { next, total, answered };
}
