// Standup Alibi Sprint — variant A: the alarm clock goes on strike.
// Generates a one-line excuse for missing the morning standup and writes
// it to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

// The excuse itself — one sentence, one line, no trailing newline in the file.
const ALIBI =
  'My alarm clock filed a formal complaint about the 6 a.m. standup and went on strike, so I overslept in solidarity.';

const MAX_LEN = 180;

function fail(message: string): never {
  console.error(`gate failed: ${message}`);
  process.exit(1);
}

// Gate 1: must not be empty.
if (ALIBI.trim().length === 0) fail('empty line');
// Gate 2: exactly one line — no newline characters anywhere.
if (ALIBI.includes('\n') || ALIBI.includes('\r')) fail('must be a single line');
// Gate 3: character count within the 1–180 window.
if (ALIBI.length < 1 || ALIBI.length > MAX_LEN) {
  fail(`length ${ALIBI.length} outside 1–${MAX_LEN}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, ALIBI, 'utf8');

// Read it back and confirm the file holds exactly what we intended.
const written = readFileSync(target, 'utf8');
if (written !== ALIBI) fail('round-trip mismatch');
console.log(`wrote ${target} (${ALIBI.length} characters)`);
