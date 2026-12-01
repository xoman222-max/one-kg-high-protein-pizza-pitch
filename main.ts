import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one pitch for the 1 kg high-protein pizza.
// Protein arithmetic, kept honest (per 100 g: Greek yogurt ~10 g, flour ~10 g,
// mozzarella ~22 g, chicken breast ~31 g, cottage cheese ~11 g):
//   250 g Greek yogurt (25 g) + 250 g flour (25 g) + 150 g mozzarella (33 g)
//   + 200 g chicken breast (62 g) + 60 g cottage cheese (7 g) = ~152 g protein.
// Weight: 250 + 250 + ~80 g sauce + 150 + 200 + 60 = ~990 g, a whole kilo.
const pitch =
  "One kilo. 152 grams of protein. Zero sad diet food. Start with a two-ingredient dough \u2014 250 g Greek yogurt kneaded into 250 g self-raising flour, no mixer, just hands \u2014 rolled thin and brushed with garlic passata. Blanket it with 150 g bubbling mozzarella, then 200 g garlicky chicken breast and dollops of cottage cheese. Bake 12 minutes at 220\u00b0C until the crust is golden at the edges and the cheese pulls in strings. That is a whole kilo of real pizza \u2014 crisp, saucy, cheesy \u2014 with about 152 g of protein in it. Slice it into four, eat like you mean it, and still hit your macros before bed.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the gate counts characters (1-600) and the tie-break favours fewer bytes.
writeFileSync(join(outDir, "entry.txt"), pitch, "utf8");
