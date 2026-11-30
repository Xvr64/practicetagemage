/**
 * Outils partagés de l’atelier de banque d’exercices (bank-work/).
 * Un « lot » = un fichier JSON écrit par un auteur, relu à l’aveugle, puis intégré.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import type { Question, ReadingPassage, SubtestId } from "../../src/types/domain";

export const ROOT = resolve(__dirname, "../..");
export const WORK = join(ROOT, "bank-work");
export const LOTS = join(WORK, "lots");

export interface LotItem extends Question {
  /** Famille de raisonnement (catalogue bank-work/CATALOGUE.md) */
  family: string;
  /** Calcul : expression JS dont la valeur est la bonne réponse (nombre) */
  verify?: string;
  /** Logique numérique : fonction JS (choix: string) => boolean, vraie pour la seule bonne réponse */
  checkChoice?: string;
  authorNotes?: string;
}

export interface Lot {
  lot: string;
  source: "original" | "codex" | "auteur";
  subtest: SubtestId;
  passages?: ReadingPassage[];
  questions: LotItem[];
}

export function ensureDir(dir: string) {
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
}

export function readJson<T>(path: string): T {
  return JSON.parse(readFileSync(path, "utf8")) as T;
}

export function writeJson(path: string, data: unknown) {
  writeFileSync(path, JSON.stringify(data, null, 2) + "\n", "utf8");
}

export function loadLots(): Lot[] {
  if (!existsSync(LOTS)) return [];
  return readdirSync(LOTS)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .map((f) => {
      const lot = readJson<Lot>(join(LOTS, f));
      return { ...lot, lot: lot.lot ?? f.replace(/\.json$/, "") };
    });
}

export const LETTERS = ["A", "B", "C", "D", "E"] as const;

/** Normalisation pour comparer des chaînes (choix, doublons). */
export function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[’']/g, "'")
    .replace(/[  ]/g, " ")
    .replace(/[^a-z0-9%€,.'\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Valeur numérique d’un choix « 1 234,5 € », « 25 % », « 3/4 », « 2 h 30 min ». */
export function parseNumber(choice: string): number | null {
  const s = choice.replace(/[  ]/g, " ").trim();
  const hm = s.match(/^(\d+)\s*h\s*(\d{1,2})(?:\s*min)?$/i);
  if (hm) return Number(hm[1]) * 60 + Number(hm[2]);
  const frac = s.match(/^(-?\d+)\s*\/\s*(\d+)/);
  if (frac) return Number(frac[1]) / Number(frac[2]);
  const m = s.replace(/(\d)\s+(?=\d{3}\b)/g, "$1").match(/-?\d+(?:,\d+)?/);
  if (!m) return null;
  return Number(m[0].replace(",", "."));
}

export function shingles(text: string, n = 3): Set<string> {
  const words = norm(text).split(" ").filter(Boolean);
  const out = new Set<string>();
  for (let i = 0; i + n <= words.length; i++) out.add(words.slice(i, i + n).join(" "));
  if (words.length < n && words.length) out.add(words.join(" "));
  return out;
}

export function jaccard(a: Set<string>, b: Set<string>): number {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  return inter / (a.size + b.size - inter);
}

export const ID_PREFIX: Record<SubtestId, string> = {
  comprehension: "COMP",
  calcul: "CALC",
  raisonnement: "RAIS",
  conditions: "COND",
  expression: "EXPR",
  logique: "LOG",
};
