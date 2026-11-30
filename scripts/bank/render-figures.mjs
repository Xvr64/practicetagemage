// Rend chaque question à figures à 390 px (téléphone) dans bank-work/blind/img/<id>.png.
// Scénario pour le pilote CDP : OUT n’est pas utilisé ; IDS=TR-LOG-07,… (optionnel)
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.env.ROOT;
const BASE = process.env.BASE || "http://localhost:3000";
const only = (process.env.IDS || "").split(",").filter(Boolean);

export default async function (b) {
  const lotsDir = join(ROOT, "bank-work/lots");
  const items = readdirSync(lotsDir)
    .filter((f) => f.endsWith(".json"))
    .flatMap((f) => JSON.parse(readFileSync(join(lotsDir, f), "utf8")).questions)
    .filter((q) => q.visual && (!only.length || only.includes(q.id)));
  await b.viewport(390, 844, true, 2);
  for (const q of items) {
    const blind = { id: q.id, prompt: q.prompt, visual: q.visual, choiceVisuals: q.choiceVisuals, choices: q.choices, subtest: q.subtest };
    const b64 = Buffer.from(JSON.stringify(blind), "utf8").toString("base64").replace(/\+/g, "-").replace(/\//g, "_");
    await b.goto(`${BASE}/apercu?q=${b64}`);
    await b.sleep(250);
    await b.shot(join(ROOT, "bank-work/blind/img", `${q.id}.png`), { fullPage: true });
  }
  console.log("figures rendues :", items.length);
}
