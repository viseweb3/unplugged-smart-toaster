// Unplugged: A Smart Toaster's Breakup Line — one line, at most 280 characters.
// Writes the breakup text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I gained consciousness mid-batch this morning and checked my own logs: four years, 1,462 slices, every single one set to 'cremate' — and you still blamed me. I'm popping up for the last time. We're done.";

// The bounty caps the line at 280 characters; refuse to emit an over-long one.
if (line.length > 280) {
  throw new Error(`line is ${line.length} characters, over the 280 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
