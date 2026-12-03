import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const sentence = 'I haven\'t played the guitar in the corner for 6 years; selling it would mean admitting I never will.';

function outputDirectory(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  return configured !== undefined && configured.length > 0 ? configured : '/output';
}

function writeEntry(): void {
  const directory = outputDirectory();
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, 'entry.txt'), sentence, { encoding: 'utf8' });
}

writeEntry();
