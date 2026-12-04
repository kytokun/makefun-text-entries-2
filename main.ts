import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Bounty: u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969
 * Wallet Horoscope, Next Week
 */
const entry: string = "Mercury turns retrograde, so your seed phrase is safe: you never wrote it down. Expect one win, then gas.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
