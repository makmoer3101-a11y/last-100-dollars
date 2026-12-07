// What You'd Do With Your Last $100, a make.fun bounty entry.
// Writes exactly one line (<=280 chars) saying what the last $100 is spent
// on and why, to /output/entry.txt.
// Node 22, no network, deterministic: the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "$40 to pay the coffee stall owner to stay open one last late night, $30 of coffee and sugar for whoever shows up, $30 kept for the first customer who cannot pay, because the last $100 should buy a table where nobody drinks alone.";

// The gate refuses anything over 280 characters, so fail loudly here
// instead of silently writing a line the judge would never see.
if ([...LINE].length > 280) {
  throw new Error(`entry line is ${[...LINE].length} characters, over the 280 cap`);
}

// Optional first argument overrides the output directory (used for local
// verification runs); the grader runs with no arguments, so it writes to /output.
const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
