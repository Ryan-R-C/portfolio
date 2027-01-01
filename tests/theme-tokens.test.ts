import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { themeColors } from '@/lib/theme-script';

// Guards the color tokens in app/globals.css: the two ways of reaching the dark
// theme must agree, the browser bar must match the page, and text stays readable.
const css = readFileSync(new URL('../app/globals.css', import.meta.url), 'utf8');

/** 6-digit hex custom properties of the block that opens with `selector {`. */
function tokens(selector: string, from = 0): Record<string, string> {
  const start = css.indexOf(`${selector} {`, from);
  assert.ok(start >= 0, `block "${selector} {" not found in app/globals.css`);
  const body = css.slice(start, css.indexOf('}', start));
  const out: Record<string, string> = {};
  for (const m of body.matchAll(/(--[\w-]+)\s*:\s*(#[0-9a-fA-F]{6})\s*;/g)) out[m[1]] = m[2].toLowerCase();
  assert.ok(Object.keys(out).length > 0, `no hex tokens in "${selector} {"`);
  return out;
}

const light = tokens(':root');
const dark = tokens(":root[data-theme='dark']");
const media = css.indexOf('@media (prefers-color-scheme: dark)');
assert.ok(media >= 0, '@media (prefers-color-scheme: dark) not found');
const darkFallback = tokens(":root:not([data-theme='light'])", media);

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// [foreground, background] pairs that real text on the site uses.
const textPairs: Array<[string, string]> = [
  ...['--text', '--text-2', '--muted', '--accent'].flatMap((fg) => [[fg, '--bg'], [fg, '--surface']] as Array<[string, string]>),
  ['--text', '--surface-muted'],
  ['--text-2', '--surface-muted'],
  ['--on-accent', '--accent'],
  ['--on-accent', '--accent-h'],
];

test('the system dark fallback has the same color tokens as the chosen dark theme', () => {
  assert.deepEqual(darkFallback, dark);
});

test('the browser bar colors equal the page background of each theme', () => {
  assert.equal(themeColors.light.toLowerCase(), light['--bg']);
  assert.equal(themeColors.dark.toLowerCase(), dark['--bg']);
});

for (const [name, theme] of [['light', light], ['dark', dark]] as const) {
  test(`text contrast is at least 4.5:1 (WCAG AA) in the ${name} theme`, () => {
    const failures: string[] = [];
    for (const [fg, bg] of textPairs) {
      assert.ok(theme[fg] && theme[bg], `${name}: missing ${fg} or ${bg}`);
      const ratio = contrast(theme[fg], theme[bg]);
      if (ratio < 4.5) failures.push(`${fg} ${theme[fg]} on ${bg} ${theme[bg]}: ${ratio.toFixed(2)}:1`);
    }
    assert.deepEqual(failures, [], `${name} theme below 4.5:1 — ${failures.join('; ')}`);
  });
}
