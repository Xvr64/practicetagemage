import type { SubtestId } from "@/types/domain";

/**
 * Familles de raisonnement : un niveau plus fin que la compétence.
 * Le fil libre s’en sert pour varier les problèmes et espacer les variantes.
 */
export interface FamilyMeta {
  subtest: SubtestId;
  skillId: string;
  label: string;
}

export const FAMILIES: Record<string, FamilyMeta> = {
  // CALCUL
  "calc-prix-initial": { subtest: "calcul", skillId: "calc-base-pourcentage", label: "Retrouver une valeur de départ" },
  "calc-proportion-base": { subtest: "calcul", skillId: "calc-base-pourcentage", label: "Proportions et taux d’évolution" },
  "calc-ratio-partage": { subtest: "calcul", skillId: "calc-base-pourcentage", label: "Ratios, partages et échelles" },
  "calc-variations-successives": { subtest: "calcul", skillId: "calc-pourcentages-successifs", label: "Variations successives" },
  "calc-mise-en-equation": { subtest: "calcul", skillId: "calc-equations-vitesses", label: "Mise en équation" },
  "calc-vitesses-debits": { subtest: "calcul", skillId: "calc-equations-vitesses", label: "Vitesses, débits et travail" },
  "calc-moyennes": { subtest: "calcul", skillId: "calc-arithmetique", label: "Moyennes" },
  "calc-nombres": { subtest: "calcul", skillId: "calc-arithmetique", label: "Divisibilité, restes et fractions" },
  "calc-denombrement": { subtest: "calcul", skillId: "calc-arithmetique", label: "Dénombrement et probabilité simple" },
  "calc-aires-perimetres": { subtest: "calcul", skillId: "calc-geometrie", label: "Aires et périmètres" },
  "calc-espace-angles": { subtest: "calcul", skillId: "calc-geometrie", label: "Volumes, Pythagore et angles" },

  // CONDITIONS MINIMALES (la compétence dépend de la méthode, la famille du domaine)
  "cm-nombres-entiers": { subtest: "conditions", skillId: "", label: "Entiers, parité et divisibilité" },
  "cm-equations": { subtest: "conditions", skillId: "", label: "Équations et inconnues" },
  "cm-pourcentages-ratios": { subtest: "conditions", skillId: "", label: "Pourcentages et ratios" },
  "cm-geometrie": { subtest: "conditions", skillId: "", label: "Géométrie" },
  "cm-vitesses-durees": { subtest: "conditions", skillId: "", label: "Vitesses, durées et calendrier" },
  "cm-statistiques": { subtest: "conditions", skillId: "", label: "Moyennes, médianes et effectifs" },
  "cm-inegalites-signes": { subtest: "conditions", skillId: "", label: "Signes, bornes et comparaisons" },
  "cm-ensembles-comptage": { subtest: "conditions", skillId: "", label: "Ensembles et dénombrement" },

  // RAISONNEMENT / ARGUMENTATION
  "rais-hypothese-implicite": { subtest: "raisonnement", skillId: "rais-structure", label: "Hypothèse implicite" },
  "rais-conclusion": { subtest: "raisonnement", skillId: "rais-structure", label: "Conclusion et rôle d’un énoncé" },
  "rais-raisonnement-parallele": { subtest: "raisonnement", skillId: "rais-structure", label: "Raisonnement de même forme" },
  "rais-renforcer": { subtest: "raisonnement", skillId: "rais-evaluer-argument", label: "Renforcer un argument" },
  "rais-affaiblir-objection": { subtest: "raisonnement", skillId: "rais-evaluer-argument", label: "Objection et affaiblissement" },
  "rais-faille": { subtest: "raisonnement", skillId: "rais-evaluer-argument", label: "Faille d’un raisonnement" },
  "rais-deduction-certaine": { subtest: "raisonnement", skillId: "rais-deduction-jugement", label: "Déduction certaine" },
  "rais-explication-paradoxe": { subtest: "raisonnement", skillId: "rais-deduction-jugement", label: "Expliquer un paradoxe" },
  "rais-jugement": { subtest: "raisonnement", skillId: "rais-deduction-jugement", label: "Jugement le mieux fondé" },

  // EXPRESSION
  "expr-accords": { subtest: "expression", skillId: "expr-precision", label: "Accords" },
  "expr-syntaxe-construction": { subtest: "expression", skillId: "expr-precision", label: "Construction de phrase" },
  "expr-lexique": { subtest: "expression", skillId: "expr-precision", label: "Mot juste" },
  "expr-reformulation-fidele": { subtest: "expression", skillId: "expr-reformulation", label: "Reformulation fidèle" },
  "expr-nuance-modalite": { subtest: "expression", skillId: "expr-reformulation", label: "Nuance et degré de certitude" },
  "expr-connecteurs": { subtest: "expression", skillId: "expr-coherence", label: "Connecteurs logiques" },
  "expr-suite-discours": { subtest: "expression", skillId: "expr-coherence", label: "Suite d’un discours" },
  "expr-registre-ton": { subtest: "expression", skillId: "expr-coherence", label: "Registre et ton" },

  // LOGIQUE
  "log-serie-ecarts": { subtest: "logique", skillId: "log-serie-critere", label: "Écarts d’une série" },
  "log-serie-operations": { subtest: "logique", skillId: "log-serie-critere", label: "Opérations et alternances" },
  "log-categorie-chiffres": { subtest: "logique", skillId: "log-serie-critere", label: "Critère sur les chiffres" },
  "log-double-serie": { subtest: "logique", skillId: "log-intersection", label: "Critère commun à deux séries" },
  "log-entrelacement": { subtest: "logique", skillId: "log-serie-critere", label: "Séries entrelacées" },
  "log-spatial-mouvement": { subtest: "logique", skillId: "log-spatiale", label: "Rotations et déplacements" },
  "log-spatial-comptage": { subtest: "logique", skillId: "log-spatiale", label: "Comptage d’éléments" },
  "log-spatial-matrice": { subtest: "logique", skillId: "log-spatiale", label: "Matrices et combinaisons" },
  "log-spatial-symetrie": { subtest: "logique", skillId: "log-spatiale", label: "Symétries et reflets" },

  // COMPRÉHENSION
  "comp-idee-centrale": { subtest: "comprehension", skillId: "comp-idee-principale", label: "Idée centrale" },
  "comp-point-de-vue": { subtest: "comprehension", skillId: "comp-idee-principale", label: "Point de vue de l’auteur" },
  "comp-role-exemple": { subtest: "comprehension", skillId: "comp-idee-principale", label: "Rôle d’un exemple" },
  "comp-reperage-detail": { subtest: "comprehension", skillId: "comp-reperage", label: "Repérage d’un fait" },
  "comp-fait-opinion": { subtest: "comprehension", skillId: "comp-reperage", label: "Fait ou opinion" },
  "comp-inference": { subtest: "comprehension", skillId: "comp-inference", label: "Inférence" },
  "comp-sens-contexte": { subtest: "comprehension", skillId: "comp-inference", label: "Sens en contexte" },
};

/** Familles des 60 questions d’entraînement d’origine (identifiants inchangés). */
export const ORIGINAL_FAMILIES: Record<string, string> = {
  "TR-COMP-01": "comp-idee-centrale",
  "TR-COMP-02": "comp-reperage-detail",
  "TR-COMP-03": "comp-inference",
  "TR-COMP-04": "comp-reperage-detail",
  "TR-COMP-05": "comp-point-de-vue",
  "TR-COMP-06": "comp-inference",
  "TR-COMP-07": "comp-inference",
  "TR-COMP-08": "comp-reperage-detail",
  "TR-COMP-09": "comp-idee-centrale",
  "TR-COMP-10": "comp-inference",
  "TR-CALC-01": "calc-prix-initial",
  "TR-CALC-02": "calc-ratio-partage",
  "TR-CALC-03": "calc-proportion-base",
  "TR-CALC-04": "calc-variations-successives",
  "TR-CALC-05": "calc-variations-successives",
  "TR-CALC-06": "calc-variations-successives",
  "TR-CALC-07": "calc-variations-successives",
  "TR-CALC-08": "calc-vitesses-debits",
  "TR-CALC-09": "calc-vitesses-debits",
  "TR-CALC-10": "calc-mise-en-equation",
  "TR-RAIS-01": "rais-hypothese-implicite",
  "TR-RAIS-02": "rais-conclusion",
  "TR-RAIS-03": "rais-hypothese-implicite",
  "TR-RAIS-04": "rais-affaiblir-objection",
  "TR-RAIS-05": "rais-renforcer",
  "TR-RAIS-06": "rais-affaiblir-objection",
  "TR-RAIS-07": "rais-faille",
  "TR-RAIS-08": "rais-deduction-certaine",
  "TR-RAIS-09": "rais-deduction-certaine",
  "TR-RAIS-10": "rais-explication-paradoxe",
  "TR-COND-01": "cm-equations",
  "TR-COND-02": "cm-geometrie",
  "TR-COND-03": "cm-pourcentages-ratios",
  "TR-COND-04": "cm-inegalites-signes",
  "TR-COND-05": "cm-nombres-entiers",
  "TR-COND-06": "cm-inegalites-signes",
  "TR-COND-07": "cm-inegalites-signes",
  "TR-COND-08": "cm-equations",
  "TR-COND-09": "cm-equations",
  "TR-COND-10": "cm-nombres-entiers",
  "TR-EXPR-01": "expr-accords",
  "TR-EXPR-02": "expr-accords",
  "TR-EXPR-03": "expr-lexique",
  "TR-EXPR-04": "expr-reformulation-fidele",
  "TR-EXPR-05": "expr-nuance-modalite",
  "TR-EXPR-06": "expr-reformulation-fidele",
  "TR-EXPR-07": "expr-connecteurs",
  "TR-EXPR-08": "expr-suite-discours",
  "TR-EXPR-09": "expr-registre-ton",
  "TR-EXPR-10": "expr-syntaxe-construction",
  "TR-LOG-01": "log-categorie-chiffres",
  "TR-LOG-02": "log-serie-ecarts",
  "TR-LOG-03": "log-serie-operations",
  "TR-LOG-04": "log-double-serie",
  "TR-LOG-05": "log-double-serie",
  "TR-LOG-06": "log-double-serie",
  "TR-LOG-07": "log-spatial-mouvement",
  "TR-LOG-08": "log-spatial-mouvement",
  "TR-LOG-09": "log-spatial-matrice",
  "TR-LOG-10": "log-spatial-mouvement",
};
