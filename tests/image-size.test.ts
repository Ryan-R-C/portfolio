import { test } from 'node:test';
import assert from 'node:assert/strict';
import { imageSize } from '@/lib/image-size';
import { projects } from '@/content/projects';

test('imageSize reads the real dimensions of a PNG in public/', () => {
  assert.deepEqual(imageSize('/ryan-costa.png'), { width: 434, height: 542 });
  assert.deepEqual(imageSize('/projects/evoikio/cover.png'), { width: 1600, height: 1000 });
});

test('imageSize fails loudly for a file that is not a PNG or does not exist', () => {
  assert.throws(() => imageSize('/Ryan-Costa-Curriculo.pdf'), /not a PNG/);
  assert.throws(() => imageSize('/projects/nao-existe.png'), /ENOENT/);
});

test('every gallery image has readable dimensions, at most 1600 px wide', () => {
  for (const p of projects) {
    for (const g of p.gallery ?? []) {
      const { width, height } = imageSize(g.src);
      assert.ok(width > 0 && height > 0, g.src);
      assert.ok(width <= 1600, `${g.src} is ${width} px wide (CLAUDE.md: at most 1600 px)`);
    }
  }
});
