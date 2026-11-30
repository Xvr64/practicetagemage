/**
 * Prépare bank-work/lots/ :
 * - ORIG-<MATIÈRE>.json : les 60 questions d’entraînement d’origine (identifiants conservés)
 * - CODEX-<fichier>.json : les questions candidates laissées dans src/data/questions/expanded/
 * Ne remplace jamais un lot déjà présent (les corrections faites dans bank-work priment).
 */
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { READING_PASSAGES } from "../../src/data/passages";
import { TRAINING_QUESTIONS } from "../../src/data/questions";
import type { ReadingPassage, SubtestId } from "../../src/types/domain";
import { ID_PREFIX, LOTS, ROOT, ensureDir, readJson, writeJson, type Lot, type LotItem } from "./lib";
import { ORIGINAL_FAMILIES } from "../../src/data/questions/families";

ensureDir(LOTS);

const subtests = Object.keys(ID_PREFIX) as SubtestId[];
for (const subtest of subtests) {
  const path = join(LOTS, `ORIG-${ID_PREFIX[subtest]}.json`);
  if (existsSync(path)) continue;
  const questions = TRAINING_QUESTIONS.filter((q) => q.subtest === subtest).map(
    (q) => ({ ...q, family: ORIGINAL_FAMILIES[q.id] ?? "" }) as LotItem,
  );
  const passageIds = new Set(questions.map((q) => q.passageId).filter(Boolean));
  const passages = READING_PASSAGES.filter((p) => passageIds.has(p.id));
  const lot: Lot = { lot: `ORIG-${ID_PREFIX[subtest]}`, source: "original", subtest, questions };
  if (passages.length) lot.passages = passages;
  writeJson(path, lot);
  console.log("lot", lot.lot, questions.length);
}

const expanded = join(ROOT, "src/data/questions/expanded");
if (existsSync(expanded)) {
  const passages: ReadingPassage[] = readdirSync(expanded)
    .filter((f) => f.startsWith("passages"))
    .flatMap((f) => readJson<ReadingPassage[]>(join(expanded, f)));
  for (const f of readdirSync(expanded).filter((f) => !f.startsWith("passages"))) {
    const name = `CODEX-${f.replace(/\.json$/, "").toUpperCase()}`;
    const path = join(LOTS, `${name}.json`);
    if (existsSync(path)) continue;
    const raw = readJson<Array<LotItem & { variantGroup?: string }>>(join(expanded, f));
    const subtest = raw[0].subtest;
    const questions = raw.map((q) => ({ ...q, family: "", authorNotes: `codex:${q.variantGroup ?? ""}` }));
    const ids = new Set(questions.map((q) => q.passageId).filter(Boolean));
    const lot: Lot = { lot: name, source: "codex", subtest, questions };
    const ps = passages.filter((p) => ids.has(p.id));
    if (ps.length) lot.passages = ps;
    writeJson(path, lot);
    console.log("lot", name, questions.length);
  }
}
