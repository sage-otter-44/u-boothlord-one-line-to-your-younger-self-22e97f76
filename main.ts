// One Line to Your Younger Self — make.fun entry (program/v1, Node 22, stdlib only).
// Writes a single line, addressed to the writer's younger self, to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Concrete scene (autograph in the margins of math homework) + a twist at
// the end: the thing practiced for fame turns out to be the wrong skill.
// Second em dash sharpens the beat before the reversal lands.
const LINE =
  "Stop practicing your autograph in the margins of your math homework — one day they'll ask for it — and you'll wish you'd practiced saying no instead.";

// Gate safety: the entry is only valid at 1–200 characters, one line, not
// only whitespace — fail loudly here rather than shipping a rejected file.
if (LINE.length < 1 || LINE.length > 200 || !LINE.trim() || LINE.includes("\n")) {
  throw new Error(`entry line invalid: ${LINE.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
