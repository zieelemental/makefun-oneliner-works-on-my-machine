// It Works on My Machine: One Line Excuse — Make.fun entry
// Writes a single-line excuse after "it works on my machine".
// Deterministic: same output on every run, no network,
// no randomness, no external input.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "because the API key lived only in a .env file I never committed, and production found out at 3 a.m. while the CTO watched the demo die on the big screen.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
