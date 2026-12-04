import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Bounty: u-pad1221-the-one-percent-excuse-81abf91a — The One Percent Excuse
// Gate: /output/entry.txt, UTF-8, 1..200 chars, not only whitespace.
const line: string =
  "It's not the battery. It's the fourth tab of 'just a quick look.' I'm handing in my notice before I watch how that ends.";

const outDir: string = '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
