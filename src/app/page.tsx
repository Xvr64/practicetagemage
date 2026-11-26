"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { TrainingQuestion } from "@/components/exercise/TrainingQuestion";
import { useDeclic } from "@/context/DeclicProvider";
import { SUBJECT_NAMES } from "@/data/pedagogy";
import { QUESTION_MAP } from "@/data/questions";
import { computeTodayPlan, lessonTitle } from "@/lib/today";
import { createHomeSession } from "@/lib/training";
import type { DurationBudget } from "@/types/domain";

const DURATIONS: DurationBudget[] = [5, 10, 20];

function DiagnosticLink({ onStart }: { onStart: () => void }) {
  return (
    <button type="button" onClick={onStart} className="link-action text-[1rem]">
      Faire le diagnostic complet · 12 questions
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}

function DurationPicker({
  value,
  onChange,
}: {
  value: DurationBudget;
  onChange: (v: DurationBudget) => void;
}) {
  const [open, setOpen] = useState(false);
  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={false}
        className="link-quiet min-h-[44px] text-[0.98rem]"
      >
        Changer de durée
      </button>
    );
  }
  return (
    <fieldset className="settle flex items-center gap-1">
      <legend className="sr-only">Durée de la séance</legend>
      {DURATIONS.map((d) => (
        <button
          key={d}
          type="button"
          aria-pressed={value === d}
          onClick={() => {
            onChange(d);
            setOpen(false);
          }}
          className={`tabular min-h-[44px] rounded-lg px-3 text-[0.98rem] font-medium ${
            value === d
              ? "bg-[var(--ink)] text-white"
              : "text-[var(--ink-2)] hover:bg-[var(--paper-deep)] hover:text-[var(--ink)]"
          }`}
        >
          {d} min
        </button>
      ))}
    </fieldset>
  );
}

export default function TodayPage() {
  const router = useRouter();
  const {
    state,
    hydrated,
    answerHomeQuestion,
    advanceTrainingQuestion,
    startDiagnostic,
    startRecommendation,
    setPreferredMinutes,
  } = useDeclic();

  // Une fois l’exercice d’accueil validé, on garde la correction à l’écran
  // (même si une séance existe désormais) jusqu’à ce que l’étudiant continue.
  const [inlineQuestionId, setInlineQuestionId] = useState<string | null>(null);
  const firstSessionPreview = useMemo(() => createHomeSession([]), []);
  const continuingRef = useRef(false);

  const plan = useMemo(() => computeTodayPlan(state), [state]);

  if (!hydrated) {
    return <div className="mx-auto min-h-[60vh] max-w-[42rem] px-5 py-10" aria-busy="true" />;
  }

  const launchDiagnostic = () => {
    startDiagnostic();
    router.push("/session");
  };

  // ------------------------------------------------------------------
  // Première visite, ou exercice d’accueil tout juste validé
  // ------------------------------------------------------------------
  const inlineId =
    inlineQuestionId ??
    (plan.kind === "first" ? firstSessionPreview.questionIds[0] : null);
  const inlineQuestion = inlineId ? QUESTION_MAP[inlineId] : null;
  const inlineRecorded =
    inlineId && state.activeTraining?.answers[inlineId]
      ? state.activeTraining.answers[inlineId]
      : null;

  if (inlineQuestion && (plan.kind === "first" || inlineRecorded)) {
    const duration = state.activeTraining?.durationMinutes ?? firstSessionPreview.durationMinutes;
    return (
      <div className="px-5 pb-12 pt-7 sm:px-8 sm:pt-14 lg:pt-24">
        <TrainingQuestion
          question={inlineQuestion}
          recorded={inlineRecorded}
          allowHint={false}
          meta={
            <span>
              {SUBJECT_NAMES[inlineQuestion.subtest]} · {duration} min
            </span>
          }
          title={lessonTitle(inlineQuestion.skillId)}
          onSubmit={(params) => {
            setInlineQuestionId(inlineQuestion.id);
            answerHomeQuestion({ questionId: inlineQuestion.id, ...params });
          }}
          continueLabel="Continuer ma séance"
          onContinue={() => {
            if (continuingRef.current) return;
            continuingRef.current = true;
            advanceTrainingQuestion();
            router.push("/session");
          }}
          footer={!inlineRecorded ? <DiagnosticLink onStart={launchDiagnostic} /> : null}
        />
      </div>
    );
  }

  // ------------------------------------------------------------------
  // Une séance est en cours : la reprendre
  // ------------------------------------------------------------------
  if (plan.kind === "resume-training") {
    const { session, position } = plan;
    const resume = () => {
      const currentId = session.questionIds[session.currentIndex];
      if (currentId && session.answers[currentId]) advanceTrainingQuestion();
      router.push("/session");
    };
    return (
      <div className="mx-auto max-w-[42rem] px-5 pb-12 pt-10 sm:px-8 sm:pt-20">
        <p className="text-[1rem] text-[var(--ink-2)]">Séance en cours</p>
        <h1 className="mt-2 font-display text-[2.2rem] font-bold leading-[1.08] sm:text-[2.8rem]">
          {plan.title}
        </h1>
        <p className="tabular mt-3 text-[1.1rem] text-[var(--ink-2)]">
          {position.answered === position.total
            ? "Toutes les questions sont faites : il reste ton bilan."
            : `Question ${position.next} sur ${position.total}`}
        </p>
        <div className="mt-8">
          <button type="button" onClick={resume} className="btn-primary min-w-[180px]">
            Reprendre
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  if (plan.kind === "resume-exam") {
    return (
      <div className="mx-auto max-w-[42rem] px-5 pb-12 pt-10 sm:px-8 sm:pt-20">
        <p className="text-[1rem] text-[var(--ink-2)]">Épreuve en cours, le chrono tourne</p>
        <h1 className="mt-2 font-display text-[2.2rem] font-bold leading-[1.08] sm:text-[2.8rem]">
          {plan.title}
        </h1>
        <div className="mt-8">
          <Link href="/examen" className="btn-primary min-w-[180px]">
            Reprendre
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------------
  // Retour : UNE recommandation issue du moteur
  // ------------------------------------------------------------------
  if (plan.kind === "recommendation") {
    const { rec } = plan;
    return (
      <div className="mx-auto max-w-[42rem] px-5 pb-12 pt-10 sm:px-8 sm:pt-20">
        <p className="text-[1rem] text-[var(--ink-2)]">{plan.heading}</p>
        <h1 className="mt-2 font-display text-[2.2rem] font-bold leading-[1.08] sm:text-[2.8rem]">
          {plan.title}
        </h1>
        <p className="mt-3 max-w-[52ch] text-[1.12rem] leading-relaxed">
          {plan.observation}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <button
            type="button"
            onClick={() => {
              startRecommendation(rec);
              router.push("/session");
            }}
            className="btn-primary min-w-[200px]"
          >
            Commencer · <span className="tabular">{rec.durationMinutes}</span> min
          </button>
          <DurationPicker value={state.preferredMinutes} onChange={setPreferredMinutes} />
        </div>
        <div className="mt-14">
          <DiagnosticLink onStart={launchDiagnostic} />
        </div>
      </div>
    );
  }

  return null;
}
