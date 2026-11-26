import type { Question } from "@/types/domain";

export const CALCUL_QUESTIONS: Question[] = [
  // ==========================================
  // TRAINING POOL (10 questions, 2 diagnostic)
  // ==========================================
  {
    id: "TR-CALC-01",
    pool: "training",
    isDiagnostic: true,
    subtest: "calcul",
    skillId: "calc-base-pourcentage",
    difficulty: 1,
    prompt:
      "Après une remise de 20 %, une veste est vendue 96 €. Quel était son prix avant la remise ?",
    choices: ["112 €", "115,20 €", "116 €", "120 €", "124 €"],
    correctIndex: 3,
    hint: "96 € ne représente pas 100 % du prix initial, mais 80 % (100 % − 20 %).",
    explanation:
      "Après 20 % de baisse, le prix payé vaut 80 % du prix initial P. On résout 0,8 × P = 96, donc P = 96 / 0,8 = 120 €.",
    shortMethod: "Remonter avant une remise de 20 % : diviser par 0,8 (ou multiplier par 5/4).",
    traps: [
      {
        choiceIndex: 1,
        tag: "pourcentage-mauvaise-base",
        label: "Pourcentage appliqué à la valeur d’arrivée",
        explanation:
          "Tu as ajouté 20 % au prix soldé (96 × 1,20 = 115,20 €). Or la remise de 20 % portait sur le prix initial, qui est la vraie base 100 %.",
      },
      {
        choiceIndex: 2,
        tag: "pourcentage-mauvaise-base",
        label: "Confusion entre pourcentage et euros",
        explanation:
          "Tu as ajouté 20 € au lieu de remonter un taux de 20 % (96 + 20 = 116 €).",
      },
    ],
    variantGroup: "pct-retour-base",
  },
  {
    id: "TR-CALC-02",
    pool: "training",
    subtest: "calcul",
    skillId: "calc-base-pourcentage",
    difficulty: 1,
    prompt:
      "Dans une bibliothèque de 180 ouvrages composée uniquement de romans et d’essais, le ratio romans / essais est de 5 pour 4. Combien y a-t-il de romans ?",
    choices: ["80", "90", "100", "120", "144"],
    correctIndex: 2,
    hint: "Additionne les parts du ratio (5 + 4) pour trouver la valeur d’une part.",
    explanation:
      "Le total représente 5 + 4 = 9 parts. Une part vaut 180 / 9 = 20 ouvrages. Les romans (5 parts) représentent donc 5 × 20 = 100 ouvrages.",
    shortMethod: "Total des parts = 5 + 4 = 9 → 1 part = 20 → 5 parts = 100.",
    traps: [
      {
        choiceIndex: 0,
        tag: "ratio-confusion-part-total",
        label: "Inversion des deux catégories du ratio",
        explanation:
          "80 correspond aux 4 parts d’essais (4 × 20), et non aux 5 parts de romans.",
      },
      {
        choiceIndex: 4,
        tag: "ratio-confusion-part-total",
        label: "Division par une part au lieu du total",
        explanation:
          "144 vient de 180 × 4/5 : dans un ratio 5 pour 4, le dénominateur total est 5 + 4 = 9, pas 5.",
      },
    ],
    variantGroup: "ratios-parts",
  },
  {
    id: "TR-CALC-03",
    pool: "training",
    subtest: "calcul",
    skillId: "calc-base-pourcentage",
    difficulty: 2,
    prompt:
      "Le chiffre d’affaires d’un atelier passe de 40 000 € à 50 000 € en un an. Quel est le pourcentage d’augmentation ?",
    choices: ["10 %", "20 %", "22,5 %", "25 %", "30 %"],
    correctIndex: 3,
    hint: "Un taux d’évolution se rapporte toujours à la valeur de départ.",
    explanation:
      "L’écart est de +10 000 € rapporté à la valeur de départ 40 000 € : 10 000 / 40 000 = 1/4 = 25 %.",
    shortMethod: "(Arrivée − Départ) / Départ = 10 000 / 40 000 = +25 %.",
    traps: [
      {
        choiceIndex: 1,
        tag: "pourcentage-mauvaise-base",
        label: "Division par la valeur d’arrivée",
        explanation:
          "20 % correspond à 10 000 / 50 000. Tu as divisé par la valeur d’arrivée au lieu de la valeur de départ (40 000 €).",
      },
    ],
    variantGroup: "pct-retour-base",
  },
  {
    id: "TR-CALC-04",
    pool: "training",
    subtest: "calcul",
    skillId: "calc-pourcentages-successifs",
    difficulty: 1,
    prompt:
      "Un article coûte 80 €. Son prix augmente de 25 %, puis baisse de 20 %. Quel est son prix final ?",
    choices: ["76 €", "80 €", "84 €", "96 €", "100 €"],
    correctIndex: 1,
    hint: "Calcule d’abord le prix après la hausse de 25 %, puis applique la baisse de 20 % à ce nouveau prix.",
    explanation:
      "80 × 1,25 = 100, puis 100 × 0,80 = 80 €. La baisse s’applique aux 100 €.",
    shortMethod: "Enchaîner les coefficients : 1,25 × 0,80 = 1,00 → le prix revient à 80 €.",
    traps: [
      {
        choiceIndex: 2,
        tag: "pourcentage-addition-variations",
        label: "Addition des variations en pourcentage",
        explanation:
          "Tu as probablement appliqué un gain net de 5 % au prix initial (+25 % − 20 % = +5 %, soit 80 × 1,05 = 84 €). Or la baisse de 20 % s’applique aux 100 € intermédiaires, pas aux 80 € initiaux.",
      },
      {
        choiceIndex: 4,
        tag: "pourcentage-mauvaise-base",
        label: "Oubli de la seconde variation",
        explanation:
          "100 € est le prix intermédiaire après +25 %. Il restait à appliquer la baisse de 20 %.",
      },
    ],
    variantGroup: "pct-successifs",
  },
  {
    id: "TR-CALC-05",
    pool: "training",
    subtest: "calcul",
    skillId: "calc-pourcentages-successifs",
    difficulty: 2,
    prompt:
      "Un abonnement coûte 150 €. Son tarif augmente de 20 %, puis baisse de 10 %. Quel est son tarif final ?",
    choices: ["158 €", "160 €", "162 €", "165 €", "168 €"],
    correctIndex: 2,
    hint: "Trouve le prix après +20 %, puis retire 10 % de ce nouveau montant.",
    explanation:
      "150 × 1,20 = 180 €, puis 180 × 0,90 = 162 €. En coefficients : 1,20 × 0,90 = 1,08, soit +8 % (et non +10 %).",
    shortMethod: "150 → 180 → 180 − 18 = 162 € (coefficient global 1,08).",
    traps: [
      {
        choiceIndex: 3,
        tag: "pourcentage-addition-variations",
        label: "Addition des variations en pourcentage",
        explanation:
          "Tu as additionné +20 % et −10 % pour appliquer +10 % à 150 € (165 €). La baisse de 10 % porte sur 180 € (−18 €), pas sur 150 € (−15 €).",
      },
    ],
    variantGroup: "pct-successifs",
  },
  {
    id: "TR-CALC-06",
    pool: "training",
    isDiagnostic: true,
    subtest: "calcul",
    skillId: "calc-pourcentages-successifs",
    difficulty: 2,
    prompt:
      "Une action vaut 200 €. Elle baisse de 10 % le lundi, puis augmente de 20 % le mardi. Quelle est sa valeur mardi soir ?",
    choices: ["210 €", "212 €", "216 €", "220 €", "224 €"],
    correctIndex: 2,
    hint: "Après −10 %, quelle est la nouvelle base sur laquelle s’applique la hausse de +20 % ?",
    explanation:
      "Lundi : 200 × 0,90 = 180 €. Mardi : 180 × 1,20 = 216 €. Les deux coefficients se multiplient : 0,90 × 1,20 = 1,08.",
    shortMethod: "200 → 180 → 180 + 36 = 216 €.",
    traps: [
      {
        choiceIndex: 3,
        tag: "pourcentage-addition-variations",
        label: "Addition des variations en pourcentage",
        explanation:
          "220 € correspond à +10 % sur 200 € (−10 % + 20 %). La hausse de 20 % s’applique à 180 €, ce qui donne +36 € (216 €) et non +40 €.",
      },
    ],
    variantGroup: "pct-successifs",
  },
  {
    id: "TR-CALC-07",
    pool: "training",
    subtest: "calcul",
    skillId: "calc-pourcentages-successifs",
    difficulty: 2,
    prompt:
      "Un loyer de 600 € augmente de 10 % la première année, puis de nouveau de 10 % la deuxième année. Quel est son montant après deux ans ?",
    choices: ["714 €", "720 €", "726 €", "732 €", "736 €"],
    correctIndex: 2,
    hint: "La deuxième hausse de 10 % s’applique au loyer déjà augmenté de la première année.",
    explanation:
      "Année 1 : 600 × 1,10 = 660 €. Année 2 : 660 × 1,10 = 726 €. Le coefficient global est 1,1² = 1,21 (+21 %, et non +20 %).",
    shortMethod: "600 → 660 → 660 + 66 = 726 €.",
    traps: [
      {
        choiceIndex: 1,
        tag: "pourcentage-addition-variations",
        label: "Addition des variations en pourcentage",
        explanation:
          "720 € correspond à +20 % (600 × 1,20). Deux hausses successives de 10 % font +21 % car la seconde porte aussi sur la première hausse.",
      },
    ],
    variantGroup: "pct-successifs",
  },
  {
    id: "TR-CALC-08",
    pool: "training",
    subtest: "calcul",
    skillId: "calc-equations-vitesses",
    difficulty: 1,
    prompt:
      "Un train parcourt 180 km en 1 h 30 min. À la même vitesse moyenne, quelle distance parcourt-il en 2 h 15 min ?",
    choices: ["240 km", "258 km", "265 km", "270 km", "285 km"],
    correctIndex: 3,
    hint: "Convertis les durées en heures décimales : 15 min = 0,25 h (et non 0,15 h).",
    explanation:
      "Vitesse = 180 / 1,5 = 120 km/h. En 2 h 15 min (= 2,25 h), il parcourt 120 × 2,25 = 240 + 30 = 270 km.",
    shortMethod: "120 km/h × 2,25 h = 270 km (2 h → 240 km + 1/4 h → 30 km).",
    traps: [
      {
        choiceIndex: 1,
        tag: "equation-inversion-rapport",
        label: "Conversion fautive minutes → décimales",
        explanation:
          "258 km vient de 120 × 2,15. Mais 15 minutes valent un quart d’heure (0,25 h), pas 0,15 h.",
      },
    ],
    variantGroup: "vitesses-base",
  },
  {
    id: "TR-CALC-09",
    pool: "training",
    subtest: "calcul",
    skillId: "calc-equations-vitesses",
    difficulty: 2,
    prompt:
      "Nadia parcourt 30 km à vélo à 15 km/h, puis revient par la même route à 10 km/h. Quelle est sa vitesse moyenne sur l’aller-retour ?",
    choices: ["11,5 km/h", "12 km/h", "12,5 km/h", "13 km/h", "13,5 km/h"],
    correctIndex: 1,
    hint: "Calcule le temps de l’aller et le temps du retour, puis divise la distance totale (60 km) par le temps total.",
    explanation:
      "Aller : 30 / 15 = 2 h. Retour : 30 / 10 = 3 h. Distance totale = 60 km, temps total = 5 h. Vitesse moyenne = 60 / 5 = 12 km/h.",
    shortMethod: "Vitesse moyenne = Distance totale / Temps total = 60 / (2 + 3) = 12 km/h.",
    traps: [
      {
        choiceIndex: 2,
        tag: "equation-inversion-rapport",
        label: "Moyenne arithmétique des vitesses",
        explanation:
          "12,5 km/h est la moyenne simple (15 + 10) / 2. Elle est fausse car Nadia roule plus longtemps à 10 km/h (3 h) qu’à 15 km/h (2 h).",
      },
    ],
    variantGroup: "vitesses-moyenne",
  },
  {
    id: "TR-CALC-10",
    pool: "training",
    subtest: "calcul",
    skillId: "calc-equations-vitesses",
    difficulty: 2,
    prompt:
      "Léa a aujourd’hui trois fois l’âge de son frère Tom. Dans 6 ans, elle aura exactement le double de l’âge de Tom. Quel âge a Tom aujourd’hui ?",
    choices: ["4 ans", "6 ans", "8 ans", "9 ans", "12 ans"],
    correctIndex: 1,
    hint: "Pose x pour l’âge actuel de Tom : Léa a 3x, et dans 6 ans ils auront (x + 6) et (3x + 6).",
    explanation:
      "Dans 6 ans : 3x + 6 = 2(x + 6), soit 3x + 6 = 2x + 12, d’où x = 6 ans. Vérification : aujourd’hui 6 et 18 ans (×3) ; dans 6 ans 12 et 24 ans (×2).",
    shortMethod: "3x + 6 = 2(x + 6) → x = 6 ans.",
    variantGroup: "equations-ages",
  },

  // ==========================================
  // EXAM POOL (15 questions — STRICTLY SEPARATE)
  // ==========================================
  {
    id: "EX-CALC-01",
    pool: "exam",
    subtest: "calcul",
    skillId: "calc-base-pourcentage",
    difficulty: 1,
    prompt:
      "Un billet de concert coûte 56 € après une réduction de 30 %. Quel était son prix initial ?",
    choices: ["72,80 €", "76 €", "80 €", "84 €", "86 €"],
    correctIndex: 2,
    hint: "56 € correspond à 70 % du prix initial.",
    explanation:
      "Après 30 % de remise, il reste 70 % du prix initial : P × 0,70 = 56 → P = 56 / 0,7 = 80 €.",
    shortMethod: "56 / 0,7 = 560 / 7 = 80 €.",
    traps: [
      {
        choiceIndex: 0,
        tag: "pourcentage-mauvaise-base",
        label: "Pourcentage appliqué à la valeur d’arrivée",
        explanation:
          "72,80 € vient de 56 × 1,30 : il fallait diviser par 0,70, pas multiplier par 1,30.",
      },
    ],
  },
  {
    id: "EX-CALC-02",
    pool: "exam",
    subtest: "calcul",
    skillId: "calc-base-pourcentage",
    difficulty: 1,
    prompt:
      "Un alliage de 420 g est composé de cuivre et d’étain dans le ratio 5 : 2. Quelle masse d’étain contient-il ?",
    choices: ["84 g", "120 g", "140 g", "168 g", "300 g"],
    correctIndex: 1,
    hint: "Total des parts = 5 + 2.",
    explanation:
      "5 + 2 = 7 parts. Une part pèse 420 / 7 = 60 g. L’étain (2 parts) pèse 2 × 60 = 120 g.",
    shortMethod: "420 × (2 / 7) = 120 g.",
    traps: [
      {
        choiceIndex: 4,
        tag: "ratio-confusion-part-total",
        label: "Inversion des deux catégories",
        explanation: "300 g est la masse de cuivre (5 parts), pas d’étain (2 parts).",
      },
    ],
  },
  {
    id: "EX-CALC-03",
    pool: "exam",
    subtest: "calcul",
    skillId: "calc-base-pourcentage",
    difficulty: 2,
    prompt:
      "Dans une entreprise, 40 % des salariés sont des femmes. Parmi elles, 25 % travaillent au pôle finance. Quelle part de l’effectif total représentent les femmes du pôle finance ?",
    choices: ["8 %", "10 %", "12,5 %", "15 %", "20 %"],
    correctIndex: 1,
    hint: "Un pourcentage de pourcentage se multiplie.",
    explanation:
      "25 % de 40 %, c’est un quart de 40 %, soit 0,25 × 0,40 = 0,10 = 10 % de l’effectif total.",
    shortMethod: "1/4 de 40 % = 10 %.",
  },
  {
    id: "EX-CALC-04",
    pool: "exam",
    subtest: "calcul",
    skillId: "calc-base-pourcentage",
    difficulty: 2,
    prompt:
      "Le tarif mensuel d’un service passe de 32 € à 24 €. Quel est le pourcentage de baisse ?",
    choices: ["20 %", "24 %", "25 %", "30 %", "33,3 %"],
    correctIndex: 2,
    hint: "Rapporte la baisse de 8 € à la valeur de départ (32 €).",
    explanation:
      "La baisse est de 8 € sur un prix initial de 32 € : 8 / 32 = 1/4 = 25 %.",
    shortMethod: "(32 − 24) / 32 = 8 / 32 = 25 %.",
    traps: [
      {
        choiceIndex: 4,
        tag: "pourcentage-mauvaise-base",
        label: "Division par la valeur d’arrivée",
        explanation:
          "33,3 % correspond à 8 / 24 (valeur d’arrivée) au lieu de 8 / 32 (valeur initiale).",
      },
    ],
  },
  {
    id: "EX-CALC-05",
    pool: "exam",
    subtest: "calcul",
    skillId: "calc-base-pourcentage",
    difficulty: 3,
    prompt:
      "Dans un club sportif, le nombre d’adhérents a augmenté de 25 % cette saison pour atteindre 225 personnes. De combien de personnes l’effectif a-t-il augmenté ?",
    choices: ["40", "45", "50", "55", "56"],
    correctIndex: 1,
    hint: "225 représente 125 % (5/4) de l’effectif précédent.",
    explanation:
      "Effectif initial = 225 / 1,25 = 225 × 4/5 = 180 personnes. L’augmentation est de 225 − 180 = 45 personnes.",
    shortMethod: "225 = 5 parts → 1 part (la hausse de +25 %) = 225 / 5 = 45.",
  },
  {
    id: "EX-CALC-06",
    pool: "exam",
    subtest: "calcul",
    skillId: "calc-pourcentages-successifs",
    difficulty: 1,
    prompt:
      "Un manteau affiché à 250 € bénéficie de deux démarques successives : −20 %, puis −10 %. Quel est son prix final ?",
    choices: ["170 €", "175 €", "180 €", "185 €", "190 €"],
    correctIndex: 2,
    hint: "Applique d’abord −20 % à 250 €, puis −10 % au résultat.",
    explanation:
      "250 × 0,80 = 200 €, puis 200 × 0,90 = 180 € (coefficient global 0,72, soit −28 %).",
    shortMethod: "250 → 200 → 180 €.",
    traps: [
      {
        choiceIndex: 1,
        tag: "pourcentage-addition-variations",
        label: "Addition des variations en pourcentage",
        explanation:
          "175 € vient de 250 × 0,70 (−30 %). Enchaîner −20 % puis −10 % fait −28 %, pas −30 %.",
      },
    ],
  },
  {
    id: "EX-CALC-07",
    pool: "exam",
    subtest: "calcul",
    skillId: "calc-pourcentages-successifs",
    difficulty: 2,
    prompt:
      "Une culture de 1 000 cellules augmente de 50 % la première heure, puis diminue de 40 % la deuxième heure. Combien de cellules compte-t-elle alors ?",
    choices: ["850", "900", "950", "1 000", "1 100"],
    correctIndex: 1,
    hint: "Multiplie par 1,5 puis par 0,6.",
    explanation:
      "Après 1 h : 1 000 × 1,5 = 1 500. Après 2 h : 1 500 × 0,6 = 900 cellules.",
    shortMethod: "1,5 × 0,6 = 0,90 → 900 cellules.",
    traps: [
      {
        choiceIndex: 4,
        tag: "pourcentage-addition-variations",
        label: "Addition des variations en pourcentage",
        explanation:
          "1 100 suppose +50 % − 40 % = +10 %. En réalité, 1,5 × 0,6 = 0,90 (−10 %).",
      },
    ],
  },
  {
    id: "EX-CALC-08",
    pool: "exam",
    subtest: "calcul",
    skillId: "calc-pourcentages-successifs",
    difficulty: 2,
    prompt:
      "Un capital de 5 000 € est placé à intérêts composés au taux annuel de 10 % pendant 2 ans. Quel montant obtient-on au terme des 2 ans ?",
    choices: ["5 550 €", "6 000 €", "6 050 €", "6 100 €", "6 250 €"],
    correctIndex: 2,
    hint: "Les intérêts de la première année produisent aussi 10 % la deuxième année.",
    explanation:
      "Année 1 : 5 000 × 1,10 = 5 500 €. Année 2 : 5 500 × 1,10 = 6 050 €.",
    shortMethod: "5 000 × 1,21 = 6 050 €.",
    traps: [
      {
        choiceIndex: 1,
        tag: "pourcentage-addition-variations",
        label: "Intérêts simples au lieu de composés",
        explanation:
          "6 000 € correspond à +20 % simples ; en intérêts composés, 1,1² = 1,21 (+21 %, soit 6 050 €).",
      },
    ],
  },
  {
    id: "EX-CALC-09",
    pool: "exam",
    subtest: "calcul",
    skillId: "calc-pourcentages-successifs",
    difficulty: 3,
    prompt:
      "Le cours d’une matière première baisse de 20 %. De quel pourcentage doit-il ensuite augmenter pour revenir exactement à son niveau initial ?",
    choices: ["20 %", "22,5 %", "25 %", "28 %", "30 %"],
    correctIndex: 2,
    hint: "Si la valeur passe de 100 à 80, combien représente +20 par rapport à 80 ?",
    explanation:
      "En partant de 100, on arrive à 80. Pour regagner 20 sur une base de 80, il faut +20 / 80 = +1/4 = +25 % (0,8 × 1,25 = 1).",
    shortMethod: "1 / 0,8 = 1,25 → hausse de +25 %.",
    traps: [
      {
        choiceIndex: 0,
        tag: "pourcentage-addition-variations",
        label: "Symétrie illusoire des pourcentages",
        explanation:
          "−20 % puis +20 % donnent 0,8 × 1,2 = 0,96 (−4 %), pas le retour à 100 %.",
      },
    ],
  },
  {
    id: "EX-CALC-10",
    pool: "exam",
    subtest: "calcul",
    skillId: "calc-pourcentages-successifs",
    difficulty: 3,
    prompt:
      "La longueur d’un rectangle augmente de 20 % et sa largeur diminue de 15 %. Comment évolue son aire ?",
    choices: [
      "Elle diminue de 3 %",
      "Elle reste identique",
      "Elle augmente de 2 %",
      "Elle augmente de 5 %",
      "Elle augmente de 7 %",
    ],
    correctIndex: 2,
    hint: "L’aire est le produit Longueur × Largeur : multiplie les deux coefficients.",
    explanation:
      "Aire finale = (1,20 × L) × (0,85 × l) = 1,02 × (L × l). L’aire augmente donc exactement de 2 %.",
    shortMethod: "1,20 × 0,85 = 1,02 → +2 %.",
    traps: [
      {
        choiceIndex: 3,
        tag: "pourcentage-addition-variations",
        label: "Addition des variations en pourcentage",
        explanation:
          "+5 % vient de +20 % − 15 %. Pour un produit, on multiplie les coefficients : 1,2 × 0,85 = 1,02.",
      },
    ],
  },
  {
    id: "EX-CALC-11",
    pool: "exam",
    subtest: "calcul",
    skillId: "calc-equations-vitesses",
    difficulty: 1,
    prompt:
      "Deux trains partent au même instant de deux gares distantes de 300 km et roulent l’un vers l’autre à 70 km/h et 80 km/h. Au bout de combien de temps se croisent-ils ?",
    choices: ["1 h 45", "2 h 00", "2 h 15", "2 h 30", "3 h 00"],
    correctIndex: 1,
    hint: "Quand deux mobiles vont l’un vers l’autre, leurs vitesses s’additionnent.",
    explanation:
      "Ils se rapprochent à 70 + 80 = 150 km/h. Pour couvrir 300 km, il faut 300 / 150 = 2 heures.",
    shortMethod: "t = D / (v1 + v2) = 300 / 150 = 2 h.",
  },
  {
    id: "EX-CALC-12",
    pool: "exam",
    subtest: "calcul",
    skillId: "calc-equations-vitesses",
    difficulty: 2,
    prompt:
      "Quatre imprimantes identiques produisent ensemble 240 brochures en 3 heures. Combien de brochures produisent 6 de ces imprimantes en 5 heures ?",
    choices: ["480", "540", "600", "640", "720"],
    correctIndex: 2,
    hint: "Ramène d’abord la cadence à 1 imprimante pendant 1 heure.",
    explanation:
      "1 imprimante en 1 heure produit 240 / (4 × 3) = 20 brochures. Donc 6 imprimantes en 5 heures produisent 6 × 5 × 20 = 600 brochures.",
    shortMethod: "Cadence unitaire = 20/h → 6 × 5 × 20 = 600.",
  },
  {
    id: "EX-CALC-13",
    pool: "exam",
    subtest: "calcul",
    skillId: "calc-equations-vitesses",
    difficulty: 2,
    prompt:
      "Un groupe de 15 candidats obtient une note moyenne de 12/20. Cinq autres candidats rejoignent le groupe avec une moyenne de 16/20. Quelle est la moyenne globale des 20 candidats ?",
    choices: ["12,5", "13", "13,5", "14", "14,5"],
    correctIndex: 1,
    hint: "Pondère chaque moyenne par l’effectif correspondant (15 et 5).",
    explanation:
      "Total des points = (15 × 12) + (5 × 16) = 180 + 80 = 260. Moyenne sur 20 candidats = 260 / 20 = 13/20.",
    shortMethod: "3 parts à 12 et 1 part à 16 → (3×12 + 16) / 4 = 13.",
    traps: [
      {
        choiceIndex: 3,
        tag: "equation-inversion-rapport",
        label: "Moyenne non pondérée",
        explanation:
          "14 est la moyenne simple (12 + 16) / 2, qui ignore que le premier groupe est trois fois plus nombreux.",
      },
    ],
  },
  {
    id: "EX-CALC-14",
    pool: "exam",
    subtest: "calcul",
    skillId: "calc-equations-vitesses",
    difficulty: 3,
    prompt:
      "Un robinet A remplit un réservoir en 3 heures et un robinet B le remplit en 6 heures. Combien de temps mettent-ils pour le remplir en coulant simultanément ?",
    choices: ["1 h 30", "2 h 00", "2 h 30", "4 h 00", "4 h 30"],
    correctIndex: 1,
    hint: "Additionne les débits (fraction de réservoir par heure), jamais les durées.",
    explanation:
      "En 1 heure, A remplit 1/3 du réservoir et B remplit 1/6. Ensemble : 1/3 + 1/6 = 3/6 = 1/2 réservoir par heure, soit 2 heures pour le remplir.",
    shortMethod: "Débit total = 1/3 + 1/6 = 1/2 par heure → 2 heures.",
    traps: [
      {
        choiceIndex: 4,
        tag: "equation-inversion-rapport",
        label: "Moyenne des durées",
        explanation:
          "4 h 30 est impossible : deux robinets ouverts ensemble doivent aller plus vite que le robinet le plus rapide seul (3 h).",
      },
    ],
  },
  {
    id: "EX-CALC-15",
    pool: "exam",
    subtest: "calcul",
    skillId: "calc-equations-vitesses",
    difficulty: 3,
    prompt:
      "On partage 450 € entre trois associés : A reçoit le double de B, et C reçoit 30 € de plus que B. Quelle somme reçoit A ?",
    choices: ["105 €", "135 €", "195 €", "210 €", "225 €"],
    correctIndex: 3,
    hint: "Exprime A et C en fonction de B (noté x), puis résous x + 2x + (x + 30) = 450.",
    explanation:
      "4x + 30 = 450 → 4x = 420 → x = 105 € (part de B). Donc A = 2 × 105 = 210 € (et C = 135 €, total 450 €).",
    shortMethod: "4x = 420 → B = 105 € → A = 2B = 210 €.",
  },
];
