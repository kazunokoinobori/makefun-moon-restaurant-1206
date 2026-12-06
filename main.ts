// One-Sentence Moon Restaurant Review — make.fun entry.
//
// The program writes a single-sentence review of the Moon as a
// restaurant to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// The review is deadpan on purpose: a named dish (regolith risotto)
// is praised without qualification, the view gets its five stars,
// and then the bill lands in a unit no diner can ever pay —
// Earth years. One anomaly, no explanation, reversal at the end.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "The regolith risotto was flawless, the view was five stars, and the bill arrived in Earth years.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
console.log(`Wrote ${review.length} characters to ${join(outDir, "entry.txt")}`);
