/**
 * Compare les réponses à l’aveugle d’un lot avec le corrigé, puis écrit le dévoilement.
 * Usage : npx tsx scripts/bank/compare.ts R-01 [R-02 …]
 * Entrée : bank-work/answers/<R>.json  { "answers": [ { id, answer, justification, confidence } ] }
 * Sortie : bank-work/reveal/<R>.md (désaccords d’abord) et mise à jour de bank-work/batches.json
 */
import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { WORK, ensureDir, loadLots, readJson, writeJson, LETTERS, type LotItem } from "./lib";
import type { BatchInfo } from "./blind";

type Answer = { id: string; answer: string; justification?: string; confidence?: string };

const BATCHES = join(WORK, "batches.json");
const registry = readJson<Record<string, BatchInfo>>(BATCHES);
const items = new Map<string, LotItem>();
const lotOf = new Map<string, string>();
for (const l of loadLots()) for (const q of l.questions) {
  items.set(q.id, q);
  lotOf.set(q.id, l.lot);
}

ensureDir(join(WORK, "reveal"));
for (const name of process.argv.slice(2)) {
  const info = registry[name];
  const path = join(WORK, "answers", `${name}.json`);
  if (!info || !existsSync(path)) {
    console.log(name, "— pas encore de réponses");
    continue;
  }
  const raw = readJson<{ answers: Answer[] } | Answer[]>(path);
  const answers = Array.isArray(raw) ? raw : raw.answers;
  const byId = new Map(answers.map((a) => [a.id, a]));
  const agree: string[] = [];
  const disagree: string[] = [];
  const missing: string[] = [];
  for (const id of info.ids) {
    const a = byId.get(id);
    const q = items.get(id)!;
    if (!a) missing.push(id);
    else if (a.answer?.trim().toUpperCase() === LETTERS[q.correctIndex]) agree.push(id);
    else disagree.push(id);
  }

  const block = (id: string) => {
    const q = items.get(id)!;
    const a = byId.get(id);
    const lines = [
      `### ${id} — ${disagree.includes(id) ? "DÉSACCORD" : missing.includes(id) ? "SANS RÉPONSE" : "accord"}`,
      "",
      `Lot : ${lotOf.get(id)} · famille ${q.family} · difficulté ${q.difficulty}`,
      `Ta réponse : ${a?.answer ?? "—"} (${a?.confidence ?? "?"}) — ${a?.justification ?? ""}`,
      `Corrigé : **${LETTERS[q.correctIndex]}**`,
      "",
      ...q.choices.map((c, i) => `${LETTERS[i]}. ${c}`),
      "",
      `Indice : ${q.hint}`,
      `Explication : ${q.explanation}`,
      `À retenir : ${q.shortMethod}`,
    ];
    if (q.passageEvidence) lines.push(`Passage cité : ${q.passageEvidence}`);
    for (const t of q.traps ?? []) lines.push(`Piège ${LETTERS[t.choiceIndex]} (${t.tag}) : ${t.explanation}`);
    lines.push("");
    return lines.join("\n");
  };

  const out = [
    `# Dévoilement ${name} · ${info.subtest}`,
    "",
    `${agree.length} accords · ${disagree.length} désaccords · ${missing.length} sans réponse`,
    "",
    ...(disagree.length ? ["## Désaccords", "", ...disagree.map(block)] : []),
    ...(missing.length ? ["## Sans réponse", "", ...missing.map(block)] : []),
    "## Accords", "",
    ...agree.map(block),
  ];
  writeFileSync(join(WORK, "reveal", `${name}.md`), out.join("\n"), "utf8");
  registry[name] = { ...info, answers: path, agree: agree.length, disagree: [...disagree, ...missing] };
  console.log(`${name} · ${info.subtest} · accords ${agree.length}/${info.ids.length} · désaccords ${[...disagree, ...missing].join(" ") || "aucun"}`);
}
writeJson(BATCHES, registry);
