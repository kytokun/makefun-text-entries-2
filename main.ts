import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Bounty: u-kiencx-seven-day-desk-break-plan-ca8b5309 — Seven-Day Desk-Break Plan
// Gate: /output/entry.txt, UTF-8, 1..1000 chars, not only whitespace.
const line: string =
  'Day 1 — Neck: ten slow shoulder rolls each way, then ear-to-shoulder holds of twenty seconds a side. No equipment.\n' +
  'Day 2 — Eyes: every twenty minutes, look at something twenty feet away for twenty seconds; finish with a minute of palms over closed eyes.\n' +
  'Day 3 — Posture: stand, lace fingers overhead, reach tall for five breaths; then pull the shoulder blades together for three seconds, twelve times.\n' +
  'Day 4 — Breathing: inhale four counts, hold four, exhale six; ten rounds, jaw loose, shoulders down.\n' +
  'Day 5 — Hips: step back into a low lunge, thirty seconds each side, twice; squeeze the glutes, not the lower back.\n' +
  'Day 6 — Wrists: palm-down then palm-up forearm stretch, thirty seconds each arm; shake the hands loose for a minute.\n' +
  'Day 7 — Circuit: one minute marching, one minute shoulder rolls, one minute slow squat hold, one minute eye palming, one minute breathing.';

const outDir: string = '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
