import { METHOD_MAP } from "../src/data/methods";
import {
  CONDITIONS_MINIMALES_CHOICES,
  OFFICIAL_SUBTESTS,
} from "../src/data/official-format";
import { PASSAGE_MAP, READING_PASSAGES } from "../src/data/passages";
import {
  ALL_QUESTIONS,
  DIAGNOSTIC_QUESTIONS,
  EXAM_QUESTIONS,
  QUESTION_MAP,
  TRAINING_QUESTIONS,
} from "../src/data/questions";
import { FAMILIES } from "../src/data/questions/families";
import { SKILL_MAP, SKILLS } from "../src/data/skills";
import { extractPassageQuotes } from "../src/lib/annotations";
import { evaluateLengthBias } from "./bank/length-bias";
import { verifyAdditionalCalcul } from "./quantitative-checks";

const errors: string[] = [];

function check(cond: boolean, message: string) {
  if (!cond) errors.push(message);
}

// 1. Unique stable IDs
const ids = new Set<string>();
for (const q of ALL_QUESTIONS) {
  check(!ids.has(q.id), `Duplicate question ID: ${q.id}`);
  ids.add(q.id);
}

// 2. Pool counts and strict separation
check(
  EXAM_QUESTIONS.length >= 90,
  `Expected >= 90 exam questions, got ${EXAM_QUESTIONS.length}`,
);
check(
  TRAINING_QUESTIONS.length >= 600,
  `Expected >= 600 training questions, got ${TRAINING_QUESTIONS.length}`,
);
check(
  DIAGNOSTIC_QUESTIONS.length === 12,
  `Expected exactly 12 diagnostic questions, got ${DIAGNOSTIC_QUESTIONS.length}`,
);

const trainingIds = new Set(TRAINING_QUESTIONS.map((q) => q.id));
const examIds = new Set(EXAM_QUESTIONS.map((q) => q.id));
for (const id of examIds) {
  check(!trainingIds.has(id), `Pool overlap on question ID: ${id}`);
}

const trainingPrompts = new Set(TRAINING_QUESTIONS.map((q) => q.prompt.trim()));
for (const q of EXAM_QUESTIONS) {
  // Spatial prompts may share phrasing if visual differs, so only flag text-only prompt duplicates
  if (!q.visual) {
    check(
      !trainingPrompts.has(q.prompt.trim()),
      `Prompt text overlap between training and exam: ${q.id}`,
    );
  }
}

// Per-subtest counts
for (const sub of OFFICIAL_SUBTESTS) {
  const exCount = EXAM_QUESTIONS.filter((q) => q.subtest === sub.id).length;
  const trCount = TRAINING_QUESTIONS.filter((q) => q.subtest === sub.id).length;
  const dgCount = DIAGNOSTIC_QUESTIONS.filter((q) => q.subtest === sub.id).length;
  check(exCount === 15, `Exam ${sub.id}: expected 15, got ${exCount}`);
  check(trCount >= 100, `Training ${sub.id}: expected >= 100, got ${trCount}`);
  check(dgCount === 2, `Diagnostic ${sub.id}: expected 2, got ${dgCount}`);
}

// 3. Method fiches coverage
for (const skill of SKILLS) {
  check(
    Boolean(METHOD_MAP[skill.id]),
    `Missing method fiche for skill: ${skill.id}`,
  );
}

// 4. Individual question structure checks
for (const q of ALL_QUESTIONS) {
  check(q.prompt.trim().length > 10, `${q.id}: prompt too short`);
  check(q.choices.length === 5, `${q.id}: expected 5 choices`);
  check(
    q.correctIndex >= 0 && q.correctIndex <= 4,
    `${q.id}: invalid correctIndex ${q.correctIndex}`,
  );
  check(
    new Set(q.choices.map((c) => c.trim())).size === 5,
    `${q.id}: duplicate choice labels`,
  );
  check(q.hint.trim().length > 5, `${q.id}: missing hint`);
  check(q.explanation.trim().length > 10, `${q.id}: missing explanation`);
  check(q.shortMethod.trim().length > 5, `${q.id}: missing shortMethod`);

  const skill = SKILL_MAP[q.skillId];
  check(Boolean(skill), `${q.id}: unknown skillId ${q.skillId}`);
  if (skill) {
    check(
      skill.subtest === q.subtest,
      `${q.id}: skill ${q.skillId} belongs to ${skill.subtest}, not ${q.subtest}`,
    );
  }

  if (q.traps) {
    for (const trap of q.traps) {
      check(
        trap.choiceIndex >= 0 && trap.choiceIndex <= 4,
        `${q.id}: invalid trap choiceIndex`,
      );
      check(
        trap.choiceIndex !== q.correctIndex,
        `${q.id}: trap points to correctIndex ${q.correctIndex}`,
      );
      check(
        trap.explanation.trim().length > 10,
        `${q.id}: trap explanation too short`,
      );
    }
  }

  if (q.subtest === "conditions") {
    check(
      Array.isArray(q.statements) && q.statements.length === 2,
      `${q.id}: conditions minimales missing statements (1) and (2)`,
    );
    check(
      q.choices.every((c, i) => c === CONDITIONS_MINIMALES_CHOICES[i]),
      `${q.id}: must use official Conditions minimales choices`,
    );
  }

  if (q.pool === "training") {
    check(
      Boolean(q.family && FAMILIES[q.family]),
      `${q.id}: training question missing valid family (${q.family ?? "none"})`,
    );
  }

  if (q.subtest === "comprehension") {
    check(Boolean(q.passageId), `${q.id}: comprehension missing passageId`);
    if (q.passageId) {
      const passage = PASSAGE_MAP[q.passageId];
      check(Boolean(passage), `${q.id}: unknown passageId ${q.passageId}`);
      if (passage) {
        check(
          passage.pool === q.pool,
          `${q.id}: passage ${passage.id} pool (${passage.pool}) mismatches question pool (${q.pool})`,
        );
      }
    }
    check(
      Boolean(q.passageEvidence && q.passageEvidence.trim().length > 8),
      `${q.id}: comprehension missing passageEvidence`,
    );
    if (q.pool === "training") {
      check(
        extractPassageQuotes(q).length > 0,
        `${q.id}: comprehension training question has no extractable passage quote`,
      );
    }
  }

  if (q.visual) {
    check(
      Boolean(q.choiceVisuals && q.choiceVisuals.length === 5),
      `${q.id}: spatial question missing 5 choiceVisuals`,
    );
    if (q.choiceVisuals) {
      const serialized = q.choiceVisuals.map((v) => {
        const clone = { ...v, ariaLabel: "" };
        return JSON.stringify(clone);
      });
      check(
        new Set(serialized).size === 5,
        `${q.id}: spatial choiceVisuals are not visually unique!`,
      );
    }
  }
}

// Passage separation
const trainingPassages = new Set(
  READING_PASSAGES.filter((p) => p.pool === "training").map((p) => p.id),
);
for (const p of READING_PASSAGES.filter((x) => x.pool === "exam")) {
  check(!trainingPassages.has(p.id), `Passage pool overlap: ${p.id}`);
}

// 5. Programmatic arithmetic verification of ALL 25 Calcul questions
const calcChecks: Array<[string, number, (choice: string) => number]> = [
  ["TR-CALC-01", 96 / 0.8, (c) => parseFloat(c.replace(",", ".").replace(/[^\d.]/g, ""))],
  ["TR-CALC-02", (180 * 5) / (5 + 4), (c) => parseFloat(c)],
  ["TR-CALC-03", ((50000 - 40000) / 40000) * 100, (c) => parseFloat(c.replace(",", "."))],
  ["TR-CALC-04", 80 * 1.25 * 0.8, (c) => parseFloat(c)],
  ["TR-CALC-05", 150 * 1.2 * 0.9, (c) => parseFloat(c)],
  ["TR-CALC-06", 200 * 0.9 * 1.2, (c) => parseFloat(c)],
  ["TR-CALC-07", 600 * 1.1 * 1.1, (c) => parseFloat(c)],
  ["TR-CALC-08", (180 / 1.5) * 2.25, (c) => parseFloat(c)],
  ["TR-CALC-09", 60 / (30 / 15 + 30 / 10), (c) => parseFloat(c.replace(",", "."))],
  ["TR-CALC-10", 6, (c) => parseFloat(c)],
  ["EX-CALC-01", 56 / 0.7, (c) => parseFloat(c.replace(",", "."))],
  ["EX-CALC-02", (420 * 2) / (5 + 2), (c) => parseFloat(c)],
  ["EX-CALC-03", 0.4 * 0.25 * 100, (c) => parseFloat(c.replace(",", "."))],
  ["EX-CALC-04", ((32 - 24) / 32) * 100, (c) => parseFloat(c.replace(",", "."))],
  ["EX-CALC-05", 225 - 225 / 1.25, (c) => parseFloat(c)],
  ["EX-CALC-06", 250 * 0.8 * 0.9, (c) => parseFloat(c)],
  ["EX-CALC-07", 1000 * 1.5 * 0.6, (c) => parseFloat(c.replace(/\s/g, ""))],
  ["EX-CALC-08", 5000 * 1.1 * 1.1, (c) => parseFloat(c.replace(/\s/g, ""))],
  ["EX-CALC-09", (1 / 0.8 - 1) * 100, (c) => parseFloat(c.replace(",", "."))],
  ["EX-CALC-10", Math.round((1.2 * 0.85 - 1) * 100), (c) => parseFloat(c.replace(/[^\d]/g, ""))],
  ["EX-CALC-11", 300 / (70 + 80), (c) => parseFloat(c)],
  ["EX-CALC-12", (240 / (4 * 3)) * 6 * 5, (c) => parseFloat(c)],
  ["EX-CALC-13", (15 * 12 + 5 * 16) / 20, (c) => parseFloat(c.replace(",", "."))],
  ["EX-CALC-14", 1 / (1 / 3 + 1 / 6), (c) => parseFloat(c)],
  ["EX-CALC-15", 2 * ((450 - 30) / 4), (c) => parseFloat(c)],
];

for (const [id, expected, parser] of calcChecks) {
  const q = QUESTION_MAP[id];
  check(Boolean(q), `Missing calc question ${id}`);
  if (q) {
    const actual = parser(q.choices[q.correctIndex]);
    check(
      Math.abs(actual - expected) < 1e-6,
      `${id}: math mismatch! expected ${expected}, choice[${q.correctIndex}] = "${q.choices[q.correctIndex]}" (parsed ${actual})`,
    );
  }
}

// 6. Programmatic arithmetic & unit verification of TR-CALC-11..100
for (const err of verifyAdditionalCalcul(QUESTION_MAP)) {
  errors.push(err);
}

// 7. Anti-length-bias validation (correct <= +20% vs distractors avg, max/min spread <= +35%)
for (const q of ALL_QUESTIONS) {
  const report = evaluateLengthBias(q);
  if (report.reasons.length > 0) {
    errors.push(`${q.id}: biais de longueur — ${report.reasons.join(" ; ")}`);
  }
}

if (errors.length > 0) {
  console.error("BANK VERIFICATION FAILED:");
  for (const e of errors) console.error("  -", e);
  process.exit(1);
}

console.log("✓ Bank verification passed!");
console.log(
  `  Total: ${ALL_QUESTIONS.length} questions (${TRAINING_QUESTIONS.length} training incl. ${DIAGNOSTIC_QUESTIONS.length} diagnostic, ${EXAM_QUESTIONS.length} exam-only).`,
);
for (const sub of OFFICIAL_SUBTESTS) {
  const tr = TRAINING_QUESTIONS.filter((q) => q.subtest === sub.id).length;
  const dg = DIAGNOSTIC_QUESTIONS.filter((q) => q.subtest === sub.id).length;
  const ex = EXAM_QUESTIONS.filter((q) => q.subtest === sub.id).length;
  console.log(
    `  0${sub.order} ${sub.officialTitle}: ${tr} training (${dg} diagnostic) · ${ex} exam`,
  );
}
