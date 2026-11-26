/**
 * Annotations manuscrites de correction (calcul).
 *
 * `line` : le calcul réduit à l’essentiel. Le segment entre crochets est la base
 * de calcul soulignée en bleu à la validation.
 * `baseLabel` : légende courte sous le soulignement.
 * `trapNotes` : une phrase unique quand l’étudiant choisit ce distracteur précis.
 *
 * Chaque annotation reprend exactement le calcul de la correction officielle de la question.
 */
export interface WorkedAnnotation {
  line: string;
  /** Opérations affichées au-dessus de chaque flèche → (ex. ["+25 %", "−20 %"]) */
  arrowLabels?: string[];
  baseLabel?: string;
  trapNotes?: Partial<Record<0 | 1 | 2 | 3 | 4, string>>;
}

export const WORKED_ANNOTATIONS: Record<string, WorkedAnnotation> = {
  "TR-CALC-01": {
    line: "[120] × 0,8 = 96 €",
    baseLabel: "le 100 % : le prix avant remise",
    trapNotes: {
      1: "Les 20 % portent sur le prix d’avant, pas sur 96 €.",
    },
  },
  "TR-CALC-02": {
    line: "180 ÷ [9] = 20 → 5 × 20 = 100",
    baseLabel: "5 + 4 = 9 parts au total",
    trapNotes: {
      0: "80, ce sont les essais : 4 parts sur 9.",
    },
  },
  "TR-CALC-03": {
    line: "10 000 ÷ [40 000] = 25 %",
    baseLabel: "la valeur de départ",
    trapNotes: {
      1: "L’écart se rapporte aux 40 000 € de départ.",
    },
  },
  "TR-CALC-04": {
    line: "80 € → [100 €] → 80 €",
    arrowLabels: ["+25 %", "−20 %"],
    baseLabel: "base du second calcul",
    trapNotes: {
      2: "Les 20 % s’appliquent aux 100 €, pas aux 80 € de départ.",
      4: "100 € est le prix intermédiaire : il restait à retirer 20 %.",
    },
  },
  "TR-CALC-05": {
    line: "150 € → [180 €] → 162 €",
    arrowLabels: ["+20 %", "−10 %"],
    baseLabel: "base du second calcul",
    trapNotes: {
      3: "Les 10 % s’appliquent aux 180 €, pas aux 150 € de départ.",
    },
  },
  "TR-CALC-06": {
    line: "200 € → [180 €] → 216 €",
    arrowLabels: ["−10 %", "+20 %"],
    baseLabel: "base du second calcul",
    trapNotes: {
      3: "Les 20 % s’appliquent aux 180 €, pas aux 200 € de départ.",
    },
  },
  "TR-CALC-07": {
    line: "600 € → [660 €] → 726 €",
    arrowLabels: ["+10 %", "+10 %"],
    baseLabel: "base de la seconde hausse",
    trapNotes: {
      1: "La seconde hausse s’applique aux 660 €, pas aux 600 € initiaux.",
    },
  },
  "TR-CALC-08": {
    line: "180 ÷ [1,5] = 120 km/h → 120 × 2,25 = 270 km",
    baseLabel: "1 h 30 = 1,5 h",
  },
  "TR-CALC-09": {
    line: "60 km ÷ [5 h] = 12 km/h",
    baseLabel: "temps total : 2 h + 3 h",
    trapNotes: {
      2: "La moyenne se calcule sur le temps total, pas sur les deux vitesses.",
    },
  },
  "TR-CALC-10": {
    line: "3x + 6 = 2 × [(x + 6)] → x = 6",
    baseLabel: "l’âge de Tom dans 6 ans",
  },
};
