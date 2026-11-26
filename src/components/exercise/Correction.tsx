"use client";

import React from "react";
import { buildCorrection, type AnnotationSegment } from "@/lib/annotations";
import { LETTERS } from "@/components/exercise/ChoiceList";
import { fr } from "@/lib/typo";
import type { Question } from "@/types/domain";

/** Le calcul écrit à la main, en bleu, avec la base du calcul soulignée. */
function WorkedLine({
  segments,
  baseLabel,
}: {
  segments: AnnotationSegment[];
  baseLabel?: string;
}) {
  // On découpe aux flèches pour que la ligne se replie proprement sur téléphone.
  const steps: AnnotationSegment[][] = [[]];
  for (const seg of segments) {
    if (seg.base) {
      steps[steps.length - 1].push(seg);
      continue;
    }
    const parts = seg.text.split("→");
    parts.forEach((part, i) => {
      if (i > 0) steps.push([]);
      if (part) steps[steps.length - 1].push({ text: part, base: false });
    });
  }
  for (const step of steps) {
    if (step.length === 0) continue;
    const first = step[0];
    if (!first.base) first.text = first.text.replace(/^\s+/, "");
    const lastSeg = step[step.length - 1];
    if (!lastSeg.base) lastSeg.text = lastSeg.text.replace(/\s+$/, "");
  }
  const cleanSteps = steps
    .map((st) => st.filter((seg) => seg.text.length > 0))
    .filter((st) => st.length > 0);
  const readable = segments.map((s) => s.text).join("").replace(/→/g, ", puis ");

  let order = 0;
  return (
    <div className="pb-6" aria-label={`Annotation : ${readable}${baseLabel ? `. Souligné : ${baseLabel}` : ""}`} role="img">
      <p
        className="font-display text-[1.35rem] font-semibold leading-[2.6] text-[var(--ultra)] sm:text-[1.6rem]"
        aria-hidden="true"
      >
        {cleanSteps.map((step, si) => (
          <React.Fragment key={si}>
            {si > 0 ? (
              <span
                className="annot-token mx-2 font-normal text-[var(--ultra)]/70"
                style={{ animationDelay: `${(order++) * 110}ms` }}
              >
                →
              </span>
            ) : null}
            <span className="inline-block whitespace-nowrap">
              {step.map((seg, i) => {
                const delay = (order++) * 110;
                if (!seg.base) {
                  return (
                    <span
                      key={i}
                      className="annot-token whitespace-pre"
                      style={{ animationDelay: `${delay}ms` }}
                    >
                      {seg.text}
                    </span>
                  );
                }
                return (
                  <span
                    key={i}
                    className="annot-base annot-token"
                    style={{ animationDelay: `${delay}ms` }}
                  >
                    {seg.text}
                    <svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
                      <path
                        d="M2 6.5 C 20 3, 45 8.5, 70 5 S 92 4, 98 5.5"
                        pathLength={1}
                        style={{ animationDelay: `${delay + 260}ms` }}
                      />
                    </svg>
                    {baseLabel ? (
                      <span
                        className="annot-token annot-label font-sans text-[0.82rem] font-medium leading-none text-[var(--ultra)]"
                        style={{ animationDelay: `${delay + 620}ms` }}
                      >
                        {baseLabel}
                      </span>
                    ) : null}
                  </span>
                );
              })}
            </span>
          </React.Fragment>
        ))}
      </p>
    </div>
  );
}

function answerText(question: Question): string {
  const idx = question.correctIndex;
  if (question.choiceVisuals) return `la figure ${LETTERS[idx]}`;
  const text = question.choices[idx];
  return text.length <= 28 ? fr(text) : `la ${LETTERS[idx]}`;
}

export function Correction({
  question,
  selectedIndex,
  usedHint,
  isBreakthrough,
  elapsedSeconds,
}: {
  question: Question;
  selectedIndex: number;
  usedHint: boolean;
  isBreakthrough: boolean;
  elapsedSeconds?: number;
}) {
  const correct = selectedIndex === question.correctIndex;
  const content = buildCorrection(question, selectedIndex);

  return (
    <div className="settle space-y-4">
      <p className="font-display text-[1.35rem] font-semibold leading-snug sm:text-2xl">
        {correct ? (
          <span className="text-[var(--right)]">
            Juste{usedHint ? ", avec l’indice" : ""}.
          </span>
        ) : (
          <>
            <span className="text-[var(--wrong)]">Pas tout à fait.</span>{" "}
            <span>La réponse est {answerText(question)}.</span>
          </>
        )}
        {elapsedSeconds ? (
          <span className="tabular ml-2 align-middle text-sm font-normal text-[var(--ink-3)]">
            {elapsedSeconds} s
          </span>
        ) : null}
      </p>

      {isBreakthrough ? (
        <p className="text-[1.02rem] font-semibold text-[var(--ultra)]">
          Déclic : tu viens de réussir seul un exercice neuf sur ce point.
        </p>
      ) : null}

      {content.worked ? (
        <WorkedLine
          segments={content.worked.segments}
          baseLabel={content.worked.baseLabel}
        />
      ) : null}

      {content.passageQuotes.length > 0 ? (
        <div className="space-y-2">
          <p className="text-sm font-medium text-[var(--ink-2)]">Dans le texte</p>
          {content.passageQuotes.map((q, i) => (
            <blockquote key={i} className="text-[1.02rem] leading-relaxed">
              «&nbsp;
              <span
                className="annot-mark"
                style={{ animationDelay: `${120 + i * 180}ms` }}
              >
                {q}
              </span>
              &nbsp;»
            </blockquote>
          ))}
        </div>
      ) : null}

      <p className="max-w-[60ch] text-[1.05rem] leading-relaxed">{fr(content.lead)}</p>

      {content.detail ? (
        <details className="group max-w-[60ch]">
          <summary className="link-quiet inline-flex min-h-[40px] cursor-pointer list-none items-center text-[0.95rem]">
            <span className="group-open:hidden">Voir l’explication complète</span>
            <span className="hidden group-open:inline">Masquer l’explication</span>
          </summary>
          <p className="mt-1 text-[0.98rem] leading-relaxed text-[var(--ink-2)]">
            {fr(content.detail)}
          </p>
        </details>
      ) : null}
    </div>
  );
}
