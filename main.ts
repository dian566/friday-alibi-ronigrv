// Entry program for make.fun "The Friday Afternoon Alibi".
// Writes one Friday-afternoon excuse (a single line, at most 160
// characters) to /output/entry.txt, where the sealed scorer reads it.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I replaced the production database with a spreadsheet called FINAL_v2_REAL.xlsx. It has one row, and it just says 'sorry'.";

// The bounty gate only accepts UTF-8 text of 1 to 160 characters.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${ENTRY.length}`);
}

// One line only: the judge reads a single excuse, not a paragraph.
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to /output/entry.txt`);
