import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Bounty: u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707
// Gate: /output/entry.txt, UTF-8, 1..280 chars, one line, not only whitespace.
const line: string =
  'I typed out a real answer, then remembered vulnerability is a subscription I cancelled.';

const outDir: string = '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
