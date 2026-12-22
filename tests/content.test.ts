import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { getDictionary } from '@/content';
import { projects } from '@/content/projects';
import blur from '@/content/blur.json';
import { locales } from '@/lib/i18n';
import type { ProjectImage } from '@/content/types';

const publicDir = join(process.cwd(), 'public');
const previews = blur as Record<string, string>;

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );
}

test('project slugs are unique and URL-safe', () => {
  const slugs = projects.map((p) => p.slug);
  assert.equal(new Set(slugs).size, slugs.length, `duplicate slug in ${slugs.join(', ')}`);
  for (const slug of slugs) assert.match(slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
});

test('every project has its texts in both languages', () => {
  for (const p of projects) {
    for (const locale of locales) {
      for (const field of ['title', 'type', 'summary'] as const) {
        assert.ok(p[field][locale].trim(), `${p.slug}: empty ${field}.${locale}`);
      }
      assert.ok(p.sections[locale].length > 0, `${p.slug}: no sections in ${locale}`);
      const ids = p.sections[locale].map((s) => s.id);
      assert.equal(new Set(ids).size, ids.length, `${p.slug}: duplicate section id in ${locale}`);
    }
  }
});

test('project images exist, have alt text in both languages and a blur preview', () => {
  for (const p of projects) {
    const images: ProjectImage[] = [...(p.coverImage ? [p.coverImage] : []), ...(p.gallery ?? [])];
    for (const img of images) {
      assert.ok(img.src.startsWith(`/projects/${p.slug}/`), `${p.slug}: ${img.src} is outside its folder`);
      assert.ok(existsSync(join(publicDir, img.src)), `${p.slug}: missing file public${img.src}`);
      assert.ok(previews[img.src], `${p.slug}: no blur preview for ${img.src} (run npm run blur)`);
      for (const locale of locales) assert.ok(img.alt[locale].trim(), `${p.slug}: empty alt.${locale} for ${img.src}`);
    }
  }
});

test('project links are https, except slots marked as still to confirm', () => {
  for (const p of projects) {
    for (const link of p.links) {
      if (link.href !== undefined) assert.match(link.href, /^https:\/\//, `${p.slug}: ${link.href}`);
    }
  }
});

test('content/blur.json matches the images in public/', () => {
  const images = walk(publicDir)
    .filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
    .map((f) => '/' + relative(publicDir, f).split(sep).join('/'));
  for (const src of images) assert.ok(previews[src], `no blur preview for ${src} (run npm run blur)`);
  for (const src of Object.keys(previews)) assert.ok(existsSync(join(publicDir, src)), `stale blur entry ${src}`);
});

test('both dictionaries list the same items and link to an existing resume', () => {
  const [pt, en] = [getDictionary('pt'), getDictionary('en')];
  assert.equal(pt.stats.length, en.stats.length, 'stats');
  assert.equal(pt.about.timeline.length, en.about.timeline.length, 'timeline');
  assert.equal(pt.about.paragraphs.length, en.about.paragraphs.length, 'about paragraphs');
  assert.equal(pt.featured.flow.length, en.featured.flow.length, 'featured flow');
  assert.equal(pt.featured.aiStep, en.featured.aiStep, 'featured aiStep');
  assert.equal(pt.stack.principal.length, en.stack.principal.length, 'principal stack');
  assert.equal(pt.stack.groups.length, en.stack.groups.length, 'stack groups');
  for (const t of [pt, en]) {
    assert.ok(t.featured.aiStep >= 0 && t.featured.aiStep < t.featured.flow.length, 'aiStep out of range');
    assert.match(t.resumeHref, /^\/[^/]+\.pdf$/);
    assert.ok(existsSync(join(publicDir, t.resumeHref)), `missing resume public${t.resumeHref}`);
  }
});
