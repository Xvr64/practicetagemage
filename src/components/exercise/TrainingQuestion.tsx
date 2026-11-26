"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { ChoiceList } from "@/components/exercise/ChoiceList";
import { Correction } from "@/components/exercise/Correction";
import { PassagePanel } from "@/components/exercise/Passage";
import { SpatialPromptDisplay } from "@/components/SpatialFigure";
import { PASSAGE_MAP } from "@/data/passages";
import { extractPassageQuotes } from "@/lib/annotations";
import { fr } from "@/lib/typo";
import type { ActiveTrainingSession, Question } from "@/types/domain";

export type RecordedAnswer = ActiveTrainingSession["answers"][string];

function formatClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function isTypingTarget(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement ||
    (target instanceof HTMLElement && target.isContentEditable)
  );
}

function interactiveTarget(target: EventTarget | null): HTMLElement | null {
  if (!(target instanceof HTMLElement)) return null;
  return target.closest<HTMLElement>('button, a, summary, [role="radio"]');
}

/**
 * Une question d’entraînement : choisir → Valider → correction annotée → continuer.
 * Utilisée telle quelle sur l’accueil et dans la séance.
 */
export function TrainingQuestion({
  question,
  recorded,
  onSubmit,
  onContinue,
  continueLabel,
  meta,
  title,
  showClock = false,
  allowHint = true,
  passageAlreadyRead = false,
  footer,
}: {
  question: Question;
  recorded: RecordedAnswer | null;
  onSubmit: (params: {
    selectedIndex: number;
    usedHint: boolean;
    elapsedSeconds: number;
  }) => void;
  onContinue: () => void;
  continueLabel: string;
  meta: React.ReactNode;
  title?: string;
  showClock?: boolean;
  allowHint?: boolean;
  passageAlreadyRead?: boolean;
  footer?: React.ReactNode;
}) {
  const [selected, setSelected] = useState<number | null>(
    recorded ? recorded.selectedIndex : null,
  );
  const [showHint, setShowHint] = useState<boolean>(recorded?.usedHint ?? false);
  const [elapsed, setElapsed] = useState<number>(recorded?.elapsedSeconds ?? 0);
  const startRef = useRef<number>(Date.now());
  const lockRef = useRef<string | null>(null);
  const validatedAtRef = useRef<number>(0);
  const continueRef = useRef<HTMLButtonElement>(null);

  // Nouvelle question : on repart de zéro (ou de la réponse déjà enregistrée)
  useEffect(() => {
    lockRef.current = null;
    if (recorded) {
      setSelected(recorded.selectedIndex);
      setShowHint(recorded.usedHint);
      setElapsed(recorded.elapsedSeconds);
      return;
    }
    setSelected(null);
    setShowHint(false);
    setElapsed(0);
    startRef.current = Date.now();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question.id]);

  useEffect(() => {
    if (recorded || !showClock) return;
    const t = window.setInterval(() => {
      setElapsed(Math.max(0, Math.round((Date.now() - startRef.current) / 1000)));
    }, 500);
    return () => window.clearInterval(t);
  }, [recorded, showClock, question.id]);

  const validate = useCallback(() => {
    if (recorded || selected === null) return;
    if (lockRef.current === question.id) return;
    lockRef.current = question.id;
    validatedAtRef.current = Date.now();
    onSubmit({
      selectedIndex: selected,
      usedHint: showHint,
      elapsedSeconds: Math.max(1, Math.round((Date.now() - startRef.current) / 1000)),
    });
  }, [recorded, selected, question.id, onSubmit, showHint]);

  // Après validation, le focus va sur « Continuer » (la correction est annoncée via aria-live)
  useEffect(() => {
    if (recorded && Date.now() - validatedAtRef.current < 1500) {
      continueRef.current?.focus({ preventScroll: true });
    }
  }, [recorded]);

  // Clavier : A–E ou 1–5 pour choisir, Entrée pour valider puis continuer, I pour l’indice
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || isTypingTarget(e.target)) return;
      if (document.querySelector('[aria-modal="true"]')) return;
      const key = e.key.toLowerCase();
      if (!recorded) {
        const letter = ["a", "b", "c", "d", "e"].indexOf(key);
        const digit = ["1", "2", "3", "4", "5"].indexOf(key);
        if (letter >= 0 || digit >= 0) {
          e.preventDefault();
          setSelected(letter >= 0 ? letter : digit);
        } else if ((key === "i" || key === "h") && allowHint) {
          e.preventDefault();
          setShowHint(true);
        } else if (key === "enter" && selected !== null) {
          // Sur un bouton ou un lien ciblé, Entrée garde son comportement natif
          if (interactiveTarget(e.target)) return;
          e.preventDefault();
          validate();
        }
      } else if (key === "enter") {
        if (Date.now() - validatedAtRef.current < 350) {
          e.preventDefault();
          return;
        }
        const target = interactiveTarget(e.target);
        if (target && target !== continueRef.current) return;
        e.preventDefault();
        onContinue();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [recorded, selected, validate, onContinue, allowHint]);

  const passage = question.passageId ? PASSAGE_MAP[question.passageId] : null;
  const quotes = recorded ? extractPassageQuotes(question) : [];

  const body = (
    <div className="min-w-0 scroll-mt-16" id={passage ? "question" : undefined}>
      <div className="flex items-baseline justify-between gap-4 text-[0.95rem] text-[var(--ink-2)]">
        <div className="min-w-0">{meta}</div>
        {showClock ? (
          <span
            className="font-mono-tabular shrink-0 text-sm text-[var(--ink-2)]"
            aria-label={`Temps sur cette question : ${elapsed} secondes`}
          >
            {formatClock(elapsed)}
          </span>
        ) : null}
      </div>

      {title ? (
        <h1 className="mt-3 font-display text-[2rem] font-bold leading-[1.08] sm:text-[2.6rem]">
          {title}
        </h1>
      ) : null}

      <div className={title ? "mt-5" : "mt-4"}>
        {React.createElement(
          title ? "p" : "h1",
          {
            className:
              "whitespace-pre-line text-[1.2rem] font-medium leading-[1.5] text-[var(--ink)] sm:text-[1.35rem]",
          },
          fr(question.prompt),
        )}

        {question.statements ? (
          <div className="mt-4 space-y-2 border-l-2 border-[var(--rule-strong)] pl-4 text-[1.08rem] leading-relaxed">
            {question.statements.map((st, idx) => (
              <p key={idx}>{fr(st)}</p>
            ))}
          </div>
        ) : null}

        {question.visual ? (
          <div className="mt-5">
            <SpatialPromptDisplay visual={question.visual} />
          </div>
        ) : null}
      </div>

      {showHint && !recorded ? (
        <p className="settle mt-5 max-w-[60ch] border-l-2 border-[var(--ultra)] pl-4 text-[1rem] leading-relaxed text-[var(--ink-2)]">
          <span className="font-semibold text-[var(--ultra)]">Indice. </span>
          {fr(question.hint)}
        </p>
      ) : null}

      <div className="mt-6">
        <ChoiceList
          question={question}
          selected={selected}
          onSelect={(i) => {
            if (!recorded) setSelected(i);
          }}
          revealedIndex={recorded ? recorded.selectedIndex : null}
          label="Choisis ta réponse"
        />
      </div>

      {!recorded ? (
        <div className="mt-5 flex min-h-[48px] flex-wrap items-center gap-x-6 gap-y-3">
          <button
            type="button"
            onClick={validate}
            className={`btn-primary min-w-[140px] ${selected === null ? "invisible" : ""}`}
            aria-hidden={selected === null}
            tabIndex={selected === null ? -1 : 0}
          >
            Valider
          </button>
          {allowHint && !showHint ? (
            <button
              type="button"
              onClick={() => setShowHint(true)}
              className="link-quiet min-h-[44px] text-[0.95rem]"
            >
              Un indice ?
            </button>
          ) : null}
        </div>
      ) : null}

      <div aria-live="polite">
        {recorded ? (
          <div className="mt-8 border-t border-[var(--rule)] pt-6">
            <Correction
              question={question}
              selectedIndex={recorded.selectedIndex}
              usedHint={recorded.usedHint}
              isBreakthrough={recorded.isBreakthrough}
              elapsedSeconds={showClock ? recorded.elapsedSeconds : undefined}
            />
            <div className="mt-6">
              <button
                type="button"
                ref={continueRef}
                onClick={onContinue}
                className="btn-ink w-full sm:w-auto"
              >
                {continueLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : null}
      </div>

      {footer ? <div className="mt-8">{footer}</div> : null}
    </div>
  );

  if (!passage) {
    return <div className="mx-auto w-full max-w-[42rem]">{body}</div>;
  }

  return (
    <div className="mx-auto grid w-full max-w-[72rem] grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
      <PassagePanel passage={passage} quotes={quotes} alreadyRead={passageAlreadyRead} />
      {body}
    </div>
  );
}
