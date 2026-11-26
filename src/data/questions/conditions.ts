import { CONDITIONS_MINIMALES_CHOICES } from "@/data/official-format";
import type { Question } from "@/types/domain";

export const CONDITIONS_QUESTIONS: Question[] = [
  // ==========================================
  // TRAINING POOL (10 questions, 2 diagnostic)
  // ==========================================
  {
    id: "TR-COND-01",
    pool: "training",
    isDiagnostic: true,
    subtest: "conditions",
    skillId: "cond-test-separe",
    difficulty: 1,
    prompt: "Quel est le prix unitaire d’un billet de musée pour adulte ?",
    statements: [
      "(1) Quatre billets adultes coûtent ensemble 52 €.",
      "(2) Deux billets adultes et un billet enfant coûtent ensemble 34 €.",
    ],
    choices: CONDITIONS_MINIMALES_CHOICES,
    correctIndex: 0,
    hint: "Vérifie d’abord si (1) seule fixe un prix unique, puis oublie totalement (1) en lisant (2).",
    explanation:
      "(1) seule : 52 / 4 = 13 € → suffit. (2) seule : 2A + E = 34 laisse deux inconnues (sans utiliser (1)) → ne suffit pas. Réponse A.",
    shortMethod: "(1) suffit seule (13 €), (2) a deux inconnues → A.",
    traps: [
      {
        choiceIndex: 2,
        tag: "conditions-melange-1-et-2",
        label: "Mélange des deux informations",
        explanation:
          "Tu as réuni (1) et (2) alors que (1) répond déjà à la question sans avoir besoin du prix du billet enfant.",
      },
    ],
  },
  {
    id: "TR-COND-02",
    pool: "training",
    subtest: "conditions",
    skillId: "cond-test-separe",
    difficulty: 1,
    prompt: "Quelle est l’aire d’un carré ABCD ?",
    statements: [
      "(1) Le carré ABCD est tracé à l’intérieur d’un terrain rectangulaire de 80 m².",
      "(2) Le périmètre du carré ABCD mesure 28 m.",
    ],
    choices: CONDITIONS_MINIMALES_CHOICES,
    correctIndex: 1,
    hint: "Est-ce que connaître la surface du terrain autour fixe le côté du carré ?",
    explanation:
      "(1) seule : un carré dans un terrain de 80 m² peut avoir une infinité d’aires (ex. côté 2 m → 4 m² ou côté 7 m → 49 m²) → insuffisant. (2) seule : côté = 28 / 4 = 7 m, donc aire = 49 m² (compatible avec un terrain de 80 m²) → suffisant. Réponse B.",
    shortMethod: "(1) ne borne que l’extérieur ; (2) donne le côté (7 m) → B.",
  },
  {
    id: "TR-COND-03",
    pool: "training",
    subtest: "conditions",
    skillId: "cond-test-separe",
    difficulty: 2,
    prompt:
      "Dans une salle de 30 personnes (chacune étant droitière ou gauchère), combien y a-t-il de gauchers ?",
    statements: [
      "(1) Il y a exactement quatre fois plus de droitiers que de gauchers.",
      "(2) Les gauchers représentent 20 % des personnes présentes dans la salle.",
    ],
    choices: CONDITIONS_MINIMALES_CHOICES,
    correctIndex: 3,
    hint: "Teste (1) seule, puis efface-la complètement et teste (2) seule.",
    explanation:
      "(1) seule : G + 4G = 30 → G = 6 → suffit. (2) seule : 20 % de 30 = 6 → suffit aussi. Chaque information prise séparément suffit : réponse D.",
    shortMethod: "(1) donne G = 6 ; (2) seule donne aussi G = 6 → D.",
    traps: [
      {
        choiceIndex: 2,
        tag: "conditions-confusion-d-et-c",
        label: "Confusion entre C (ensemble) et D (chacune seule)",
        explanation:
          "Les deux informations donnent la même réponse, mais aucune n’a besoin de l’autre : c’est donc D, pas C.",
      },
    ],
  },
  {
    id: "TR-COND-04",
    pool: "training",
    subtest: "conditions",
    skillId: "cond-contre-exemple",
    difficulty: 2,
    prompt: "Le nombre réel x est-il strictement positif ?",
    statements: ["(1) x² = 16.", "(2) x > −2."],
    choices: CONDITIONS_MINIMALES_CHOICES,
    correctIndex: 2,
    hint: "Pense toujours aux nombres négatifs quand un carré apparaît.",
    explanation:
      "(1) seule : x = 4 (oui) ou x = −4 (non) → insuffisant. (2) seule : x = −1 (non) ou x = 3 (oui) → insuffisant. Ensemble : parmi {−4 ; 4}, seul 4 vérifie x > −2, donc x > 0 avec certitude → réponse C.",
    shortMethod: "(1) laisse ±4 ; (2) laisse négatifs et positifs ; (1)+(2) impose x = 4 → C.",
    traps: [
      {
        choiceIndex: 0,
        tag: "conditions-oubli-contre-exemple",
        label: "Oubli de la solution négative",
        explanation:
          "x² = 16 admet deux solutions : 4 et −4. Sans tester le contre-exemple x = −4, on croit à tort que (1) suffit.",
      },
    ],
    variantGroup: "cm-signes-carres",
  },
  {
    id: "TR-COND-05",
    pool: "training",
    subtest: "conditions",
    skillId: "cond-contre-exemple",
    difficulty: 2,
    prompt: "L’entier positif n est-il un multiple de 6 ?",
    statements: [
      "(1) n est un multiple de 2.",
      "(2) n est strictement supérieur à 10.",
    ],
    choices: CONDITIONS_MINIMALES_CHOICES,
    correctIndex: 4,
    hint: "Cherche deux nombres qui satisfont à la fois (1) et (2), l’un multiple de 6 et l’autre non.",
    explanation:
      "(1) seule : n = 6 (oui), n = 4 (non) → insuffisant. (2) seule : n = 12 (oui), n = 11 (non) → insuffisant. Ensemble : n = 12 (oui) et n = 14 (non) respectent les deux conditions → réponse E.",
    shortMethod: "Contre-exemples communs : 12 (oui) et 14 (non) → E.",
  },
  {
    id: "TR-COND-06",
    pool: "training",
    isDiagnostic: true,
    subtest: "conditions",
    skillId: "cond-contre-exemple",
    difficulty: 2,
    prompt: "Le nombre réel a est-il strictement supérieur au nombre réel b ?",
    statements: ["(1) a² > b².", "(2) a > 0 et b > 0."],
    choices: CONDITIONS_MINIMALES_CHOICES,
    correctIndex: 2,
    hint: "Teste un nombre négatif pour a dans (1) seule, par exemple a = −5 et b = 2.",
    explanation:
      "(1) seule : a = 5, b = 2 donne oui, mais a = −5, b = 2 vérifie 25 > 4 avec a < b (non) → insuffisant. (2) seule ne compare pas a et b → insuffisant. Ensemble : pour deux positifs, a² > b² équivaut à a > b → réponse C.",
    shortMethod: "(1) échoue avec a = −5, b = 2 ; (2) élimine les négatifs → C.",
    traps: [
      {
        choiceIndex: 0,
        tag: "conditions-oubli-contre-exemple",
        label: "Oubli du contre-exemple négatif",
        explanation:
          "Avec a = −5 et b = 2, on a bien a² > b² (25 > 4), mais a < b. L’information (1) seule ne suffit donc pas.",
      },
    ],
    variantGroup: "cm-signes-carres",
  },
  {
    id: "TR-COND-07",
    pool: "training",
    subtest: "conditions",
    skillId: "cond-contre-exemple",
    difficulty: 3,
    prompt: "Le produit x × y de deux nombres réels est-il strictement positif ?",
    statements: [
      "(1) x < 0.",
      "(2) x et y sont tous les deux strictement négatifs.",
    ],
    choices: CONDITIONS_MINIMALES_CHOICES,
    correctIndex: 1,
    hint: "Une information qui donne toujours « oui » (ou toujours « non ») suffit.",
    explanation:
      "(1) seule : le signe de y reste inconnu (y = −1 → produit > 0 [oui], y = 1 → produit < 0 [non], y = 0 → produit = 0 [non]) → insuffisant. (2) seule : le produit de deux réels strictement négatifs est toujours strictement positif → suffit ! Réponse B.",
    shortMethod: "(1) ignore y ; (2) garantit (−)×(−) = (+) → B.",
  },
  {
    id: "TR-COND-08",
    pool: "training",
    subtest: "conditions",
    skillId: "cond-combinaison",
    difficulty: 2,
    prompt: "Quelle est la valeur de la somme x + y ?",
    statements: ["(1) 2x + 4y = 20.", "(2) 3x + 6y = 30."],
    choices: CONDITIONS_MINIMALES_CHOICES,
    correctIndex: 4,
    hint: "Simplifie chaque équation en divisant par le plus grand facteur commun.",
    explanation:
      "(1) se simplifie en x + 2y = 10. (2) se simplifie aussi en x + 2y = 10 : c’est exactement la même équation ! Les couples (6 ; 2) → x+y = 8 et (2 ; 4) → x+y = 6 conviennent tous deux → réponse E.",
    shortMethod: "(1) et (2) donnent toutes deux x + 2y = 10 (redondantes) → E.",
    traps: [
      {
        choiceIndex: 2,
        tag: "conditions-confusion-c-et-e",
        label: "Équations proportionnelles prises pour indépendantes",
        explanation:
          "Deux équations pour deux inconnues ne suffisent pas si l’une est multiple de l’autre : (2) = 1,5 × (1) n’apporte aucune donnée nouvelle.",
      },
    ],
    variantGroup: "cm-systemes",
  },
  {
    id: "TR-COND-09",
    pool: "training",
    subtest: "conditions",
    skillId: "cond-combinaison",
    difficulty: 2,
    prompt: "Quel âge a Paul aujourd’hui ?",
    statements: [
      "(1) Paul a 5 ans de plus que Claire.",
      "(2) La somme des âges de Paul et Claire vaut 41 ans.",
    ],
    choices: CONDITIONS_MINIMALES_CHOICES,
    correctIndex: 2,
    hint: "Vérifie d’abord chaque équation seule, puis vérifie si les deux sont indépendantes.",
    explanation:
      "(1) seule : P − C = 5 (infinité de solutions). (2) seule : P + C = 41 (infinité de solutions). Ensemble : en additionnant, 2P = 46 → P = 23 ans (unique) → réponse C.",
    shortMethod: "Deux équations indépendantes (P−C=5 et P+C=41) → P unique = 23 → C.",
    variantGroup: "cm-systemes",
  },
  {
    id: "TR-COND-10",
    pool: "training",
    subtest: "conditions",
    skillId: "cond-combinaison",
    difficulty: 3,
    prompt:
      "Un stand de papeterie vend uniquement des cahiers à 3 € et des stylos à 2 €. Combien a-t-il vendu de cahiers ce matin ?",
    statements: [
      "(1) Il a vendu 10 articles au total ce matin.",
      "(2) Sa recette totale s’élève à 26 €.",
    ],
    choices: CONDITIONS_MINIMALES_CHOICES,
    correctIndex: 2,
    hint: "Attention à (2) seule : même avec des entiers positifs, existe-t-il plusieurs façons de faire 26 € avec des 3 € et des 2 € ?",
    explanation:
      "(1) seule : C + S = 10 → insuffisant. (2) seule : 3C + 2S = 26 admet plusieurs solutions entières, par exemple (C = 6, S = 4) et (C = 4, S = 7) → insuffisant. Ensemble : 3C + 2(10 − C) = 26 → C = 6 unique → réponse C.",
    shortMethod: "(2) admet plusieurs couples entiers (6;4 et 4;7) ; (1)+(2) fixe C = 6 → C.",
    traps: [
      {
        choiceIndex: 1,
        tag: "conditions-oubli-contre-exemple",
        label: "Oubli d’une deuxième solution entière",
        explanation:
          "3×6 + 2×4 = 26 fonctionne, mais 3×4 + 2×7 = 26 aussi (et 3×8 + 2×1 = 26). (2) seule ne suffit donc pas.",
      },
    ],
  },

  // ==========================================
  // EXAM POOL (15 questions — STRICTLY SEPARATE)
  // ==========================================
  {
    id: "EX-COND-01",
    pool: "exam",
    subtest: "conditions",
    skillId: "cond-test-separe",
    difficulty: 1,
    prompt: "Quelle est la vitesse moyenne d’un cycliste sur un trajet de 45 km ?",
    statements: [
      "(1) Il s’écoule exactement 1 h 30 min entre son départ et son arrivée (pause éventuelle comprise).",
      "(2) Il effectue une pause de 10 minutes à mi-parcours.",
    ],
    choices: CONDITIONS_MINIMALES_CHOICES,
    correctIndex: 0,
    hint: "v = d / t : seule la durée totale manque.",
    explanation:
      "(1) seule donne v = 45 / 1,5 = 30 km/h → suffit. (2) seule ne donne pas la durée totale → insuffisant. Réponse A.",
    shortMethod: "Distance connue + durée totale dans (1) → A.",
  },
  {
    id: "EX-COND-02",
    pool: "exam",
    subtest: "conditions",
    skillId: "cond-test-separe",
    difficulty: 1,
    prompt: "Quel est le prix au litre de cette huile d’olive ?",
    statements: [
      "(1) Une bouteille de 0,75 L coûte 9 €.",
      "(2) Deux litres de cette huile coûtent 24 €.",
    ],
    choices: CONDITIONS_MINIMALES_CHOICES,
    correctIndex: 3,
    hint: "Teste chaque phrase indépendamment.",
    explanation:
      "(1) seule : 9 / 0,75 = 12 €/L → suffit. (2) seule : 24 / 2 = 12 €/L → suffit aussi. Réponse D.",
    shortMethod: "(1) → 12 €/L ; (2) → 12 €/L → D.",
  },
  {
    id: "EX-COND-03",
    pool: "exam",
    subtest: "conditions",
    skillId: "cond-test-separe",
    difficulty: 2,
    prompt: "Quel est le salaire mensuel net de Marc ?",
    statements: [
      "(1) Le salaire mensuel net de Marc est supérieur de 20 % à celui de Lise.",
      "(2) Marc perçoit 33 600 € nets sur l’année, répartis en 12 mensualités strictement égales sans prime.",
    ],
    choices: CONDITIONS_MINIMALES_CHOICES,
    correctIndex: 1,
    hint: "Connaît-on le salaire de Lise ?",
    explanation:
      "(1) seule : le salaire de Lise est inconnu → insuffisant. (2) seule : 33 600 / 12 = 2 800 € → suffit. Réponse B.",
    shortMethod: "(1) dépend d’une inconnue ; (2) donne 33 600 / 12 = 2 800 € → B.",
  },
  {
    id: "EX-COND-04",
    pool: "exam",
    subtest: "conditions",
    skillId: "cond-test-separe",
    difficulty: 2,
    prompt: "Quel est le rayon d’un cercle C tracé dans le plan ?",
    statements: [
      "(1) La circonférence du cercle C vaut 10π cm.",
      "(2) Le cercle C passe par le point de coordonnées (3 ; 4).",
    ],
    choices: CONDITIONS_MINIMALES_CHOICES,
    correctIndex: 0,
    hint: "La position du centre du cercle est-elle donnée dans l’énoncé ?",
    explanation:
      "(1) seule : 2πr = 10π → r = 5 cm → suffit. (2) seule : le centre n’est pas précisé, donc une infinité de cercles passent par (3 ; 4) → insuffisant. Réponse A.",
    shortMethod: "(1) fixe r = 5 ; (2) ne fixe pas le centre → A.",
  },
  {
    id: "EX-COND-05",
    pool: "exam",
    subtest: "conditions",
    skillId: "cond-test-separe",
    difficulty: 2,
    prompt:
      "Une urne contient exactement 40 billes, uniquement rouges ou bleues. Combien y a-t-il de billes rouges ?",
    statements: [
      "(1) Il y a 12 billes bleues de plus que de billes rouges.",
      "(2) La probabilité de tirer au hasard une bille bleue vaut 0,65.",
    ],
    choices: CONDITIONS_MINIMALES_CHOICES,
    correctIndex: 3,
    hint: "R + B = 40 est déjà donné dans l’énoncé initial.",
    explanation:
      "(1) seule : R + (R + 12) = 40 → R = 14 → suffit. (2) seule : B = 0,65 × 40 = 26, donc R = 14 → suffit. Réponse D.",
    shortMethod: "Avec R + B = 40, (1) et (2) fixent chacune R = 14 → D.",
  },
  {
    id: "EX-COND-06",
    pool: "exam",
    subtest: "conditions",
    skillId: "cond-contre-exemple",
    difficulty: 1,
    prompt: "L’entier positif k est-il un nombre premier ?",
    statements: ["(1) k est impair.", "(2) 10 < k < 20."],
    choices: CONDITIONS_MINIMALES_CHOICES,
    correctIndex: 4,
    hint: "Liste les impairs entre 10 et 20 : sont-ils tous premiers ?",
    explanation:
      "(1) seule : 3 (premier) et 9 (non premier) → insuffisant. (2) seule : 11 (oui) et 12 (non) → insuffisant. Ensemble : 11 est premier mais 15 (= 3×5) ne l’est pas → réponse E.",
    shortMethod: "Entre 10 et 20, 11 est premier et 15 ne l’est pas → E.",
  },
  {
    id: "EX-COND-07",
    pool: "exam",
    subtest: "conditions",
    skillId: "cond-contre-exemple",
    difficulty: 2,
    prompt: "Le nombre réel x est-il strictement positif (x > 0) ?",
    statements: ["(1) x³ ≥ 0.", "(2) x³ > 8."],
    choices: CONDITIONS_MINIMALES_CHOICES,
    correctIndex: 1,
    hint: "Attention au cas x = 0 dans l’inégalité large « ≥ » !",
    explanation:
      "(1) seule : x = 0 vérifie 0³ ≥ 0 mais n’est pas strictement positif (non), alors que x = 1 donne oui → insuffisant. (2) seule : x³ > 8 équivaut à x > 2, donc toujours x > 0 → suffit. Réponse B.",
    shortMethod: "(1) autorise x = 0 ; (2) impose x > 2 > 0 → B.",
    traps: [
      {
        choiceIndex: 3,
        tag: "conditions-oubli-contre-exemple",
        label: "Oubli du cas limite x = 0",
        explanation:
          "« ≥ 0 » inclut x = 0, qui ne vérifie pas « strictement positif ».",
      },
    ],
  },
  {
    id: "EX-COND-08",
    pool: "exam",
    subtest: "conditions",
    skillId: "cond-contre-exemple",
    difficulty: 2,
    prompt: "Quelle est la valeur de l’entier relatif n ?",
    statements: ["(1) n² = 49.", "(2) n est positif ou nul."],
    choices: CONDITIONS_MINIMALES_CHOICES,
    correctIndex: 2,
    hint: "« Entier relatif » inclut les entiers négatifs.",
    explanation:
      "(1) seule : n = 7 ou n = −7 → insuffisant. (2) seule laisse une infinité d’entiers → insuffisant. Ensemble : n = 7 unique → réponse C.",
    shortMethod: "(1) laisse ±7 ; (2) impose +7 → C.",
  },
  {
    id: "EX-COND-09",
    pool: "exam",
    subtest: "conditions",
    skillId: "cond-contre-exemple",
    difficulty: 3,
    prompt: "L’entier relatif m est-il pair ?",
    statements: [
      "(1) m + 1 est strictement supérieur à 10.",
      "(2) 3m est un entier pair.",
    ],
    choices: CONDITIONS_MINIMALES_CHOICES,
    correctIndex: 1,
    hint: "Si m était impair, quelle serait la parité de 3m ?",
    explanation:
      "(1) seule : m = 10 (pair) et m = 11 (impair) conviennent → insuffisant. (2) seule : le produit de deux impairs (3 × impair) est impair ; pour que 3m soit pair, m est obligatoirement pair → suffit. Réponse B.",
    shortMethod: "3 est impair, donc 3m pair ⇔ m pair → B.",
  },
  {
    id: "EX-COND-10",
    pool: "exam",
    subtest: "conditions",
    skillId: "cond-contre-exemple",
    difficulty: 3,
    prompt: "Pour deux nombres réels non nuls a et b, a-t-on a / b > 1 ?",
    statements: ["(1) a > b.", "(2) a > 0."],
    choices: CONDITIONS_MINIMALES_CHOICES,
    correctIndex: 4,
    hint: "Même si a > 0 et a > b, quel signe peut avoir b ?",
    explanation:
      "(1) seule : a = 4, b = 2 donne 2 > 1 (oui), mais a = −1, b = −2 donne 0,5 < 1 (non). (2) seule ne compare pas a et b. Ensemble : a = 4, b = 2 donne oui, mais a = 2, b = −1 vérifie a > 0 et a > b tout en donnant a/b = −2 < 1 (non) → réponse E.",
    shortMethod: "Contre-exemple à (1)+(2) : a = 2, b = −1 → a/b = −2 < 1 → E.",
    traps: [
      {
        choiceIndex: 2,
        tag: "conditions-oubli-contre-exemple",
        label: "Oubli que b peut être négatif",
        explanation:
          "Savoir a > 0 et a > b n’empêche pas b d’être négatif (ex. a = 2, b = −1), ce qui rend a/b négatif.",
      },
    ],
  },
  {
    id: "EX-COND-11",
    pool: "exam",
    subtest: "conditions",
    skillId: "cond-combinaison",
    difficulty: 1,
    prompt: "Quelle est l’aire d’un rectangle R ?",
    statements: [
      "(1) Le périmètre de R vaut 26 cm.",
      "(2) La longueur de R dépasse sa largeur de 3 cm.",
    ],
    choices: CONDITIONS_MINIMALES_CHOICES,
    correctIndex: 2,
    hint: "Traduis (1) en L + l = 13 et (2) en L − l = 3.",
    explanation:
      "(1) seule : L + l = 13 (ex. 10×3 = 30 ou 8×5 = 40) → insuffisant. (2) seule : L − l = 3 → insuffisant. Ensemble : L = 8 et l = 5, donc aire = 40 cm² → réponse C.",
    shortMethod: "L + l = 13 et L − l = 3 donnent un unique couple (8 ; 5) → C.",
  },
  {
    id: "EX-COND-12",
    pool: "exam",
    subtest: "conditions",
    skillId: "cond-combinaison",
    difficulty: 2,
    prompt: "Quelle est la valeur du produit a × b ?",
    statements: ["(1) a − b = 4.", "(2) 2a − 2b = 8."],
    choices: CONDITIONS_MINIMALES_CHOICES,
    correctIndex: 4,
    hint: "Compare attentivement (1) et (2) après avoir divisé (2) par 2.",
    explanation:
      "(2) est exactement égale à 2 × (1) : les deux informations sont redondantes. (a = 5, b = 1 → ab = 5) et (a = 6, b = 2 → ab = 12) restent possibles → réponse E.",
    shortMethod: "(2) = 2×(1) : aucune équation nouvelle → E.",
    traps: [
      {
        choiceIndex: 2,
        tag: "conditions-confusion-c-et-e",
        label: "Équations proportionnelles",
        explanation:
          "Diviser (2) par 2 redonne a − b = 4 : on ne dispose en fait que d’une seule équation.",
      },
    ],
  },
  {
    id: "EX-COND-13",
    pool: "exam",
    subtest: "conditions",
    skillId: "cond-combinaison",
    difficulty: 2,
    prompt: "Dans un triangle ABC, quelle est la mesure de l’angle en A ?",
    statements: [
      "(1) Le triangle ABC est rectangle en B.",
      "(2) L’angle en C mesure 35°.",
    ],
    choices: CONDITIONS_MINIMALES_CHOICES,
    correctIndex: 2,
    hint: "La somme des trois angles d’un triangle vaut toujours 180°.",
    explanation:
      "(1) seule fixe B = 90° mais laisse A + C = 90°. (2) seule fixe C = 35° mais laisse A + B = 145°. Ensemble : A = 180 − 90 − 35 = 55° → réponse C.",
    shortMethod: "180° − 90° − 35° = 55° grâce à (1) et (2) → C.",
  },
  {
    id: "EX-COND-14",
    pool: "exam",
    subtest: "conditions",
    skillId: "cond-combinaison",
    difficulty: 3,
    prompt:
      "Quel est le prix TTC d’un ordinateur soumis à une TVA de 20 % (soit Prix TTC = 1,20 × Prix HT) ?",
    statements: [
      "(1) Le montant de la TVA seule sur cet ordinateur s’élève à 160 €.",
      "(2) Le prix TTC est un multiple de 120 €.",
    ],
    choices: CONDITIONS_MINIMALES_CHOICES,
    correctIndex: 0,
    hint: "La TVA de 20 % vaut exactement 0,20 × Prix HT.",
    explanation:
      "(1) seule : 0,20 × HT = 160 → HT = 800 €, donc TTC = 800 + 160 = 960 € → suffit ! (2) seule laisse une infinité de multiples → insuffisant. Réponse A.",
    shortMethod: "20 % = 160 € → 120 % = 6 × 160 = 960 € dès (1) → A.",
  },
  {
    id: "EX-COND-15",
    pool: "exam",
    subtest: "conditions",
    skillId: "cond-combinaison",
    difficulty: 3,
    prompt:
      "Trois associés A, B et C se partagent exactement 90 €. Quelle somme reçoit A ?",
    statements: [
      "(1) A et B reçoivent ensemble 60 €.",
      "(2) C reçoit exactement la moitié de la somme totale reçue par A et B.",
    ],
    choices: CONDITIONS_MINIMALES_CHOICES,
    correctIndex: 4,
    hint: "Calcule ce que donne (2) avec A + B + C = 90 €, puis compare avec (1).",
    explanation:
      "(1) seule : A + B = 60 et C = 30, mais A reste libre. (2) seule : C = (A + B)/2 et A + B + C = 90 donnent 1,5(A + B) = 90 → A + B = 60 et C = 30. Les deux informations disent la même chose et ne séparent jamais A de B → réponse E.",
    shortMethod: "(1) et (2) donnent toutes deux A + B = 60 sans isoler A → E.",
    traps: [
      {
        choiceIndex: 2,
        tag: "conditions-confusion-c-et-e",
        label: "Redondance cachée entre (1) et (2)",
        explanation:
          "En remplaçant C dans le total de 90 €, (2) redonne exactement A + B = 60 €, soit l’information (1).",
      },
    ],
  },
];
