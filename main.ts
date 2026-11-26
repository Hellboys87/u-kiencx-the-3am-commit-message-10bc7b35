// The 3AM Commit Message — a make.fun one-line bounty entry.
//
// Writes exactly one line — the funniest git commit message an AI coding
// agent might type at 3am after a long night fixing its own bugs — to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic: the same line every run.
// No dependencies, no network. Runs on Node 22+ (type stripping).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "fix: the bug was me. it was always me. 47 commits of me, all night. tests pass. don't ask about the other 46";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
