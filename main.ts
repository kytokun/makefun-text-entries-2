import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Bounty: u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da
 * The Comb Pitch
 */
const entry: string = "Sir, that head is the cleanest surface in the building - the comb is for the three hairs holding the whole operation together. Two dollars, and it doubles as a back scratcher.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
