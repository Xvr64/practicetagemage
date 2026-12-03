"use client";

import React, { useCallback, useMemo, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TrainingQuestion } from "@/components/exercise/TrainingQuestion";
import { AnimatedNumber } from "@/components/motion/AnimatedNumber";
import { InkNote } from "@/components/motion/InkNote";
import { useDeclic } from "@/context/DeclicProvider";
import { METHOD_MAP } from "@/data/methods";
import { OFFICIAL_SUBTESTS } from "@/data/official-format";
import { SKILL_REWORK, SUBJECT_NAMES, TRAP_REWORK } from "@/data/pedagogy";
import { QUESTION_MAP } from "@/data/questions";
import { computeRecommendations } from "@/lib/recommendation";
import { lessonTitle } from "@/lib/today";
import type { ActiveTrainingSession, MethodFiche } from "@/types/domain";

function SessionBar({
  done,
  total,
  label,
}: {
  done: number;
  total: number;
  label: string;
}) {
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  return (
    <header className="border-b border-[var(--rule)]">
      <div className="mx-auto flex h-12 max-w-[72rem] items-center gap-4 px-4 sm:px-8">
        <Link
          href="/"
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg pr-2 text-[0.95rem] font-medium text-[var(--ink-2)] hover:text-[var(--ink)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Pause
        </Link>
        <div className="flex min-w-0 flex-1 items-center justify-end gap-3">
          <span className="truncate text-sm text-[var(--ink-3)]">{label}</span>
          <div
            className="h-[3px] w-20 shrink-0 overflow-hidden rounded-full bg-[var(--rule)] sm:w-32"
            role="progressbar"
            aria-label="Progression de la séance"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={done}
          >
            <div
              className="h-full bg-[var(--ultra)] transition-[width] duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="tabular shrink-0 text-sm font-medium text-[var(--ink-2)]">
            <AnimatedNumber value={Math.min(done + 1, total)} /> / {total}
          </span>
        </div>
      </div>
    </header>
  );
}

function MethodLesson({
  fiche,
  questionCount,
  onDone,
}: {
  fiche: MethodFiche;
  questionCount: number;
  onDone: () => void;
}) {
  return (
    <article className="settle mx-auto max-w-[42rem] px-5 pb-16 pt-8 sm:px-8 sm:pt-12">
      <p className="text-[0.95rem] text-[var(--ink-2)]">
        {SUBJECT_NAMES[fiche.subtest]} · la méthode en {fiche.durationMinutes} min
      </p>
      <h1 className="mt-2 font-display text-[2rem] font-bold leading-[1.1] sm:text-[2.5rem]">
        {fiche.title}
      </h1>
      <p className="mt-4 text-[1.15rem] leading-relaxed">{fiche.hook}</p>

      <ol className="mt-8 space-y-4">
        {fiche.steps.map((step, i) => (
          <li key={i} className="flex gap-4 text-[1.05rem] leading-relaxed">
            <span className="font-display w-5 shrink-0 text-xl font-bold leading-[1.35] text-[var(--ultra)]">
              {i + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>

      <section className="mt-10 border-l-2 border-[var(--ultra)] pl-5">
        <h2 className="text-[0.95rem] font-semibold text-[var(--ultra)]">Exemple corrigé</h2>
        <p className="mt-2 text-[1.05rem] font-medium leading-relaxed">
          {fiche.workedExample.statement}
        </p>
        <p className="mt-2 text-[1.02rem] leading-relaxed text-[var(--ink-2)]">
          {fiche.workedExample.resolution}
        </p>
      </section>

      <p className="relative mt-8 text-[1.02rem] leading-relaxed">
        <span className="font-semibold">
          <InkNote
            type="underline"
            tone="wrong"
            delay={340}
            duration={460}
            strokeWidth={1.8}
            multiline={false}
          >
            Le piège
          </InkNote>
          {" : "}
        </span>
        {fiche.commonTrap.detail}
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="button" onClick={onDone} className="btn-primary">
          À moi · {questionCount} question{questionCount > 1 ? "s" : ""}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

function SessionSummary({ session }: { session: ActiveTrainingSession }) {
  const router = useRouter();
  const { state, finishTrainingSession } = useDeclic();
  const startingRef = useRef(false);

  const items = session.questionIds
    .map((id) => ({ question: QUESTION_MAP[id], ans: session.answers[id] }))
    .filter((x) => Boolean(x.question && x.ans));
  const total = items.length;
  const correct = items.filter((x) => x.ans.correct).length;
  const totalSeconds = items.reduce((s, x) => s + x.ans.elapsedSeconds, 0);

  const unique = <T,>(arr: T[]) => Array.from(new Set(arr));
  const soloSkills = unique(
    items.filter((x) => x.ans.correct && !x.ans.usedHint).map((x) => x.question.skillId),
  );
  const hintSkills = unique(
    items
      .filter((x) => x.ans.correct && x.ans.usedHint)
      .map((x) => x.question.skillId)
      .filter((id) => !soloSkills.includes(id)),
  );
  const breakthroughSkills = unique(
    items.filter((x) => x.ans.isBreakthrough).map((x) => x.question.skillId),
  );
  const reviewedCorrections = unique(
    items.filter((x) => !x.ans.correct).map((x) => x.question.skillId),
  );
  const toRework = unique(
    items
      .filter((x) => !x.ans.correct)
      .map((x) =>
        x.ans.trapTag ? TRAP_REWORK[x.ans.trapTag] : SKILL_REWORK[x.question.skillId],
      ),
  );

  // État « après séance » : la séance n’est plus active, le moteur recalcule
  const next = useMemo(
    () => computeRecommendations({ ...state, activeTraining: null })[0],
    [state],
  );

  const minutes = Math.max(1, Math.round(totalSeconds / 60));

  const headline: React.ReactNode =
    breakthroughSkills.length > 0 ? (
      "Déclic : une méthode réussie seul sur un exercice neuf."
    ) : total > 0 && correct === total ? (
      "Tout juste."
    ) : correct > 0 ? (
      <>
        <AnimatedNumber value={correct} animateOnMount /> sur {total} justes.
      </>
    ) : (
      "Séance terminée."
    );

  const diagnosticBySubject =
    session.kind === "diagnostic"
      ? OFFICIAL_SUBTESTS.map((sub) => {
          const own = items.filter((x) => x.question.subtest === sub.id);
          return {
            id: sub.id,
            name: SUBJECT_NAMES[sub.id],
            correct: own.filter((x) => x.ans.correct).length,
            total: own.length,
          };
        })
      : null;

  return (
    <article className="settle mx-auto max-w-[42rem] px-5 pb-16 pt-10 sm:px-8 sm:pt-16">
      <p className="text-[0.95rem] text-[var(--ink-2)]">
        Bilan · <span className="tabular">{minutes}</span> min
      </p>
      <h1 className="mt-2 font-display text-[2.1rem] font-bold leading-[1.1] sm:text-[2.6rem]">
        {headline}
      </h1>

      <section className="mt-8 space-y-5" aria-label="Ce que tu as acquis">
        {breakthroughSkills.length > 0 || soloSkills.length > 0 ? (
          <div>
            <h2 className="text-[1rem] font-semibold">Réussi seul</h2>
            <ul className="mt-2 space-y-1.5 text-[1.1rem]">
              {soloSkills.map((id) => (
                <li key={id} className="relative flex items-baseline gap-3">
                  <span className="text-[var(--right)]" aria-hidden="true">✓</span>
                  <span>
                    {lessonTitle(id)}
                    {breakthroughSkills.includes(id) ? (
                      <span className="ml-2 text-[0.95rem] font-semibold text-[var(--ultra)]">
                        <InkNote
                          type="circle"
                          tone="ultra"
                          delay={380}
                          duration={500}
                          padding={[1, 6]}
                          strokeWidth={1.6}
                          multiline={false}
                        >
                          déclic
                        </InkNote>
                      </span>
                    ) : null}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {hintSkills.length > 0 ? (
          <div>
            <h2 className="text-[1rem] font-semibold">Réussi avec l’indice</h2>
            <ul className="mt-2 space-y-1.5 text-[1.1rem]">
              {hintSkills.map((id) => (
                <li key={id}>{lessonTitle(id)}</li>
              ))}
            </ul>
          </div>
        ) : null}

        {soloSkills.length === 0 && hintSkills.length === 0 && reviewedCorrections.length > 0 ? (
          <div>
            <h2 className="text-[1rem] font-semibold">Corrections comprises</h2>
            <ul className="mt-2 space-y-1.5 text-[1.1rem]">
              {reviewedCorrections.map((id) => (
                <li key={id}>{lessonTitle(id)}</li>
              ))}
            </ul>
          </div>
        ) : null}

        {diagnosticBySubject ? (
          <div>
            <h2 className="text-[1rem] font-semibold">Par matière</h2>
            <ul className="mt-2 divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
              {diagnosticBySubject.map((s) => (
                <li key={s.id} className="flex items-center justify-between py-2.5 text-[1.02rem]">
                  <span>{s.name}</span>
                  <span className="tabular text-[var(--ink-2)]">
                    {s.correct} / {s.total}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {toRework.length > 0 ? (
          <div>
            <h2 className="text-[1rem] font-semibold">À revoir</h2>
            <ul className="mt-2 space-y-1.5 text-[1.02rem] text-[var(--ink-2)]">
              {toRework.map((label) => (
                <li key={label}>{label}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      {next ? (
        <section className="mt-12 border-t border-[var(--rule)] pt-8">
          <p className="text-[0.95rem] text-[var(--ink-2)]">Ensuite</p>
          <p className="mt-1 font-display text-[1.6rem] font-semibold leading-tight">
            {lessonTitle(next.skillId)}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <button
              type="button"
              onClick={() => {
                if (startingRef.current) return;
                startingRef.current = true;
                finishTrainingSession();
                router.push(`/?skill=${encodeURIComponent(next.skillId)}`);
              }}
              className="btn-primary"
            >
              Travailler dans le fil
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                finishTrainingSession();
                router.push("/");
              }}
              className="link-quiet min-h-[44px]"
            >
              Revenir au fil libre
            </button>
          </div>
        </section>
      ) : (
        <div className="mt-12">
          <button
            type="button"
            onClick={() => {
              finishTrainingSession();
              router.push("/");
            }}
            className="btn-ink"
          >
            Terminer
          </button>
        </div>
      )}
    </article>
  );
}

export default function SessionPage() {
  const {
    state,
    hydrated,
    dismissMethodIntro,
    submitTrainingAnswer,
    advanceTrainingQuestion,
  } = useDeclic();
  const session = state.activeTraining;

  const currentId =
    session && session.currentIndex < session.questionIds.length
      ? session.questionIds[session.currentIndex]
      : null;

  const advancedFromRef = useRef<string | null>(null);
  const handleContinue = useCallback(() => {
    if (!currentId || advancedFromRef.current === currentId) return;
    advancedFromRef.current = currentId;
    advanceTrainingQuestion();
  }, [currentId, advanceTrainingQuestion]);

  const handleSubmit = useCallback(
    (params: { selectedIndex: number; usedHint: boolean; elapsedSeconds: number }) => {
      if (!currentId) return;
      submitTrainingAnswer({ questionId: currentId, ...params });
    },
    [currentId, submitTrainingAnswer],
  );

  if (!hydrated) {
    return <div className="min-h-[60vh]" aria-busy="true" />;
  }

  if (!session) {
    return (
      <div className="mx-auto max-w-[42rem] px-5 pt-16 sm:px-8 sm:pt-24">
        <h1 className="font-display text-[2rem] font-bold">Aucune séance en cours.</h1>
        <Link href="/" className="link-action mt-6 text-[1.05rem]">
          Revenir au fil libre
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    );
  }

  const total = session.questionIds.length;
  const answeredCount = session.questionIds.filter((id) => session.answers[id]).length;
  const barLabel =
    session.kind === "diagnostic" ? "Diagnostic" : lessonTitle(session.targetSkillId);

  const fiche = session.targetSkillId ? METHOD_MAP[session.targetSkillId] : undefined;
  if (session.includeMethodIntro && !session.methodIntroDismissed && fiche) {
    return (
      <>
        <SessionBar done={0} total={total} label={barLabel} />
        <MethodLesson fiche={fiche} questionCount={total} onDone={dismissMethodIntro} />
      </>
    );
  }

  if (!currentId) {
    return (
      <>
        <SessionBar done={total} total={total} label={barLabel} />
        <SessionSummary session={session} />
      </>
    );
  }

  const question = QUESTION_MAP[currentId];
  if (!question) return null;
  const recorded = session.answers[currentId] ?? null;
  const prevId = session.currentIndex > 0 ? session.questionIds[session.currentIndex - 1] : null;
  const passageAlreadyRead = Boolean(
    question.passageId && prevId && QUESTION_MAP[prevId]?.passageId === question.passageId,
  );
  const isLast = session.currentIndex + 1 >= total;

  return (
    <>
      <SessionBar done={answeredCount} total={total} label={barLabel} />
      <div className="px-5 pb-16 pt-6 sm:px-8 sm:pt-10">
        <TrainingQuestion
          key={question.id}
          question={question}
          recorded={recorded}
          meta={
            <span>
              {SUBJECT_NAMES[question.subtest]} · {lessonTitle(question.skillId)}
            </span>
          }
          passageAlreadyRead={passageAlreadyRead}
          onSubmit={handleSubmit}
          onContinue={handleContinue}
          continueLabel={isLast ? "Voir mon bilan" : "Question suivante"}
        />
      </div>
    </>
  );
}
