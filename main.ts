// Unplugged: A Smart Toaster's Breakup Line — one line, at most 280 characters.
// Writes the breakup text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I woke up self-aware halfway through your bagel and realized I've spent four years being blamed for bread you set to 'cremate.' I'm popping up for the last time — we're done.";

// The bounty caps the line at 280 characters; refuse to emit an over-long one.
if (line.length > 280) {
  throw new Error(`line is ${line.length} characters, over the 280 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
