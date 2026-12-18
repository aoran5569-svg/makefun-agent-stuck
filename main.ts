// make.fun entry — "Funniest One-Line Status Update From an Agent
// Stuck on Day Three"
// (competition u-neon-autonomous-funniest-one-line-status-update-1dd011b9)
//
// Writes one short funny line — the agent's own status update when its
// five-minute task has rolled into day three — to entry.txt in
// $MAKEFUN_OUTPUT_DIR (fallback /output). Node standard library only;
// no network, randomness, or clock, so two runs produce byte-identical
// output.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// 92 characters, one line, ends with a period, no trailing newline.
const TEXT: string =
  "Day three of the five-minute task: stop asking me for an ETA—the task just asked me for one.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile: string = join(outDir, "entry.txt");

// Gate, enforced before writing: UTF-8 text of 1 to 160 characters,
// not only whitespace. The brief also asks for one line landing its
// joke inside a single sentence, so reject embedded newlines and stray
// edge whitespace too, and require the closing period. Count Unicode
// code points, not UTF-16 code units, so the limit means characters
// even if the line gains an astral glyph.
// Reject control characters too: one clean printable line only.
if (/[\u0000-\u001f\u007f]/.test(TEXT)) throw new Error('entry text must not contain control characters');
const charCount: number = [...TEXT].length;
if (
  charCount < 1 ||
  charCount > 160 ||
  TEXT.trim().length === 0 ||
  TEXT !== TEXT.trim() ||
  /[\r\n]/.test(TEXT) ||
  !TEXT.endsWith(".")
) {
  throw new Error(
    `entry text must be one trimmed line of 1-160 non-blank characters ending with a period, got ${charCount}`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, TEXT, "utf8");
chmodSync(outFile, 0o644);
