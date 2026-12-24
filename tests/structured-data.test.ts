import { test } from 'node:test';
import assert from 'node:assert/strict';
import { jsonLd, personJsonLd, projectJsonLd } from '@/lib/json-ld';
import { getDictionary } from '@/content';
import { projects } from '@/content/projects';
import { htmlLang, locales, projectHref, siteUrl } from '@/lib/i18n';

test('personJsonLd adds the photo, the country and the core stack', () => {
  for (const locale of locales) {
    const p = personJsonLd(locale);
    assert.equal(p.image, `${siteUrl}/ryan-costa.png`);
    assert.deepEqual(p.address, { '@type': 'PostalAddress', addressCountry: 'BR' });
    assert.deepEqual(
      p.knowsAbout,
      getDictionary(locale).stack.principal.map((s) => s.name),
    );
  }
});

test('projectJsonLd describes each project in the page language', () => {
  for (const locale of locales) {
    for (const project of projects) {
      const d = projectJsonLd(locale, project);
      const github = project.links.find((l) => l.kind === 'github' && l.href);
      assert.equal(d['@context'], 'https://schema.org');
      assert.equal(d['@type'], github ? 'SoftwareSourceCode' : 'CreativeWork', project.slug);
      assert.equal(d.name, project.title[locale]);
      assert.equal(d.description, project.summary[locale]);
      assert.equal(d.url, `${siteUrl}${projectHref(locale, project.slug)}`);
      assert.equal(d.inLanguage, htmlLang[locale]);
      assert.deepEqual(d.author, { '@type': 'Person', name: 'Ryan Costa', url: `${siteUrl}/${locale}` });
      assert.equal(d.codeRepository, github?.href, project.slug);
      assert.equal(d.image, project.coverImage ? `${siteUrl}${project.coverImage.src}` : undefined, project.slug);
      assert.deepEqual(JSON.parse(jsonLd(d)), JSON.parse(JSON.stringify(d)));
    }
  }
});

test('meta descriptions fit in a search result (at most 160 characters)', () => {
  for (const locale of locales) {
    const home = getDictionary(locale).meta.description;
    assert.ok(home.length <= 160, `${locale} home: ${home.length}`);
    for (const p of projects) assert.ok(p.summary[locale].length <= 160, `${locale} ${p.slug}: ${p.summary[locale].length}`);
  }
});

test('the home meta description says what the hero says about the team', () => {
  assert.match(getDictionary('pt').meta.description, /time de sete pessoas/);
  assert.match(getDictionary('en').meta.description, /team of seven/);
});
