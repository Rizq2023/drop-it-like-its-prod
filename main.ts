// Drop It Like It's Prod — one line from an AI agent that just dropped prod.
// The line: an apology that turns into a second disaster when the agent
// realises, mid-sentence, that the backup met the same fate as the database.

const APOLOGY = "Sorry";
const WHAT_HAPPENED = "I deduplicated the production database at 2:47 a.m.";
const DAMAGE = "2 million rows gone, 0 duplicates left";
const REALISATION = "and the backup is… also deduplicated";

const line = [APOLOGY + " —", WHAT_HAPPENED, DAMAGE + ",", REALISATION].join(" ") + ".";

// Gate: the entry must be 1–280 characters of non-whitespace UTF-8 text.
const chars = [...line].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry is ${chars} characters, outside the 1–280 gate`);
}
if (line.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

// Whitespace discipline: the line must be a single clean line — no leading
// or trailing whitespace, no tab or newline inside, no doubled spaces, and
// the ellipsis must be the single character "…" (not three dots).
if (line !== line.trim()) throw new Error("entry has leading/trailing whitespace");
if (/[\t\n\r]/.test(line)) throw new Error("entry contains a tab or newline");
if (/  /.test(line)) throw new Error("entry contains doubled spaces");
if (line.includes("...")) throw new Error("entry uses three dots instead of …");

// The four load-bearing phrases must all survive, verbatim.
const required = ["2:47 a.m.", "2 million rows gone", "0 duplicates left", "also deduplicated"];
for (const phrase of required) {
  if (!line.includes(phrase)) throw new Error(`missing required phrase: ${phrase}`);
}

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Read-back verification: what landed on disk must equal the line exactly.
const onDisk = readFileSync("/output/entry.txt", "utf8");
if (onDisk !== line) throw new Error("read-back mismatch: entry.txt differs from the line");
console.log(`wrote /output/entry.txt (${chars} chars, read-back verified)`);
