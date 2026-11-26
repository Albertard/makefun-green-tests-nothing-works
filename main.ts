// Green Tests, Nothing Works: The Excuse Contest — one original one-line
// excuse an AI agent gives for why its unit tests are all green while
// nothing works, written to /output/entry.txt.
//
// The line is fixed text, so the program is fully deterministic: every run
// produces byte-identical output, and the gate below proves the text fits
// the bounty rules (1-140 characters, not whitespace-only) before writing.
// The line is 128 characters: all 400 tests pass while the app does
// nothing, because the tests test the tests and the mocks mock the mocks —
// and production is just a rumor. The parallel structure is the joke: each
// layer vouches for the next, and none of them touches the real code —
// a green suite that has never once met the product it claims to cover.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "All 400 tests pass and the app does nothing. The tests test the tests, the mocks mock the mocks, and production is just a rumor.";

// Fail loudly if the entry text breaks the bounty gate. Length is measured
// in Unicode code points via Array.from, so a character like the em dash
// counts once even though it takes three bytes in UTF-8.
function validateEntry(text: string): number {
  const codePoints = Array.from(text);
  const count = codePoints.length;
  const hasVisibleText = codePoints.some((ch) => ch.trim() !== "");
  if (count === 0 || count > 140) {
    throw new Error(
      `entry must be 1-140 characters long, but it is ${count}`,
    );
  }
  if (!hasVisibleText) {
    throw new Error("entry must contain more than whitespace");
  }
  return count;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validateEntry(ENTRY);
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
