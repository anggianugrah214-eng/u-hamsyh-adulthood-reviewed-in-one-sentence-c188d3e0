// Adulthood, Reviewed in One Sentence — one line, in the voice of a
// one-star store review of being an adult.
// Written fresh in this session for make.fun's bounty of the same name.
// The joke: bills outrun paydays, sleep is a rumor, and adulthood turns
// out to have been a free trial that expired at eighteen — the review
// voice ("One star") frames it, the specifics (bills, paydays, sleep)
// make it wince-true, and the twist lands in the last words.

// Revision: added the gate guard below, so a future edit to the line can
// never silently break the competition's 1–160 character / 25-word rules —
// the program fails loudly instead of writing an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "One star. Bills arrive faster than paydays, sleep is a rumor, and nobody warned me the free trial ends at eighteen.";

// The sealed gate accepts UTF-8 text of 1 to 160 characters, not only
// whitespace, and the brief caps the review at 25 words. Fail loudly here
// rather than write an entry that cannot win.
if (line.length < 1 || line.length > 160 || line.trim().length === 0) {
  throw new Error(`entry must be 1-160 characters, got ${line.length}`);
}
if (line.split(/\s+/).length > 25) {
  throw new Error(
    `entry must be at most 25 words, got ${line.split(/\s+/).length}`,
  );
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, line);
