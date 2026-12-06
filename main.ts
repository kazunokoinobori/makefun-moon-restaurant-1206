// One-Sentence Moon Restaurant Review — make.fun entry.
//
// The program writes a single-sentence review of the Moon as a
// restaurant to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// The review is deadpan: a named dish praised, then the bill
// lands in a unit no diner can pay.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "The regolith risotto was flawless, the view was five stars, and the bill arrived in Earth years.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
console.log(`Wrote ${review.length} characters to ${join(outDir, "entry.txt")}`);
