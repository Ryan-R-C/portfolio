// Generates tiny blurred previews for the images in /public, used by next/image
// as `placeholder="blur"` while the real image loads.
// Run after adding or replacing images:  npm run blur
import { readdir, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import sharp from 'sharp';

const root = join(process.cwd(), 'public');
const out = join(process.cwd(), 'content', 'blur.json');

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(entries.map((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)])));
  return files.flat();
}

const images = (await walk(root)).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).sort();
const map = {};
for (const file of images) {
  const buf = await sharp(file).resize(16).webp({ quality: 40 }).toBuffer();
  map['/' + relative(root, file).split(sep).join('/')] = `data:image/webp;base64,${buf.toString('base64')}`;
}
await writeFile(out, JSON.stringify(map, null, 2) + '\n');
console.log(`blur: ${images.length} previews → content/blur.json`);
