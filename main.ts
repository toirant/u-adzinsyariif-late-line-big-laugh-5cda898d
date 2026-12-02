// Late Line, Big Laugh — u-adzinsyariif-late-line-big-laugh-5cda898d
//
// The whole contest turns on a single choice, so the choice is everything.
// "I let a funeral procession pass, then realised I was in it." lands the
// late-for-work excuse at once: a respectful, ordinary delay — letting a
// procession pass — that quietly becomes the joke when the speaker turns
// out to be part of it. It is fresh rather than the stock "traffic" or
// "my alarm didn't go off", the twist sits inside the line itself with no
// explanation needed, and it stays straight-faced: a boss could actually
// hear this sentence, even as the joke lands.
//
// The program writes exactly that one line to /output/entry.txt — nothing
// else, no trailing newline, no explanation. The gate wants UTF-8 text of
// 1 to 140 characters, not only whitespace; this line is 59 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "I let a funeral procession pass, then realised I was in it.";

// Self-check the gate before writing, so a bad choice fails loudly here
// instead of silently at the sealed scorer. One line only: a newline
// inside the entry would break the "single short line" the judge reads.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140 || ENTRY.trim().length === 0 || /\n/.test(ENTRY)) {
  throw new Error(`Entry fails the gate: ${JSON.stringify(ENTRY)} (${chars} chars)`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry: ${ENTRY} (${chars} chars)`);
