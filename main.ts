import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Bounty: u-pad1221-the-easiest-bounty-in-the-world-e131fe1b
 * Enough
 */
const entry: string = "Enough";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
