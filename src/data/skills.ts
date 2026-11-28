import type { Skill, StarterStage, SubtestId } from "@/types/domain";

export const SKILLS: Skill[] = [
  // CALCUL (Stage 1)
  {
    id: "calc-base-pourcentage",
    subtest: "calcul",
    title: "Reconnaître la valeur de départ d’un pourcentage et d’un ratio",
    shortTitle: "Base de pourcentage et ratio",
    actionSummary:
      "Identifier immédiatement la quantité de référence (le 100 %) et choisir une fraction ou un coefficient rapide.",
    prerequisiteIds: [],
    starterStage: 1,
    targetSeconds: 45,
  },
  {
    id: "calc-pourcentages-successifs",
    subtest: "calcul",
    title: "Enchaîner des variations en pourcentage sans les additionner",
    shortTitle: "Pourcentages successifs",
    actionSummary:
      "Appliquer les coefficients multiplicateurs dans l’ordre sur la nouvelle valeur intermédiaire.",
    prerequisiteIds: ["calc-base-pourcentage"],
    starterStage: 1,
    targetSeconds: 50,
  },
  {
    id: "calc-equations-vitesses",
    subtest: "calcul",
    title: "Mettre en équation vitesses, durées et partages",
    shortTitle: "Équations et vitesses",
    actionSummary:
      "Traduire un énoncé courant en relation simple (d = v × t, moyenne pondérée, partage) sans poser un système lourd.",
    prerequisiteIds: ["calc-base-pourcentage"],
    starterStage: 1,
    targetSeconds: 65,
  },

  {
    id: "calc-arithmetique",
    subtest: "calcul",
    title: "Manier fractions, divisibilité, moyennes et dénombrements simples",
    shortTitle: "Nombres et moyennes",
    actionSummary:
      "Choisir la propriété des nombres utile (multiple, reste, fraction, moyenne) avant de calculer, et compter sans oublier de cas.",
    prerequisiteIds: [],
    starterStage: 1,
    targetSeconds: 55,
  },
  {
    id: "calc-geometrie",
    subtest: "calcul",
    title: "Calculer aires, périmètres, volumes et angles sans figure exacte",
    shortTitle: "Géométrie",
    actionSummary:
      "Tracer un croquis, découper la figure en formes simples et vérifier les unités (m, m², m³).",
    prerequisiteIds: [],
    starterStage: 1,
    targetSeconds: 60,
  },

  // CONDITIONS MINIMALES (Stage 2)
  {
    id: "cond-test-separe",
    subtest: "conditions",
    title: "Tester (1) seule puis (2) seule sans jamais les mélanger",
    shortTitle: "Test séparé (1) et (2)",
    actionSummary:
      "Oublier totalement (1) au moment d’évaluer (2), pour distinguer proprement A, B et D.",
    prerequisiteIds: [],
    starterStage: 2,
    targetSeconds: 50,
  },
  {
    id: "cond-contre-exemple",
    subtest: "conditions",
    title: "Chercher un contre-exemple pour éviter le piège de suffisance",
    shortTitle: "Contre-exemples (CM)",
    actionSummary:
      "Tester un cas positif, négatif, nul ou décimal avant d’affirmer qu’une donnée fixe une réponse unique.",
    prerequisiteIds: ["cond-test-separe"],
    starterStage: 2,
    targetSeconds: 60,
  },
  {
    id: "cond-combinaison",
    subtest: "conditions",
    title: "Combiner (1) et (2) pour trancher entre C et E",
    shortTitle: "Combinaison (1) + (2)",
    actionSummary:
      "Vérifier si les deux informations réunies apportent une équation réellement nouvelle ou restent redondantes.",
    prerequisiteIds: ["cond-test-separe", "cond-contre-exemple"],
    starterStage: 2,
    targetSeconds: 65,
  },

  // RAISONNEMENT / ARGUMENTATION (Stage 3)
  {
    id: "rais-structure",
    subtest: "raisonnement",
    title: "Distinguer prémisse, conclusion et hypothèse implicite",
    shortTitle: "Prémisse et hypothèse implicite",
    actionSummary:
      "Repérer ce que l’auteur affirme, ce qu’il veut prouver et le maillon silencieux qui relie les deux.",
    prerequisiteIds: [],
    starterStage: 3,
    targetSeconds: 55,
  },
  {
    id: "rais-evaluer-argument",
    subtest: "raisonnement",
    title: "Renforcer, affaiblir ou critiquer un argument",
    shortTitle: "Évaluer un argument",
    actionSummary:
      "Cibler directement le lien causal ou l’hypothèse implicite, en écartant les éléments hors sujet ou trop extrêmes.",
    prerequisiteIds: ["rais-structure"],
    starterStage: 3,
    targetSeconds: 60,
  },
  {
    id: "rais-deduction-jugement",
    subtest: "raisonnement",
    title: "Tirer une déduction certaine ou choisir le jugement le plus pertinent",
    shortTitle: "Déduction et jugement",
    actionSummary:
      "Différencier ce qui est logiquement garanti de ce qui est seulement plausible ou inversé.",
    prerequisiteIds: ["rais-structure"],
    starterStage: 3,
    targetSeconds: 65,
  },

  // LOGIQUE (Stage 4)
  {
    id: "log-serie-critere",
    subtest: "logique",
    title: "Isoler un seul critère sur une série numérique ou de lettres",
    shortTitle: "Critère unique en série",
    actionSummary:
      "Tester dans l’ordre somme des chiffres, rang alphabétique, écarts ou parité sans tout mélanger.",
    prerequisiteIds: [],
    starterStage: 4,
    targetSeconds: 45,
  },
  {
    id: "log-intersection",
    subtest: "logique",
    title: "Croiser deux séries pour extraire deux règles simultanées",
    shortTitle: "Double série et intersections",
    actionSummary:
      "Trouver le critère horizontal puis le critère vertical et vérifier que l’unique choix valide les deux.",
    prerequisiteIds: ["log-serie-critere"],
    starterStage: 4,
    targetSeconds: 60,
  },
  {
    id: "log-spatiale",
    subtest: "logique",
    title: "Suivre des transformations spatiales un paramètre à la fois",
    shortTitle: "Transformations spatiales",
    actionSummary:
      "Décomposer position, rotation, forme et remplissage séparément pour éliminer quatre choix sans hésitation.",
    prerequisiteIds: ["log-serie-critere"],
    starterStage: 4,
    targetSeconds: 55,
  },

  // COMPRÉHENSION & EXPRESSION (Stage 5)
  {
    id: "comp-idee-principale",
    subtest: "comprehension",
    title: "Dégager l’idée principale et la posture de l’auteur",
    shortTitle: "Idée principale et ton",
    actionSummary:
      "Distinguer la thèse d’ensemble d’un simple exemple local et repérer les marqueurs de nuance de l’auteur.",
    prerequisiteIds: [],
    starterStage: 5,
    targetSeconds: 60,
  },
  {
    id: "comp-reperage",
    subtest: "comprehension",
    title: "Vérifier un fait précis dans le texte sans extrapoler",
    shortTitle: "Repérage factuel précis",
    actionSummary:
      "Revenir à la phrase exacte du passage pour contrôler chiffres, causes et périmètre avant de valider.",
    prerequisiteIds: [],
    starterStage: 5,
    targetSeconds: 55,
  },
  {
    id: "comp-inference",
    subtest: "comprehension",
    title: "Valider une inférence fidèle sans tomber dans le hors-texte",
    shortTitle: "Inférences textuelles",
    actionSummary:
      "Accepter uniquement ce que le texte impose implicitement, jamais une opinion personnelle ou une généralisation.",
    prerequisiteIds: ["comp-idee-principale", "comp-reperage"],
    starterStage: 5,
    targetSeconds: 65,
  },
  {
    id: "expr-precision",
    subtest: "expression",
    title: "Corriger une maladresse de syntaxe, d’accord ou de vocabulaire",
    shortTitle: "Précision et correction",
    actionSummary:
      "Repérer les pièges récurrents (paronymes, accords complexes, constructions verbales, pléonasmes).",
    prerequisiteIds: [],
    starterStage: 5,
    targetSeconds: 45,
  },
  {
    id: "expr-reformulation",
    subtest: "expression",
    title: "Reformuler une idée avec justesse sans perdre sa nuance",
    shortTitle: "Reformulation fidèle",
    actionSummary:
      "Vérifier que la proposition retenue garde le lien logique, le degré de certitude et tous les éléments essentiels.",
    prerequisiteIds: ["expr-precision"],
    starterStage: 5,
    targetSeconds: 55,
  },
  {
    id: "expr-coherence",
    subtest: "expression",
    title: "Compléter un texte en respectant sa logique et son registre",
    shortTitle: "Cohérence du discours",
    actionSummary:
      "S’appuyer sur les connecteurs, les reprises pronominales et la progression thématique du paragraphe.",
    prerequisiteIds: ["expr-precision"],
    starterStage: 5,
    targetSeconds: 55,
  },
];

export const SKILL_MAP: Record<string, Skill> = SKILLS.reduce(
  (acc, skill) => {
    acc[skill.id] = skill;
    return acc;
  },
  {} as Record<string, Skill>,
);

export const SKILLS_BY_SUBTEST: Record<SubtestId, Skill[]> = SKILLS.reduce(
  (acc, skill) => {
    acc[skill.subtest].push(skill);
    return acc;
  },
  {
    comprehension: [],
    calcul: [],
    raisonnement: [],
    conditions: [],
    expression: [],
    logique: [],
  } as Record<SubtestId, Skill[]>,
);

export const DEFAULT_STARTER_STAGES: StarterStage[] = [
  {
    stage: 1,
    title: "Fractions, pourcentages, ratios et proportionnalité",
    subtitle: "Calcul · Bases rapides",
    rationale:
      "Reconnaître immédiatement la base de calcul et choisir l’opération la plus courte sécurise aussi bien Calcul que Conditions minimales.",
    skillIds: [
      "calc-base-pourcentage",
      "calc-pourcentages-successifs",
      "calc-equations-vitesses",
      "calc-arithmetique",
      "calc-geometrie",
    ],
    subtests: ["calcul"],
  },
  {
    stage: 2,
    title: "Conditions minimales",
    subtitle: "Résolution de problèmes · Méthode (1) / (2)",
    rationale:
      "Apprendre à tester chaque information séparément, puis les deux ensemble, et à chercher systématiquement un contre-exemple.",
    skillIds: ["cond-test-separe", "cond-contre-exemple", "cond-combinaison"],
    subtests: ["conditions"],
  },
  {
    stage: 3,
    title: "Raisonnement et argumentation",
    subtitle: "Logique verbale · Analyse d’arguments",
    rationale:
      "Distinguer prémisse, conclusion et hypothèse implicite évite les réponses plausibles mais hors-cadre.",
    skillIds: [
      "rais-structure",
      "rais-evaluer-argument",
      "rais-deduction-jugement",
    ],
    subtests: ["raisonnement"],
  },
  {
    stage: 4,
    title: "Logique numérique et spatiale",
    subtitle: "Catégorisation · Critères & figures",
    rationale:
      "Commencer par un seul critère sur des séries numériques, puis passer aux intersections et aux transformations spatiales.",
    skillIds: ["log-serie-critere", "log-intersection", "log-spatiale"],
    subtests: ["logique"],
  },
  {
    stage: 5,
    title: "Compréhension et expression",
    subtitle: "Aptitudes verbales · Lecture, nuance et précision",
    rationale:
      "Travailler l’idée principale, les inférences, la reformulation et la précision d’une phrase — aussi intégrées dès le diagnostic et les séances mixtes.",
    skillIds: [
      "comp-idee-principale",
      "comp-reperage",
      "comp-inference",
      "expr-precision",
      "expr-reformulation",
      "expr-coherence",
    ],
    subtests: ["comprehension", "expression"],
  },
];

export const DEFAULT_STARTER_ORDER: Array<1 | 2 | 3 | 4 | 5> = [1, 2, 3, 4, 5];
