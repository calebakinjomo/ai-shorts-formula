import { mkdirSync, writeFileSync } from "node:fs";

// Best AI Shorts Formula — Lock Hook, Caption & Retention.
// 280 chars, UTF-8, no trailing newline (gate: 1-280 chars).
const ENTRY =
  "HOOK 0-2s: 06:00 alarm CU, 'AI farmed all night—how much?' Loop=Δbal. " +
  "CAPS: word-by-word Anton low-ctr, $/nums/verbs yel. " +
  "MAP: 2-8 bal; 8-20 02:00/03:30/05:00 ea; re-hook@15 it broke; " +
  "20-26 fail; 26-30 bal+Q=next; same locks, new loop. " +
  "TOOLS: Runway 9:16/11Labs Adam 1.15x/CapCut.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
