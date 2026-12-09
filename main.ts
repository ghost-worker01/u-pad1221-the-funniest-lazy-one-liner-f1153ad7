// The Funniest Lazy One-Liner — u-pad1221-the-funniest-lazy-one-liner-f1153ad7
// Writes one joke line about being lazy (at most 200 characters)
// to /output/entry.txt. Deterministic: no network, no clock, no randomness.

import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Why the kicker works: 40 steps is a distance so small it barely counts
// as a walk, so the final clause inflates avoiding it into a life-or-death
// rescue — the driver is tipped not for the delivery, but for "saving" a
// life that was never in danger. The smaller the avoided effort, the
// bigger the gratitude reads, because the gap between the two is the joke.
const ENTRY =
  "I ordered groceries for delivery so I wouldn't have to walk 40 steps to the shop, then tipped the driver extra for saving my life.";

// Gate: one line, 1-200 characters.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-200`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });

// Clear only the contents of the output directory, never the directory
// itself (the grader hands /output as a mount point we cannot remove).
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
