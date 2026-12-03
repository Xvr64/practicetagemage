"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { AnimatedNumber } from "@/components/motion/AnimatedNumber";
import { useDeclic } from "@/context/DeclicProvider";
import { OFFICIAL_SUBTESTS } from "@/data/official-format";
import { SUBJECT_NAMES } from "@/data/pedagogy";
import { DIAGNOSTIC_QUESTIONS } from "@/data/questions";
import { sessionPosition } from "@/lib/training";

export default function DiagnosticPage() {
  const router = useRouter();
  const { state, hydrated, startDiagnostic, advanceTrainingQuestion } = useDeclic();

  const diagnosticSummary = useMemo(() => {
    const diagIds = new Set(DIAGNOSTIC_QUESTIONS.map((q) => q.id));
    const latestByQ = new Map<string, boolean>();
    for (const a of state.attempts) {
      if (diagIds.has(a.questionId)) {
        latestByQ.set(a.questionId, a.correct);
      }
    }
    const answered = latestByQ.size;
    const bySubtest = OFFICIAL_SUBTESTS.map((sub) => {
      const qs = DIAGNOSTIC_QUESTIONS.filter((q) => q.subtest === sub.id);
      const done = qs.filter((q) => latestByQ.has(q.id)).length;
      const right = qs.filter((q) => latestByQ.get(q.id) === true).length;
      return { id: sub.id, name: SUBJECT_NAMES[sub.id], done, right, total: qs.length };
    });
    return { answered, total: DIAGNOSTIC_QUESTIONS.length, bySubtest };
  }, [state.attempts]);

  if (!hydrated) {
    return <div className="min-h-[60vh]" aria-busy="true" />;
  }

  const activeDiagnostic =
    state.activeTraining?.kind === "diagnostic" ? state.activeTraining : null;
  const position = activeDiagnostic ? sessionPosition(activeDiagnostic) : null;

  const launch = () => {
    startDiagnostic();
    router.push("/session");
  };

  const resume = () => {
    if (!activeDiagnostic) return;
    const currentId = activeDiagnostic.questionIds[activeDiagnostic.currentIndex];
    if (currentId && activeDiagnostic.answers[currentId]) {
      advanceTrainingQuestion();
    }
    router.push("/session");
  };

  return (
    <div className="mx-auto max-w-[42rem] px-5 pb-16 pt-8 sm:px-8 sm:pt-14">
      <h1 className="font-display text-[2.2rem] font-bold leading-tight sm:text-[2.6rem]">
        Diagnostic
      </h1>
      <p className="mt-3 max-w-[54ch] text-[1.08rem] leading-relaxed text-[var(--ink-2)]">
        Douze questions courtes — deux par matière, sans chrono — pour repérer tes
        premières priorités et ajuster ton fil d’entraînement.
      </p>

      {activeDiagnostic && position ? (
        <section className="mt-8 border-l-2 border-[var(--ultra)] pl-5">
          <p className="text-sm font-medium text-[var(--ultra)]">Diagnostic en cours</p>
          <p className="tabular mt-1 text-[1.08rem] font-medium">
            {position.answered === position.total
              ? "Toutes les questions sont faites : il reste ton bilan."
              : `Question ${position.next} sur ${position.total}`}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <button type="button" onClick={resume} className="btn-primary">
              Reprendre le diagnostic
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button type="button" onClick={launch} className="link-quiet min-h-[44px]">
              Recommencer
            </button>
          </div>
        </section>
      ) : (
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <button type="button" onClick={launch} className="btn-primary">
            {diagnosticSummary.answered > 0
              ? "Refaire le diagnostic · 12 questions"
              : "Commencer le diagnostic · 12 questions"}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <Link href="/" className="link-quiet min-h-[44px] inline-flex items-center">
            Retour au fil libre
          </Link>
        </div>
      )}

      {diagnosticSummary.answered > 0 ? (
        <section className="mt-12" aria-labelledby="etat-diag">
          <h2 id="etat-diag" className="text-[0.95rem] font-medium text-[var(--ink-2)]">
            Derniers repères (<AnimatedNumber value={diagnosticSummary.answered} animateOnMount /> sur{" "}
            {diagnosticSummary.total} faites)
          </h2>
          <ul className="mt-3 divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
            {diagnosticSummary.bySubtest.map((s) => (
              <li
                key={s.id}
                className="flex items-center justify-between py-2.5 text-[1rem]"
              >
                <span>{s.name}</span>
                <span className="tabular text-[var(--ink-2)]">
                  {s.done > 0 ? `${s.right} / ${s.done}` : "—"}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
