"use client";

import React from "react";
import { BookOpen } from "lucide-react";
import { InkNote } from "@/components/motion/InkNote";
import { buildCorrection, type AnnotationSegment } from "@/lib/annotations";
import { LETTERS } from "@/components/exercise/ChoiceList";
import { fr } from "@/lib/typo";
import type { Question } from "@/types/domain";

/** Le calcul écrit à la main, en bleu, avec opérations au-dessus des flèches et base soulignée. */
function WorkedLine({
  segments,
  arrowLabels,
  baseLabel,
}: {
  segments: AnnotationSegment[];
  arrowLabels?: string[];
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

  const readable = cleanSteps
    .map((step, si) => {
      const txt = step.map((s) => s.text).join("");
      if (si === 0) return txt;
      const op = arrowLabels?.[si - 1];
      return op ? `${op}, puis ${txt}` : `puis ${txt}`;
    })
    .join(", ");

  const hasArrowLabels = Boolean(arrowLabels && arrowLabels.length > 0);

  let order = 0;
  return (
    <div
      className={hasArrowLabels ? "pb-6 pt-4" : "pb-6"}
      aria-label={`Annotation : ${readable}${baseLabel ? `. Souligné : ${baseLabel}` : ""}`}
      role="img"
    >
      <div
        className="flex flex-wrap items-baseline gap-y-8 font-display text-[1.35rem] font-semibold leading-[1.35] text-[var(--ultra)] sm:text-[1.6rem]"
        aria-hidden="true"
      >
        {cleanSteps.map((step, si) => {
          const arrowLabel = si > 0 ? arrowLabels?.[si - 1] : undefined;
          return (
            <React.Fragment key={si}>
              {si > 0 ? (
                <span
                  className="annot-token annot-arrow mx-1.5 sm:mx-2"
                  style={{ animationDelay: `${(order++) * 85}ms` }}
                >
                  {arrowLabel ? (
                    <span className="annot-op font-sans text-[0.75rem] font-semibold tracking-tight text-[var(--ultra)] sm:text-[0.82rem]">
                      {fr(arrowLabel)}
                    </span>
                  ) : null}
                  <span className="font-normal text-[var(--ultra)]/75">→</span>
                </span>
              ) : null}
              <span className="inline-block whitespace-nowrap">
                {step.map((seg, i) => {
                  const delay = (order++) * 85;
                  if (!seg.base) {
                    return (
                      <span
                        key={i}
                        className="annot-token whitespace-pre"
                        style={{ animationDelay: `${delay}ms` }}
                      >
                        {fr(seg.text)}
                      </span>
                    );
                  }
                  return (
                    <span
                      key={i}
                      className="annot-base annot-token"
                      style={{ animationDelay: `${delay}ms` }}
                    >
                      {fr(seg.text)}
                      <svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
                        <path
                          d="M2 6.5 C 20 3, 45 8.5, 70 5 S 92 4, 98 5.5"
                          pathLength={1}
                          style={{ animationDelay: `${delay + 180}ms` }}
                        />
                      </svg>
                      {baseLabel ? (
                        <span
                          className="annot-token annot-label font-sans text-[0.78rem] font-medium leading-none text-[var(--ultra)] sm:text-[0.82rem]"
                          style={{ animationDelay: `${delay + 380}ms` }}
                        >
                          {baseLabel}
                        </span>
                      ) : null}
                    </span>
                  );
                })}
              </span>
            </React.Fragment>
          );
        })}
      </div>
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
  onOpenMethod,
}: {
  question: Question;
  selectedIndex: number;
  usedHint: boolean;
  isBreakthrough: boolean;
  elapsedSeconds?: number;
  onOpenMethod?: () => void;
}) {
  const correct = selectedIndex === question.correctIndex;
  const content = buildCorrection(question, selectedIndex);

  return (
    <div className="correction-reveal space-y-4">
      <p className="relative font-display text-[1.35rem] font-semibold leading-snug sm:text-2xl">
        {correct ? (
          <span className="text-[var(--right)]">
            Juste{usedHint ? ", avec l’indice" : ""}.
          </span>
        ) : (
          <>
            <span className="text-[var(--wrong)]">Pas tout à fait.</span>{" "}
            <span>
              La réponse est{" "}
              <InkNote
                type="underline"
                tone="right"
                delay={340}
                duration={480}
                strokeWidth={2}
                multiline={false}
              >
                {answerText(question)}
              </InkNote>
              .
            </span>
          </>
        )}
        {elapsedSeconds ? (
          <span className="tabular ml-2 align-middle text-sm font-normal text-[var(--ink-3)]">
            {elapsedSeconds} s
          </span>
        ) : null}
      </p>

      {isBreakthrough ? (
        <p className="relative text-[1.02rem] font-semibold text-[var(--ultra)]">
          <InkNote
            type="circle"
            tone="ultra"
            delay={360}
            duration={520}
            padding={[2, 6]}
            strokeWidth={1.8}
            multiline={false}
          >
            Déclic
          </InkNote>{" "}
          : tu viens de réussir seul un exercice neuf sur ce point.
        </p>
      ) : null}

      {content.worked ? (
        <WorkedLine
          segments={content.worked.segments}
          arrowLabels={content.worked.arrowLabels}
          baseLabel={content.worked.baseLabel}
        />
      ) : null}

      {content.passageQuotes.length > 0 ? (
        <div className="space-y-2">
          <p className="text-sm font-medium text-[var(--ink-2)]">Dans le texte</p>
          {content.passageQuotes.map((q, i) => (
            <blockquote key={i} className="relative text-[1.02rem] leading-relaxed">
              «&nbsp;
              <InkNote
                type="highlight"
                tone="highlight"
                delay={320 + i * 180}
                duration={560}
                multiline
              >
                {q}
              </InkNote>
              &nbsp;»
            </blockquote>
          ))}
        </div>
      ) : null}

      <p className="max-w-[60ch] text-[1.05rem] leading-relaxed">{fr(content.lead)}</p>

      {(onOpenMethod || content.detail) ? (
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-0.5">
          {onOpenMethod ? (
            <button
              type="button"
              onClick={onOpenMethod}
              className="link-action min-h-[40px] text-[0.95rem]"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Voir la méthode
            </button>
          ) : null}

          {content.detail ? (
            <details className="group max-w-[60ch] basis-full">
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
      ) : null}
    </div>
  );
}
