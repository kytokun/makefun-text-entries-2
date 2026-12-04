import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Bounty: u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91
 * One-Star Review, by the Cat
 */
const entry: string = "One star. The chair is mine, the keyboard is warm, and the human keeps asking me to move. No tuna was provided.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
