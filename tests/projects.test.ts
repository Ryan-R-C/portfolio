import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cardProjects, getProject, nextProject, projects, stackOf } from '@/content/projects';
import { locales } from '@/lib/i18n';

test('exactly one featured case study, listed first; the cards are all the others', () => {
  const featured = projects.filter((p) => p.featured);
  assert.equal(featured.length, 1, `featured: ${featured.map((p) => p.slug).join(', ')}`);
  assert.equal(projects[0], featured[0], 'the featured case study comes first');
  assert.deepEqual(cardProjects, projects.slice(1));
});

test('getProject finds every project by slug and nothing else', () => {
  for (const p of projects) assert.equal(getProject(p.slug), p);
  assert.equal(getProject('nao-existe'), undefined);
  assert.equal(getProject(''), undefined);
});

test('"next project" follows the display order and wraps around', () => {
  projects.forEach((p, i) => assert.equal(nextProject(p.slug), projects[(i + 1) % projects.length], p.slug));

  const seen: string[] = [];
  let slug = projects[0].slug;
  for (let i = 0; i < projects.length; i++) {
    slug = nextProject(slug).slug;
    seen.push(slug);
  }
  assert.equal(slug, projects[0].slug, 'back to the first after a full round');
  assert.deepEqual([...seen].sort(), projects.map((p) => p.slug).sort());
  for (const p of projects) assert.notEqual(nextProject(p.slug), p, `${p.slug} links to itself`);
});

test('stackOf returns plain strings in each language with no empty items', () => {
  for (const p of projects) {
    for (const locale of locales) {
      const stack = stackOf(p, locale);
      assert.equal(stack.length, p.stack.length, p.slug);
      for (const item of stack) assert.ok(typeof item === 'string' && item.trim(), `${p.slug}: empty stack item in ${locale}`);
      assert.equal(new Set(stack).size, stack.length, `${p.slug}: repeated stack item in ${locale}`);
    }
  }
});
