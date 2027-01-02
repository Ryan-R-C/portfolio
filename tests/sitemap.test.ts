import { test } from 'node:test';
import assert from 'node:assert/strict';
import sitemap from '@/app/sitemap';
import robots from '@/app/robots';
import { projects } from '@/content/projects';
import { locales, projectHref, siteUrl } from '@/lib/i18n';

// Guards app/sitemap.ts and app/robots.ts: every page in both languages, hreflang
// alternates that agree between the PT and EN entries, and robots pointing to the sitemap.
const entries = sitemap();
const urls = entries.map((e) => e.url);

test('sitemap has the two home pages plus every project in both languages, no duplicates', () => {
  assert.equal(entries.length, 2 + 2 * projects.length);
  assert.equal(new Set(urls).size, urls.length, 'duplicate URLs in the sitemap');
});

test('sitemap lists both home pages and every project at its localized URL', () => {
  for (const locale of locales) assert.ok(urls.includes(`${siteUrl}/${locale}`), `home /${locale} missing`);
  for (const p of projects) {
    for (const locale of locales) {
      const url = `${siteUrl}${projectHref(locale, p.slug)}`;
      assert.ok(urls.includes(url), `${p.slug} (${locale}) missing: ${url}`);
    }
  }
});

test('every entry has reciprocal hreflang alternates with x-default → en', () => {
  const byAlternates = new Map<string, string[]>();
  for (const e of entries) {
    assert.ok(e.url.startsWith(`${siteUrl}/`), `${e.url} is not under ${siteUrl}/`);
    const languages = (e.alternates?.languages ?? {}) as Record<string, string>;
    assert.deepEqual(Object.keys(languages).sort(), ['en', 'pt-BR', 'x-default'], `alternates of ${e.url}`);
    assert.equal(languages['x-default'], languages.en, `x-default of ${e.url} is not the en URL`);
    assert.ok(Object.values(languages).includes(e.url), `${e.url} is not among its own alternates`);
    const key = JSON.stringify([languages['pt-BR'], languages.en]);
    byAlternates.set(key, [...(byAlternates.get(key) ?? []), e.url]);
  }
  // Reciprocal: each alternate set is shared by exactly its PT and EN entries.
  assert.equal(byAlternates.size, 1 + projects.length);
  for (const [key, group] of byAlternates) {
    const [pt, en] = JSON.parse(key) as [string, string];
    assert.deepEqual(group.sort(), [en, pt].sort(), `entries sharing alternates ${key}`);
  }
});

test('robots allows everything and points to the sitemap', () => {
  const r = robots();
  const rules = Array.isArray(r.rules) ? r.rules : [r.rules];
  assert.ok(
    rules.some((rule) => rule.userAgent === '*' && (rule.allow === '/' || (Array.isArray(rule.allow) && rule.allow.includes('/')))),
    'no rule allows / for *',
  );
  assert.equal(r.sitemap, `${siteUrl}/sitemap.xml`);
});
