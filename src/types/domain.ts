export type SubtestId =
  | "comprehension"
  | "calcul"
  | "raisonnement"
  | "conditions"
  | "expression"
  | "logique";

export type DomainId = "problemes" | "verbal" | "logique_globale";

export type Difficulty = 1 | 2 | 3;

export type QuestionPool = "training" | "exam";

export type ChoiceLetter = "A" | "B" | "C" | "D" | "E";

export type TrapTag =
  | "pourcentage-addition-variations"
  | "pourcentage-mauvaise-base"
  | "ratio-confusion-part-total"
  | "equation-inversion-rapport"
  | "conditions-melange-1-et-2"
  | "conditions-oubli-contre-exemple"
  | "conditions-confusion-c-et-e"
  | "conditions-confusion-d-et-c"
  | "raisonnement-confusion-premisse-conclusion"
  | "raisonnement-extrapolation"
  | "raisonnement-inversion-implication"
  | "logique-critere-incomplet"
  | "logique-sens-rotation"
  | "logique-intersection-partielle"
  | "comprehension-hors-texte"
  | "comprehension-detail-pour-idee"
  | "comprehension-nuance-inversee"
  | "expression-accord-fautif"
  | "expression-faux-sens"
  | "expression-rupture-coherence";

export interface ChoiceTrap {
  choiceIndex: number; // 0..4 (must never equal correctIndex)
  tag: TrapTag;
  label: string; // concise human-readable trap category
  explanation: string; // specific explanation shown when user picks this distractor
}

export type SpatialTokenType =
  | "dot-ink"
  | "dot-cobalt"
  | "dot-hollow"
  | "square-ink"
  | "square-cobalt"
  | "triangle-ink"
  | "cross-ink";

export interface SpatialGridCell {
  row: 0 | 1 | 2;
  col: 0 | 1 | 2;
  token: SpatialTokenType;
}

export type ShapeKind = "circle" | "square" | "triangle" | "diamond" | "hexagon";
export type FillKind = "none" | "ink" | "cobalt" | "striped";
export type CompassPos = "N" | "NE" | "E" | "SE" | "S" | "SW" | "W" | "NW";

export type SpatialTileSpec =
  | {
      kind: "grid3x3";
      cells: SpatialGridCell[];
      ariaLabel: string;
    }
  | {
      kind: "clockDial";
      /** 0 = 12h (N), 1 = NE, 2 = 3h (E), 3 = SE, 4 = 6h (S), 5 = SW, 6 = 9h (W), 7 = NW */
      primaryPos: number;
      secondaryPos?: number;
      shadedSector?: number; // 0..7
      centerFill?: "none" | "ink" | "cobalt";
      ariaLabel: string;
    }
  | {
      kind: "nestedShape";
      outer: ShapeKind;
      outerFill?: FillKind;
      outerRotation?: number;
      inner?: ShapeKind | "dot";
      innerFill?: FillKind;
      satellite?: CompassPos;
      satelliteColor?: "ink" | "cobalt";
      barCount?: number; // 1..4 small lines at bottom
      ariaLabel: string;
    }
  | {
      kind: "splitTile";
      orientation: "vertical" | "horizontal";
      first: { shape: ShapeKind | "dots"; count?: number; fill?: FillKind };
      second: { shape: ShapeKind | "dots"; count?: number; fill?: FillKind };
      ariaLabel: string;
    };

export interface SpatialQuestionVisual {
  layout: "sequence" | "matrix2x2" | "pairRelation";
  promptTiles: SpatialTileSpec[];
  caption?: string;
}

export interface Question {
  id: string; // stable unique ID, e.g. TR-CALC-01 or EX-CALC-01
  pool: QuestionPool;
  isDiagnostic?: boolean; // true for the 12 diagnostic questions (2 per subtest)
  subtest: SubtestId;
  skillId: string;
  /** Reasoning family (finer than skillId) used to vary problems and space out variants */
  family?: string;
  difficulty: Difficulty;
  /** Optional reading passage ID (for Compréhension de textes) */
  passageId?: string;
  /** Main prompt (for Conditions minimales, includes initial statement) */
  prompt: string;
  /** For Conditions minimales only: the two statements (1) and (2) */
  statements?: [string, string];
  /** For Logique spatiale: visual prompt tiles */
  visual?: SpatialQuestionVisual;
  /** Optional per-choice spatial tiles (exactly 5 when present) */
  choiceVisuals?: [
    SpatialTileSpec,
    SpatialTileSpec,
    SpatialTileSpec,
    SpatialTileSpec,
    SpatialTileSpec,
  ];
  /** Exactly 5 choices (A..E) */
  choices: [string, string, string, string, string];
  /** Index of the single correct answer (0..4) */
  correctIndex: 0 | 1 | 2 | 3 | 4;
  /** Optional hint available in training mode only */
  hint: string;
  /** Shortest clear method / explanation */
  explanation: string;
  /** Specific key takeaway / fast rule */
  shortMethod: string;
  /** Optional specific reference to the reading passage */
  passageEvidence?: string;
  /** Identifiable traps mapped to specific distractors */
  traps?: ChoiceTrap[];
  /** Variant group ID linking related questions for unseen-variant mastery checks */
  variantGroup?: string;
}

export interface ReadingPassage {
  id: string;
  pool: QuestionPool;
  title: string;
  sourceNote: string;
  paragraphs: string[];
}

export interface Skill {
  id: string;
  subtest: SubtestId;
  title: string;
  shortTitle: string;
  actionSummary: string;
  prerequisiteIds: string[];
  starterStage: 1 | 2 | 3 | 4 | 5;
  targetSeconds: number;
}

export interface MethodFiche {
  skillId: string;
  subtest: SubtestId;
  title: string;
  durationMinutes: number;
  hook: string;
  steps: [string, string, string];
  workedExample: {
    statement: string;
    resolution: string;
    takeaway: string;
  };
  commonTrap: {
    title: string;
    detail: string;
  };
}

export interface StarterStage {
  stage: 1 | 2 | 3 | 4 | 5;
  title: string;
  subtitle: string;
  rationale: string;
  skillIds: string[];
  subtests: SubtestId[];
}

export type SessionKind =
  | "free"
  | "diagnostic"
  | "quick5"
  | "targeted"
  | "speed"
  | "review"
  | "exploration";

export type FeedFilter =
  | { kind: "for_me" }
  | { kind: "subtest"; subtest: SubtestId }
  | { kind: "skill"; skillId: string };

export interface RetryScheduleItem {
  skillId: string;
  excludeQuestionIds: string[];
  dueAtStep: number;
}

export interface FreeFeedState {
  filter: FeedFilter;
  stepCount: number;
  recentQuestionIds: string[];
  recentSkillIds: string[];
  retryQueue: RetryScheduleItem[];
  reviewMode: boolean;
}

export type DurationBudget = 5 | 10 | 20;

export interface AttemptRecord {
  id: string;
  questionId: string;
  subtest: SubtestId;
  skillId: string;
  selectedIndex: number; // 0..4
  correct: boolean;
  usedHint: boolean;
  seenBefore: boolean; // true if user had already answered this exact questionId before
  elapsedSeconds: number;
  trapTag?: TrapTag;
  sessionKind: SessionKind | "exam_subtest" | "exam_full";
  timestamp: string; // ISO date string
  /** True when this attempt triggered the breakthrough (first unseen autonomous success after prior error on skill) */
  isBreakthrough?: boolean;
}

export interface ActiveTrainingSession {
  id: string;
  kind: SessionKind;
  title: string;
  reason: string;
  targetSkillId?: string;
  targetSubtest?: SubtestId;
  durationMinutes: number;
  includeMethodIntro: boolean;
  methodIntroDismissed: boolean;
  questionIds: string[];
  currentIndex: number;
  /** Recorded answers inside this session keyed by questionId to prevent double counting */
  answers: Record<
    string,
    {
      selectedIndex: number;
      correct: boolean;
      usedHint: boolean;
      elapsedSeconds: number;
      trapTag?: TrapTag;
      isBreakthrough: boolean;
      answeredAt: string;
    }
  >;
  startedAt: string;
  updatedAt: string;
}

export interface ExamBlockState {
  subtest: SubtestId;
  questionIds: string[];
  /** Answers keyed by questionId, undefined/null = unanswered */
  answers: Record<string, number | null>;
  startedAt: string | null;
  /** Epoch ms when the 20-minute block expires (survives page refresh) */
  endsAtMs: number | null;
  locked: boolean;
  completedAt: string | null;
  elapsedSeconds: number;
}

export interface ActiveExamSession {
  id: string;
  mode: "subtest" | "full";
  currentBlockIndex: number;
  blocks: ExamBlockState[];
  startedAt: string;
  finished: boolean;
  finishedAt: string | null;
}

export interface CompletedExamSummary {
  id: string;
  mode: "subtest" | "full";
  completedAt: string;
  totalQuestions: number;
  totalCorrect: number;
  totalAnswered: number;
  totalUnanswered: number;
  totalElapsedSeconds: number;
  subtestResults: Array<{
    subtest: SubtestId;
    correct: number;
    answered: number;
    unanswered: number;
    total: number;
    elapsedSeconds: number;
  }>;
  /** Only present for full mock exam (all 6 subtests = 90 questions) */
  simulatedScore?: {
    problemes60: number;
    verbal60: number;
    logique60: number;
    total600: number;
  };
  /** Snapshot of answers so user can inspect deferred corrections */
  answersByQuestionId: Record<string, number | null>;
  questionIdsBySubtest: Record<string, string[]>;
}

export interface UserState {
  schemaVersion: 1;
  attempts: AttemptRecord[];
  /** Question IDs whose error correction the user explicitly reopened/reviewed in Mes erreurs */
  reviewedErrorQuestionIds: string[];
  /** Custom user order for the 5 starter stages (editable pedagogical preference) */
  starterOrder: Array<1 | 2 | 3 | 4 | 5>;
  /** Preferred daily duration */
  preferredMinutes: DurationBudget;
  /** Currently interrupted training/diagnostic session, if any */
  activeTraining: ActiveTrainingSession | null;
  /** Currently interrupted exam/subtest session, if any */
  activeExam: ActiveExamSession | null;
  /** Completed mock exams / timed subtests */
  completedExams: CompletedExamSummary[];
  /** Persistent state for the main free-mode exercise feed */
  freeFeed?: FreeFeedState;
  /** Timestamp of last update */
  updatedAt: string;
}

export type PrioritySlot = "now" | "next" | "review";

export type RecommendationTrigger =
  | "starter_default"
  | "prerequisite_gap"
  | "repeated_trap"
  | "accurate_but_slow"
  | "diagnostic_lead"
  | "exploration"
  | "spaced_review"
  | "consolidation";

export interface PriorityRecommendation {
  slot: PrioritySlot;
  slotLabel: "À travailler maintenant" | "Ensuite" | "À revoir bientôt";
  skillId: string;
  subtest: SubtestId;
  skillTitle: string;
  durationMinutes: number;
  sessionKind: SessionKind;
  trigger: RecommendationTrigger;
  reason: string;
  includeMethodIntro: boolean;
  questionIds: string[];
  /** Number of unseen training questions still available on this exact skill */
  unseenSkillCount: number;
  /** True when all training questions for this skill have already been seen */
  variantsExhausted: boolean;
  /** Optional specific trap tag that triggered this recommendation */
  trapTag?: TrapTag;
}

export interface SkillMetrics {
  skillId: string;
  subtest: SubtestId;
  totalAttempts: number;
  correctCount: number;
  /** Autonomous correct on unseen questions (no hint, not seen before) */
  autonomousUnseenCorrect: number;
  autonomousUnseenAttempts: number;
  hintAssistedCorrect: number;
  repeatedSeenCorrect: number;
  wrongCount: number;
  accuracy: number | null; // 0..1
  medianSeconds: number | null;
  avgSeconds: number | null;
  isSlow: boolean;
  /** Most repeated trap tag across distinct questions */
  repeatedTrap: {
    tag: TrapTag;
    label: string;
    distinctQuestionCount: number;
  } | null;
  diagnosticErrors: number;
  hasErrorHistory: boolean;
  /** Has user solved a different unseen question autonomously AFTER an error? */
  validatedAfterError: boolean;
  lastAttemptAt: string | null;
  nextReviewDueAt: string | null;
  isDueForReview: boolean;
  status: "unseen" | "fragile" | "slow" | "in_progress" | "mastered";
}
