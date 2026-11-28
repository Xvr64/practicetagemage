import type { SubtestId, TrapTag } from "@/types/domain";

/** Noms de matières tels qu’affichés dans l’interface (sans abréviation). */
export const SUBJECT_NAMES: Record<SubtestId, string> = {
  comprehension: "Compréhension",
  calcul: "Calcul",
  raisonnement: "Raisonnement",
  conditions: "Conditions minimales",
  expression: "Expression",
  logique: "Logique",
};

/** Libellé discret de compétence affiché en tête du fil libre (« Calcul · Pourcentages »). */
export const FEED_SKILL_LABELS: Record<string, string> = {
  "calc-base-pourcentage": "Pourcentages et ratios",
  "calc-pourcentages-successifs": "Pourcentages",
  "calc-equations-vitesses": "Vitesses et équations",
  "calc-arithmetique": "Nombres et moyennes",
  "calc-geometrie": "Géométrie",
  "cond-test-separe": "Test séparé",
  "cond-contre-exemple": "Contre-exemples",
  "cond-combinaison": "Combinaison",
  "rais-structure": "Structure d’argument",
  "rais-evaluer-argument": "Arguments",
  "rais-deduction-jugement": "Déduction",
  "log-serie-critere": "Séries",
  "log-intersection": "Double série",
  "log-spatiale": "Logique spatiale",
  "comp-idee-principale": "Idée principale",
  "comp-reperage": "Repérage",
  "comp-inference": "Inférences",
  "expr-precision": "Précision",
  "expr-reformulation": "Reformulation",
  "expr-coherence": "Cohérence",
};

/** Titre de leçon : ce que l’étudiant lit en tête d’exercice et de recommandation. */
export const LESSON_TITLES: Record<string, string> = {
  "calc-base-pourcentage": "La base d’un pourcentage",
  "calc-pourcentages-successifs": "Les pourcentages successifs",
  "calc-equations-vitesses": "Vitesses, durées et partages",
  "calc-arithmetique": "Nombres, moyennes et dénombrements",
  "calc-geometrie": "Aires, volumes et angles",
  "cond-test-separe": "Tester (1) puis (2) séparément",
  "cond-contre-exemple": "Chercher le contre-exemple",
  "cond-combinaison": "Combiner (1) et (2)",
  "rais-structure": "Prémisse, conclusion, hypothèse",
  "rais-evaluer-argument": "Renforcer ou affaiblir un argument",
  "rais-deduction-jugement": "Déduire sans extrapoler",
  "log-serie-critere": "Le critère d’une série",
  "log-intersection": "Croiser deux séries",
  "log-spatiale": "Les transformations de figures",
  "comp-idee-principale": "L’idée principale d’un texte",
  "comp-reperage": "Retrouver un fait dans le texte",
  "comp-inference": "Les inférences fidèles",
  "expr-precision": "Corriger une phrase",
  "expr-reformulation": "Reformuler sans trahir",
  "expr-coherence": "La cohérence d’un discours",
};

/** Ce qu’il faut retravailler, formulé comme une action (carnet d’erreurs). */
export const SKILL_REWORK: Record<string, string> = {
  "calc-base-pourcentage": "Revoir la base d’un pourcentage",
  "calc-pourcentages-successifs": "Enchaîner deux variations sans les additionner",
  "calc-equations-vitesses": "Poser la bonne relation distance, vitesse, durée",
  "calc-arithmetique": "Revoir la propriété des nombres en jeu",
  "calc-geometrie": "Découper la figure et vérifier les unités",
  "cond-test-separe": "Tester (1) seule, puis (2) seule",
  "cond-contre-exemple": "Chercher un contre-exemple avant de conclure",
  "cond-combinaison": "Vérifier si (1) et (2) apportent vraiment deux informations",
  "rais-structure": "Séparer prémisse et conclusion",
  "rais-evaluer-argument": "Viser le lien entre preuve et conclusion",
  "rais-deduction-jugement": "S’en tenir à ce que les prémisses garantissent",
  "log-serie-critere": "Vérifier le critère sur chaque terme",
  "log-intersection": "Valider les deux séries à la fois",
  "log-spatiale": "Suivre un seul paramètre à la fois",
  "comp-idee-principale": "Chercher l’idée qui couvre tout le texte",
  "comp-reperage": "Retrouver la phrase exacte avant de répondre",
  "comp-inference": "Ne déduire que ce que le texte permet",
  "expr-precision": "Relire l’accord et la construction",
  "expr-reformulation": "Garder la nuance de la phrase d’origine",
  "expr-coherence": "Choisir le connecteur qui suit la logique",
};

export const TRAP_REWORK: Record<TrapTag, string> = {
  "pourcentage-addition-variations": "Enchaîner deux variations sans les additionner",
  "pourcentage-mauvaise-base": "Revoir la base d’un pourcentage",
  "ratio-confusion-part-total": "Distinguer une part et le total d’un ratio",
  "equation-inversion-rapport": "Convertir les durées avant de calculer",
  "conditions-melange-1-et-2": "Tester (1) seule, puis (2) seule",
  "conditions-oubli-contre-exemple": "Tester un cas négatif ou nul",
  "conditions-confusion-c-et-e": "Repérer deux équations qui disent la même chose",
  "conditions-confusion-d-et-c": "Distinguer « ensemble » et « chacune seule »",
  "raisonnement-confusion-premisse-conclusion": "Séparer prémisse et conclusion",
  "raisonnement-extrapolation": "Rester dans le périmètre de l’argument",
  "raisonnement-inversion-implication": "Lire une condition dans le bon sens",
  "logique-critere-incomplet": "Vérifier tous les critères, pas un seul",
  "logique-sens-rotation": "Vérifier le sens de rotation",
  "logique-intersection-partielle": "Valider les deux séries à la fois",
  "comprehension-hors-texte": "Ne garder que ce que le texte affirme",
  "comprehension-detail-pour-idee": "Distinguer un détail et l’idée principale",
  "comprehension-nuance-inversee": "Respecter la nuance du texte",
  "expression-accord-fautif": "Relire l’accord et la construction",
  "expression-faux-sens": "Vérifier le sens exact du mot",
  "expression-rupture-coherence": "Choisir le connecteur qui suit la logique",
};

/** Constat court, au passé, affiché sous une recommandation. */
export const TRAP_OBSERVATION: Record<TrapTag, string> = {
  "pourcentage-addition-variations":
    "Tu as appliqué les deux variations au prix de départ.",
  "pourcentage-mauvaise-base":
    "Tu as appliqué le pourcentage à la mauvaise valeur.",
  "ratio-confusion-part-total": "Tu as confondu une part et le total du ratio.",
  "equation-inversion-rapport": "Une conversion de durée t’a fait dévier.",
  "conditions-melange-1-et-2":
    "Tu as utilisé (1) en évaluant (2), ou l’inverse.",
  "conditions-oubli-contre-exemple":
    "Un cas négatif ou nul aurait changé ta réponse.",
  "conditions-confusion-c-et-e":
    "Tes deux informations disaient en fait la même chose.",
  "conditions-confusion-d-et-c":
    "Tu as confondu « ensemble » et « chacune seule ».",
  "raisonnement-confusion-premisse-conclusion":
    "Tu as pris une prémisse pour la conclusion.",
  "raisonnement-extrapolation": "Ta réponse allait plus loin que l’argument.",
  "raisonnement-inversion-implication":
    "Tu as lu la condition dans le mauvais sens.",
  "logique-critere-incomplet": "Un second critère t’a échappé.",
  "logique-sens-rotation": "Le sens de rotation a été inversé.",
  "logique-intersection-partielle": "Une seule des deux séries a été vérifiée.",
  "comprehension-hors-texte": "Ta réponse affirmait plus que le texte.",
  "comprehension-detail-pour-idee":
    "Tu as retenu un détail plutôt que l’idée principale.",
  "comprehension-nuance-inversee": "La nuance du texte a été inversée.",
  "expression-accord-fautif": "Un accord t’a échappé.",
  "expression-faux-sens": "Un mot proche a changé le sens.",
  "expression-rupture-coherence": "Le connecteur choisi cassait la logique.",
};
