/**
 * Rééquilibre la position de la bonne réponse dans un lot dont les choix n’ont pas d’ordre naturel.
 * Ne touche jamais les lots ORIG (l’historique des utilisateurs stocke l’indice choisi).
 * Usage : npx tsx scripts/bank/rebalance.ts LOT [LOT…]
 */
import { join } from "node:path";
import { LOTS, readJson, writeJson, type Lot } from "./lib";

for (const name of process.argv.slice(2)) {
  if (name.startsWith("ORIG")) throw new Error("Les lots d’origine ne se réordonnent pas.");
  const path = join(LOTS, `${name}.json`);
  const lot = readJson<Lot>(path);
  if (lot.subtest === "conditions" || lot.subtest === "calcul") throw new Error("Ordre des choix imposé dans cette matière.");
  const targets = [2, 4, 0, 3, 1];
  lot.questions.forEach((q, i) => {
    const target = targets[i % 5] as 0 | 1 | 2 | 3 | 4;
    if (q.correctIndex === target) return;
    const order = [0, 1, 2, 3, 4].filter((k) => k !== q.correctIndex);
    order.splice(target, 0, q.correctIndex); // order[newIndex] = oldIndex
    const newIndexOf = (old: number) => order.indexOf(old);
    q.choices = order.map((o) => q.choices[o]) as typeof q.choices;
    if (q.choiceVisuals) q.choiceVisuals = order.map((o) => q.choiceVisuals![o]) as typeof q.choiceVisuals;
    q.traps = q.traps?.map((t) => ({ ...t, choiceIndex: newIndexOf(t.choiceIndex) }));
    q.correctIndex = target;
  });
  writeJson(path, lot);
  console.log(name, lot.questions.map((q) => "ABCDE"[q.correctIndex]).join(""));
}
