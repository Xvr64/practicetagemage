"use client";

import React, { useEffect, useRef, useState } from "react";
import { BookOpen, X } from "lucide-react";
import { InkNote } from "@/components/motion/InkNote";
import { splitByQuotes } from "@/lib/annotations";
import type { ReadingPassage } from "@/types/domain";

export function PassageText({
  passage,
  quotes = [],
}: {
  passage: ReadingPassage;
  quotes?: string[];
}) {
  return (
    <div className="space-y-4 text-[1.02rem] leading-[1.75] text-[var(--ink)]">
      {passage.paragraphs.map((p, idx) => (
        <p key={idx} className="relative">
          <span
            className="tabular mr-2 select-none text-sm font-semibold text-[var(--ink-3)]"
            aria-label={`Paragraphe ${idx + 1}`}
          >
            §{idx + 1}
          </span>
          {splitByQuotes(p, quotes).map((seg, i) =>
            seg.marked ? (
              <InkNote
                key={i}
                as="mark"
                type="highlight"
                tone="highlight"
                delay={260}
                duration={560}
                multiline
                className="bg-transparent text-[var(--ink)]"
              >
                {seg.text}
              </InkNote>
            ) : (
              <React.Fragment key={i}>{seg.text}</React.Fragment>
            ),
          )}
        </p>
      ))}
    </div>
  );
}

/**
 * Texte de compréhension.
 * Grand écran : colonne de lecture fixe à gauche de la question.
 * Téléphone : texte en tête (ou replié s’il vient d’être lu) et bouton « Relire le texte »
 * toujours accessible qui ouvre le passage en plein écran.
 */
export function PassagePanel({
  passage,
  quotes = [],
  alreadyRead = false,
  hasBottomNav = false,
}: {
  passage: ReadingPassage;
  quotes?: string[];
  alreadyRead?: boolean;
  hasBottomNav?: boolean;
}) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [inlineVisible, setInlineVisible] = useState(true);
  const inlineRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = inlineRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => setInlineVisible(entry.isIntersecting),
      { threshold: 0 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [alreadyRead]);

  useEffect(() => {
    if (!sheetOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setSheetOpen(false);
      }
    };
    document.addEventListener("keydown", onKey, true);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey, true);
      document.body.style.overflow = prevOverflow;
      opener?.focus?.();
    };
  }, [sheetOpen]);

  return (
    <>
      {/* Grand écran */}
      <aside
        aria-label={`Texte : ${passage.title}`}
        data-scroll-pane="passage"
        className="hidden lg:block lg:sticky lg:top-6 lg:max-h-[calc(100dvh-9rem)] lg:overflow-y-auto lg:pr-6"
      >
        <h2 className="font-display text-xl font-semibold leading-snug">
          {passage.title}
        </h2>
        <div className="mt-4">
          <PassageText passage={passage} quotes={quotes} />
        </div>
      </aside>

      {/* Téléphone et tablette */}
      <div className="lg:hidden" ref={inlineRef}>
        {alreadyRead ? (
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            className="link-action text-[0.95rem]"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Relire le texte · {passage.title}
          </button>
        ) : (
          <section aria-label={`Texte : ${passage.title}`}>
            <a href="#question" className="link-quiet mb-3 inline-flex min-h-[40px] items-center text-[0.95rem]">
              Voir la question d’abord ↓
            </a>
            <h2 className="font-display text-lg font-semibold leading-snug">
              {passage.title}
            </h2>
            <div className="mt-3">
              <PassageText passage={passage} quotes={quotes} />
            </div>
          </section>
        )}
      </div>

      {!alreadyRead && !inlineVisible ? (
        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          className={`fixed right-4 z-30 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--ink)] px-4 text-sm font-semibold text-white shadow-lg lg:hidden ${
            hasBottomNav ? "bottom-16" : "bottom-4"
          }`}
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          Relire le texte
        </button>
      ) : null}

      {sheetOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Texte : ${passage.title}`}
          className="fixed inset-0 z-50 flex flex-col bg-[var(--paper)] lg:hidden"
        >
          <div className="flex items-center justify-between gap-3 border-b border-[var(--rule)] px-4 py-2">
            <p className="font-display truncate text-base font-semibold">
              {passage.title}
            </p>
            <button
              type="button"
              ref={closeRef}
              onClick={() => setSheetOpen(false)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-[var(--ink)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              Revenir à la question
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-5">
            <PassageText passage={passage} quotes={quotes} />
          </div>
        </div>
      ) : null}
    </>
  );
}
