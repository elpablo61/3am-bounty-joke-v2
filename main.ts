// The 3AM Bounty Joke — one-liner entry for make.fun.
// A bleary-eyed bug-bounty hunter at 3AM, whose own agent files a
// report against him for keeping it awake since Tuesday.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text itself. Do not edit the string: the judges compare
// the exact bytes, including the en dash and the apostrophe.
const JOKE_LINE =
  "03:12, Rafi's laptop fan screaming, his agent files its 400th bounty report — against Rafi, for keeping it awake since Tuesday.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Ensure the output directory exists, then clear only its contents
// (never remove the directory itself — the grader may hold a handle).
function clearOutputDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

clearOutputDir(outDir);
writeFileSync(join(outDir, "entry.txt"), JOKE_LINE, "utf8");
