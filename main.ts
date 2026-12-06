// What Your Rice Cooker Has Been Waiting to Say —
// u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143
//
// One line, 140 characters or fewer, in the voice of a rice cooker that
// has watched its person from the counter for years and finally speaks.
// This program writes that line, exactly, to <output>/entry.txt.
// No trailing newline: the file holds the line and nothing else, so its
// character count is the line's character count (138).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Seven years I've watched you measure rice with a coffee mug, blame me for the mush, and still come back for thirds. I forgive you. Mostly.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
