import type { Question } from "../../src/types/domain";

export const MAX_CORRECT_OVER_DISTRACTOR_AVG = 0.2;
export const MAX_CHOICE_SPREAD = 0.35;

export interface LengthBiasReport {
  questionId: string;
  subtest: Question["subtest"];
  pool: Question["pool"];
  exempt: boolean;
  chars: number[];
  words: number[];
  correctChars: number;
  avgDistractorChars: number;
  charOverAvgRatio: number;
  correctWords: number;
  avgDistractorWords: number;
  wordOverAvgRatio: number;
  charSpreadRatio: number;
  wordSpreadRatio: number;
  reasons: string[];
}

export function countWords(text: string): number {
  return text
    .trim()
    .split(/\s+/)
    .filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
}

/**
 * Reconnaît les choix purement numériques (avec unité éventuelle) ou codes alphanumériques courts
 * utilisés en Calcul et en Logique numérique.
 */
export function isNumericOrCodeChoice(text: string): boolean {
  const cleaned = text.replace(/[\u00a0\u202f]/g, " ").trim();
  // Pure number / fraction / expression with optional common math/physics unit
  if (
    /^[+\-−]?\d[\d\s,./:×^²³h]*(?:\s*(?:°|%|€|km\/h|m\/s|min\/km|€\/kg|cm[²³]?|m[²³]?|km²?|mm|min|h|s|L|mL|cL|kg|g|ans?|jours?|heures?|tours?|points?|pièces?|fois|élèves?|personnes?|livres?|euros?|billets?|bouteilles?|boîtes?|pages?))?(?:\s+\d+\s*(?:min|h|s))?$/iu.test(
      cleaned,
    )
  ) {
    return true;
  }
  // Short alphanumeric logic codes (e.g., "L", "O30", "H8", "Q 29 L", "248 — 358")
  if (/^[A-Z0-9][A-Z0-9\s\-—–]{0,11}$/.test(cleaned) && countWords(cleaned) <= 3) {
    return true;
  }
  return false;
}

export function isLengthBiasExempt(q: Question): boolean {
  if (q.subtest === "conditions") return true;
  if (q.subtest === "calcul" && q.choices.every(isNumericOrCodeChoice)) return true;
  if (q.subtest === "logique" && (Boolean(q.visual) || q.choices.every(isNumericOrCodeChoice))) {
    return true;
  }
  return false;
}

export function evaluateLengthBias(q: Question): LengthBiasReport {
  const chars = q.choices.map((c) => c.trim().length);
  const words = q.choices.map((c) => countWords(c));

  const distractorChars = chars.filter((_, i) => i !== q.correctIndex);
  const distractorWords = words.filter((_, i) => i !== q.correctIndex);

  const correctChars = chars[q.correctIndex];
  const avgDistractorChars =
    distractorChars.reduce((sum, n) => sum + n, 0) / distractorChars.length;

  const correctWords = words[q.correctIndex];
  const avgDistractorWords =
    distractorWords.reduce((sum, n) => sum + n, 0) / distractorWords.length;

  const minChars = Math.min(...chars);
  const maxChars = Math.max(...chars);
  const minWords = Math.min(...words);
  const maxWords = Math.max(...words);

  const charOverAvgRatio =
    avgDistractorChars > 0 ? (correctChars - avgDistractorChars) / avgDistractorChars : 0;
  const wordOverAvgRatio =
    avgDistractorWords > 0 ? (correctWords - avgDistractorWords) / avgDistractorWords : 0;
  const charSpreadRatio = minChars > 0 ? (maxChars - minChars) / minChars : 0;
  const wordSpreadRatio = minWords > 0 ? (maxWords - minWords) / minWords : 0;

  const exempt = isLengthBiasExempt(q);
  const reasons: string[] = [];

  if (!exempt) {
    if (charOverAvgRatio > MAX_CORRECT_OVER_DISTRACTOR_AVG) {
      reasons.push(
        `bonne réponse trop longue en caractères (+${(charOverAvgRatio * 100).toFixed(1)} % vs moy. distracteurs ${avgDistractorChars.toFixed(1)}, corr=${correctChars})`,
      );
    }
    if (wordOverAvgRatio > MAX_CORRECT_OVER_DISTRACTOR_AVG) {
      reasons.push(
        `bonne réponse trop longue en mots (+${(wordOverAvgRatio * 100).toFixed(1)} % vs moy. distracteurs ${avgDistractorWords.toFixed(1)}, corr=${correctWords})`,
      );
    }
    if (charSpreadRatio > MAX_CHOICE_SPREAD) {
      reasons.push(
        `écart max/min caractères trop élevé (+${(charSpreadRatio * 100).toFixed(1)} %, min=${minChars}, max=${maxChars})`,
      );
    }
    if (wordSpreadRatio > MAX_CHOICE_SPREAD) {
      reasons.push(
        `écart max/min mots trop élevé (+${(wordSpreadRatio * 100).toFixed(1)} %, min=${minWords}, max=${maxWords})`,
      );
    }
  }

  return {
    questionId: q.id,
    subtest: q.subtest,
    pool: q.pool,
    exempt,
    chars,
    words,
    correctChars,
    avgDistractorChars,
    charOverAvgRatio,
    correctWords,
    avgDistractorWords,
    wordOverAvgRatio,
    charSpreadRatio,
    wordSpreadRatio,
    reasons,
  };
}
