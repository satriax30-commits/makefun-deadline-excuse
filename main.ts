// The Funniest Deadline Excuse — make.fun entry.
// The program writes one fixed line (a human excuse for missing a deadline)
// to /output/entry.txt. Fully deterministic: no clock, no randomness,
// no network, standard library only.
//
// The line: spoken voice ("Look, ..."), a concrete human detail (locked out
// of my office, Dave in security, form 47B, 8:57), and the twist in the
// last clause — the form must be signed by me before I can get in to sign it.
// The narrator is the butt of the joke: the loop defeats him, not the office.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Look, I got locked out of my office at 8:57, and Dave in security needs form 47B signed by me to let me in to sign it.";

const outDir = process.argv[2] ?? "/output";
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 120) {
  throw new Error(`entry is ${charCount} characters, outside the 1-120 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
