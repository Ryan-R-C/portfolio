import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { themeScript } from '@/lib/theme-script';

/** Runs the inline script against a fake browser and returns handles to drive it. */
function run({ system = 'light', saved = null as string | null, storageThrows = false, legacy = false, noMatchMedia = false } = {}) {
  let dark = system === 'dark';
  const listeners: Array<() => void> = [];
  const store: Record<string, string> = {};
  if (saved !== null) store.theme = saved;
  const classes = new Set<string>();
  const html = { dataset: {} as Record<string, string>, classList: { add: (c: string) => classes.add(c), remove: (c: string) => classes.delete(c), contains: (c: string) => classes.has(c) } };
  const mq = legacy
    ? { get matches() { return dark; }, addListener: (fn: () => void) => listeners.push(fn) } // Safari < 14
    : { get matches() { return dark; }, addEventListener: (_: string, fn: () => void) => listeners.push(fn) };
  const localStorage = {
    getItem: (k: string) => { if (storageThrows) throw new Error('blocked'); return k in store ? store[k] : null; },
    setItem: (k: string, v: string) => { store[k] = v; },
  };
  const window = noMatchMedia ? {} : { matchMedia: () => mq };
  vm.runInNewContext(themeScript, { document: { documentElement: html }, window, localStorage, setTimeout: () => 0 });
  return {
    theme: () => html.dataset.theme,
    js: () => classes.has('js'),
    setSystem(next: 'dark' | 'light') { dark = next === 'dark'; listeners.forEach((fn) => fn()); },
    save(v: string) { store.theme = v; },
  };
}

test('no saved choice: follows the system theme (dark)', () => {
  assert.equal(run({ system: 'dark' }).theme(), 'dark');
});

test('no saved choice: follows the system theme (light)', () => {
  assert.equal(run({ system: 'light' }).theme(), 'light');
});

test('a saved choice wins over the system theme', () => {
  assert.equal(run({ system: 'dark', saved: 'light' }).theme(), 'light');
  assert.equal(run({ system: 'light', saved: 'dark' }).theme(), 'dark');
});

test('an invalid saved value is ignored', () => {
  assert.equal(run({ system: 'dark', saved: 'blue' }).theme(), 'dark');
});

test('no saved choice: reacts when the system theme changes during the visit', () => {
  const page = run({ system: 'light' });
  page.setSystem('dark');
  assert.equal(page.theme(), 'dark');
  page.setSystem('light');
  assert.equal(page.theme(), 'light');
});

test('a saved choice is kept when the system theme changes', () => {
  const page = run({ system: 'light', saved: 'light' });
  page.setSystem('dark');
  assert.equal(page.theme(), 'light');
});

test('a choice saved during the visit stops the system from overriding it', () => {
  const page = run({ system: 'light' });
  page.save('light');
  page.setSystem('dark');
  assert.equal(page.theme(), 'light');
});

test('blocked storage still follows the system theme and flags JS', () => {
  const page = run({ system: 'dark', storageThrows: true });
  assert.equal(page.theme(), 'dark');
  assert.equal(page.js(), true);
});

test('old browsers with only addListener still follow system changes', () => {
  const page = run({ system: 'light', legacy: true });
  page.setSystem('dark');
  assert.equal(page.theme(), 'dark');
});

test('without matchMedia the page falls back to light without throwing', () => {
  const page = run({ system: 'dark', noMatchMedia: true });
  assert.equal(page.theme(), 'light');
  assert.equal(page.js(), true);
});
