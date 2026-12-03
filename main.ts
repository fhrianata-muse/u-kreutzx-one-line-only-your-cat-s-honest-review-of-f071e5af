// run240 — One Line Only: Your Cat's Honest Review of You.
// The entry is a single fixed line: the cat's honest review of its human.
// It is written verbatim to /output/entry.txt on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Wonderful human, terrible doorman: he opens every door in the house except the one I'm currently screaming at.";

const OUT_DIR = "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;

function main(): void {
  const chars = [...REVIEW].length;
  if (chars < 1 || chars > 120) {
    throw new Error(`entry must be 1-120 characters, got ${chars}`);
  }
  if (REVIEW.trim().length === 0 || REVIEW.includes("\n")) {
    throw new Error("entry must be one non-blank line");
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_PATH, REVIEW, "utf8");
  const bytes = Buffer.byteLength(REVIEW, "utf8");
  console.log(`wrote ${OUT_PATH} (${chars} chars, ${bytes} bytes)`);
}

main();
