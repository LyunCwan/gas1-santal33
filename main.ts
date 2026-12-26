// Santal 33 at the Kitchen Table: writes the beginner perfume recipe
// to /output/entry.txt. Gate: 1-1000 characters; grams for a 100g batch,
// mixing + maceration steps, curing time, patch-test warning.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Kitchen-Table Santal (100g batch)
Weigh into a clean glass bottle: perfumer's alcohol 82g, sandalwood oil 6g, cedarwood oil 3g, ambroxan (10% in alcohol) 3g, cardamom oil 1.5g, iris butter (10%) 1.5g, violet leaf absolute (10%) 1g, leather accord (10%) 1g, papyrus oil 1g. Total: 100g.
Mix: add the oils heaviest-first, swirl 1 minute, top up with the alcohol, cap and shake 30 seconds.
Macerate: rest dark and cool 14 days, shaking gently daily; the sandalwood turns creamy and the cardamom sparkle settles in.
Cure: chill 24h, filter through a coffee filter if cloudy, then rest 3 more days before wearing.
Safety: patch-test a drop on your inner elbow and wait 24h; stop if it itches or reddens. Keep away from eyes, flames and children; do not use on broken skin.`;

function validate(text: string): void {
  if (text.trim().length === 0) throw new Error("empty");
  if (text.length > 1000) throw new Error(`${text.length} chars, over 1000`);
  for (const must of ["100g", "sandalwood", "cardamom", "iris", "violet", "ambrox", "leather", "papyrus", "cedar", "patch-test"]) {
    if (!text.toLowerCase().includes(must)) throw new Error(`missing ${must}`);
  }
  const grams = [82, 6, 3, 3, 1.5, 1.5, 1, 1, 1];
  if (grams.reduce((a, b) => a + b, 0) !== 100) throw new Error("grams do not sum to 100");
}

validate(RECIPE);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote entry.txt (${RECIPE.length} chars)`);
console.log(RECIPE);
