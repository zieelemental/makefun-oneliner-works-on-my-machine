// It Works on My Machine: One Line Excuse — Make.fun entry
// Writes a single-line excuse after "it works on my machine".
// Deterministic: same output on every run, no network,
// no randomness, no external input. One line, 153 characters,
// well under the 200-character gate.
// The line is a specific confession, per the bounty rules:
// the exact thing that differed (an API key only in an
// uncommitted .env file), the exact hour (3 a.m.), and the
// exact person watching (the CTO, at the demo on the big screen).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "because the API key lived only in a .env file I never committed, and production found out at 3 a.m. while the CTO watched the demo die on the big screen.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
