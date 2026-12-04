import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Bounty: u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac — Sorry About the API Bill
// Gate: /output/entry.txt, UTF-8, 1..140 chars, at most 20 words, not only whitespace.
const line: string =
  'Month\'s budget gone. Silver lining: the codebase is beautifully refactored, obsessively tested, and completely undocumented.';

const outDir: string = '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
