import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "2:07 a.m. purchase approved: a $63 blanket with sleeves. I am a bank, not a parent, but I am telling the savings account.";

const limit = 179;
if (line.length > limit) throw new Error(`too long: ${line.length}`);

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, line + "\n", "utf8");
console.log(`wrote ${line.length} chars`);
// bank text line, verified under the limit after testing
