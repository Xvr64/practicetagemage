/** Attribue une famille du catalogue aux questions Codex à partir de leur ancien variantGroup. */
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { LOTS, readJson, writeJson, type Lot } from "./lib";

const byPrefix: Array<[RegExp, string]> = [
  [/^geo-(aire|bordure|trajet|optimisation)/, "calc-aires-perimetres"],
  [/^geo-echelle/, "calc-ratio-partage"],
  [/^geo-/, "calc-espace-angles"],
  [/^arith-/, "calc-nombres"],
  [/^moy-/, "calc-moyennes"],
  [/^denomb-/, "calc-denombrement"],
  [/^ratio-/, "calc-ratio-partage"],
  [/^pct-(variations|compensation|successi|evolution-produit|cumul|retour)/, "calc-variations-successives"],
  [/^pct-/, "calc-proportion-base"],
  [/^equations-/, "calc-mise-en-equation"],
  [/^(vitesses|debit)-/, "calc-vitesses-debits"],
];

const exact: Record<string, string> = {
  // Compréhension
  "lecture-inference": "comp-inference", "lecture-point-de-vue": "comp-point-de-vue",
  "lecture-reperage": "comp-reperage-detail", "lecture-synthese": "comp-idee-centrale",
  "lecture-fonction-exemple": "comp-role-exemple", "lecture-image": "comp-sens-contexte",
  "lecture-progression": "comp-role-exemple",
  // Conditions minimales
  "cm-rectangle": "cm-geometrie", "cm-parite": "cm-nombres-entiers", "cm-vitesse": "cm-vitesses-durees",
  "cm-fractions": "cm-pourcentages-ratios", "cm-diviseurs": "cm-nombres-entiers", "cm-calendrier": "cm-vitesses-durees",
  "cm-echelles": "cm-pourcentages-ratios", "cm-mediane": "cm-statistiques", "cm-temperature": "cm-inegalites-signes",
  "cm-triangle": "cm-geometrie", "cm-proportion": "cm-pourcentages-ratios", "cm-intersections": "cm-ensembles-comptage",
  "cm-volume": "cm-geometrie", "cm-restes": "cm-nombres-entiers", "cm-debit": "cm-vitesses-durees",
  "cm-chiffres": "cm-nombres-entiers", "cm-tarifs": "cm-equations", "cm-bornes": "cm-inegalites-signes",
  "cm-affine": "cm-equations", "cm-horaire-cycles": "cm-vitesses-durees", "cm-mesure": "cm-equations", "cm-forme": "cm-geometrie",
  // Raisonnement
  "argument-hypothese-pratique": "rais-hypothese-implicite", "argument-denominateur": "rais-faille",
  "argument-conclusion": "rais-conclusion", "argument-temoin": "rais-renforcer",
  "argument-quantificateurs": "rais-deduction-certaine", "argument-selection": "rais-faille",
  "argument-hypothese-valeur": "rais-hypothese-implicite", "argument-causalite-inversee": "rais-affaiblir-objection",
  "argument-concession": "rais-conclusion", "argument-contre-exemple": "rais-affaiblir-objection",
  "argument-alternative": "rais-deduction-certaine", "argument-comparabilite": "rais-faille",
  "argument-conclusion-portee": "rais-conclusion", "argument-mecanisme": "rais-renforcer",
  "argument-classement": "rais-deduction-certaine", "argument-substitution": "rais-faille",
  "argument-analogie": "rais-raisonnement-parallele", "argument-temporalite": "rais-affaiblir-objection",
  "argument-necessaire": "rais-deduction-certaine", "argument-mesure": "rais-faille",
  "argument-position-interlocuteur": "rais-conclusion", "argument-discrimination": "rais-jugement",
  // Logique
  "log-ecarts": "log-serie-ecarts", "log-positions": "log-double-serie", "log-entrelacement": "log-entrelacement",
  "log-intrus": "log-categorie-chiffres", "log-codage": "log-serie-operations", "log-intervalle": "log-double-serie",
  "log-recurrence": "log-serie-operations", "log-carres": "log-double-serie", "log-rangs": "log-categorie-chiffres",
  "log-diviseurs": "log-double-serie", "log-disposition": "log-categorie-chiffres", "log-somme-produit": "log-double-serie",
  "log-cycle": "log-serie-operations", "log-invariant": "log-categorie-chiffres", "log-comptage": "log-categorie-chiffres",
  "log-restes": "log-double-serie", "log-voisinage": "log-categorie-chiffres", "log-transformations-chiffres": "log-serie-operations",
  "log-occurrences": "log-double-serie", "log-analogie": "log-serie-operations", "log-tri": "log-categorie-chiffres",
  "log-reflet-axe": "log-spatial-symetrie", "log-rotation-grille": "log-spatial-mouvement", "log-dominos": "log-spatial-comptage",
  "log-orbites": "log-spatial-mouvement", "log-composition-grille": "log-spatial-matrice", "log-cycle-formes": "log-spatial-matrice",
  "log-superposition": "log-spatial-matrice", "log-permutation": "log-spatial-mouvement", "log-remplissage": "log-spatial-matrice",
  "log-translation": "log-spatial-mouvement", "log-cadran-secteur": "log-spatial-mouvement", "log-frontiere": "log-spatial-matrice",
  "log-entrelacement-spatial": "log-spatial-mouvement", "log-emboitement": "log-spatial-matrice", "log-pas-variable": "log-spatial-mouvement",
  "log-reflet-diagonal": "log-spatial-symetrie", "log-ordre-moities": "log-spatial-mouvement", "log-invariant-grille": "log-spatial-matrice",
  "log-projection": "log-spatial-mouvement", "log-complement-domino": "log-spatial-comptage", "log-contour-forme": "log-spatial-matrice",
  // Expression
  "expr-relatif": "expr-syntaxe-construction", "expr-paronyme": "expr-lexique", "expr-accord-participe": "expr-accords",
  "expr-construction-verbale": "expr-syntaxe-construction", "expr-accord-sujet": "expr-accords", "expr-precision-lexicale": "expr-lexique",
  "expr-ambiguite": "expr-syntaxe-construction", "expr-homophone": "expr-lexique", "expr-discours-indirect": "expr-syntaxe-construction",
  "expr-participe-detache": "expr-syntaxe-construction", "expr-nombre": "expr-accords", "expr-pronom": "expr-syntaxe-construction",
  "expr-terminologie": "expr-lexique", "expr-orthographe": "expr-accords",
  "expr-condition-necessaire": "expr-nuance-modalite", "expr-quantificateur": "expr-nuance-modalite", "expr-chronologie": "expr-reformulation-fidele",
  "expr-modalite": "expr-nuance-modalite", "expr-restriction": "expr-nuance-modalite", "expr-comparaison": "expr-reformulation-fidele",
  "expr-attribution": "expr-nuance-modalite", "expr-seuil": "expr-reformulation-fidele", "expr-approximation": "expr-nuance-modalite",
  "expr-obligation": "expr-nuance-modalite", "expr-reciprocite": "expr-reformulation-fidele", "expr-but": "expr-reformulation-fidele",
  "expr-reprise": "expr-suite-discours", "expr-progression": "expr-suite-discours", "expr-rectification": "expr-connecteurs",
  "expr-connecteur-condition": "expr-connecteurs", "expr-exemple": "expr-connecteurs", "expr-ellipse": "expr-suite-discours",
  "expr-consequence": "expr-connecteurs", "expr-point-de-vue": "expr-suite-discours", "expr-ponctuation": "expr-connecteurs",
  "expr-definition": "expr-registre-ton", "expr-alternative": "expr-connecteurs", "expr-correction-portee": "expr-suite-discours",
};

const missing: string[] = [];
for (const f of readdirSync(LOTS).filter((f) => f.startsWith("CODEX-"))) {
  const path = join(LOTS, f);
  const lot = readJson<Lot>(path);
  for (const q of lot.questions) {
    if (q.family) continue;
    const vg = (q.authorNotes ?? "").replace(/^codex:/, "");
    let fam = exact[vg];
    if (!fam && vg === "expr-concession") fam = q.skillId === "expr-coherence" ? "expr-connecteurs" : "expr-reformulation-fidele";
    if (!fam) for (const [re, f2] of byPrefix) if (re.test(vg)) { fam = f2; break; }
    if (fam) q.family = fam;
    else missing.push(`${q.id} ${vg}`);
  }
  writeJson(path, lot);
}
console.log("sans famille:", missing.length ? missing.join(", ") : "aucune");
