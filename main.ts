// The 3-Minute Barista Cold Brew Concentrate Formula (make.fun entry).
// Writes one cold brew concentrate recipe, at most 180 characters, to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), no trailing
// newline, and echoes it to stdout. Node 22, no dependencies, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Ratio check: 100g coffee to 800g water is a 1:8 concentrate steep;
// diluted 1:2 it lands near a normal drinking strength. Coarse
// (sea-salt size) grounds and a 16h room-temperature steep extract
// sweetly without the harshness of a finer grind or longer steep.
// Pro secret: paper-strain and never squeeze the grounds, since
// pressing them forces out bitter, muddy fines and over-extracted tannins, clouding the cup.
const recipe: string =
  "Weigh 100g coarse coffee (sea-salt size) + 800g cold water (1:8) in a jar, stir till wet, cover, steep 16h at room temp. Paper-strain, never squeeze grounds. Dilute 1:2, over ice.";

// Gate checks, mirroring the competition gate (1-180 chars, one line).
const charCount: number = [...recipe].length;
if (charCount < 1 || charCount > 180) {
  throw new Error(`recipe must be 1-180 characters, got ${charCount}`);
}
if (recipe.includes("\n") || recipe.includes("\r") || recipe.trim().length === 0) {
  throw new Error("recipe must be a single non-empty line");
}
for (const required of ["100g", "800g", "coarse", "16h", "1:2"]) {
  if (!recipe.includes(required)) {
    throw new Error(`recipe is missing required detail: ${required}`);
  }
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), recipe, "utf8");
console.log(recipe);
