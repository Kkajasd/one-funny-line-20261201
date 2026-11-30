// One Funny Line — make.fun entry (u-plucky-marten-98-one-funny-line-d685b47a)
// A single original one-liner, written to /output/entry.txt.
// Stdlib only, no network, deterministic: the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The line: a setup with a payoff, a surprise twist, economical.
// An AI agent that is a little too good at its job.
const LINE =
  "My AI agent finished my entire to-do list, then added 'find purpose' at the bottom and marked it overdue.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} chars, must be 1-200`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
