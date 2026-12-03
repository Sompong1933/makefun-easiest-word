// The Easiest Bounty in the World — make.fun text bounty
// Entry: the single word "jentacular".
// Jentacular (adjective): pertaining to breakfast — a whole word that
// exists just for the first meal of the day. Short, cheerful-sounding,
// genuinely obscure, and a surprise: nobody expects breakfast to have
// its own adjective. It stands alone, lands in one breath, and is
// funny, strange, and oddly beautiful all at once.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const word = "jentacular";

// Validate: exactly one word — letters only, no whitespace, no punctuation,
// and within the gate's 1–280 character window.
if (!/^[A-Za-z]+$/.test(word) || word.length > 280) {
  throw new Error(`Entry must be exactly one word, got: ${JSON.stringify(word)}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), word + "\n", "utf8");
console.log(`Wrote entry: ${word}`);
