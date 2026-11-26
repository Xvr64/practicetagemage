import type { DomainId, SubtestId } from "@/types/domain";

export const OFFICIAL_FORMAT_VERIFIED_DATE = "26 novembre 2026";
export const OFFICIAL_FORMAT_SOURCES = [
  "https://www.tagemage.fr/page/presentation-generale",
  "https://www.tagemage.fr/page/sous-tests",
  "https://www.tagemage.fr/page/comprendre-son-score",
] as const;

export const CONDITIONS_MINIMALES_CHOICES: [
  string,
  string,
  string,
  string,
  string,
] = [
  "L’information (1) seule suffit pour répondre, mais l’information (2) seule ne suffit pas.",
  "L’information (2) seule suffit pour répondre, mais l’information (1) seule ne suffit pas.",
  "Les informations (1) et (2) prises ensemble suffisent, mais aucune des deux prise seule ne suffit.",
  "Chaque information prise séparément suffit pour répondre.",
  "Les deux informations, même prises ensemble, ne suffisent pas pour répondre.",
];

export interface SubtestMeta {
  id: SubtestId;
  order: 1 | 2 | 3 | 4 | 5 | 6;
  officialTitle: string;
  shortTitle: string;
  domainId: DomainId;
  domainTitle: string;
  examQuestions: 15;
  examMinutes: 20;
  officialSummary: string;
  /** Constellation coordinates in 320x260 viewBox */
  constellationPos: { x: number; y: number };
}

export const OFFICIAL_SUBTESTS: SubtestMeta[] = [
  {
    id: "comprehension",
    order: 1,
    officialTitle: "Compréhension de textes",
    shortTitle: "Compréhension",
    domainId: "verbal",
    domainTitle: "Aptitudes verbales",
    examQuestions: 15,
    examMinutes: 20,
    officialSummary:
      "Lecture active : repérer les faits, distinguer opinions et faits, suivre une chaîne argumentative et synthétiser sans trahir le texte.",
    constellationPos: { x: 64, y: 54 },
  },
  {
    id: "calcul",
    order: 2,
    officialTitle: "Calcul",
    shortTitle: "Calcul",
    domainId: "problemes",
    domainTitle: "Résolution de problèmes",
    examQuestions: 15,
    examMinutes: 20,
    officialSummary:
      "Arithmétique, algèbre et géométrie de niveau collège formulées en langage courant : traduire l’énoncé vite et calculer sans calculatrice.",
    constellationPos: { x: 248, y: 56 },
  },
  {
    id: "raisonnement",
    order: 3,
    officialTitle: "Raisonnement / Argumentation",
    shortTitle: "Raisonnement",
    domainId: "logique_globale",
    domainTitle: "Raisonnement logique",
    examQuestions: 15,
    examMinutes: 20,
    officialSummary:
      "Logique naturelle et jugement sur des situations concrètes ou médiatiques : déduire rigoureusement ou choisir la réponse la mieux fondée.",
    constellationPos: { x: 158, y: 126 },
  },
  {
    id: "conditions",
    order: 4,
    officialTitle: "Conditions minimales",
    shortTitle: "Conditions min.",
    domainId: "problemes",
    domainTitle: "Résolution de problèmes",
    examQuestions: 15,
    examMinutes: 20,
    officialSummary:
      "Extraire les données nécessaires et suffisantes parmi (1) et (2), et inhiber le superflu sans résoudre tout le calcul inutilement.",
    constellationPos: { x: 266, y: 182 },
  },
  {
    id: "expression",
    order: 5,
    officialTitle: "Expression",
    shortTitle: "Expression",
    domainId: "verbal",
    domainTitle: "Aptitudes verbales",
    examQuestions: 15,
    examMinutes: 20,
    officialSummary:
      "Trois volets : corriger des maladresses usuelles, reformuler fidèlement un message et compléter un discours avec cohérence.",
    constellationPos: { x: 54, y: 184 },
  },
  {
    id: "logique",
    order: 6,
    officialTitle: "Logique",
    shortTitle: "Logique",
    domainId: "logique_globale",
    domainTitle: "Raisonnement logique",
    examQuestions: 15,
    examMinutes: 20,
    officialSummary:
      "Catégorisation numérique (double série / intersection) et spatiale : isoler les critères communs et écarter les distracteurs.",
    constellationPos: { x: 160, y: 222 },
  },
];

export const SUBTEST_MAP: Record<SubtestId, SubtestMeta> =
  OFFICIAL_SUBTESTS.reduce(
    (acc, item) => {
      acc[item.id] = item;
      return acc;
    },
    {} as Record<SubtestId, SubtestMeta>,
  );

export const OFFICIAL_DOMAINS: Array<{
  id: DomainId;
  partLabel: string;
  title: string;
  subtests: [SubtestId, SubtestId];
  maxScore: 60;
}> = [
  {
    id: "problemes",
    partLabel: "Partie 1",
    title: "Résolution de problèmes",
    subtests: ["calcul", "conditions"],
    maxScore: 60,
  },
  {
    id: "verbal",
    partLabel: "Partie 2",
    title: "Aptitudes verbales",
    subtests: ["comprehension", "expression"],
    maxScore: 60,
  },
  {
    id: "logique_globale",
    partLabel: "Partie 3",
    title: "Raisonnement logique",
    subtests: ["raisonnement", "logique"],
    maxScore: 60,
  },
];

export const OFFICIAL_SCORING_NOTES = {
  totalQuestions: 90,
  totalMinutes: 120,
  choicesPerQuestion: 5,
  penaltyWrong: 0,
  penaltyBlank: 0,
  formulaSummary:
    "Chaque partie (30 questions) est rapportée sur 60 points ; le score simulé sur 600 vaut la moyenne des trois parties multipliée par 10. Aucun point négatif pour erreur ou omission (barème FNEGE vérifié le 26 novembre 2026).",
  disclaimer:
    "Déclic est un outil indépendant, non affilié à la FNEGE. Le score sur 600 est une simulation linéaire fondée sur le barème officiel sans pénalité ; la FNEGE ne publie pas d’éventuel étalonnage statistique par question.",
};
