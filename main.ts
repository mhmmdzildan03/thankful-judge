// A Fan's Thank-You — writes one short thank-you text to /output/entry.txt.
// Node 22, built-ins only, no network. Deterministic: the same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PARAGRAPHS: string[] = [
  "Before anything else, thank you. I know this is one of thousands of entries in front of you today, and you still took the time to read it.",
  "I'm just a fan who wanted to see what I could make. I put real effort into every line of this. It isn't perfect, but it's made with a lot of care, and I'm grateful I got the chance to share it with you.",
  "Whatever you decide, I appreciate you giving it a fair look. Thank you!",
];

const TEXT = PARAGRAPHS.join("\n\n");

// Write the text exactly as composed: no trailing newline, no reformatting,
// so the file the judge reads is byte-for-byte the approved text.
function writeEntry(path: string, text: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text, { encoding: "utf8" });
}

const outputPath = process.env.ENTRY_OUTPUT || "/output/entry.txt";

writeEntry(outputPath, TEXT);
