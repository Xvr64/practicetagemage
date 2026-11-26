"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowRight, ArrowUp, ChevronDown } from "lucide-react";
import { MethodDrawer } from "@/components/MethodDrawer";
import { useDeclic } from "@/context/DeclicProvider";
import { OFFICIAL_SUBTESTS } from "@/data/official-format";
import { SUBJECT_NAMES } from "@/data/pedagogy";
import { DEFAULT_STARTER_STAGES, SKILLS_BY_SUBTEST } from "@/data/skills";
import { computeErrorNotebook } from "@/lib/errors";
import { computeAllSkillMetrics } from "@/lib/metrics";
import { computeRecommendations } from "@/lib/recommendation";
import { lessonTitle, observationFor } from "@/lib/today";
import type { DurationBudget, SkillMetrics, SubtestId } from "@/types/domain";

type SkillAction = "learn" | "practice" | "review-error";

function skillStatusText(m: SkillMetrics, hasOpenError: boolean, target: number): string {
  if (m.totalAttempts === 0) return "Pas encore travaillée";
  if (hasOpenError) return "Une erreur à revoir";
  switch (m.status) {
    case "mastered":
      return "Validée";
    case "slow":
      return m.medianSeconds
        ? `Juste, mais ${m.medianSeconds} s par question (repère ${target} s)`
        : "Juste, mais lente";
    case "fragile":
      return "À consolider";
    default:
      return "En cours";
  }
}

export default function ParcoursPage() {
  const router = useRouter();
  const {
    state,
    hydrated,
    setPreferredMinutes,
    moveStarterStage,
    resetStarterOrder,
    startRecommendation,
    startSkillTraining,
    startDiagnostic,
  } = useDeclic();

  const [methodSkillId, setMethodSkillId] = useState<string | null>(null);
  const [openSubject, setOpenSubject] = useState<SubtestId | null | undefined>(undefined);

  const metrics = useMemo(() => computeAllSkillMetrics(state.attempts), [state.attempts]);
  const recs = useMemo(() => computeRecommendations(state, state.preferredMinutes), [state]);
  const openErrorSkills = useMemo(() => {
    const set = new Set<string>();
    for (const g of computeErrorNotebook(state)) {
      if (g.toReviewCount + g.reviewedCount > 0) set.add(g.skillId);
    }
    return set;
  }, [state]);

  const orderedStages = useMemo(() => {
    const map = new Map(DEFAULT_STARTER_STAGES.map((s) => [s.stage, s]));
    return state.starterOrder
      .map((n) => map.get(n))
      .filter((x): x is (typeof DEFAULT_STARTER_STAGES)[number] => Boolean(x));
  }, [state.starterOrder]);

  if (!hydrated) {
    return <div className="min-h-[60vh]" aria-busy="true" />;
  }

  const priority = recs[0];
  const hasHistory = state.attempts.length > 0;
  const personalPriority = hasHistory && priority && priority.trigger !== "starter_default";
  const expanded: SubtestId | null =
    openSubject === undefined ? (priority?.subtest ?? null) : openSubject;

  const runSkill = (skillId: string, action: SkillAction) => {
    if (action === "review-error") {
      router.push(`/erreurs?competence=${encodeURIComponent(skillId)}`);
      return;
    }
    const m = metrics[skillId];
    startSkillTraining(
      skillId,
      state.preferredMinutes,
      action === "practice" && m.isSlow ? "speed" : "targeted",
      action === "learn",
    );
    router.push("/session");
  };

  return (
    <div className="mx-auto max-w-[42rem] px-5 pb-16 pt-8 sm:px-8 sm:pt-14">
      <h1 className="font-display text-[2.2rem] font-bold leading-tight sm:text-[2.6rem]">
        Parcours
      </h1>
      <p className="mt-1 text-[1.1rem] text-[var(--ink-2)]">Quoi apprendre en premier ?</p>

      {/* Priorités */}
      {priority ? (
        <section aria-labelledby="priorite" className="mt-10">
          <h2 id="priorite" className="text-[0.95rem] font-medium text-[var(--ink-2)]">
            {personalPriority ? "Ta priorité" : "Point de départ conseillé"}
          </h2>
          <p className="mt-1 font-display text-[1.7rem] font-semibold leading-tight">
            {lessonTitle(priority.skillId)}
          </p>
          <p className="mt-2 max-w-[56ch] text-[1.02rem] leading-relaxed text-[var(--ink-2)]">
            {hasHistory ? priority.reason : observationFor(priority, state)}
          </p>
          <button
            type="button"
            onClick={() => {
              startRecommendation(priority);
              router.push("/session");
            }}
            className="btn-primary mt-5"
          >
            Commencer · <span className="tabular">{priority.durationMinutes}</span> min
          </button>

          {recs.length > 1 ? (
            <div className="mt-8">
              <h3 className="text-[0.95rem] font-medium text-[var(--ink-2)]">Ensuite</h3>
              <ul className="mt-2 divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
                {recs.slice(1).map((rec) => (
                  <li key={`${rec.slot}-${rec.skillId}`} className="flex items-center justify-between gap-4 py-3">
                    <div className="min-w-0">
                      <p className="font-medium">{lessonTitle(rec.skillId)}</p>
                      <p className="text-sm text-[var(--ink-2)]">
                        {SUBJECT_NAMES[rec.subtest]} · <span className="tabular">{rec.durationMinutes}</span> min
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        startRecommendation(rec);
                        router.push("/session");
                      }}
                      className="link-action min-h-[44px] shrink-0"
                      aria-label={`Commencer : ${lessonTitle(rec.skillId)}`}
                    >
                      Commencer
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      ) : null}

      {/* Les six matières */}
      <section aria-labelledby="matieres" className="mt-14">
        <h2 id="matieres" className="font-display text-[1.5rem] font-semibold">
          Les six matières
        </h2>
        <ul className="mt-4 border-t border-[var(--rule)]">
          {OFFICIAL_SUBTESTS.map((sub) => {
            const skills = SKILLS_BY_SUBTEST[sub.id];
            const isOpen = expanded === sub.id;
            const validated = skills.filter((s) => metrics[s.id].status === "mastered").length;
            const started = skills.some((s) => metrics[s.id].totalAttempts > 0);
            const containsPriority = personalPriority && priority.subtest === sub.id;
            const panelId = `matiere-${sub.id}`;
            return (
              <li key={sub.id} className="border-b border-[var(--rule)]">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenSubject(isOpen ? null : sub.id)}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 py-3 text-left"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="tabular w-4 text-sm text-[var(--ink-3)]">{sub.order}</span>
                      <span className="font-display text-[1.25rem] font-semibold">
                        {SUBJECT_NAMES[sub.id]}
                      </span>
                    </span>
                    <span className="flex items-center gap-3 text-[0.95rem]">
                      {containsPriority ? (
                        <span className="font-semibold text-[var(--ultra)]">Ta priorité</span>
                      ) : (
                        <span className="text-[var(--ink-2)]">
                          {started ? (
                            <>
                              <span className="tabular">{validated}</span> sur {skills.length} validées
                            </>
                          ) : (
                            "Pas commencée"
                          )}
                        </span>
                      )}
                      <ChevronDown
                        className={`h-4 w-4 text-[var(--ink-3)] transition-transform ${isOpen ? "rotate-180" : ""}`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </h3>

                {isOpen ? (
                  <ul id={panelId} className="settle pb-4 pl-7">
                    {skills.map((skill) => {
                      const m = metrics[skill.id];
                      const openError = openErrorSkills.has(skill.id);
                      const action: SkillAction = openError
                        ? "review-error"
                        : m.totalAttempts === 0
                          ? "learn"
                          : "practice";
                      const isPriority = personalPriority && priority.skillId === skill.id;
                      const label =
                        action === "review-error"
                          ? "Revoir mon erreur"
                          : action === "learn"
                            ? "Apprendre la méthode"
                            : "S’entraîner";
                      return (
                        <li
                          key={skill.id}
                          className={`flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6 ${
                            isPriority ? "-ml-4 border-l-2 border-[var(--ultra)] pl-[14px]" : ""
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="text-[1.05rem] font-medium">
                              {lessonTitle(skill.id)}
                              {isPriority ? (
                                <span className="ml-2 text-sm font-semibold text-[var(--ultra)]">
                                  priorité
                                </span>
                              ) : null}
                            </p>
                            <p className="text-sm text-[var(--ink-2)]">
                              {skillStatusText(m, openError, skill.targetSeconds)}
                              {action !== "learn" ? (
                                <>
                                  {" · "}
                                  <button
                                    type="button"
                                    onClick={() => setMethodSkillId(skill.id)}
                                    className="link-quiet underline-offset-4 hover:underline"
                                  >
                                    la méthode
                                  </button>
                                </>
                              ) : null}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => runSkill(skill.id, action)}
                            className={`${
                              isPriority || action === "review-error" ? "btn-primary" : "btn-quiet"
                            } min-h-[44px] shrink-0 self-start px-4 py-2 text-[0.95rem] sm:self-auto`}
                          >
                            {label}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                ) : null}
              </li>
            );
          })}
        </ul>
      </section>

      {/* Réglages */}
      <section aria-labelledby="reglages" className="mt-14">
        <h2 id="reglages" className="font-display text-[1.5rem] font-semibold">
          Réglages
        </h2>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p id="duree-label" className="text-[1.02rem]">Durée d’une séance</p>
          <div role="group" aria-labelledby="duree-label" className="flex gap-1">
            {([5, 10, 20] as DurationBudget[]).map((d) => (
              <button
                key={d}
                type="button"
                aria-pressed={state.preferredMinutes === d}
                onClick={() => setPreferredMinutes(d)}
                className={`tabular min-h-[44px] rounded-lg px-3 text-[0.98rem] font-medium ${
                  state.preferredMinutes === d
                    ? "bg-[var(--ink)] text-white"
                    : "text-[var(--ink-2)] hover:bg-[var(--paper-deep)] hover:text-[var(--ink)]"
                }`}
              >
                {d} min
              </button>
            ))}
          </div>
        </div>

        <details className="group mt-6 border-t border-[var(--rule)] pt-4">
          <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between text-[1.02rem]">
            Ordre de départ, avant tes premiers résultats
            <ChevronDown className="h-4 w-4 text-[var(--ink-3)] transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <ol className="mt-3 space-y-1">
            {orderedStages.map((stage, idx) => (
              <li key={stage.stage} className="flex items-center justify-between gap-3 py-1.5">
                <span className="flex items-baseline gap-3">
                  <span className="tabular w-4 text-sm text-[var(--ink-3)]">{idx + 1}</span>
                  <span>{stage.title}</span>
                </span>
                <span className="flex shrink-0 gap-1">
                  <button
                    type="button"
                    onClick={() => moveStarterStage(stage.stage, "up")}
                    disabled={idx === 0}
                    aria-label={`Monter : ${stage.title}`}
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-[var(--ink-2)] hover:bg-[var(--paper-deep)] disabled:opacity-30"
                  >
                    <ArrowUp className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveStarterStage(stage.stage, "down")}
                    disabled={idx === orderedStages.length - 1}
                    aria-label={`Descendre : ${stage.title}`}
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-[var(--ink-2)] hover:bg-[var(--paper-deep)] disabled:opacity-30"
                  >
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </button>
                </span>
              </li>
            ))}
          </ol>
          <button type="button" onClick={resetStarterOrder} className="link-quiet mt-2 min-h-[44px] text-[0.95rem]">
            Revenir à l’ordre conseillé
          </button>
        </details>
      </section>

      {!state.activeTraining ? (
        <div className="mt-14">
          <button
            type="button"
            onClick={() => {
              startDiagnostic();
              router.push("/session");
            }}
            className="link-action text-[1rem]"
          >
            Faire le diagnostic complet · 12 questions
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : null}

      <MethodDrawer
        skillId={methodSkillId}
        onClose={() => setMethodSkillId(null)}
        onStartPractice={(id) => runSkill(id, "practice")}
      />
    </div>
  );
}
