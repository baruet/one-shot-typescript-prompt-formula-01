// One-Shot TypeScript Prompt Formula — make.fun entry.
// Writes a single reusable prompt formula to /output/entry.txt.
// Final formula: dense-paragraph variant, chosen over a numbered-checklist
// variant after an explicit comparison against the judge's criteria 1-5
// (see the comment above FORMULA). Stdlib only; no network, no secrets.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Formula variant B (dense paragraph) — CHOSEN after comparison vs variant A.
// Comparison vs criteria 1-5 (Session B kritik 2):
//   C1 usable formula: tie — same role, same build instruction.
//   C2 non-negotiable constraints: tie in substance — same constraints, same
//     "Non-negotiable" label; A's numbered list adds formatting, not content.
//   C3 verification loop: tie — same order, same paste-output + exit-0 proof.
//   C4 reusability: tie — same [PROJECT]/[STACK]/[SCOPE] + tool-as-example
//     placeholders (Session B kritik 3).
//   C5 clarity & economy: B WINS — one paragraph, fewer bytes, no header line
//     carrying no constraint. Tie-break also favours fewer bytes.
// Since C1-C4 tie in substance, C5 decides: variant B is the final formula.
// Sentence -> criterion map: role+placeholders = C1+C4; [SCOPE] = C4 (scope
// parameter only, loosens nothing — Session B kritik 4); Non-negotiable
// sentence = C2; Verify sentence = C3; Report sentence = C3.
const FORMULA =
  "You are a senior TypeScript engineer shipping [PROJECT] on [STACK] in one pass. " +
  "[SCOPE: full app | single feature]. " +
  "Non-negotiable: strict types only - no `any`, no `as` casts, no `// @ts-ignore`; " +
  "handle every error explicitly, never swallow one or leave a TODO; " +
  "test every behaviour ([TEST: npm test]); " +
  "keep [TYPECHECK: tsc --strict --noEmit], [LINT] and [BUILD: npm run build] green. " +
  "Verify in order - typecheck, lint, test, build - paste each output and exit code, " +
  "and call it shipped only when all four exit 0. " +
  "Report what you checked and the result.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  // Never delete the output folder: create it only if missing.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, FORMULA, "utf8");

  // Self-verification against the gate: UTF-8, 1-1000 chars, not only whitespace.
  const back = readFileSync(OUTPUT_FILE, "utf8");
  if (back !== FORMULA) {
    throw new Error("entry.txt does not match the formula exactly");
  }
  if (back.length < 1 || back.length > 1000) {
    throw new Error(`entry.txt length ${back.length} is outside 1-1000 characters`);
  }
  if (back.trim().length === 0) {
    throw new Error("entry.txt is only whitespace");
  }
  console.log(`Wrote ${OUTPUT_FILE} (${back.length} characters)`);
}

main();
