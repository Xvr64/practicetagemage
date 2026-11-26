import { WORKED_ANNOTATIONS } from "@/data/annotations";
import { PASSAGE_MAP } from "@/data/passages";
import { findTrapForChoice } from "@/lib/metrics";
import type { Question } from "@/types/domain";

export interface AnnotationSegment {
  text: string;
  base: boolean;
}

export interface CorrectionContent {
  /** Calcul annoté (segments), opérations sur les flèches et base soulignée */
  worked: {
    segments: AnnotationSegment[];
    arrowLabels?: string[];
    baseLabel?: string;
  } | null;
  /** Une phrase qui explique l’erreur précise, ou la méthode si la réponse est juste */
  lead: string;
  /** Explication complète, proposée à la demande */
  detail: string | null;
  /** Fragments exacts du texte qui justifient la réponse */
  passageQuotes: string[];
}

export function parseAnnotationLine(line: string): AnnotationSegment[] {
  const segments: AnnotationSegment[] = [];
  const re = /\[([^\]]+)\]/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(line)) !== null) {
    if (m.index > last) {
      segments.push({ text: line.slice(last, m.index), base: false });
    }
    segments.push({ text: m[1], base: true });
    last = m.index + m[0].length;
  }
  if (last < line.length) {
    segments.push({ text: line.slice(last), base: false });
  }
  return segments;
}

function normalize(s: string): string {
  return s
    .replace(/[  ]/g, " ")
    .replace(/[’']/g, "’")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Extrait les citations « … » (y compris avec guillemets imbriqués) de l’indice textuel,
 * et ne garde que celles qui figurent mot pour mot dans le passage.
 */
export function extractPassageQuotes(question: Question): string[] {
  if (!question.passageEvidence || !question.passageId) return [];
  const passage = PASSAGE_MAP[question.passageId];
  if (!passage) return [];
  const fullText = normalize(passage.paragraphs.join(" "));
  const src = question.passageEvidence;
  const quotes: string[] = [];

  let i = 0;
  while (i < src.length) {
    if (src[i] === "«") {
      let depth = 1;
      const start = i + 1;
      i += 1;
      while (i < src.length && depth > 0) {
        if (src[i] === "«") depth += 1;
        else if (src[i] === "»") depth -= 1;
        i += 1;
      }
      if (depth === 0) {
        const inner = src.slice(start, i - 1);
        const raw = normalize(inner)
          .replace(/^(…|\.\.\.)\s*/, "")
          .replace(/\s*(…|\.\.\.)$/, "");
        const cleaned = raw.replace(/[.,;:]$/, "");
        if (cleaned.length >= 4 && fullText.includes(cleaned)) {
          quotes.push(cleaned);
        }
      }
    } else {
      i += 1;
    }
  }
  return quotes;
}

/**
 * Découpe un paragraphe en segments surlignés / non surlignés selon les citations.
 */
export function splitByQuotes(
  paragraph: string,
  quotes: string[],
): Array<{ text: string; marked: boolean }> {
  const text = normalize(paragraph);
  if (quotes.length === 0) return [{ text, marked: false }];
  const ranges: Array<[number, number]> = [];
  for (const q of quotes) {
    let from = 0;
    let idx = text.indexOf(q, from);
    while (idx !== -1) {
      ranges.push([idx, idx + q.length]);
      from = idx + q.length;
      idx = text.indexOf(q, from);
    }
  }
  if (ranges.length === 0) return [{ text, marked: false }];
  ranges.sort((a, b) => a[0] - b[0]);
  const merged: Array<[number, number]> = [];
  for (const r of ranges) {
    const lastR = merged[merged.length - 1];
    if (lastR && r[0] <= lastR[1]) lastR[1] = Math.max(lastR[1], r[1]);
    else merged.push([...r]);
  }
  const out: Array<{ text: string; marked: boolean }> = [];
  let cursor = 0;
  for (const [s, e] of merged) {
    if (s > cursor) out.push({ text: text.slice(cursor, s), marked: false });
    out.push({ text: text.slice(s, e), marked: true });
    cursor = e;
  }
  if (cursor < text.length) out.push({ text: text.slice(cursor), marked: false });
  return out;
}

export function buildCorrection(
  question: Question,
  selectedIndex: number,
): CorrectionContent {
  const correct = selectedIndex === question.correctIndex;
  const worked = WORKED_ANNOTATIONS[question.id];
  const trap = correct ? null : findTrapForChoice(question, selectedIndex);
  const trapNote = correct
    ? null
    : worked?.trapNotes?.[selectedIndex as 0 | 1 | 2 | 3 | 4];

  const lead = correct
    ? question.shortMethod
    : (trapNote ?? trap?.explanation ?? question.shortMethod);

  const detail = question.explanation !== lead ? question.explanation : null;

  return {
    worked: worked
      ? {
          segments: parseAnnotationLine(worked.line),
          arrowLabels: worked.arrowLabels,
          baseLabel: worked.baseLabel,
        }
      : null,
    lead,
    detail,
    passageQuotes: extractPassageQuotes(question),
  };
}
