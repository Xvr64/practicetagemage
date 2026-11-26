"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  buildCompletedExamSummary,
  createFullMockExam,
  createTimedSubtestExam,
  finishCurrentExamBlock,
  setExamAnswer,
  syncExamClock,
} from "@/lib/exam";
import {
  advanceFreeFeedState,
  applyFreeAnswer,
  getFreeFeedState,
  type FreeAnswerParams,
} from "@/lib/feed";
import {
  applyTrainingAnswer,
  startHomeSessionWithAnswer,
  type TrainingAnswerParams,
  type TrainingAnswerResult,
} from "@/lib/training";
import {
  createDiagnosticSession,
  createQuick5Session,
  createSessionFromRecommendation,
  createSkillSession,
} from "@/lib/recommendation";
import {
  clearUserState,
  createInitialUserState,
  loadUserState,
  parseBackupJson,
  saveUserState,
} from "@/lib/storage";
import type {
  ActiveExamSession,
  ActiveTrainingSession,
  DurationBudget,
  FeedFilter,
  PriorityRecommendation,
  Question,
  SessionKind,
  SubtestId,
  UserState,
} from "@/types/domain";

interface DeclicContextValue {
  state: UserState;
  hydrated: boolean;
  setPreferredMinutes: (minutes: DurationBudget) => void;
  moveStarterStage: (stage: 1 | 2 | 3 | 4 | 5, direction: "up" | "down") => void;
  resetStarterOrder: () => void;
  // Free-mode feed actions
  submitFreeAnswer: (params: FreeAnswerParams) => TrainingAnswerResult;
  advanceFreeFeed: (shownQuestion: Question, triggeredRetrySkillId?: string | null) => void;
  setFeedFilter: (filter: FeedFilter) => void;
  setFeedReviewMode: (enabled: boolean) => void;
  // Training session actions
  startDiagnostic: () => ActiveTrainingSession;
  startQuick5: () => ActiveTrainingSession;
  startRecommendation: (rec: PriorityRecommendation) => ActiveTrainingSession;
  startSkillTraining: (
    skillId: string,
    budget?: DurationBudget,
    kind?: SessionKind,
    includeMethodIntro?: boolean,
  ) => ActiveTrainingSession;
  dismissMethodIntro: () => void;
  submitTrainingAnswer: (params: TrainingAnswerParams) => TrainingAnswerResult;
  /** Première question de l’accueil : crée la séance guidée et enregistre la réponse une seule fois */
  answerHomeQuestion: (params: TrainingAnswerParams) => TrainingAnswerResult;
  advanceTrainingQuestion: () => void;
  finishTrainingSession: () => void;
  discardTrainingSession: () => void;
  // Error notebook actions
  markErrorReviewed: (questionId: string) => void;
  // Exam actions
  startFullExam: () => ActiveExamSession;
  startSubtestExam: (subtest: SubtestId) => ActiveExamSession;
  recordExamAnswer: (questionId: string, choiceIndex: number | null) => void;
  advanceOrFinishExamBlock: () => { finishedExamId: string | null };
  syncActiveExamTimer: () => void;
  discardActiveExam: () => void;
  // Backup actions
  importBackupText: (raw: string) => { ok: true } | { ok: false; error: string };
  resetAllProgress: () => void;
}

const DeclicContext = createContext<DeclicContextValue | null>(null);

export function DeclicProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<UserState>(() => createInitialUserState());
  const stateRef = useRef<UserState>(state);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const loaded = loadUserState();
    const synced: UserState = loaded.activeExam
      ? { ...loaded, activeExam: syncExamClock(loaded.activeExam, Date.now()) }
      : loaded;
    stateRef.current = synced;
    setState(synced);
    setHydrated(true);
  }, []);

  const updateState = useCallback((updater: (prev: UserState) => UserState) => {
    const next = updater(stateRef.current);
    stateRef.current = next;
    saveUserState(next);
    setState(next);
    return next;
  }, []);

  const setPreferredMinutes = useCallback(
    (minutes: DurationBudget) => {
      updateState((prev) => ({ ...prev, preferredMinutes: minutes }));
    },
    [updateState],
  );

  const moveStarterStage = useCallback(
    (stage: 1 | 2 | 3 | 4 | 5, direction: "up" | "down") => {
      updateState((prev) => {
        const order = [...prev.starterOrder];
        const idx = order.indexOf(stage);
        if (idx === -1) return prev;
        const target = direction === "up" ? idx - 1 : idx + 1;
        if (target < 0 || target >= order.length) return prev;
        [order[idx], order[target]] = [order[target], order[idx]];
        return { ...prev, starterOrder: order };
      });
    },
    [updateState],
  );

  const resetStarterOrder = useCallback(() => {
    updateState((prev) => ({ ...prev, starterOrder: [1, 2, 3, 4, 5] }));
  }, [updateState]);

  const submitFreeAnswer = useCallback(
    (params: FreeAnswerParams): TrainingAnswerResult => {
      let result: TrainingAnswerResult = {
        correct: false,
        isBreakthrough: false,
        alreadyRecorded: false,
      };
      updateState((prev) => {
        const out = applyFreeAnswer(prev, params);
        result = out.result;
        return out.next;
      });
      return result;
    },
    [updateState],
  );

  const advanceFreeFeed = useCallback(
    (shownQuestion: Question, triggeredRetrySkillId: string | null = null) => {
      updateState((prev) =>
        advanceFreeFeedState(prev, shownQuestion, triggeredRetrySkillId),
      );
    },
    [updateState],
  );

  const setFeedFilter = useCallback(
    (filter: FeedFilter) => {
      updateState((prev) => {
        const prevFeed = getFreeFeedState(prev);
        return {
          ...prev,
          freeFeed: {
            ...prevFeed,
            filter,
            reviewMode: false,
          },
        };
      });
    },
    [updateState],
  );

  const setFeedReviewMode = useCallback(
    (enabled: boolean) => {
      updateState((prev) => {
        const prevFeed = getFreeFeedState(prev);
        return {
          ...prev,
          freeFeed: {
            ...prevFeed,
            reviewMode: enabled,
          },
        };
      });
    },
    [updateState],
  );

  const startDiagnostic = useCallback(() => {
    const session = createDiagnosticSession();
    updateState((prev) => ({ ...prev, activeTraining: session }));
    return session;
  }, [updateState]);

  const startQuick5 = useCallback(() => {
    let created: ActiveTrainingSession | null = null;
    updateState((prev) => {
      created = createQuick5Session(prev.attempts);
      return { ...prev, activeTraining: created };
    });
    return created!;
  }, [updateState]);

  const startRecommendation = useCallback(
    (rec: PriorityRecommendation) => {
      const session = createSessionFromRecommendation(rec);
      updateState((prev) => ({ ...prev, activeTraining: session }));
      return session;
    },
    [updateState],
  );

  const startSkillTraining = useCallback(
    (
      skillId: string,
      budget?: DurationBudget,
      kind: SessionKind = "targeted",
      includeMethodIntro = true,
    ) => {
      let created: ActiveTrainingSession | null = null;
      updateState((prev) => {
        created = createSkillSession(
          skillId,
          budget ?? prev.preferredMinutes,
          prev.attempts,
          kind,
          includeMethodIntro,
        );
        return { ...prev, activeTraining: created };
      });
      return created!;
    },
    [updateState],
  );

  const dismissMethodIntro = useCallback(() => {
    updateState((prev) => {
      if (!prev.activeTraining) return prev;
      return {
        ...prev,
        activeTraining: {
          ...prev.activeTraining,
          methodIntroDismissed: true,
          updatedAt: new Date().toISOString(),
        },
      };
    });
  }, [updateState]);

  const submitTrainingAnswer = useCallback(
    (params: TrainingAnswerParams): TrainingAnswerResult => {
      let result: TrainingAnswerResult = {
        correct: false,
        isBreakthrough: false,
        alreadyRecorded: false,
      };
      updateState((prev) => {
        const out = applyTrainingAnswer(prev, params);
        result = out.result;
        return out.next;
      });
      return result;
    },
    [updateState],
  );

  const answerHomeQuestion = useCallback(
    (params: TrainingAnswerParams): TrainingAnswerResult => {
      let result: TrainingAnswerResult = {
        correct: false,
        isBreakthrough: false,
        alreadyRecorded: false,
      };
      updateState((prev) => {
        const out = startHomeSessionWithAnswer(prev, params);
        result = out.result;
        return out.next;
      });
      return result;
    },
    [updateState],
  );

  const advanceTrainingQuestion = useCallback(() => {
    updateState((prev) => {
      if (!prev.activeTraining) return prev;
      const nextIndex = Math.min(
        prev.activeTraining.questionIds.length,
        prev.activeTraining.currentIndex + 1,
      );
      return {
        ...prev,
        activeTraining: {
          ...prev.activeTraining,
          currentIndex: nextIndex,
          updatedAt: new Date().toISOString(),
        },
      };
    });
  }, [updateState]);

  const finishTrainingSession = useCallback(() => {
    updateState((prev) => ({
      ...prev,
      activeTraining: null,
    }));
  }, [updateState]);

  const discardTrainingSession = useCallback(() => {
    updateState((prev) => ({
      ...prev,
      activeTraining: null,
    }));
  }, [updateState]);

  const markErrorReviewed = useCallback(
    (questionId: string) => {
      updateState((prev) => {
        if (prev.reviewedErrorQuestionIds.includes(questionId)) return prev;
        return {
          ...prev,
          reviewedErrorQuestionIds: [
            ...prev.reviewedErrorQuestionIds,
            questionId,
          ],
        };
      });
    },
    [updateState],
  );

  const startFullExam = useCallback(() => {
    const exam = createFullMockExam(Date.now());
    updateState((prev) => ({ ...prev, activeExam: exam }));
    return exam;
  }, [updateState]);

  const startSubtestExam = useCallback(
    (subtest: SubtestId) => {
      const exam = createTimedSubtestExam(subtest, Date.now());
      updateState((prev) => ({ ...prev, activeExam: exam }));
      return exam;
    },
    [updateState],
  );

  const recordExamAnswer = useCallback(
    (questionId: string, choiceIndex: number | null) => {
      updateState((prev) => {
        if (!prev.activeExam) return prev;
        return {
          ...prev,
          activeExam: setExamAnswer(
            prev.activeExam,
            questionId,
            choiceIndex,
            Date.now(),
          ),
        };
      });
    },
    [updateState],
  );

  const syncActiveExamTimer = useCallback(() => {
    updateState((prev) => {
      if (!prev.activeExam) return prev;
      const synced = syncExamClock(prev.activeExam, Date.now());
      if (synced === prev.activeExam) return prev;
      return { ...prev, activeExam: synced };
    });
  }, [updateState]);

  const advanceOrFinishExamBlock = useCallback(() => {
    let finishedExamId: string | null = null;
    updateState((prev) => {
      if (!prev.activeExam) return prev;
      const nextExam = finishCurrentExamBlock(prev.activeExam, Date.now());
      if (nextExam.finished) {
        const summary = buildCompletedExamSummary(nextExam);
        finishedExamId = summary.id;
        return {
          ...prev,
          activeExam: null,
          completedExams: [summary, ...prev.completedExams],
        };
      }
      return {
        ...prev,
        activeExam: nextExam,
      };
    });
    return { finishedExamId };
  }, [updateState]);

  const discardActiveExam = useCallback(() => {
    updateState((prev) => ({ ...prev, activeExam: null }));
  }, [updateState]);

  const importBackupText = useCallback(
    (raw: string): { ok: true } | { ok: false; error: string } => {
      const parsed = parseBackupJson(raw);
      if (!parsed.ok) return parsed;
      stateRef.current = parsed.state;
      saveUserState(parsed.state);
      setState(parsed.state);
      return { ok: true };
    },
    [],
  );

  const resetAllProgress = useCallback(() => {
    const fresh = clearUserState();
    stateRef.current = fresh;
    setState(fresh);
  }, []);

  const value = useMemo<DeclicContextValue>(
    () => ({
      state,
      hydrated,
      setPreferredMinutes,
      moveStarterStage,
      resetStarterOrder,
      submitFreeAnswer,
      advanceFreeFeed,
      setFeedFilter,
      setFeedReviewMode,
      startDiagnostic,
      startQuick5,
      startRecommendation,
      startSkillTraining,
      dismissMethodIntro,
      submitTrainingAnswer,
      answerHomeQuestion,
      advanceTrainingQuestion,
      finishTrainingSession,
      discardTrainingSession,
      markErrorReviewed,
      startFullExam,
      startSubtestExam,
      recordExamAnswer,
      advanceOrFinishExamBlock,
      syncActiveExamTimer,
      discardActiveExam,
      importBackupText,
      resetAllProgress,
    }),
    [
      state,
      hydrated,
      setPreferredMinutes,
      moveStarterStage,
      resetStarterOrder,
      submitFreeAnswer,
      advanceFreeFeed,
      setFeedFilter,
      setFeedReviewMode,
      startDiagnostic,
      startQuick5,
      startRecommendation,
      startSkillTraining,
      dismissMethodIntro,
      submitTrainingAnswer,
      answerHomeQuestion,
      advanceTrainingQuestion,
      finishTrainingSession,
      discardTrainingSession,
      markErrorReviewed,
      startFullExam,
      startSubtestExam,
      recordExamAnswer,
      advanceOrFinishExamBlock,
      syncActiveExamTimer,
      discardActiveExam,
      importBackupText,
      resetAllProgress,
    ],
  );

  return (
    <DeclicContext.Provider value={value}>{children}</DeclicContext.Provider>
  );
}

export function useDeclic() {
  const ctx = useContext(DeclicContext);
  if (!ctx) {
    throw new Error("useDeclic doit être utilisé dans DeclicProvider.");
  }
  return ctx;
}
