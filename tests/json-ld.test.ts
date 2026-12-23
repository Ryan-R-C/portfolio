import { test } from 'node:test';
import assert from 'node:assert/strict';
import { jsonLd, personJsonLd } from '@/lib/json-ld';
import { contact, getDictionary } from '@/content';
import { locales, siteUrl } from '@/lib/i18n';

const hostile = {
  name: '</script><script>alert(1)</script>',
  note: '<!-- comment --> & more',
  nested: { list: ['a > b', 'x\u2028y\u2029z'] },
};

test('jsonLd leaves no markup characters that could end the script element', () => {
  const out = jsonLd(hostile);
  assert.ok(!out.includes('<'), out);
  assert.ok(!out.includes('>'), out);
  assert.ok(!out.includes('&'), out);
  assert.ok(!/<\/script/i.test(out));
  assert.ok(!out.includes('<!--'));
  assert.ok(out.includes('\\u003c/script\\u003e'));
});

test('jsonLd escapes the JavaScript line separators', () => {
  const out = jsonLd(hostile);
  assert.ok(!out.includes('\u2028'));
  assert.ok(!out.includes('\u2029'));
  assert.ok(out.includes('\\u2028'));
  assert.ok(out.includes('\\u2029'));
});

test('jsonLd output parses back to the same value', () => {
  assert.deepEqual(JSON.parse(jsonLd(hostile)), hostile);
  assert.equal(jsonLd({ a: 1 }), JSON.stringify({ a: 1 }));
});

test('personJsonLd describes the site owner per locale', () => {
  for (const locale of locales) {
    const p = personJsonLd(locale);
    assert.equal(p['@context'], 'https://schema.org');
    assert.equal(p['@type'], 'Person');
    assert.equal(p.name, 'Ryan Costa');
    assert.equal(p.url, `${siteUrl}/${locale}`);
    assert.equal(p.jobTitle, getDictionary(locale).meta.personTitle);
    assert.equal(p.email, `mailto:${contact.email}`);
    assert.deepEqual(p.sameAs, [contact.linkedin, contact.github]);
    assert.deepEqual(JSON.parse(jsonLd(p)), p);
  }
});
