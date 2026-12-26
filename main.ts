// One line, at most 200 characters: recipe for the perfect grilled cheese.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe =
  "Butter sourdough outside, mayo inside; layer sharp cheddar, Gruyere " +
  "and Parmesan, press in a cold pan on low 4 minutes a side, rest 60 " +
  "seconds so the cheese pulls instead of spilling.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
