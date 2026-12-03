"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { ChoiceList, LETTERS } from "@/components/exercise/ChoiceList";
import { Correction } from "@/components/exercise/Correction";
import { PassagePanel } from "@/components/exercise/Passage";
import { AnimatedClock, AnimatedNumber } from "@/components/motion/AnimatedNumber";
import { SpatialPromptDisplay } from "@/components/SpatialFigure";
import { useDeclic } from "@/context/DeclicProvider";
import { useAutoAnimate } from "@/lib/useAutoAnimate";
import {
  OFFICIAL_DOMAINS,
  OFFICIAL_SCORING_NOTES,
  OFFICIAL_SUBTESTS,
} from "@/data/official-format";
import { PASSAGE_MAP } from "@/data/passages";
import { SUBJECT_NAMES } from "@/data/pedagogy";
import { QUESTION_MAP } from "@/data/questions";
import { SKILLS_BY_SUBTEST } from "@/data/skills";
import { getRemainingBlockSeconds } from "@/lib/exam";
import { lessonTitle } from "@/lib/today";
import { fr } from "@/lib/typo";
import type { CompletedExamSummary, SubtestId } from "@/types/domain";

function formatCountdown(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

const RULES_COMMON = [
  "Cinq réponses, une seule juste. Aucun point retiré : réponds à tout.",
  "Pas de calculatrice, pas d’indice. Les corrections arrivent à la fin.",
  "Le chrono continue si tu quittes la page. À zéro, le sous-test se verrouille.",
];

/* ------------------------------------------------------------------ */
/* Épreuve en cours                                                    */
/* ------------------------------------------------------------------ */

function ExamRunner({ onFinished }: { onFinished: (id: string) => void }) {
  const {
    state,
    recordExamAnswer,
    advanceOrFinishExamBlock,
    syncActiveExamTimer,
    discardActiveExam,
  } = useDeclic();
  const exam = state.activeExam!;
  const block = exam.blocks[exam.currentBlockIndex];
  const [qIdx, setQIdx] = useState(0);
  const [remaining, setRemaining] = useState(() => getRemainingBlockSeconds(block, Date.now()));
  const [confirmEnd, setConfirmEnd] = useState(false);
  const [confirmQuit, setConfirmQuit] = useState(false);

  useEffect(() => {
    setQIdx(0);
    setConfirmEnd(false);
  }, [exam.id, exam.currentBlockIndex]);

  useEffect(() => {
    const tick = () => {
      const rem = getRemainingBlockSeconds(block, Date.now());
      setRemaining(rem);
      if (rem === 0 && !block.locked) syncActiveExamTimer();
    };
    tick();
    const t = window.setInterval(tick, 500);
    return () => window.clearInterval(t);
  }, [block, syncActiveExamTimer]);

  const qId = block.questionIds[qIdx];
  const question = QUESTION_MAP[qId];
  const selected = block.answers[qId] ?? null;
  const answered = block.questionIds.filter(
    (id) => block.answers[id] !== null && block.answers[id] !== undefined,
  ).length;
  const unanswered = block.questionIds.length - answered;
  const isLastBlock = exam.currentBlockIndex >= exam.blocks.length - 1;
  const passage = question?.passageId ? PASSAGE_MAP[question.passageId] : null;
  const prevQ = qIdx > 0 ? QUESTION_MAP[block.questionIds[qIdx - 1]] : null;

  const finishBlock = () => {
    const { finishedExamId } = advanceOrFinishExamBlock();
    setConfirmEnd(false);
    window.scrollTo({ top: 0 });
    if (finishedExamId) onFinished(finishedExamId);
  };

  // Clavier : A–E pour répondre, flèches pour naviguer
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.querySelector('[aria-modal="true"]')) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      const key = e.key.toLowerCase();
      const letter = ["a", "b", "c", "d", "e"].indexOf(key);
      if (letter >= 0 && !block.locked && question) {
        e.preventDefault();
        recordExamAnswer(question.id, letter);
      } else if (e.key === "ArrowRight" && !(t && t.getAttribute("role") === "radio")) {
        setQIdx((i) => Math.min(block.questionIds.length - 1, i + 1));
      } else if (e.key === "ArrowLeft" && !(t && t.getAttribute("role") === "radio")) {
        setQIdx((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [block, question, recordExamAnswer]);

  const urgent = !block.locked && remaining <= 60;

  return (
    <div>
      <header className="sticky top-0 z-30 border-b border-[var(--rule)] bg-[var(--paper)]/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-[72rem] items-center justify-between gap-3 px-4 sm:px-8">
          <div className="min-w-0">
            <p className="truncate text-[0.95rem] font-medium">
              {SUBJECT_NAMES[block.subtest]}
              {exam.mode === "full" ? (
                <span className="tabular text-[var(--ink-3)]"> · {exam.currentBlockIndex + 1}/6</span>
              ) : null}
            </p>
          </div>
          <div className="flex items-center gap-3 sm:gap-5">
            <span
              role="timer"
              aria-label={`Temps restant : ${formatCountdown(remaining)}`}
              className={`font-mono-tabular text-[1.35rem] font-semibold sm:text-[1.5rem] ${
                block.locked || urgent ? "text-[var(--wrong)]" : "text-[var(--ink)]"
              }`}
            >
              <AnimatedClock totalSeconds={block.locked ? 0 : remaining} trend={-1} />
            </span>
            {!block.locked ? (
              <button
                type="button"
                onClick={() => setConfirmEnd(true)}
                className="btn-quiet min-h-[40px] px-3 py-1.5 text-[0.9rem]"
              >
                Terminer
              </button>
            ) : null}
          </div>
        </div>
      </header>

      <div className="px-5 pb-16 pt-6 sm:px-8 sm:pt-10">
        {block.locked || confirmEnd ? (
          <div
            role="alert"
            className="settle mx-auto mb-8 max-w-[42rem] border-l-2 border-[var(--ultra)] pl-5"
          >
            <p className="font-display text-[1.35rem] font-semibold">
              {block.locked
                ? "Temps écoulé. Tes réponses sont enregistrées."
                : `Terminer ${SUBJECT_NAMES[block.subtest]} maintenant ?`}
            </p>
            <p className="mt-1 text-[1rem] text-[var(--ink-2)]">
              <span className="tabular">{answered}</span> réponse{answered > 1 ? "s" : ""} sur{" "}
              <span className="tabular">{block.questionIds.length}</span>
              {unanswered > 0 ? ` · ${unanswered} sans réponse` : ""}.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              <button type="button" onClick={finishBlock} className="btn-primary">
                {isLastBlock ? "Voir mon bilan" : "Sous-test suivant"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              {!block.locked ? (
                <button type="button" onClick={() => setConfirmEnd(false)} className="link-quiet min-h-[44px]">
                  Continuer à répondre
                </button>
              ) : null}
            </div>
          </div>
        ) : null}

        {question ? (
          <div
            className={
              passage
                ? "mx-auto grid max-w-[72rem] grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12"
                : "mx-auto max-w-[42rem]"
            }
          >
            {passage ? (
              <PassagePanel
                passage={passage}
                alreadyRead={Boolean(prevQ && prevQ.passageId === question.passageId)}
              />
            ) : null}
            <div className="min-w-0 scroll-mt-20" id="question">
              <p className="tabular text-[0.95rem] text-[var(--ink-2)]">
                Question <AnimatedNumber value={qIdx + 1} /> sur {block.questionIds.length}
              </p>
              <h1 className="mt-3 whitespace-pre-line text-[1.2rem] font-medium leading-[1.5] sm:text-[1.35rem]">
                {fr(question.prompt)}
              </h1>
              {question.statements ? (
                <div className="mt-4 space-y-2 border-l-2 border-[var(--rule-strong)] pl-4 text-[1.08rem] leading-relaxed">
                  {question.statements.map((st, i) => (
                    <p key={i}>{st}</p>
                  ))}
                </div>
              ) : null}
              {question.visual ? (
                <div className="mt-5">
                  <SpatialPromptDisplay visual={question.visual} />
                </div>
              ) : null}

              <div className="mt-6">
                <ChoiceList
                  question={question}
                  selected={selected}
                  disabled={block.locked}
                  label={`Réponses de la question ${qIdx + 1}`}
                  onSelect={(i) => recordExamAnswer(question.id, selected === i ? null : i)}
                />
              </div>

              <div className="mt-6 flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={qIdx === 0}
                  onClick={() => setQIdx((i) => Math.max(0, i - 1))}
                  className="btn-quiet disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Précédente
                </button>
                {qIdx < block.questionIds.length - 1 ? (
                  <button type="button" onClick={() => setQIdx((i) => i + 1)} className="btn-ink">
                    Suivante
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => (block.locked ? finishBlock() : setConfirmEnd(true))}
                    className="btn-primary"
                  >
                    {isLastBlock ? "Terminer" : "Sous-test suivant"}
                  </button>
                )}
              </div>

              <nav aria-label="Aller à une question" className="mt-8">
                <ol className="flex flex-wrap gap-1.5">
                  {block.questionIds.map((id, i) => {
                    const isAnswered = block.answers[id] !== null && block.answers[id] !== undefined;
                    const isCurrent = i === qIdx;
                    return (
                      <li key={id}>
                        <button
                          type="button"
                          onClick={() => setQIdx(i)}
                          aria-current={isCurrent ? "step" : undefined}
                          aria-label={`Question ${i + 1}, ${isAnswered ? "répondue" : "sans réponse"}`}
                          className={`tabular flex h-9 w-9 items-center justify-center rounded-md text-sm font-medium ${
                            isCurrent
                              ? "border-2 border-[var(--ultra)] text-[var(--ultra)]"
                              : isAnswered
                                ? "bg-[var(--ink)] text-white"
                                : "border border-[var(--rule-strong)] text-[var(--ink-2)] hover:border-[var(--ink)]"
                          }`}
                        >
                          {i + 1}
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </nav>

              <div className="mt-10 text-sm">
                {!confirmQuit ? (
                  <button type="button" onClick={() => setConfirmQuit(true)} className="link-quiet min-h-[40px]">
                    Abandonner l’examen
                  </button>
                ) : (
                  <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <span className="text-[var(--ink-2)]">Rien ne sera enregistré.</span>
                    <button type="button" onClick={discardActiveExam} className="min-h-[40px] font-semibold text-[var(--wrong)]">
                      Abandonner
                    </button>
                    <button type="button" onClick={() => setConfirmQuit(false)} className="link-quiet min-h-[40px]">
                      Annuler
                    </button>
                  </span>
                )}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Bilan d’examen                                                      */
/* ------------------------------------------------------------------ */

function ExamSummary({ summary, onBack }: { summary: CompletedExamSummary; onBack: () => void }) {
  const router = useRouter();
  const { state, startSkillTraining } = useDeclic();
  const [tab, setTab] = useState<SubtestId>(summary.subtestResults[0].subtest);
  const correctionsListRef = useAutoAnimate<HTMLOListElement>();

  const sortedByRate = [...summary.subtestResults].sort(
    (a, b) => b.correct / b.total - a.correct / a.total,
  );
  const best = sortedByRate[0];
  const weakest = sortedByRate[sortedByRate.length - 1];

  // Compétence la plus manquée dans le sous-test le plus faible (questions d’examen → compétences d’entraînement)
  const weakSkillId = useMemo(() => {
    const counts = new Map<string, number>();
    for (const id of summary.questionIdsBySubtest[weakest.subtest] ?? []) {
      const q = QUESTION_MAP[id];
      const ans = summary.answersByQuestionId[id];
      if (!q || ans === q.correctIndex) continue;
      counts.set(q.skillId, (counts.get(q.skillId) ?? 0) + 1);
    }
    const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
    return sorted[0]?.[0] ?? SKILLS_BY_SUBTEST[weakest.subtest][0].id;
  }, [summary, weakest.subtest]);

  const minutes = Math.max(1, Math.round(summary.totalElapsedSeconds / 60));

  return (
    <article className="mx-auto max-w-[42rem] px-5 pb-16 pt-8 sm:px-8 sm:pt-14">
      <button type="button" onClick={onBack} className="link-quiet inline-flex min-h-[40px] items-center gap-1.5">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Examen
      </button>
      <p className="mt-6 text-[0.95rem] text-[var(--ink-2)]">
        {summary.mode === "full" ? "Examen complet" : `Sous-test · ${SUBJECT_NAMES[summary.subtestResults[0].subtest]}`} ·{" "}
        {new Date(summary.completedAt).toLocaleDateString("fr-FR", { day: "numeric", month: "long" })} ·{" "}
        <span className="tabular">{minutes}</span> min
      </p>
      <h1 className="mt-2 font-display text-[2.1rem] font-bold leading-[1.1] sm:text-[2.6rem]">
        <span className="tabular">
          <AnimatedNumber value={summary.totalCorrect} animateOnMount />
        </span>{" "}
        bonne{summary.totalCorrect > 1 ? "s" : ""} réponse{summary.totalCorrect > 1 ? "s" : ""} sur{" "}
        <span className="tabular">{summary.totalQuestions}</span>
      </h1>
      {summary.mode === "full" && best.correct > 0 ? (
        <p className="mt-3 text-[1.1rem]">
          Ton point fort : {SUBJECT_NAMES[best.subtest]} (
          <span className="tabular">
            {best.correct}/{best.total}
          </span>
          ).
        </p>
      ) : null}

      {summary.simulatedScore ? (
        <section className="mt-8" aria-labelledby="score">
          <h2 id="score" className="text-[0.95rem] text-[var(--ink-2)]">
            Score simulé
          </h2>
          <p className="mt-1 font-display text-[2.4rem] font-bold leading-none">
            <span className="tabular">
              <AnimatedNumber value={summary.simulatedScore.total600} animateOnMount />
            </span>
            <span className="text-[1.2rem] font-medium text-[var(--ink-3)]"> / 600</span>
          </p>
          <ul className="mt-4 divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
            {OFFICIAL_DOMAINS.map((dom) => {
              const s =
                dom.id === "problemes"
                  ? summary.simulatedScore!.problemes60
                  : dom.id === "verbal"
                    ? summary.simulatedScore!.verbal60
                    : summary.simulatedScore!.logique60;
              return (
                <li key={dom.id} className="flex justify-between py-2.5">
                  <span>{dom.title}</span>
                  <span className="tabular text-[var(--ink-2)]">
                    <AnimatedNumber value={s} animateOnMount /> / 60
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="mt-2 text-sm text-[var(--ink-3)]">{OFFICIAL_SCORING_NOTES.disclaimer}</p>
        </section>
      ) : null}

      {summary.subtestResults.length > 1 ? (
        <ul className="mt-8 divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
          {summary.subtestResults.map((r) => (
            <li key={r.subtest} className="flex justify-between py-2.5">
              <span>{SUBJECT_NAMES[r.subtest]}</span>
              <span className="tabular text-[var(--ink-2)]">
                {r.correct} / {r.total}
                {r.unanswered > 0 ? ` · ${r.unanswered} sans réponse` : ""}
              </span>
            </li>
          ))}
        </ul>
      ) : summary.totalUnanswered > 0 ? (
        <p className="mt-3 text-[1rem] text-[var(--ink-2)]">
          <span className="tabular">{summary.totalUnanswered}</span> sans réponse.
        </p>
      ) : null}

      <section className="mt-12 border-t border-[var(--rule)] pt-8" aria-labelledby="ensuite">
        <h2 id="ensuite" className="text-[0.95rem] text-[var(--ink-2)]">
          Ensuite
        </h2>
        <p className="mt-1 font-display text-[1.6rem] font-semibold leading-tight">
          {lessonTitle(weakSkillId)}
        </p>
        <button
          type="button"
          onClick={() => {
            startSkillTraining(weakSkillId, state.preferredMinutes, "targeted", true);
            router.push("/session");
          }}
          className="btn-primary mt-5"
        >
          S’entraîner · <span className="tabular">{state.preferredMinutes}</span> min
        </button>
      </section>

      <section className="mt-14" aria-labelledby="corrections">
        <h2 id="corrections" className="font-display text-[1.5rem] font-semibold">
          Corrections
        </h2>
        {summary.subtestResults.length > 1 ? (
          <div role="tablist" aria-label="Sous-tests" className="mt-4 flex flex-wrap gap-1">
            {summary.subtestResults.map((r) => (
              <button
                key={r.subtest}
                type="button"
                role="tab"
                aria-selected={tab === r.subtest}
                onClick={() => setTab(r.subtest)}
                className={`min-h-[40px] rounded-lg px-3 text-[0.95rem] font-medium ${
                  tab === r.subtest
                    ? "bg-[var(--ink)] text-white"
                    : "text-[var(--ink-2)] hover:bg-[var(--paper-deep)]"
                }`}
              >
                {SUBJECT_NAMES[r.subtest]}
              </button>
            ))}
          </div>
        ) : null}
        <ol ref={correctionsListRef} className="mt-4 border-t border-[var(--rule)]">
          {(summary.questionIdsBySubtest[tab] ?? []).map((id, i) => {
            const q = QUESTION_MAP[id];
            if (!q) return null;
            const ans = summary.answersByQuestionId[id];
            const none = ans === null || ans === undefined;
            const ok = !none && ans === q.correctIndex;
            return (
              <li key={id} className="border-b border-[var(--rule)]">
                <details className="group">
                  <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 py-2">
                    <span className="flex items-baseline gap-3">
                      <span className="tabular w-6 text-sm text-[var(--ink-3)]">{i + 1}</span>
                      <span>{lessonTitle(q.skillId)}</span>
                    </span>
                    <span
                      className={`shrink-0 text-sm font-medium ${
                        ok ? "text-[var(--right)]" : none ? "text-[var(--ink-3)]" : "text-[var(--wrong)]"
                      }`}
                    >
                      {ok ? "Juste" : none ? "Sans réponse" : "Faux"}
                    </span>
                  </summary>
                  <div className="space-y-4 pb-6 pl-9">
                    <p className="whitespace-pre-line font-medium leading-relaxed">{q.prompt}</p>
                    {q.statements ? (
                      <div className="space-y-1 border-l-2 border-[var(--rule-strong)] pl-4">
                        {q.statements.map((st, k) => (
                          <p key={k}>{st}</p>
                        ))}
                      </div>
                    ) : null}
                    {q.visual ? <SpatialPromptDisplay visual={q.visual} /> : null}
                    {none ? (
                      <div className="space-y-2">
                        <p className="font-display text-[1.2rem] font-semibold">
                          La réponse est{" "}
                          {q.choiceVisuals ? `la figure ${LETTERS[q.correctIndex]}` : q.choices[q.correctIndex]}.
                        </p>
                        <p className="leading-relaxed">{q.explanation}</p>
                      </div>
                    ) : (
                      <Correction question={q} selectedIndex={ans} usedHint={false} isBreakthrough={false} />
                    )}
                  </div>
                </details>
              </li>
            );
          })}
        </ol>
      </section>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function ExamenPage() {
  const { state, hydrated, startFullExam, startSubtestExam } = useDeclic();
  const [mode, setMode] = useState<"subtest" | "full" | null>(null);
  const [subtest, setSubtest] = useState<SubtestId>("calcul");
  const [summaryId, setSummaryId] = useState<string | null>(null);
  const modePanelRef = useAutoAnimate<HTMLDivElement>();

  const summary = summaryId
    ? (state.completedExams.find((e) => e.id === summaryId) ?? null)
    : null;

  if (!hydrated) {
    return <div className="min-h-[60vh]" aria-busy="true" />;
  }

  if (state.activeExam && state.activeExam.blocks[state.activeExam.currentBlockIndex]) {
    return <ExamRunner onFinished={(id) => setSummaryId(id)} />;
  }

  if (summary) {
    return <ExamSummary summary={summary} onBack={() => setSummaryId(null)} />;
  }

  const choiceClass = (active: boolean) =>
    `flex w-full items-baseline justify-between gap-4 rounded-xl border px-5 py-4 text-left transition-colors ${
      active
        ? "border-[var(--ultra)] bg-[var(--ultra-wash)] shadow-[inset_0_0_0_1px_var(--ultra)]"
        : "border-[var(--rule-strong)] hover:border-[var(--ink)]"
    }`;

  return (
    <div className="mx-auto max-w-[42rem] px-5 pb-16 pt-8 sm:px-8 sm:pt-14">
      <h1 className="font-display text-[2.2rem] font-bold leading-tight sm:text-[2.6rem]">Examen</h1>

      <div role="radiogroup" aria-label="Format" className="mt-8 space-y-3">
        <button
          type="button"
          role="radio"
          aria-checked={mode === "subtest"}
          onClick={() => setMode("subtest")}
          className={choiceClass(mode === "subtest")}
        >
          <span className="font-display text-[1.3rem] font-semibold">Un sous-test</span>
          <span className="tabular text-[1.05rem] text-[var(--ink-2)]">20 min</span>
        </button>
        <button
          type="button"
          role="radio"
          aria-checked={mode === "full"}
          onClick={() => setMode("full")}
          className={choiceClass(mode === "full")}
        >
          <span className="font-display text-[1.3rem] font-semibold">Examen complet</span>
          <span className="tabular text-[1.05rem] text-[var(--ink-2)]">2 h</span>
        </button>
      </div>

      <div ref={modePanelRef}>
        {mode ? (
          <section className="mt-10" aria-labelledby="consignes">
            {mode === "subtest" ? (
              <fieldset>
                <legend className="text-[0.95rem] text-[var(--ink-2)]">Matière</legend>
                <div className="mt-2 grid grid-cols-1 gap-1 sm:grid-cols-2">
                  {OFFICIAL_SUBTESTS.map((sub) => (
                    <label
                      key={sub.id}
                      className={`flex min-h-[48px] cursor-pointer items-center gap-3 rounded-lg px-3 ${
                        subtest === sub.id ? "bg-[var(--paper-deep)] font-medium" : "hover:bg-[var(--paper-deep)]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="matiere"
                        value={sub.id}
                        checked={subtest === sub.id}
                        onChange={() => setSubtest(sub.id)}
                        className="h-4 w-4 accent-[var(--ultra)]"
                      />
                      {SUBJECT_NAMES[sub.id]}
                    </label>
                  ))}
                </div>
              </fieldset>
            ) : null}

            <h2 id="consignes" className="mt-8 text-[0.95rem] text-[var(--ink-2)]">
              Consignes
            </h2>
            <ul className="mt-2 space-y-2 text-[1.05rem] leading-relaxed">
              <li>
                {mode === "full"
                  ? "Les six sous-tests dans l’ordre officiel : 15 questions et 20 minutes chacun."
                  : "15 questions en 20 minutes."}
              </li>
              {RULES_COMMON.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => (mode === "full" ? startFullExam() : startSubtestExam(subtest))}
              className="btn-primary mt-8"
            >
              {mode === "full" ? "Commencer l’examen · 2 h" : `Commencer ${SUBJECT_NAMES[subtest]} · 20 min`}
            </button>
          </section>
        ) : null}
      </div>

      {state.completedExams.length > 0 ? (
        <section className="mt-16" aria-labelledby="historique">
          <h2 id="historique" className="font-display text-[1.5rem] font-semibold">
            Tes examens
          </h2>
          <ul className="mt-3 border-t border-[var(--rule)]">
            {state.completedExams.map((ex) => (
              <li key={ex.id} className="border-b border-[var(--rule)]">
                <button
                  type="button"
                  onClick={() => setSummaryId(ex.id)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 py-2 text-left hover:text-[var(--ultra)]"
                >
                  <span>
                    {ex.mode === "full" ? "Examen complet" : SUBJECT_NAMES[ex.subtestResults[0].subtest]}
                    <span className="ml-2 text-sm text-[var(--ink-3)]">
                      {new Date(ex.completedAt).toLocaleDateString("fr-FR", { day: "numeric", month: "long" })}
                    </span>
                  </span>
                  <span className="tabular text-[var(--ink-2)]">
                    {ex.simulatedScore ? `${ex.simulatedScore.total600} / 600` : `${ex.totalCorrect} / ${ex.totalQuestions}`}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

    </div>
  );
}
