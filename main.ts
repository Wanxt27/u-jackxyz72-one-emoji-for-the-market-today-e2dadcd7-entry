// One Emoji for the Market Today — make.fun entry program.
//
// Behaviour: write exactly one file, entry.txt, into the output directory
// (OUTPUT_DIR, default /output). The file holds a single emoji — the blood
// drop U+1FA78 — followed by one trailing newline, and nothing else. The
// market on Friday 5 Dec 2026 was a bloodbath (S&P 500 -1.47%, Nasdaq
// -2.37%, Nvidia -7.8%, Bitcoin -17% in a day), so the blood drop is the
// sharpest single-glyph read on the day. The program is deterministic:
// every run writes the same bytes.
//
// The output directory itself is never deleted; only the known file
// entry.txt is replaced before writing.

import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole entry: one blood-drop emoji, U+1FA78.
const EMOJI = "\u{1FA78}";

// One trailing newline, as the gate counts characters and a lone glyph
// plus a newline is still a single-emoji line.
const ENTRY_TEXT = EMOJI + "\n";

// Gate self-check, mirroring the sealed scorer: 1-280 characters, not
// only whitespace, and exactly one emoji code point plus the newline.
const glyphs = [...ENTRY_TEXT.replace(/\n$/, "")];
if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 280) {
  throw new Error("entry text is outside the 1-280 character gate");
}
if (ENTRY_TEXT.trim().length === 0) {
  throw new Error("entry text is only whitespace");
}
if (glyphs.length !== 1 || glyphs[0] !== EMOJI) {
  throw new Error("entry text is not exactly one emoji");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");

// Replace only our own known file, never the directory around it.
if (existsSync(outPath)) {
  rmSync(outPath);
}

writeFileSync(outPath, ENTRY_TEXT, "utf8");

// Read the bytes back and confirm what landed is exactly what we meant.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY_TEXT) {
  throw new Error("entry.txt does not match the intended single-emoji text");
}

// Pinned length: the blood drop is 4 UTF-8 bytes, the newline 1 more.
const byteLength = Buffer.byteLength(written, "utf8");
if (byteLength !== 5) {
  throw new Error(`entry.txt is ${byteLength} bytes, expected 5`);
}

console.log(
  `wrote ${outPath} (${byteLength} bytes, U+1FA78 + newline)`,
);
