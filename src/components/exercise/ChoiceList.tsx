"use client";

import React from "react";
import { Check, X } from "lucide-react";
import { SpatialTile } from "@/components/SpatialFigure";
import { fr } from "@/lib/typo";
import type { Question } from "@/types/domain";

export const LETTERS = ["A", "B", "C", "D", "E"] as const;

export type ChoiceLayout = "inline" | "stacked" | "figures";

export function choiceLayoutFor(question: Question): ChoiceLayout {
  if (question.choiceVisuals) return "figures";
  const longest = Math.max(...question.choices.map((c) => c.length));
  return longest <= 12 ? "inline" : "stacked";
}

/**
 * Les cinq réponses. Alignées quand elles sont courtes, empilées quand elles sont longues,
 * en grille quand ce sont des figures.
 */
export function ChoiceList({
  question,
  selected,
  onSelect,
  revealedIndex = null,
  disabled = false,
  label = "Réponses",
}: {
  question: Question;
  selected: number | null;
  onSelect: (index: number) => void;
  /** Réponse validée : affiche bonne réponse / choix faux */
  revealedIndex?: number | null;
  disabled?: boolean;
  label?: string;
}) {
  const layout = choiceLayoutFor(question);
  const revealed = revealedIndex !== null;

  const stateFor = (idx: number) => {
    if (revealed) {
      if (idx === question.correctIndex) return "right";
      if (idx === revealedIndex) return "wrong";
      return "faded";
    }
    return selected === idx ? "selected" : "idle";
  };

  const containerClass =
    layout === "inline"
      ? "flex flex-wrap gap-2 sm:gap-2.5"
      : layout === "figures"
        ? "grid grid-cols-3 gap-2.5 sm:grid-cols-5"
        : "flex flex-col gap-2.5";

  return (
    <div role="radiogroup" aria-label={label} className={containerClass}>
      {question.choices.map((choice, idx) => {
        const state = stateFor(idx);
        const visual = question.choiceVisuals?.[idx];
        const isRight = state === "right";
        const isWrong = state === "wrong";
        const srState = isRight
          ? " (bonne réponse)"
          : isWrong
            ? " (ton choix, faux)"
            : "";

        if (layout === "inline") {
          return (
            <button
              key={idx}
              type="button"
              role="radio"
              aria-checked={selected === idx}
              aria-label={`${LETTERS[idx]} : ${choice}${srState}`}
              data-state={state}
              disabled={disabled || revealed}
              onClick={() => onSelect(idx)}
              className="choice tabular min-h-[56px] w-auto min-w-fit flex-1 items-center justify-center whitespace-nowrap px-1.5 py-3 text-center text-base font-semibold sm:min-w-[96px] sm:flex-none sm:px-5 sm:text-lg"
            >
              <span>{fr(choice)}</span>
              {isRight || isWrong ? (
                <span
                  className={`absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full text-white ${
                    isRight ? "bg-[var(--right)]" : "bg-[var(--wrong)]"
                  }`}
                  aria-hidden="true"
                >
                  {isRight ? <Check className="h-3 w-3" strokeWidth={3} /> : <X className="h-3 w-3" strokeWidth={3} />}
                </span>
              ) : null}
            </button>
          );
        }

        if (layout === "figures" && visual) {
          return (
            <button
              key={idx}
              type="button"
              role="radio"
              aria-checked={selected === idx}
              aria-label={`Figure ${LETTERS[idx]} : ${visual.ariaLabel}${srState}`}
              data-state={state}
              disabled={disabled || revealed}
              onClick={() => onSelect(idx)}
              className="choice flex-col items-center gap-1.5 p-2.5"
            >
              <span className="text-sm font-semibold text-[var(--ink-3)]">
                {LETTERS[idx]}
              </span>
              <SpatialTile spec={visual} size={76} className="h-[68px] w-[68px] sm:h-[76px] sm:w-[76px]" />
              {isRight ? (
                <Check className="h-4 w-4 text-[var(--right)]" aria-hidden="true" />
              ) : isWrong ? (
                <X className="h-4 w-4 text-[var(--wrong)]" aria-hidden="true" />
              ) : null}
            </button>
          );
        }

        return (
          <button
            key={idx}
            type="button"
            role="radio"
            aria-checked={selected === idx}
            data-state={state}
            disabled={disabled || revealed}
            onClick={() => onSelect(idx)}
            className="choice min-h-[52px] px-4 py-3 text-[1rem] leading-snug sm:text-[1.05rem]"
          >
            <span
              className={`w-4 shrink-0 pt-px text-sm font-semibold ${
                state === "selected" ? "text-[var(--ultra)]" : "text-[var(--ink-3)]"
              }`}
              aria-hidden="true"
            >
              {LETTERS[idx]}
            </span>
            <span className="flex-1">
              <span className="sr-only">{LETTERS[idx]} : </span>
              {fr(choice)}
              {srState ? <span className="sr-only">{srState}</span> : null}
            </span>
            {isRight ? (
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-[var(--right)]" aria-hidden="true" />
            ) : null}
            {isWrong ? (
              <X className="mt-0.5 h-5 w-5 shrink-0 text-[var(--wrong)]" aria-hidden="true" />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
