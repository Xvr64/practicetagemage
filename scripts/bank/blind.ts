/**
 * Prépare des lots de résolution à l’aveugle : énoncé, choix, texte ou figure — jamais le corrigé.
 * Usage : npx tsx scripts/bank/blind.ts --lots LOT1,LOT2 [--size 22] [--ids ID1,ID2] [--name R-07]
 * Écrit bank-work/blind/<R-NN>.md et enregistre le lot dans bank-work/batches.json.
 */
import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { READING_PASSAGES } from "../../src/data/passages";
import { SUBJECT_NAMES } from "../../src/data/pedagogy";
import type { ReadingPassage } from "../../src/types/domain";
import { LETTERS, WORK, ensureDir, loadLots, readJson, writeJson, type LotItem } from "./lib";

export interface BatchInfo {
  batch: string;
  subtest: string;
  ids: string[];
  /** Version (hash simple) de chaque item au moment de la mise à l’aveugle */
  createdAt: string;
  answers?: string;
  agree?: number;
  disagree?: string[];
}

const BATCHES = join(WORK, "batches.json");
const args = process.argv.slice(2);
const opt = (k: string) => (args.includes(k) ? args[args.indexOf(k) + 1] : undefined);
const lotNames = (opt("--lots") ?? "").split(",").filter(Boolean);
const onlyIds = (opt("--ids") ?? "").split(",").filter(Boolean);
const size = Number(opt("--size") ?? 22);
const forcedName = opt("--name");

const lots = loadLots();
const passages = new Map<string, ReadingPassage>(READING_PASSAGES.map((p) => [p.id, p]));
for (const l of lots) for (const p of l.passages ?? []) passages.set(p.id, p);

let items: LotItem[] = lots.filter((l) => !lotNames.length || lotNames.includes(l.lot)).flatMap((l) => l.questions);
if (onlyIds.length) items = items.filter((q) => onlyIds.includes(q.id));
if (!items.length) throw new Error("Aucune question sélectionnée.");
const subtests = new Set(items.map((q) => q.subtest));
if (subtests.size > 1) throw new Error("Un lot de résolution = une seule matière.");

// Groupes insécables : les questions d’un même texte restent ensemble
const groups: LotItem[][] = [];
const byPassage = new Map<string, LotItem[]>();
for (const q of items) {
  if (q.passageId) {
    if (!byPassage.has(q.passageId)) {
      byPassage.set(q.passageId, []);
      groups.push(byPassage.get(q.passageId)!);
    }
    byPassage.get(q.passageId)!.push(q);
  } else groups.push([q]);
}
const chunks: LotItem[][] = [];
let cur: LotItem[] = [];
for (const g of groups) {
  if (cur.length && cur.length + g.length > size) {
    chunks.push(cur);
    cur = [];
  }
  cur.push(...g);
}
if (cur.length) chunks.push(cur);

const registry: Record<string, BatchInfo> = existsSync(BATCHES) ? readJson(BATCHES) : {};
let next = Object.keys(registry).filter((k) => /^R-\d+$/.test(k)).map((k) => Number(k.slice(2))).reduce((a, b) => Math.max(a, b), 0) + 1;

ensureDir(join(WORK, "blind"));
for (const chunk of chunks) {
  const name = forcedName && chunks.length === 1 ? forcedName : `R-${String(next++).padStart(2, "0")}`;
  const subtest = chunk[0].subtest;
  const out: string[] = [
    `# Lot ${name} · ${SUBJECT_NAMES[subtest]} · ${chunk.length} questions`,
    "",
    "Résous chaque question seul, sans chercher de corrigé. Pour chaque question : la lettre choisie et une justification de deux à quatre phrases.",
    "",
  ];
  const shownPassages = new Set<string>();
  for (const q of chunk) {
    if (q.passageId && !shownPassages.has(q.passageId)) {
      shownPassages.add(q.passageId);
      const p = passages.get(q.passageId);
      out.push(`---`, "", `## Texte ${q.passageId} — ${p?.title ?? "?"}`, "");
      p?.paragraphs.forEach((para, i) => out.push(`§${i + 1}. ${para}`, ""));
    }
    out.push(`---`, "", `### ${q.id}`, "");
    if (q.passageId) out.push(`(Question sur le texte ${q.passageId})`, "");
    out.push(q.prompt, "");
    if (q.statements) out.push(q.statements[0], "", q.statements[1], "");
    if (q.visual) out.push(`Figure à examiner (ouvre l’image) : bank-work/blind/img/${q.id}.png`, "");
    q.choices.forEach((c, i) => out.push(`${LETTERS[i]}. ${c}`));
    out.push("");
  }
  writeFileSync(join(WORK, "blind", `${name}.md`), out.join("\n"), "utf8");
  registry[name] = { batch: name, subtest, ids: chunk.map((q) => q.id), createdAt: new Date().toISOString() };
  console.log(name, subtest, chunk.length, chunk.some((q) => q.visual) ? "(figures)" : "");
}
writeJson(BATCHES, registry);
