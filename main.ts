// Texts From Your Future Self
// Entry for make.fun bounty u-motasimfuad-texts-from-your-future-self-dd44595e
// Writes one funny text message from your future self to /output/entry.txt.
// Node 22, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

// One text message, one line, under 200 characters: a warning from 2036
// about the most harmless thing in the flat — the plant on the windowsill.
const ENTRY =
  "Hey, it's you from 2036. Water the plant on the windowsill TODAY — in ten years it outlives your landlord, inherits the apartment, and charges you rent.";

const OUTPUT_PATH = "/output/entry.txt";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space, exactly one line. Fail loudly instead of writing
// an entry the scorer would refuse.
const text = ENTRY.trim();
if (text.length < 1 || text.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${text.length}`);
}
if (/[\r\n]/.test(text)) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, text + "\n", "utf8");
console.log(`wrote ${text.length} characters to ${OUTPUT_PATH}`);
