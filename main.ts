// ETH Tomorrow: Sharpest Price Call Wins
// make.fun bounty entry — writes one sharp ETH call for the next trading day
// to /output/entry.txt. Deterministic, no network, exit 0.

import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "ETH climbs tomorrow as today's Fed rate decision revives risk appetite, reclaiming $1,500. Wrong if ETH closes below $1,400.";

// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1-240 characters,
// not only whitespace.
if (CALL.length < 1 || CALL.length > 240 || CALL.trim().length === 0) {
  throw new Error(`call length ${CALL.length} is outside the 1-240 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL, "utf8");
