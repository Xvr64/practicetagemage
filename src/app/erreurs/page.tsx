"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { LETTERS } from "@/components/exercise/ChoiceList";
import { Correction } from "@/components/exercise/Correction";
import { PassageText } from "@/components/exercise/Passage";
import { AnimatedNumber } from "@/components/motion/AnimatedNumber";
import { AutoAnimate } from "@/components/motion/AutoAnimate";
import { SpatialPromptDisplay } from "@/components/SpatialFigure";
import { useDeclic } from "@/context/DeclicProvider";
import { useAutoAnimate } from "@/lib/useAutoAnimate";
import { PASSAGE_MAP } from "@/data/passages";
import { SKILL_REWORK, SUBJECT_NAMES, TRAP_REWORK } from "@/data/pedagogy";
import { computeErrorNotebook, type ErrorEntry } from "@/lib/errors";
import { extractPassageQuotes } from "@/lib/annotations";
import { fr } from "@/lib/typo";

const STATUS_TEXT: Record<ErrorEntry["status"], string> = {
  to_review: "À revoir",
  reviewed: "Correction relue, à confirmer sur un exercice neuf",
  method_validated: "Validée sur un exercice neuf",
};

function reworkLabel(entry: ErrorEntry): string {
  const q = entry.question;
  const trap = q.traps?.find((t) => t.choiceIndex === entry.selectedIndex);
  return trap ? TRAP_REWORK[trap.tag] : SKILL_REWORK[q.skillId] ?? "Revoir ce point";
}

export default function ErreursPage() {
  const router = useRouter();
  const { state, hydrated, markErrorReviewed } = useDeclic();
  const [openId, setOpenId] = useState<string | null>(null);
  const [focusSkill, setFocusSkill] = useState<string | null>(null);
  const openListRef = useAutoAnimate<HTMLUListElement>();
  const validatedListRef = useAutoAnimate<HTMLUListElement>();

  const entries = useMemo(() => {
    return computeErrorNotebook(state)
      .flatMap((g) => g.entries)
      .sort((a, b) => {
        const rank = (e: ErrorEntry) => (e.status === "method_validated" ? 1 : 0);
        if (rank(a) !== rank(b)) return rank(a) - rank(b);
        return new Date(b.lastMissedAt).getTime() - new Date(a.lastMissedAt).getTime();
      });
  }, [state]);

  const open = entries.filter((e) => e.status !== "method_validated");
  const validated = entries.filter((e) => e.status === "method_validated");

  // Arrivée depuis Parcours (« Revoir mon erreur ») : on ouvre directement la bonne entrée
  useEffect(() => {
    if (!hydrated) return;
    const skill = new URLSearchParams(window.location.search).get("competence");
    if (!skill) return;
    setFocusSkill(skill);
    const target = entries.find((e) => e.question.skillId === skill && e.status !== "method_validated");
    if (target) {
      setOpenId(target.question.id);
      markErrorReviewed(target.question.id);
      window.setTimeout(() => {
        document.getElementById(`erreur-${target.question.id}`)?.scrollIntoView({ block: "start" });
      }, 50);
    }
    // une seule fois, à l’arrivée
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

  if (!hydrated) {
    return <div className="min-h-[60vh]" aria-busy="true" />;
  }

  const toggle = (id: string) => {
    const next = openId === id ? null : id;
    setOpenId(next);
    if (next) markErrorReviewed(next);
  };

  const practice = (skillId: string) => {
    router.push(`/?skill=${encodeURIComponent(skillId)}`);
  };

  const renderEntry = (entry: ErrorEntry) => {
    const q = entry.question;
    const isOpen = openId === q.id;
    const panelId = `correction-${q.id}`;
    const passage = q.passageId ? PASSAGE_MAP[q.passageId] : null;
    return (
      <AutoAnimate
        as="li"
        key={q.id}
        id={`erreur-${q.id}`}
        className={`scroll-mt-6 border-b border-[var(--rule)] py-4 ${
          focusSkill === q.skillId && entry.status !== "method_validated"
            ? "-ml-4 border-l-2 border-l-[var(--ultra)] pl-[14px]"
            : ""
        }`}
      >
        <div className="flex flex-col gap-2">
          <div className="min-w-0">
            <p className="font-display text-[1.2rem] font-semibold leading-snug">
              {reworkLabel(entry)}
            </p>
            <p className="mt-0.5 text-sm text-[var(--ink-2)]">
              {SUBJECT_NAMES[q.subtest]} · {STATUS_TEXT[entry.status]}
            </p>
          </div>
          <div className="-ml-0.5 flex flex-wrap gap-x-6">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(q.id)}
              className="link-action min-h-[44px]"
            >
              {isOpen ? "Masquer" : "Revoir la correction"}
              <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
            {entry.status !== "method_validated" ? (
              <button
                type="button"
                onClick={() => practice(q.skillId)}
                className="link-quiet min-h-[44px]"
              >
                Un exercice neuf
              </button>
            ) : null}
          </div>
        </div>

        {isOpen ? (
          <div id={panelId} className="settle mt-4 space-y-5">
            {passage ? (
              <details className="group">
                <summary className="link-quiet min-h-[40px] cursor-pointer list-none">
                  <span className="group-open:hidden">Relire le texte · {passage.title}</span>
                  <span className="hidden group-open:inline">Masquer le texte</span>
                </summary>
                <div className="mt-3">
                  <PassageText passage={passage} quotes={extractPassageQuotes(q)} />
                </div>
              </details>
            ) : null}
            <p className="whitespace-pre-line text-[1.08rem] font-medium leading-relaxed">{fr(q.prompt)}</p>
            {q.statements ? (
              <div className="space-y-1.5 border-l-2 border-[var(--rule-strong)] pl-4">
                {q.statements.map((st, i) => (
                  <p key={i}>{st}</p>
                ))}
              </div>
            ) : null}
            {q.visual ? <SpatialPromptDisplay visual={q.visual} /> : null}
            <p className="text-[0.98rem] text-[var(--ink-2)]">
              Tu avais choisi{" "}
              <span className="font-medium text-[var(--wrong)]">
                {q.choiceVisuals
                  ? `la figure ${LETTERS[entry.selectedIndex]}`
                  : fr(q.choices[entry.selectedIndex].replace(/[.\s]+$/, ""))}
              </span>
              .
            </p>
            <Correction
              question={q}
              selectedIndex={entry.selectedIndex}
              usedHint={false}
              isBreakthrough={false}
            />
          </div>
        ) : null}
      </AutoAnimate>
    );
  };

  return (
    <div className="mx-auto max-w-[42rem] px-5 pb-16 pt-8 sm:px-8 sm:pt-14">
      <h1 className="font-display text-[2.2rem] font-bold leading-tight sm:text-[2.6rem]">
        Erreurs
      </h1>

      {entries.length === 0 ? (
        <p className="mt-4 text-[1.1rem] text-[var(--ink-2)]">
          Aucune erreur pour l’instant.
        </p>
      ) : (
        <>
          {open.length > 0 ? (
            <section aria-labelledby="a-retravailler" className="mt-8">
              <h2 id="a-retravailler" className="text-[1rem] text-[var(--ink-2)]">
                <span className="tabular">
                  <AnimatedNumber value={open.length} />
                </span>{" "}
                point{open.length > 1 ? "s" : ""} à retravailler
              </h2>
              <ul ref={openListRef} className="mt-2 border-t border-[var(--rule)]">{open.map(renderEntry)}</ul>
            </section>
          ) : (
            <p className="mt-4 text-[1.1rem] text-[var(--ink-2)]">
              Tout ce que tu avais manqué est validé.
            </p>
          )}

          {validated.length > 0 ? (
            <section aria-labelledby="valides" className="mt-12">
              <h2 id="valides" className="text-[1rem] text-[var(--ink-2)]">
                Validées depuis
              </h2>
              <ul ref={validatedListRef} className="mt-2 border-t border-[var(--rule)]">{validated.map(renderEntry)}</ul>
            </section>
          ) : null}
        </>
      )}
    </div>
  );
}
