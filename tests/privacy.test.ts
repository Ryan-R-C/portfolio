import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { findPhoneNumbers } from './phone';

// Fixtures are assembled at runtime so this file never holds a phone-shaped string itself.
const ddd = '11';
const local = ['9', '1234', '5678'];

test('phone finder: common Brazilian formats are caught', () => {
  const samples = [
    `(${ddd}) ${local[0]}${local[1]}-${local[2]}`,
    `+55 ${ddd} ${local.join(' ')}`,
    `+55${ddd}${local.join('')}`,
    `${ddd}${local.join('')}`,
    `${ddd} ${local[0]}${local[1]}-${local[2]}`,
    `(${ddd}) 3${local[1].slice(1)}-${local[2]}`, // landline: starts with 2 to 5
    `wa.me/55${ddd}${local.join('')}`,
  ];
  for (const s of samples) assert.equal(findPhoneNumbers(`call ${s} today`).length, 1, s);
});

test('phone finder: ordinary numbers in the site are not phones', () => {
  const benign = [
    '1600 × 1000',
    '9.472 px em 390 × 844',
    'ago 2025 – atual; 2022–2027',
    'version 15.5.29',
    'sha 1add118a8688d67d785780a82ff3804bc48600a9',
    '5+ anos · 7 pessoas · +50%',
    'deviceSizes: [390, 640, 768, 1024, 1280, 1600]',
  ];
  for (const s of benign) assert.deepEqual(findPhoneNumbers(s), [], s);
});

const skipDirs = new Set(['node_modules', '.next', '.git', 'public']);
const textExt = /\.(ts|tsx|mjs|js|json|md|css|yml|yaml|py|txt)$/;

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (e.isDirectory()) return skipDirs.has(e.name) ? [] : walk(join(dir, e.name));
    return textExt.test(e.name) && e.name !== 'package-lock.json' ? [join(dir, e.name)] : [];
  });
}

test('no phone number in the repository text (CLAUDE.md: never write the phone)', () => {
  const root = process.cwd();
  const hits = walk(root).flatMap((file) =>
    findPhoneNumbers(readFileSync(file, 'utf8')).map((n) => `${relative(root, file)}: ${n.slice(0, 4)}…`),
  );
  assert.deepEqual(hits, []);
});
