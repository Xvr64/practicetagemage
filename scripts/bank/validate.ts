/**
 * Valide tous les lots de bank-work/lots (+ banque d’examen) et écrit bank-work/reports/validate.md.
 * Usage : npx tsx scripts/bank/validate.ts [--lot NOM] [--quiet]
 * Code de sortie 1 s’il reste des erreurs bloquantes.
 */
import { join } from "node:path";
import vm from "node:vm";
import { CONDITIONS_MINIMALES_CHOICES } from "../../src/data/official-format";
import { READING_PASSAGES } from "../../src/data/passages";
import { EXAM_QUESTIONS } from "../../src/data/questions";
import { FAMILIES } from "../../src/data/questions/families";
import { SKILL_MAP } from "../../src/data/skills";
import type { ReadingPassage, SpatialTileSpec } from "../../src/types/domain";
import {
  ID_PREFIX, WORK, ensureDir, jaccard, loadLots, norm, parseNumber, shingles, type LotItem,
} from "./lib";
import { evaluateLengthBias } from "./length-bias";
import { writeFileSync } from "node:fs";

const TRAP_TAGS = new Set([
  "pourcentage-addition-variations", "pourcentage-mauvaise-base", "ratio-confusion-part-total",
  "equation-inversion-rapport", "conditions-melange-1-et-2", "conditions-oubli-contre-exemple",
  "conditions-confusion-c-et-e", "conditions-confusion-d-et-c", "raisonnement-confusion-premisse-conclusion",
  "raisonnement-extrapolation", "raisonnement-inversion-implication", "logique-critere-incomplet",
  "logique-sens-rotation", "logique-intersection-partielle", "comprehension-hors-texte",
  "comprehension-detail-pour-idee", "comprehension-nuance-inversee", "expression-accord-fautif",
  "expression-faux-sens", "expression-rupture-coherence",
]);

const args = process.argv.slice(2);
const onlyLot = args.includes("--lot") ? args[args.indexOf("--lot") + 1] : null;
const quiet = args.includes("--quiet");

type Issue = { id: string; lot: string; level: "erreur" | "alerte"; msg: string };
const issues: Issue[] = [];

const lots = loadLots();
const passages = new Map<string, ReadingPassage>();
for (const p of READING_PASSAGES) passages.set(p.id, p);
for (const lot of lots) for (const p of lot.passages ?? []) passages.set(p.id, p);

const all: Array<{ q: LotItem; lot: string }> = [];
for (const lot of lots) for (const q of lot.questions) all.push({ q, lot: lot.lot });

const seenIds = new Map<string, string>();
for (const q of EXAM_QUESTIONS) seenIds.set(q.id, "EXAM");

const VOUS = /\b(vous|votre|vos)\b|(^|[.!?:;]\s+|^\s*)(?!Assez|Chez)[A-ZÉÈ][a-zéèêàâîïôûç]+ez\b/;

function checkTile(t: SpatialTileSpec, where: string, add: (m: string) => void) {
  if (t.kind === "grid3x3") {
    const pos = new Set<string>();
    for (const c of t.cells) {
      if (c.row < 0 || c.row > 2 || c.col < 0 || c.col > 2) add(`${where} : case hors grille`);
      const k = `${c.row}-${c.col}`;
      if (pos.has(k)) add(`${where} : deux jetons dans la même case ${k}`);
      pos.add(k);
    }
  } else if (t.kind === "clockDial") {
    for (const v of [t.primaryPos, t.secondaryPos, t.shadedSector])
      if (v !== undefined && (v < 0 || v > 7 || !Number.isInteger(v))) add(`${where} : position de cadran invalide ${v}`);
  } else if (t.kind === "splitTile") {
    for (const h of [t.first, t.second]) {
      if (h.shape !== "dots") add(`${where} : splitTile n’affiche que des points (shape: "dots")`);
      if ((h.count ?? 0) < 0 || (h.count ?? 0) > 6) add(`${where} : 0 à 6 points par moitié`);
    }
  } else if (t.kind === "nestedShape") {
    if (t.barCount !== undefined && (t.barCount < 0 || t.barCount > 4)) add(`${where} : 0 à 4 traits`);
  }
  if (!t.ariaLabel) add(`${where} : ariaLabel manquant`);
}

const tileKey = (t: SpatialTileSpec) => JSON.stringify({ ...t, ariaLabel: undefined });

for (const { q, lot } of all) {
  if (onlyLot && lot !== onlyLot) continue;
  const err = (msg: string) => issues.push({ id: q.id, lot, level: "erreur", msg });
  const warn = (msg: string) => issues.push({ id: q.id, lot, level: "alerte", msg });

  const prefix = ID_PREFIX[q.subtest];
  if (!prefix) err(`matière inconnue ${q.subtest}`);
  else if (!new RegExp(`^TR-${prefix}-\\d{2,3}$`).test(q.id)) err(`identifiant hors format TR-${prefix}-NN`);
  if (seenIds.has(q.id)) err(`identifiant déjà utilisé (${seenIds.get(q.id)})`);
  seenIds.set(q.id, lot);
  if (q.pool !== "training") err("pool doit valoir training");
  const skill = SKILL_MAP[q.skillId];
  if (!skill) err(`compétence inconnue ${q.skillId}`);
  else if (skill.subtest !== q.subtest) err("compétence d’une autre matière");
  const fam = FAMILIES[q.family];
  if (!fam) err(`famille inconnue « ${q.family} »`);
  else {
    if (fam.subtest !== q.subtest) err("famille d’une autre matière");
    if (fam.skillId && fam.skillId !== q.skillId) warn(`famille ${q.family} rattachée à ${fam.skillId}, question en ${q.skillId}`);
  }
  if (![1, 2, 3].includes(q.difficulty)) err("difficulté 1, 2 ou 3");
  if (!Array.isArray(q.choices) || q.choices.length !== 5) err("il faut exactement 5 choix");
  else {
    if (q.choices.some((c) => !c || !String(c).trim())) err("choix vide");
    const normed = q.choices.map((c) => norm(String(c)));
    if (new Set(normed).size !== 5) err("deux choix identiques");
  }
  if (![0, 1, 2, 3, 4].includes(q.correctIndex)) err("correctIndex hors 0..4");
  for (const k of ["prompt", "hint", "explanation", "shortMethod"] as const)
    if (!q[k] || !String(q[k]).trim()) err(`${k} manquant`);
  if (q.hint && q.shortMethod && norm(q.hint) === norm(q.shortMethod)) err("shortMethod recopie l’indice");
  if (q.explanation && q.shortMethod && norm(q.explanation) === norm(q.shortMethod)) err("shortMethod recopie l’explication");
  for (const [k, v] of [["hint", q.hint], ["explanation", q.explanation], ["shortMethod", q.shortMethod], ...(q.traps ?? []).map((t) => ["piège", t.explanation] as const)] as const)
    if (v && VOUS.test(v)) err(`${k} : vouvoiement (le coach tutoie) → « ${v.slice(0, 60)} »`);
  for (const t of q.traps ?? []) {
    if (t.choiceIndex === q.correctIndex) err("piège placé sur la bonne réponse");
    if (t.choiceIndex < 0 || t.choiceIndex > 4) err("piège hors 0..4");
    if (!TRAP_TAGS.has(t.tag)) err(`étiquette de piège inconnue ${t.tag}`);
  }

  // Conditions minimales
  if (q.subtest === "conditions") {
    if (JSON.stringify(q.choices) !== JSON.stringify(CONDITIONS_MINIMALES_CHOICES)) err("choix officiels des conditions minimales attendus");
    if (!q.statements || !q.statements[0].startsWith("(1) ") || !q.statements[1].startsWith("(2) ")) err("deux informations « (1) … » et « (2) … » attendues");
  } else if (q.statements) warn("statements hors conditions minimales");

  // Compréhension
  if (q.subtest === "comprehension") {
    const p = q.passageId ? passages.get(q.passageId) : undefined;
    if (!p) err(`texte ${q.passageId ?? "(aucun)"} introuvable`);
    if (!q.passageEvidence) err("passageEvidence manquant (la correction doit citer le texte)");
    else if (p) {
      const full = norm(p.paragraphs.join(" "));
      const quotes = [...q.passageEvidence.matchAll(/«\s*([^»]+?)\s*»/g)].map((m) => m[1]);
      if (!quotes.length) err("passageEvidence doit citer le texte entre « »");
      for (const quote of quotes) {
        const parts = quote.split(/\s*(?:\[…\]|…|\.\.\.)\s*/).filter((x) => x.trim().length > 2);
        for (const part of parts) if (!full.includes(norm(part))) err(`citation absente du texte : « ${quote.slice(0, 50)} »`);
      }
    }
  }

  // Calcul : vérification programmée
  if (q.subtest === "calcul") {
    if (!q.verify) err("verify manquant (expression JS donnant la bonne réponse)");
    else {
      try {
        const v = Number(vm.runInNewContext(q.verify, { Math }, { timeout: 200 }));
        const target = parseNumber(q.choices[q.correctIndex]);
        if (target === null) warn("bonne réponse non numérique : vérification impossible");
        else if (!(Math.abs(v - target) <= 1e-6 * Math.max(1, Math.abs(target)))) err(`verify = ${v}, bonne réponse = ${target}`);
        const values = q.choices.map(parseNumber);
        if (target !== null && values.filter((x) => x !== null && Math.abs(x - target) < 1e-9).length > 1) err("deux choix ont la même valeur");
      } catch (e) {
        err(`verify ne s’exécute pas : ${(e as Error).message}`);
      }
    }
  }

  // Logique numérique : prédicat de choix
  if (q.subtest === "logique" && !q.visual) {
    if (!q.checkChoice) err("checkChoice manquant (fonction JS (choix) => booléen)");
    else {
      try {
        const fn = vm.runInNewContext(`(${q.checkChoice})`, { Math }, { timeout: 200 }) as (c: string) => boolean;
        const hits = q.choices.map((c) => Boolean(fn(c)));
        const n = hits.filter(Boolean).length;
        if (n !== 1 || !hits[q.correctIndex]) err(`checkChoice valide ${n} choix (${hits.map((h, i) => (h ? "ABCDE"[i] : "")).join("")}), attendu ${"ABCDE"[q.correctIndex]} seul`);
      } catch (e) {
        err(`checkChoice ne s’exécute pas : ${(e as Error).message}`);
      }
    }
  }

  // Figures
  if (q.visual || q.choiceVisuals) {
    if (!q.visual) err("choiceVisuals sans figure d’énoncé");
    else {
      const n = q.visual.promptTiles.length;
      if (n !== 3) err(`la mise en page affiche 3 figures puis « ? » (${n} fournies)`);
      q.visual.promptTiles.forEach((t, i) => checkTile(t, `énoncé ${i + 1}`, err));
    }
    if (!q.choiceVisuals || q.choiceVisuals.length !== 5) err("5 figures de réponse attendues");
    else {
      q.choiceVisuals.forEach((t, i) => checkTile(t, `choix ${"ABCDE"[i]}`, err));
      if (new Set(q.choiceVisuals.map(tileKey)).size !== 5) err("deux figures de réponse identiques");
    }
  }

  // Biais de longueur des choix
  if (Array.isArray(q.choices) && q.choices.length === 5 && [0, 1, 2, 3, 4].includes(q.correctIndex)) {
    const lb = evaluateLengthBias(q);
    if (lb.reasons.length > 0) err(`biais de longueur : ${lb.reasons.join(" ; ")}`);
  }
}

// Doublons proches (entraînement entre eux et avec l’examen)
const corpus = [
  ...all.map(({ q, lot }) => ({ id: q.id, lot, text: `${q.prompt} ${(q.statements ?? []).join(" ")} ${q.choices[q.correctIndex]}` })),
  ...EXAM_QUESTIONS.map((q) => ({ id: q.id, lot: "EXAM", text: `${q.prompt} ${(q.statements ?? []).join(" ")} ${q.choices[q.correctIndex]}` })),
];
const sh = corpus.map((c) => shingles(c.text));
const dupPairs: string[] = [];
for (let i = 0; i < corpus.length; i++) {
  for (let j = i + 1; j < corpus.length; j++) {
    if (corpus[i].lot === "EXAM" && corpus[j].lot === "EXAM") continue;
    if (onlyLot && corpus[i].lot !== onlyLot && corpus[j].lot !== onlyLot) continue;
    const s = jaccard(sh[i], sh[j]);
    if (s >= 0.45) {
      dupPairs.push(`${corpus[i].id} ~ ${corpus[j].id} (${s.toFixed(2)})`);
      const target = corpus[j].lot === "EXAM" ? corpus[i] : corpus[j];
      issues.push({ id: target.id, lot: target.lot, level: s >= 0.6 ? "erreur" : "alerte", msg: `proche de ${target === corpus[j] ? corpus[i].id : corpus[j].id} (${s.toFixed(2)})` });
    }
  }
}

// Bilan
const errors = issues.filter((i) => i.level === "erreur");
const lines: string[] = ["# Validation de la banque", ""];
lines.push(`${all.length} questions dans ${lots.length} lots · ${errors.length} erreurs · ${issues.length - errors.length} alertes`, "");
const byLot = new Map<string, Issue[]>();
for (const i of issues) byLot.set(i.lot, [...(byLot.get(i.lot) ?? []), i]);
for (const [lot, list] of byLot) {
  lines.push(`## ${lot}`, "");
  for (const i of list) lines.push(`- ${i.level === "erreur" ? "**ERREUR**" : "alerte"} ${i.id} — ${i.msg}`);
  lines.push("");
}
ensureDir(join(WORK, "reports"));
writeFileSync(join(WORK, "reports", onlyLot ? `validate-${onlyLot}.md` : "validate.md"), lines.join("\n"), "utf8");
if (!quiet) {
  for (const i of issues.slice(0, 400)) console.log(`${i.level === "erreur" ? "ERR " : "warn"} ${i.lot} ${i.id} ${i.msg}`);
}
console.log(`\n${all.length} questions · ${errors.length} erreurs · ${issues.length - errors.length} alertes`);
process.exitCode = errors.length ? 1 : 0;
