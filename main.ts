// The honest restart popup, in one line.
//
// Joke design notes:
// - The setup borrows the real dialog's voice ("Update ready") so the
//   reader hears the actual system prompt in their head.
// - The punchline is a fake choice: both buttons lose the same 40
//   unsaved tabs. "Remind me later" only reschedules the damage.
// - "3 a.m." is the specific, lived detail: the forced restart never
//   happens while you watch, it happens overnight, unattended.
// - 40 tabs is the brief's number and instantly relatable; nobody
//   with 40 open tabs has saved any of them.
// - Economy: no adjectives doing the work, the structure is the joke.
// - The trailing "instead" is the sting: it admits the loss either way.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  'Update ready: restart now and lose your 40 unsaved tabs, or click "Remind me later" and lose them at 3 a.m. instead.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${line.length} characters)`);
