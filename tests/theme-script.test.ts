import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { themeColors, themeScript } from '@/lib/theme-script';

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
  // The two <meta name="theme-color"> tags Next renders (one per media query).
  const metas = [{ content: themeColors.light }, { content: themeColors.dark }];
  const observers: Array<() => void> = [];
  const MutationObserver = function (fn: () => void) { return { observe: () => observers.push(fn) }; };
  const document = { documentElement: html, querySelectorAll: () => metas };
  vm.runInNewContext(themeScript, { document, window, localStorage, setTimeout: () => 0, MutationObserver });
  return {
    theme: () => html.dataset.theme,
    barColors: () => metas.map((m) => m.content),
    /** What ThemeToggle does: sets data-theme directly (the observer then fires). */
    toggleTo(t: 'light' | 'dark') { html.dataset.theme = t; observers.forEach((fn) => fn()); },
    js: () => classes.has('js'),
    // A real MutationObserver fires after any data-theme change, the script's own included.
    setSystem(next: 'dark' | 'light') { dark = next === 'dark'; listeners.forEach((fn) => fn()); observers.forEach((fn) => fn()); },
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

test('the browser bar color matches the theme on first paint, not only the system', () => {
  assert.deepEqual(run({ system: 'light', saved: 'dark' }).barColors(), [themeColors.dark, themeColors.dark]);
  assert.deepEqual(run({ system: 'dark', saved: 'light' }).barColors(), [themeColors.light, themeColors.light]);
  assert.deepEqual(run({ system: 'dark' }).barColors(), [themeColors.dark, themeColors.dark]);
});

test('the browser bar color follows the toggle and live system changes', () => {
  const page = run({ system: 'light' });
  page.toggleTo('dark');
  assert.deepEqual(page.barColors(), [themeColors.dark, themeColors.dark]);
  const live = run({ system: 'light' });
  live.setSystem('dark');
  assert.deepEqual(live.barColors(), [themeColors.dark, themeColors.dark]);
});
