import { CALCUL_QUESTIONS } from "@/data/questions/calcul";
import { COMPREHENSION_QUESTIONS } from "@/data/questions/comprehension";
import { CONDITIONS_QUESTIONS } from "@/data/questions/conditions";
import { EXPRESSION_QUESTIONS } from "@/data/questions/expression";
import { LOGIQUE_QUESTIONS } from "@/data/questions/logique";
import { RAISONNEMENT_QUESTIONS } from "@/data/questions/raisonnement";
import type { Question, SubtestId } from "@/types/domain";

export const ALL_QUESTIONS: Question[] = [
  ...COMPREHENSION_QUESTIONS,
  ...CALCUL_QUESTIONS,
  ...RAISONNEMENT_QUESTIONS,
  ...CONDITIONS_QUESTIONS,
  ...EXPRESSION_QUESTIONS,
  ...LOGIQUE_QUESTIONS,
];

export const TRAINING_QUESTIONS: Question[] = ALL_QUESTIONS.filter(
  (q) => q.pool === "training",
);

export const EXAM_QUESTIONS: Question[] = ALL_QUESTIONS.filter(
  (q) => q.pool === "exam",
);

/** 12 original diagnostic questions (2 per subtest, in official subtest order) */
export const DIAGNOSTIC_QUESTIONS: Question[] = TRAINING_QUESTIONS.filter(
  (q) => q.isDiagnostic === true,
);

export const QUESTION_MAP: Record<string, Question> = ALL_QUESTIONS.reduce(
  (acc, question) => {
    acc[question.id] = question;
    return acc;
  },
  {} as Record<string, Question>,
);

export const TRAINING_BY_SUBTEST: Record<SubtestId, Question[]> =
  TRAINING_QUESTIONS.reduce(
    (acc, q) => {
      acc[q.subtest].push(q);
      return acc;
    },
    {
      comprehension: [],
      calcul: [],
      raisonnement: [],
      conditions: [],
      expression: [],
      logique: [],
    } as Record<SubtestId, Question[]>,
  );

export const EXAM_BY_SUBTEST: Record<SubtestId, Question[]> =
  EXAM_QUESTIONS.reduce(
    (acc, q) => {
      acc[q.subtest].push(q);
      return acc;
    },
    {
      comprehension: [],
      calcul: [],
      raisonnement: [],
      conditions: [],
      expression: [],
      logique: [],
    } as Record<SubtestId, Question[]>,
  );

export const TRAINING_BY_SKILL: Record<string, Question[]> =
  TRAINING_QUESTIONS.reduce(
    (acc, q) => {
      if (!acc[q.skillId]) acc[q.skillId] = [];
      acc[q.skillId].push(q);
      return acc;
    },
    {} as Record<string, Question[]>,
  );
