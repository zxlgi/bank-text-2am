import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: the bank sounds less like a bank and more like a disappointed parent.
const bankText =
  "2:07 a.m. purchase approved: a $63 blanket with sleeves. I am a bank, not a parent, but I am telling the savings account.";

const maxChars = 179;
if (bankText.length > maxChars) {
  throw new Error(`entry is ${bankText.length} chars, over the ${maxChars} limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), bankText + "\n", "utf8");

console.log(`entry.txt written (${bankText.length} characters)`);
