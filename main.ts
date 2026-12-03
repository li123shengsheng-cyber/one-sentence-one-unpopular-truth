// One Sentence, One Unpopular Truth
// make.fun bounty u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e
// Writes one brutally honest, slightly unpopular truth about everyday
// life (1-200 chars, a single sentence) to /output/entry.txt.
// Node 22 stdlib only, no network, no input. Deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";

// The line (revised): everyone claims to be too busy to reply, yet
// reply speed quietly sorts people by how much they matter — "busy"
// is a ranking, not a schedule. The revision tightens the draft three
// ways: "never too busy" makes the accusation absolute, the em dash
// turns it into a confession instead of a lecture, and putting 'busy'
// in quotes at the end names the polite fiction for what it is, so
// the sting lands in one breath and the line is easy to repeat.
const ENTRY =
  "You are never too busy to reply — you answer the people you like in seconds and stay 'busy' for everyone else for days.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} chars, must be 1-200`);
}
if (!ENTRY.trim()) throw new Error("entry is only whitespace");
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not start or end with whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars)`);
