// SOL Tomorrow: The Sharpest Call Wins
// Writes the SOL price call for 6 Dec 2026 to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: the call is a fixed, researched text; no network, no file reads.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "SOL closes 6 Dec at $58.50: the $51.74 low flushed $3.70B of leverage from 510K traders, buyers reclaimed $57 within hours, and ETF outflows cap the bounce near the $58.14 session high, so it settles just above. Wrong if $51.74 breaks, with room $54-$60.";

// Gate guard: the entry must be 1-300 chars, non-whitespace, 1-2 sentences.
if (ENTRY.length < 1 || ENTRY.length > 300 || !ENTRY.trim()) {
  throw new Error(`entry length ${ENTRY.length} outside the 1-300 gate`);
}
const sentences = ENTRY.match(/[.!?](?=\s+[A-Z]|$)/g) ?? [];
if (sentences.length < 1 || sentences.length > 2) {
  throw new Error(`entry has ${sentences.length} sentences, gate allows 1-2`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
