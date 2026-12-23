import { test } from 'node:test';
import assert from 'node:assert/strict';
import { projectBreadcrumbJsonLd } from '@/lib/json-ld';
import { projects } from '@/content/projects';
import { locales, projectHref, siteUrl } from '@/lib/i18n';

test('project pages describe their place in the site as a schema.org BreadcrumbList', () => {
  for (const locale of locales) {
    for (const p of projects) {
      const ld = projectBreadcrumbJsonLd(locale, p);
      assert.equal(ld['@context'], 'https://schema.org');
      assert.equal(ld['@type'], 'BreadcrumbList');
      assert.deepEqual(
        ld.itemListElement.map((i) => [i['@type'], i.position, i.name, i.item]),
        [
          ['ListItem', 1, 'Ryan Costa', `${siteUrl}/${locale}`],
          ['ListItem', 2, p.title[locale], `${siteUrl}${projectHref(locale, p.slug)}`],
        ],
        `${locale}/${p.slug}`,
      );
    }
  }
});
