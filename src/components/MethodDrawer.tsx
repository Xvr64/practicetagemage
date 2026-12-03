"use client";

import React from "react";
import { Dialog } from "@/components/Dialog";
import { InkNote } from "@/components/motion/InkNote";
import { METHOD_MAP } from "@/data/methods";
import { SUBJECT_NAMES } from "@/data/pedagogy";
import { SKILL_MAP } from "@/data/skills";

export function MethodDrawer({
  skillId,
  onClose,
  onStartPractice,
}: {
  skillId: string | null;
  onClose: () => void;
  onStartPractice?: (skillId: string) => void;
}) {
  if (!skillId) return null;
  const fiche = METHOD_MAP[skillId];
  const skill = SKILL_MAP[skillId];
  if (!fiche || !skill) return null;

  return (
    <Dialog
      title={fiche.title}
      onClose={onClose}
      footer={
        onStartPractice ? (
          <button
            type="button"
            onClick={() => {
              onClose();
              onStartPractice(skillId);
            }}
            className="btn-primary"
          >
            M’entraîner
          </button>
        ) : null
      }
    >
      <p className="text-[0.95rem] text-[var(--ink-2)]">
        {SUBJECT_NAMES[fiche.subtest]} · {fiche.durationMinutes} min
      </p>
      <p className="mt-3 text-[1.08rem] leading-relaxed">{fiche.hook}</p>
      <ol className="mt-6 space-y-3">
        {fiche.steps.map((step, i) => (
          <li key={i} className="flex gap-4 leading-relaxed">
            <span className="font-display w-4 shrink-0 text-lg font-bold leading-[1.4] text-[var(--ultra)]">
              {i + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
      <section className="mt-7 border-l-2 border-[var(--ultra)] pl-5">
        <h3 className="relative text-[0.95rem] font-semibold text-[var(--ultra)]">
          <InkNote
            type="underline"
            tone="ultra"
            delay={300}
            duration={460}
            strokeWidth={1.8}
            multiline={false}
          >
            Exemple corrigé
          </InkNote>
        </h3>
        <p className="mt-1.5 font-medium leading-relaxed">{fiche.workedExample.statement}</p>
        <p className="mt-1.5 leading-relaxed text-[var(--ink-2)]">{fiche.workedExample.resolution}</p>
        <p className="mt-1.5 leading-relaxed">{fiche.workedExample.takeaway}</p>
      </section>
      <p className="mt-6 leading-relaxed">
        <span className="font-semibold">Le piège : </span>
        {fiche.commonTrap.detail}
      </p>
    </Dialog>
  );
}
