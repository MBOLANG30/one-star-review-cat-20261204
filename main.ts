import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One-star review, written by the house cat, of its owner's work-from-home
// setup. Winner of an 8-candidate head-to-head judged on the competition's
// own criteria: clear feline grievance, a real comic idea, feline voice,
// concrete home-office detail, and a closing line that lands.
const REVIEW =
  "One star. He bought a fancy chair and still sits in MY spot. I supervise from the printer now. It jams. So do I.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: /output/entry.txt must be UTF-8 text of 1 to 130 characters,
// not only white space. Fail loudly here instead of shipping an invalid entry.
if (REVIEW.length < 1 || REVIEW.length > 130) {
  throw new Error(`review must be 1-130 characters, got ${REVIEW.length}`);
}
if (REVIEW.trim().length === 0) {
  throw new Error('review must not be only whitespace');
}
if (/[\r\n]/.test(REVIEW)) {
  throw new Error('review must be a single line: no carriage returns or newlines');
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), REVIEW, 'utf8');
