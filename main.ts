import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = [
  "Inspired-by Libre kitchen perfume (original blend, not proprietary) — 30g",
  "Weigh oils/absolutes on a 0.01g scale into a clean bottle (tare first).",
  "TOP: mandarin oil 0.80g, blackcurrant bud absolute 0.20g, petitgrain oil 0.60g, lavender oil 0.50g.",
  "HEART: lavender oil 0.70g, orange blossom absolute 1.00g, jasmine absolute 0.60g.",
  "BASE: musk 0.50g, vanilla 0.50g, cedar 0.40g, ambergris (ambroxan 10%) 0.20g.",
  "Perfumer's alcohol 24.00g; total 30.00g (20% fragrance).",
  "Mix base, then heart, then top; add alcohol, cap, shake 1 minute. Macerate 14 days cool and dark, shaking daily week 1; rest 7 more if sharp.",
  "Patch test: dab inside elbow, wait 24 hours; don't use if red, itchy or burning.",
].join("\n");

// Gate guard: entry.txt must be UTF-8, 1-800 chars, not only whitespace,
// and keep every required note, gram amounts and the patch-test note.
const charCount = [...recipe].length;
if (charCount < 1 || charCount > 800) {
  throw new Error(`entry must be 1-800 characters, got ${charCount}`);
}
if (recipe.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
const required = [
  "lavender", "mandarin", "blackcurrant", "petitgrain", "orange blossom",
  "jasmine", "musk", "vanilla", "cedar", "ambergris", "patch test",
  "inspired-by", "macerate",
];
for (const keyword of required) {
  if (!recipe.toLowerCase().includes(keyword)) {
    throw new Error(`entry is missing required keyword: ${keyword}`);
  }
}
if (!/\d+\.\d+g/.test(recipe)) {
  throw new Error("entry must give ingredient amounts in grams");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), recipe, "utf8");
console.log(recipe);
