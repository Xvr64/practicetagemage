"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, ArrowUp, Check, ChevronDown, RotateCcw } from "lucide-react";
import { ChoiceList } from "@/components/exercise/ChoiceList";
import { Correction } from "@/components/exercise/Correction";
import { PassagePanel } from "@/components/exercise/Passage";
import { MethodDrawer } from "@/components/MethodDrawer";
import { SpatialPromptDisplay } from "@/components/SpatialFigure";
import { useDeclic } from "@/context/DeclicProvider";
import { OFFICIAL_SUBTESTS } from "@/data/official-format";
import { PASSAGE_MAP } from "@/data/passages";
import { FEED_SKILL_LABELS, SUBJECT_NAMES } from "@/data/pedagogy";
import { TRAINING_BY_SUBTEST, TRAINING_QUESTIONS } from "@/data/questions";
import { SKILL_MAP } from "@/data/skills";
import { extractPassageQuotes } from "@/lib/annotations";
import {
  advanceFreeFeedState,
  getFreeFeedState,
  selectNextFeedQuestion,
  type FeedSelection,
} from "@/lib/feed";
import { TouchGestureController, WheelGestureController } from "@/lib/gesture";
import { lessonTitle } from "@/lib/today";
import { fr } from "@/lib/typo";
import { useAutoAnimate } from "@/lib/useAutoAnimate";
import type { FeedFilter, Question, SubtestId } from "@/types/domain";

interface CardAnswer {
  selectedIndex: number;
  correct: boolean;
  isBreakthrough: boolean;
}

function isTypingTarget(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement ||
    (target instanceof HTMLElement && target.isContentEditable)
  );
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getScrollContext(target: EventTarget | null, root: HTMLElement) {
  let pane: HTMLElement = root;
  if (target instanceof HTMLElement) {
    const nested = target.closest<HTMLElement>('[data-scroll-pane="passage"]');
    if (nested && nested.scrollHeight > nested.clientHeight + 2) {
      pane = nested;
    }
  }
  const canScrollDown = pane.scrollHeight > pane.clientHeight + 4;
  const atBottom =
    !canScrollDown || pane.scrollTop + pane.clientHeight >= pane.scrollHeight - 4;
  return { pane, canScrollDown, atBottom };
}

function filterTriggerLabel(filter: FeedFilter): string {
  if (filter.kind === "subtest") return SUBJECT_NAMES[filter.subtest];
  if (filter.kind === "skill") {
    return FEED_SKILL_LABELS[filter.skillId] ?? SKILL_MAP[filter.skillId]?.shortTitle ?? "Méthode";
  }
  return "Matières";
}

function filterExhaustedTitle(filter: FeedFilter, total: number): string {
  if (filter.kind === "subtest") {
    return `Tu as parcouru les ${total} exercices inédits en ${SUBJECT_NAMES[filter.subtest]}.`;
  }
  if (filter.kind === "skill") {
    return `Tu as parcouru les ${total} exercices inédits sur « ${lessonTitle(filter.skillId)} ».`;
  }
  return `Tu as parcouru les ${total} exercices inédits de l’entraînement.`;
}

function SubjectFilterMenu({
  filter,
  answeredIds,
  onSelect,
  onOpenChange,
}: {
  filter: FeedFilter;
  answeredIds: Set<string>;
  onSelect: (next: FeedFilter) => void;
  onOpenChange: (open: boolean) => void;
}) {
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const setMenuOpen = useCallback(
    (next: boolean) => {
      setOpen(next);
      onOpenChange(next);
    },
    [onOpenChange],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setMenuOpen(false);
        btnRef.current?.focus();
      }
    };
    const onOutside = (e: MouseEvent) => {
      if (
        !panelRef.current?.contains(e.target as Node) &&
        !btnRef.current?.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onOutside);
    };
  }, [open, setMenuOpen]);

  const unseenTotal = useMemo(
    () => TRAINING_QUESTIONS.filter((q) => !answeredIds.has(q.id)).length,
    [answeredIds],
  );

  const isFiltered = filter.kind !== "for_me";
  const label = filterTriggerLabel(filter);

  const choose = (next: FeedFilter) => {
    setMenuOpen(false);
    onSelect(next);
  };

  return (
    <div className="relative shrink-0">
      <button
        ref={btnRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={isFiltered ? `Matières : ${label}` : "Matières : Pour moi"}
        onClick={() => setMenuOpen(!open)}
        className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3 py-1 text-[0.86rem] font-medium transition-colors ${
          isFiltered
            ? "border-[var(--ultra)]/40 bg-[var(--ultra-wash)] text-[var(--ultra-deep)]"
            : "border-[var(--rule-strong)] bg-[var(--paper-raised)] text-[var(--ink-2)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
        }`}
      >
        <span className="max-w-[11rem] truncate">{label}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          ref={panelRef}
          role="menu"
          aria-label="Choisir une matière"
          className="settle absolute right-0 top-full z-40 mt-2 w-64 rounded-xl border border-[var(--rule)] bg-[var(--paper-raised)] p-1.5 shadow-[0_12px_32px_-12px_rgba(23,24,28,0.25)]"
        >
          <button
            type="button"
            role="menuitemradio"
            aria-checked={filter.kind === "for_me"}
            onClick={() => choose({ kind: "for_me" })}
            className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-[0.94rem] transition-colors hover:bg-[var(--paper-deep)] ${
              filter.kind === "for_me" ? "bg-[var(--ultra-wash)] font-semibold text-[var(--ultra-deep)]" : ""
            }`}
          >
            <span className="min-w-0">
              <span className="block leading-tight">Pour moi</span>
              <span className="block text-xs font-normal text-[var(--ink-2)]">
                Mélange selon tes priorités
              </span>
            </span>
            <span className="flex shrink-0 items-center gap-1.5 text-xs text-[var(--ink-3)]">
              <span className="tabular">
                {unseenTotal > 0 ? `${unseenTotal} inédites` : "toutes vues"}
              </span>
              {filter.kind === "for_me" ? (
                <Check className="h-4 w-4 text-[var(--ultra)]" aria-hidden="true" />
              ) : null}
            </span>
          </button>

          <div className="my-1.5 border-t border-[var(--rule)]" />

          <div className="flex items-center justify-between px-3 pb-1 pt-0.5 text-[11px] font-medium uppercase tracking-wider text-[var(--ink-3)]">
            <span>Par matière</span>
            <span>Inédites</span>
          </div>

          {OFFICIAL_SUBTESTS.map((sub) => {
            const active = filter.kind === "subtest" && filter.subtest === sub.id;
            const unseenCount = (TRAINING_BY_SUBTEST[sub.id] ?? []).filter(
              (q) => !answeredIds.has(q.id),
            ).length;
            return (
              <button
                key={sub.id}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => choose({ kind: "subtest", subtest: sub.id as SubtestId })}
                className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-[0.94rem] transition-colors hover:bg-[var(--paper-deep)] ${
                  active ? "bg-[var(--ultra-wash)] font-semibold text-[var(--ultra-deep)]" : ""
                }`}
              >
                <span className="truncate">{SUBJECT_NAMES[sub.id]}</span>
                <span className="flex shrink-0 items-center gap-1.5 text-xs text-[var(--ink-3)]">
                  <span className="tabular">{unseenCount > 0 ? unseenCount : "vues"}</span>
                  {active ? (
                    <Check className="h-4 w-4 text-[var(--ultra)]" aria-hidden="true" />
                  ) : null}
                </span>
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

export function FreeFeed() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedSkill = searchParams.get("skill");

  const {
    state,
    hydrated,
    submitFreeAnswer,
    advanceFreeFeed,
    setFeedFilter,
    setFeedReviewMode,
  } = useDeclic();

  const stateRef = useRef(state);
  stateRef.current = state;

  const [activeFilter, setActiveFilter] = useState<FeedFilter>({ kind: "for_me" });
  const [selection, setSelection] = useState<FeedSelection | null>(null);
  const [cardKey, setCardKey] = useState(0);
  const [cardAnswer, setCardAnswer] = useState<CardAnswer | null>(null);
  const [transitionPhase, setTransitionPhase] = useState<"idle" | "exiting" | "entering">("idle");
  const [pullOffset, setPullOffset] = useState(0);
  const [readyToAdvance, setReadyToAdvance] = useState(false);
  const [hasAdvancedOnce, setHasAdvancedOnce] = useState(false);
  const [methodSkillId, setMethodSkillId] = useState<string | null>(null);
  const [filterMenuOpen, setFilterMenuOpen] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const nextBtnRef = useRef<HTMLButtonElement>(null);
  const correctionContainerRef = useAutoAnimate<HTMLDivElement>();

  const initializedRef = useRef(false);
  const skippedIdsRef = useRef<string[]>([]);
  const sessionCardIndexRef = useRef(0);
  const cardStartedAtRef = useRef<number>(Date.now());
  const answeredCardKeyRef = useRef<number | null>(null);
  const answeredAtRef = useRef<number>(0);
  const advancingRef = useRef(false);
  const suppressClickUntilRef = useRef<number>(0);

  const wheelControllerRef = useRef(new WheelGestureController());
  const touchControllerRef = useRef(new TouchGestureController());
  const filterMenuOpenRef = useRef(false);
  filterMenuOpenRef.current = filterMenuOpen;
  const methodSkillIdRef = useRef<string | null>(null);
  methodSkillIdRef.current = methodSkillId;

  const resetCardScroll = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
      const passagePane = scrollRef.current.querySelector<HTMLElement>(
        '[data-scroll-pane="passage"]',
      );
      if (passagePane) passagePane.scrollTop = 0;
    }
  }, []);

  // Initial hydration & URL ?skill=... handling (e.g. opened from Parcours or Erreurs)
  useEffect(() => {
    if (!hydrated) return;

    const validUrlSkill =
      requestedSkill && SKILL_MAP[requestedSkill] ? requestedSkill : null;

    if (!initializedRef.current) {
      initializedRef.current = true;
      const savedFeed = getFreeFeedState(state);
      let initialFilter: FeedFilter;
      if (validUrlSkill) {
        initialFilter = { kind: "skill", skillId: validUrlSkill };
        setFeedFilter(initialFilter);
      } else if (savedFeed.filter.kind === "skill") {
        // Returning directly to "/" without ?skill= resumes personalized "Pour moi"
        initialFilter = { kind: "for_me" };
        setFeedFilter(initialFilter);
      } else {
        initialFilter = savedFeed.filter;
      }

      setActiveFilter(initialFilter);
      const picked = selectNextFeedQuestion(state, {
        filter: initialFilter,
        includeSeen: validUrlSkill ? false : savedFeed.reviewMode,
        sessionCardIndex: 0,
      });
      setSelection(picked);
      setCardAnswer(null);
      answeredCardKeyRef.current = null;
      cardStartedAtRef.current = Date.now();
      return;
    }

    if (
      validUrlSkill &&
      (activeFilter.kind !== "skill" || activeFilter.skillId !== validUrlSkill)
    ) {
      const nextFilter: FeedFilter = { kind: "skill", skillId: validUrlSkill };
      skippedIdsRef.current = [];
      sessionCardIndexRef.current = 0;
      setActiveFilter(nextFilter);
      setFeedFilter(nextFilter);
      const picked = selectNextFeedQuestion(stateRef.current, {
        filter: nextFilter,
        includeSeen: false,
        sessionCardIndex: 0,
      });
      setSelection(picked);
      setCardAnswer(null);
      answeredCardKeyRef.current = null;
      setCardKey((k) => k + 1);
      cardStartedAtRef.current = Date.now();
      resetCardScroll();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, requestedSkill]);

  const currentQuestion: Question | null = selection?.question ?? null;

  const commitNextQuestion = useCallback(
    (
      filterOverride?: FeedFilter,
      includeSeenOverride?: boolean,
      currentIdOverride?: string | null,
      stateOverride?: typeof state,
    ) => {
      const latestState = stateOverride ?? stateRef.current;
      const targetFilter = filterOverride ?? activeFilter;
      const includeSeen =
        includeSeenOverride ?? getFreeFeedState(latestState).reviewMode;

      const picked = selectNextFeedQuestion(latestState, {
        filter: targetFilter,
        currentQuestionId:
          currentIdOverride !== undefined
            ? currentIdOverride
            : (selection?.question?.id ?? null),
        skippedIds: skippedIdsRef.current,
        includeSeen,
        sessionCardIndex: sessionCardIndexRef.current,
      });

      setSelection(picked);
      setCardAnswer(null);
      answeredCardKeyRef.current = null;
      setCardKey((k) => k + 1);
      cardStartedAtRef.current = Date.now();
      resetCardScroll();
    },
    [activeFilter, selection?.question?.id, resetCardScroll],
  );

  const handleAdvance = useCallback(
    (source: "gesture" | "button" | "keyboard") => {
      if (advancingRef.current || !selection?.question) return;
      advancingRef.current = true;

      const departing = selection.question;
      const wasAnswered = cardAnswer !== null;

      if (!wasAnswered) {
        // Skipped question: 100% neutral in statistics, only cycle locally so it doesn't repeat immediately
        skippedIdsRef.current = [
          ...skippedIdsRef.current.filter((id) => id !== departing.id),
          departing.id,
        ].slice(-40);
      }

      const nextState = advanceFreeFeedState(
        stateRef.current,
        departing,
        selection.triggeredRetrySkillId,
      );
      stateRef.current = nextState;
      advanceFreeFeed(departing, selection.triggeredRetrySkillId);
      sessionCardIndexRef.current += 1;
      setHasAdvancedOnce(true);
      setPullOffset(0);
      setReadyToAdvance(false);

      if (source !== "gesture") {
        wheelControllerRef.current.lockAfterAdvance(performance.now());
      }

      const reduced = prefersReducedMotion();
      if (reduced) {
        commitNextQuestion(undefined, undefined, departing.id, nextState);
        advancingRef.current = false;
        return;
      }

      setTransitionPhase("exiting");
      window.setTimeout(() => {
        commitNextQuestion(undefined, undefined, departing.id, nextState);
        setTransitionPhase("entering");
        advancingRef.current = false;
        window.setTimeout(() => {
          setTransitionPhase("idle");
        }, 250);
      }, 145);
    },
    [selection, cardAnswer, advanceFreeFeed, commitNextQuestion],
  );

  const handleAdvanceRef = useRef(handleAdvance);
  handleAdvanceRef.current = handleAdvance;

  const handleSelectChoice = useCallback(
    (choiceIndex: number) => {
      if (!currentQuestion) return;
      if (cardAnswer !== null || answeredCardKeyRef.current === cardKey) return;
      if (performance.now() < suppressClickUntilRef.current) return;

      answeredCardKeyRef.current = cardKey;
      answeredAtRef.current = Date.now();

      // Subtle tactile feedback on supporting mobile devices
      if (
        !prefersReducedMotion() &&
        typeof navigator !== "undefined" &&
        typeof navigator.vibrate === "function"
      ) {
        try {
          navigator.vibrate(10);
        } catch {
          // ignore
        }
      }

      const elapsedSeconds = Math.max(
        1,
        Math.round((Date.now() - cardStartedAtRef.current) / 1000),
      );
      const attemptKey = `free-${cardKey}-${currentQuestion.id}-${answeredAtRef.current}`;

      const result = submitFreeAnswer({
        questionId: currentQuestion.id,
        selectedIndex: choiceIndex,
        usedHint: false,
        elapsedSeconds,
        attemptKey,
      });

      setCardAnswer({
        selectedIndex: choiceIndex,
        correct: result.correct,
        isBreakthrough: result.isBreakthrough,
      });
    },
    [currentQuestion, cardAnswer, cardKey, submitFreeAnswer],
  );

  const handleFilterChange = useCallback(
    (nextFilter: FeedFilter) => {
      if (requestedSkill) {
        router.replace("/", { scroll: false });
      }
      skippedIdsRef.current = [];
      sessionCardIndexRef.current = 0;
      wheelControllerRef.current.reset();
      touchControllerRef.current.reset();
      setActiveFilter(nextFilter);
      setFeedFilter(nextFilter);
      commitNextQuestion(nextFilter, false, null);
    },
    [requestedSkill, router, setFeedFilter, commitNextQuestion],
  );

  const handleEnableReview = useCallback(() => {
    skippedIdsRef.current = [];
    setFeedReviewMode(true);
    commitNextQuestion(activeFilter, true, null);
  }, [activeFilter, setFeedReviewMode, commitNextQuestion]);

  const hasFeedMounted = hydrated && selection !== null;

  // Attach non-passive wheel & touch listeners to the scrollable card viewport
  useEffect(() => {
    if (!hasFeedMounted) return;
    const el = scrollRef.current;
    if (!el) return;

    const isOverlayOpen = () =>
      filterMenuOpenRef.current ||
      methodSkillIdRef.current !== null ||
      Boolean(document.querySelector('[aria-modal="true"]'));

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || isOverlayOpen()) return;
      if (advancingRef.current) {
        if (e.deltaY > 0) e.preventDefault();
        return;
      }
      const { canScrollDown, atBottom } = getScrollContext(e.target, el);
      const res = wheelControllerRef.current.processWheel({
        deltaY: e.deltaY,
        deltaX: e.deltaX,
        deltaMode: e.deltaMode,
        nowMs: performance.now(),
        atBottom,
        canScrollDown,
      });

      if (res.preventDefault) {
        e.preventDefault();
      }

      if (res.action === "advance") {
        handleAdvanceRef.current("gesture");
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      // A brand-new intentional touch immediately clears any previous swipe click-suppression
      suppressClickUntilRef.current = 0;
      if (isOverlayOpen() || advancingRef.current) return;
      if (e.touches.length !== 1) {
        touchControllerRef.current.reset();
        setPullOffset(0);
        setReadyToAdvance(false);
        return;
      }
      const t = e.touches[0];
      const { atBottom } = getScrollContext(e.target, el);
      touchControllerRef.current.onStart({
        x: t.clientX,
        y: t.clientY,
        nowMs: performance.now(),
        atBottom,
      });
    };

    const onTouchMove = (e: TouchEvent) => {
      if (isOverlayOpen() || advancingRef.current) return;
      if (e.touches.length !== 1) {
        touchControllerRef.current.reset();
        setPullOffset(0);
        setReadyToAdvance(false);
        return;
      }
      const t = e.touches[0];
      const res = touchControllerRef.current.onMove({
        x: t.clientX,
        y: t.clientY,
        nowMs: performance.now(),
        touchCount: e.touches.length,
      });

      if (res.suppressClick) {
        suppressClickUntilRef.current = performance.now() + 220;
      }
      if (res.preventDefault) {
        e.preventDefault();
      }
      setPullOffset(res.pullOffset);
      setReadyToAdvance(res.readyToAdvance);
    };

    const onTouchEnd = () => {
      const res = touchControllerRef.current.onEnd({ nowMs: performance.now() });
      if (res.suppressClick) {
        suppressClickUntilRef.current = performance.now() + 180;
      }
      setPullOffset(0);
      setReadyToAdvance(false);
      if (res.action === "advance") {
        handleAdvanceRef.current("gesture");
      }
    };

    const onTouchCancel = () => {
      touchControllerRef.current.reset();
      setPullOffset(0);
      setReadyToAdvance(false);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("touchcancel", onTouchCancel, { passive: true });

    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchCancel);
    };
  }, [hasFeedMounted]);

  // Keyboard shortcuts: A-E / 1-5 to answer immediately; Enter after answer to go next
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || isTypingTarget(e.target)) return;
      if (filterMenuOpen || methodSkillId || document.querySelector('[aria-modal="true"]')) return;
      if (!currentQuestion) return;

      const key = e.key.toLowerCase();
      if (!cardAnswer) {
        const letter = ["a", "b", "c", "d", "e"].indexOf(key);
        const digit = ["1", "2", "3", "4", "5"].indexOf(key);
        if (letter >= 0 || digit >= 0) {
          e.preventDefault();
          handleSelectChoice(letter >= 0 ? letter : digit);
        }
      } else if (key === "enter") {
        if (Date.now() - answeredAtRef.current < 350) {
          e.preventDefault();
          return;
        }
        const interactive =
          e.target instanceof HTMLElement
            ? e.target.closest('button, a, summary, [role="radio"]')
            : null;
        if (interactive && interactive !== nextBtnRef.current) return;
        e.preventDefault();
        handleAdvance("keyboard");
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [currentQuestion, cardAnswer, filterMenuOpen, methodSkillId, handleSelectChoice, handleAdvance]);

  const answeredIds = useMemo(
    () => new Set(state.attempts.map((a) => a.questionId)),
    [state.attempts],
  );

  if (!hydrated || !selection) {
    return <div className="mx-auto h-full max-w-[42rem] px-5 py-10" aria-busy="true" />;
  }

  const passage = currentQuestion?.passageId
    ? PASSAGE_MAP[currentQuestion.passageId]
    : null;
  const quotes =
    currentQuestion && cardAnswer ? extractPassageQuotes(currentQuestion) : [];

  const topicLabel = currentQuestion
    ? `${SUBJECT_NAMES[currentQuestion.subtest]} · ${
        FEED_SKILL_LABELS[currentQuestion.skillId] ??
        SKILL_MAP[currentQuestion.skillId]?.shortTitle ??
        ""
      }`
    : filterTriggerLabel(activeFilter);

  const cardMotionClass =
    transitionPhase === "exiting"
      ? "feed-card-exit"
      : transitionPhase === "entering"
        ? "feed-card-enter"
        : "";

  const pullStyle: React.CSSProperties | undefined =
    pullOffset > 0
      ? {
          transform: `translate3d(0, ${-pullOffset}px, 0)`,
          transition: "none",
        }
      : {
          transform: "translate3d(0, 0, 0)",
          transition: "transform 180ms cubic-bezier(0.22, 1, 0.36, 1)",
        };

  return (
    <div className="relative flex h-full flex-col overflow-hidden">
      <div
        ref={scrollRef}
        data-feed-scroll="true"
        onClickCapture={(e) => {
          if (performance.now() < suppressClickUntilRef.current) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        className="flex-1 min-h-0 overflow-y-auto overscroll-y-contain"
      >
        <div
          key={cardKey}
          data-question-id={currentQuestion?.id ?? "exhausted"}
          style={pullStyle}
          className={`mx-auto w-full px-5 pb-5 pt-5 sm:px-8 sm:pb-10 sm:pt-9 lg:pt-12 ${
            passage ? "max-w-[72rem]" : "max-w-[42rem]"
          } ${cardMotionClass}`}
        >
          {/* En-tête discret : Matière · Compétence + contrôle Matières */}
          <div className="flex items-center justify-between gap-3">
            <p
              data-feed-topic="true"
              className="min-w-0 truncate text-[0.92rem] font-medium text-[var(--ink-2)]"
            >
              {topicLabel}
              {selection.isReview ? (
                <span className="ml-2 text-[0.84rem] font-normal text-[var(--ink-3)]">
                  · Révision
                </span>
              ) : null}
            </p>
            <SubjectFilterMenu
              filter={activeFilter}
              answeredIds={answeredIds}
              onSelect={handleFilterChange}
              onOpenChange={setFilterMenuOpen}
            />
          </div>

          {selection.exhaustedUnseen || !currentQuestion ? (
            /* Fin des exercices inédits pour ce filtre : proposition claire de révision */
            <section className="settle mt-10 max-w-[38rem] space-y-5">
              <h1 className="font-display text-[1.75rem] font-bold leading-[1.15] sm:text-[2.1rem]">
                {filterExhaustedTitle(activeFilter, selection.totalInFilter)}
              </h1>
              <p className="text-[1.04rem] leading-relaxed text-[var(--ink-2)]">
                Tu peux revoir des exercices déjà rencontrés (en commençant par tes erreurs),
                changer de matière ou passer en examen blanc pour les 90 questions réservées.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleEnableReview}
                  className="btn-primary"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Revoir des exercices déjà vus
                </button>
                {activeFilter.kind !== "for_me" ? (
                  <button
                    type="button"
                    onClick={() => handleFilterChange({ kind: "for_me" })}
                    className="btn-quiet"
                  >
                    Revenir à « Pour moi »
                  </button>
                ) : null}
                <Link href="/examen" className="link-action min-h-[44px] px-1">
                  Examen blanc
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </section>
          ) : (
            /* Exercice courant */
            <div
              className={
                passage
                  ? "mt-5 grid grid-cols-1 gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12"
                  : "mt-5"
              }
            >
              {passage ? (
                <PassagePanel passage={passage} quotes={quotes} hasBottomNav />
              ) : null}

              <div className="min-w-0 scroll-mt-10" id={passage ? "question" : undefined}>
                <h1 className="whitespace-pre-line text-[1.22rem] font-medium leading-[1.5] text-[var(--ink)] sm:text-[1.35rem]">
                  {fr(currentQuestion.prompt)}
                </h1>

                {currentQuestion.statements ? (
                  <div className="mt-4 space-y-2 border-l-2 border-[var(--rule-strong)] pl-4 text-[1.06rem] leading-relaxed">
                    {currentQuestion.statements.map((st, idx) => (
                      <p key={idx}>{fr(st)}</p>
                    ))}
                  </div>
                ) : null}

                {currentQuestion.visual ? (
                  <div className="mt-5">
                    <SpatialPromptDisplay visual={currentQuestion.visual} />
                  </div>
                ) : null}

                <div className="mt-6">
                  <ChoiceList
                    question={currentQuestion}
                    selected={cardAnswer ? cardAnswer.selectedIndex : null}
                    onSelect={handleSelectChoice}
                    revealedIndex={cardAnswer ? cardAnswer.selectedIndex : null}
                    label="Choisis ta réponse"
                  />
                </div>

                <div ref={correctionContainerRef} aria-live="polite">
                  {cardAnswer ? (
                    <div className="mt-6 border-t border-[var(--rule)] pt-5">
                      <Correction
                        question={currentQuestion}
                        selectedIndex={cardAnswer.selectedIndex}
                        usedHint={false}
                        isBreakthrough={cardAnswer.isBreakthrough}
                        onOpenMethod={() => setMethodSkillId(currentQuestion.skillId)}
                      />
                    </div>
                  ) : null}
                </div>

                {/* Bouton Suivant toujours visible et accessible au clavier */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <button
                    ref={nextBtnRef}
                    type="button"
                    data-feed-next="true"
                    onClick={() => handleAdvance("button")}
                    className={
                      cardAnswer
                        ? "btn-ink w-full sm:w-auto"
                        : "btn-quiet text-[0.95rem]"
                    }
                  >
                    Suivant
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  {!hasAdvancedOnce ? (
                    <p
                      data-gesture-hint="true"
                      className="flex items-center gap-1.5 text-[0.86rem] text-[var(--ink-3)]"
                    >
                      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="md:hidden">Glisser vers le haut pour la suite</span>
                      <span className="hidden md:inline">Molette ou trackpad pour la suite</span>
                    </p>
                  ) : null}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Indicateur discret lors d’un glissement volontaire vers le haut en bas d’exercice */}
      {pullOffset > 8 ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex justify-center"
        >
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold shadow-sm transition-colors ${
              readyToAdvance
                ? "bg-[var(--ultra)] text-white"
                : "border border-[var(--rule-strong)] bg-[var(--paper-raised)] text-[var(--ink-2)]"
            }`}
          >
            <ArrowUp className="h-3.5 w-3.5" />
            {readyToAdvance ? "Relâcher pour suivant" : "Glisser pour suivant"}
          </span>
        </div>
      ) : null}

      <MethodDrawer
        skillId={methodSkillId}
        onClose={() => setMethodSkillId(null)}
      />
    </div>
  );
}
