// Standup Alibi Sprint — variant A: the alarm clock goes on strike.
// Generates a one-line excuse for missing the morning standup and writes
// it to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

// The excuse itself — one sentence, one line, no trailing newline in the file.
const ALIBI =
  'My alarm clock filed a formal complaint about the 6 a.m. standup and went on strike, so I overslept in solidarity.';

const MAX_LEN = 180;

// Each gate is a small predicate plus the message shown when it trips.
// Keeping them in a table makes the order of checks easy to read and to
// extend if the bounty ever tightens its rules.
const GATES: Array<{ name: string; ok: (line: string) => boolean; why: string }> = [
  { name: 'non-empty', ok: (l) => l.trim().length > 0, why: 'empty line' },
  {
    name: 'single-line',
    ok: (l) => !l.includes('\n') && !l.includes('\r'),
    why: 'must be a single line',
  },
  {
    name: 'length',
    ok: (l) => l.length >= 1 && l.length <= MAX_LEN,
    why: `length outside 1–${MAX_LEN}`,
  },
];

function fail(message: string): never {
  console.error(`gate failed: ${message}`);
  process.exit(1);
}

// Run every gate in table order; the first failure stops the run.
for (const gate of GATES) {
  if (!gate.ok(ALIBI)) fail(`${gate.name}: ${gate.why} (line is ${ALIBI.length} chars)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, ALIBI, 'utf8');

// Read it back and confirm the file holds exactly what we intended.
const written = readFileSync(target, 'utf8');
if (written !== ALIBI) fail('round-trip mismatch');
console.log(`wrote ${target} (${ALIBI.length} characters)`);
