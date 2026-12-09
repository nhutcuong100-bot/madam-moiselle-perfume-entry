// Madam Moiselle DIY perfume recipe entry.
// Writes one short "inspired by" recipe (max 280 chars) to /output/entry.txt.
// The text is a fixed, hand-written recipe: ingredients with drop counts for
// all three scent layers (top / heart / base), a maceration step, and safety
// notes. No network, no external files, no randomness.
//
// Drop math: 62 drops at ~20 drops/ml is ~3.1 ml of oils against 12 ml of
// perfumer alcohol, i.e. a 15 ml bottle at roughly 20% fragrance load.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Madam Moiselle 15ml: 12ml perfumer alcohol + oils: top orange 8, mandarin 6, bergamot 6, orange blossom 4; heart Turkish rose 6, jasmine 6, ylang 4, mimosa 4; base patchouli 4, white musk 4, vanilla 4, vetiver 2, tonka 2, opoponax 2. Macerate 4wk. Patch-test 24h; never undiluted.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry length ${chars} chars, outside the 1-280 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
