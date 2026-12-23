// Scans the prerendered HTML in .next/server/app after `npm run build`, the
// automated form of the link sweep in CLAUDE.md › Fluxo de trabalho:
//   - each page: <html lang>, exactly one <h1>, alt on every <img>, the
//     "skip to content" link and its #conteudo target, a <title>, a canonical link,
//     a meta description, og:image and hreflang alternates for pt-BR, en and x-default,
//     an accessible name on every link and button, aria-labelledby ids that exist;
//   - across pages: every internal <a href> resolves to a built route or a file in
//     public/ (PDFs, images), and every #fragment points to an id on its target page.
// Usage:  node scripts/check-site.mjs [projectDir]   (exits 1 on any problem)
// Zero dependencies: a small tag/attribute scanner, not a DOM library.
import { readdirSync, existsSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const SKIP_ID = 'conteudo';
// Every page lists both languages and English as the default (generateMetadata › alternates).
const HREFLANGS = ['pt-BR', 'en', 'x-default'];

/** Removes content that isn't markup: scripts (RSC payload, JSON-LD), styles, comments. */
function stripNonMarkup(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script\b[\s\S]*?<\/script\s*>/gi, '')
    .replace(/<style\b[\s\S]*?<\/style\s*>/gi, '')
    .replace(/<template\b[\s\S]*?<\/template\s*>/gi, '');
}

function decodeEntities(value) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

/** Parses `a="1" b='2' c=3 d` into a Map (names lowercased, values entity-decoded). */
function parseAttrs(source) {
  const attrs = new Map();
  const re = /([^\s"'<>\/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  for (const m of source.matchAll(re)) {
    const value = m[2] ?? m[3] ?? m[4] ?? '';
    attrs.set(m[1].toLowerCase(), decodeEntities(value));
  }
  return attrs;
}

/** Start tags named `name` (case-insensitive), with their attributes; `>` inside quotes is fine. */
function tags(html, name) {
  const re = new RegExp(`<${name}(?=[\\s/>])((?:[^>"']|"[^"]*"|'[^']*')*)>`, 'gi');
  return [...html.matchAll(re)].map((m) => ({ raw: m[0], attrs: parseAttrs(m[1].replace(/\/$/, '')) }));
}

/** Elements `name` with their attributes and inner HTML (no nesting of the same tag, true for <a> and <button>). */
function elements(html, name) {
  const re = new RegExp(`<${name}(?=[\\s/>])((?:[^>"']|"[^"]*"|'[^']*')*)>([\\s\\S]*?)</${name}\\s*>`, 'gi');
  return [...html.matchAll(re)].map((m) => ({ attrs: parseAttrs(m[1]), inner: m[2] }));
}

/** True when the element has text, an aria-label/labelledby, or an image with alt text inside. */
function hasAccessibleName({ attrs, inner }) {
  if (attrs.get('aria-label')?.trim() || attrs.get('aria-labelledby')?.trim()) return true;
  const visible = inner.replace(/<svg\b[\s\S]*?<\/svg\s*>/gi, (svg) => (/aria-hidden=["']?true/i.test(svg) ? '' : svg.replace(/<(?!\/?title\b)[^>]*>/gi, '')));
  if (decodeEntities(visible.replace(/<[^>]*>/g, '')).trim()) return true;
  return tags(inner, 'img').some((img) => img.attrs.get('alt')?.trim());
}

/** Every id on the page. */
function idsOf(markup) {
  const ids = new Set();
  for (const m of markup.matchAll(/<[a-z][a-z0-9-]*((?:[^>"']|"[^"]*"|'[^']*')*)>/gi)) {
    const id = parseAttrs(m[1]).get('id');
    if (id) ids.add(id);
  }
  return ids;
}

function documentTitle(markup) {
  const head = markup.match(/<head\b[\s\S]*?<\/head\s*>/i)?.[0] ?? markup;
  const m = head.match(/<title\b[^>]*>([\s\S]*?)<\/title\s*>/i);
  return m ? decodeEntities(m[1]).trim() : null;
}

/** Problems with one page, each prefixed with its route. */
export function checkPage(html, route) {
  const markup = stripNonMarkup(html);
  const problems = [];
  const report = (msg) => problems.push(`${route}: ${msg}`);

  const htmlTag = tags(markup, 'html')[0];
  if (!htmlTag || !htmlTag.attrs.get('lang')?.trim()) report('<html> has no lang attribute');

  const h1s = tags(markup, 'h1').length;
  if (h1s !== 1) report(`expected exactly one <h1>, found ${h1s}`);

  for (const img of tags(markup, 'img')) {
    if (!img.attrs.has('alt')) report(`<img> without alt (src="${img.attrs.get('src') ?? '?'}")`);
  }

  for (const name of ['a', 'button']) {
    for (const el of elements(markup, name)) {
      if (!hasAccessibleName(el)) report(`<${name}> without an accessible name (${el.attrs.get('href') ?? el.attrs.get('class') ?? ''})`);
    }
  }

  const ids = idsOf(markup);
  for (const m of markup.matchAll(/aria-labelledby\s*=\s*["']([^"']*)["']/gi)) {
    for (const id of m[1].split(/\s+/).filter(Boolean)) {
      if (!ids.has(id)) report(`aria-labelledby="${m[1]}": no element with id="${id}"`);
    }
  }

  const anchors = tags(markup, 'a');
  if (!anchors.some((a) => a.attrs.get('href') === `#${SKIP_ID}`)) report(`no skip link (href="#${SKIP_ID}")`);
  if (!ids.has(SKIP_ID)) report(`no element with id="${SKIP_ID}" for the skip link`);

  if (!documentTitle(markup)) report('<title> is missing or empty');

  const canonical = tags(markup, 'link').some(
    (l) => (l.attrs.get('rel') ?? '').toLowerCase().split(/\s+/).includes('canonical') && l.attrs.get('href')?.trim(),
  );
  if (!canonical) report('no <link rel="canonical">');

  const metas = tags(markup, 'meta');
  const metaContent = (attr, name) => metas.find((m) => m.attrs.get(attr) === name)?.attrs.get('content')?.trim();
  if (!metaContent('name', 'description')) report('<meta name="description"> is missing or empty');
  if (!metaContent('property', 'og:image')) report('no <meta property="og:image">');

  const alternates = new Set(
    tags(markup, 'link')
      .filter((l) => (l.attrs.get('rel') ?? '').toLowerCase().split(/\s+/).includes('alternate') && l.attrs.get('href')?.trim())
      .map((l) => l.attrs.get('hreflang')),
  );
  for (const lang of HREFLANGS) if (!alternates.has(lang)) report(`no <link rel="alternate" hreflang="${lang}">`);

  return problems;
}

function normalizeRoute(path) {
  return path.length > 1 ? path.replace(/\/+$/, '') : path;
}

function safeDecode(s) {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}

/**
 * Per-page checks plus cross-page link checks. Only <a href> is followed: <link>
 * hrefs are icons and assets that Next serves from app/ (e.g. /icon.png), not public/.
 * `pages`: route → HTML. `publicFiles`: paths under public/, as "/file.pdf".
 */
export function checkSite({ pages, publicFiles }) {
  const problems = [];
  const idCache = new Map();
  const idsFor = (route) => {
    if (!idCache.has(route)) idCache.set(route, idsOf(stripNonMarkup(pages.get(route))));
    return idCache.get(route);
  };

  for (const [route, html] of pages) {
    problems.push(...checkPage(html, route));
    const report = (msg) => problems.push(`${route}: ${msg}`);
    const seen = new Set();

    for (const a of tags(stripNonMarkup(html), 'a')) {
      const href = a.attrs.get('href');
      if (href === undefined || seen.has(href)) continue;
      seen.add(href);

      // A bare "#" is the usual stand-in for an unfinished link; the site uses #top.
      if (href === '#') {
        report('placeholder link href="#"');
        continue;
      }
      if (href.startsWith('#')) {
        const id = safeDecode(href.slice(1));
        if (!idsFor(route).has(id)) report(`link to ${href}: no element with id="${id}" on this page`);
        continue;
      }
      if (!href.startsWith('/') || href.startsWith('//') || href.startsWith('/_next/')) continue;

      const hashAt = href.indexOf('#');
      const fragment = hashAt >= 0 ? href.slice(hashAt + 1) : '';
      const path = normalizeRoute(href.slice(0, hashAt >= 0 ? hashAt : undefined).split('?')[0] || '/');

      if (pages.has(path)) {
        if (fragment) {
          const id = safeDecode(fragment);
          if (!idsFor(path).has(id)) report(`link to ${href}: no element with id="${id}" on ${path}`);
        }
      } else if (!publicFiles.has(path) && !publicFiles.has(safeDecode(path))) {
        report(`link to ${href}: no built page or public/ file at ${path}`);
      }
    }
  }
  return problems;
}

/** Maps a path under .next/server/app to its route; null for Next internals (`_not-found`, `_*`). */
export function routeFromHtmlPath(relPath) {
  const parts = relPath.split(/[\\/]/);
  if (parts.some((p) => p.startsWith('_'))) return null;
  const route = '/' + parts.join('/').replace(/\.html$/, '');
  return route === '/index' ? '/' : route.replace(/\/index$/, '');
}

function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );
}

function main(root) {
  const appDir = join(root, '.next', 'server', 'app');
  const pages = new Map();
  for (const file of walk(appDir).filter((f) => f.endsWith('.html'))) {
    const route = routeFromHtmlPath(relative(appDir, file));
    if (route) pages.set(route, readFileSync(file, 'utf8'));
  }
  if (!pages.size) {
    console.error(`check-site: no prerendered pages found in ${appDir}. Run \`npm run build\` first (or the build layout changed).`);
    return 1;
  }
  const publicDir = join(root, 'public');
  const publicFiles = new Set(walk(publicDir).map((f) => '/' + relative(publicDir, f).split(sep).join('/')));

  const problems = checkSite({ pages, publicFiles });
  if (problems.length) {
    console.error(`check-site: ${problems.length} problem(s) in ${pages.size} page(s):`);
    for (const p of problems) console.error(`  - ${p}`);
    return 1;
  }
  console.log(`check-site: ${pages.size} pages OK (one h1, alt text, skip link, title, canonical, description, og:image, hreflang, accessible names; links and anchors resolve).`);
  return 0;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = main(process.argv[2] ?? process.cwd());
}
