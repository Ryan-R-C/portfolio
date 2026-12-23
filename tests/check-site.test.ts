import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkPage, checkSite, routeFromHtmlPath } from '../scripts/check-site.mjs';

/** A page shaped like the site's prerendered HTML; `body` goes inside <main>. */
function page({
  lang = 'pt-BR',
  title = 'Ryan Costa — Engenheiro de IA',
  head = [
    '<meta name="description" content="Engenheiro de IA Full Stack Sênior."/>',
    '<link rel="canonical" href="https://ryancosta.vercel.app/pt"/>',
    '<link rel="alternate" hrefLang="pt-BR" href="https://ryancosta.vercel.app/pt"/>',
    '<link rel="alternate" hrefLang="en" href="https://ryancosta.vercel.app/en"/>',
    '<link rel="alternate" hrefLang="x-default" href="https://ryancosta.vercel.app/en"/>',
    '<meta property="og:image" content="https://ryancosta.vercel.app/pt/opengraph-image/og"/>',
  ].join(''),
  skip = '<a href="#conteudo" class="skip">Pular para o conteúdo</a>',
  mainAttrs = 'id="conteudo" tabindex="-1"',
  body = '<h1 id="hero-name" class="display">Ryan Costa</h1>',
} = {}) {
  return `<!DOCTYPE html><html lang="${lang}" class="a b"><head><meta charSet="utf-8"/><title>${title}</title>${head}<style>h1{color:red}</style></head><body><div id="top"></div>${skip}<main ${mainAttrs}>${body}</main><script>self.__next_f.push([1,"<h1>not markup</h1>"])</script></body></html>`;
}

const site = (pages: Record<string, string>, publicFiles: string[] = []) =>
  checkSite({ pages: new Map(Object.entries(pages)), publicFiles: new Set(publicFiles) });

test('a well-formed page has no problems', () => {
  assert.deepEqual(checkPage(page(), '/pt'), []);
});

test('scripts and inline styles are not parsed as markup', () => {
  // The fixture's RSC payload holds "<h1>"; it must not count as a second heading.
  assert.deepEqual(checkPage(page(), '/pt'), []);
});

test('attributes in any order and quote style are understood', () => {
  const html = page({
    body: `<h1 class='x'>Ryan</h1><img src="/a.png" alt=""/><img alt='Foto' src='/b.png'><img decoding="async" alt data-x="a>b"/>`,
  });
  assert.deepEqual(checkPage(html, '/pt'), []);
});

test('missing or empty lang on <html> is reported', () => {
  const problems = checkPage(page({ lang: '' }), '/pt');
  assert.equal(problems.length, 1);
  assert.match(problems[0], /^\/pt: .*lang/);
  assert.match(checkPage(page().replace(' lang="pt-BR"', ''), '/pt')[0], /lang/);
});

test('exactly one <h1> is required', () => {
  const two = checkPage(page({ body: '<h1>Ryan</h1><section><h1>Outro</h1></section>' }), '/pt');
  assert.equal(two.length, 1);
  assert.match(two[0], /h1.*found 2/);
  const zero = checkPage(page({ body: '<h2>Sem título</h2>' }), '/pt');
  assert.equal(zero.length, 1);
  assert.match(zero[0], /h1.*found 0/);
});

test('every <img> needs an alt attribute (alt="" is fine for decorative images)', () => {
  const problems = checkPage(page({ body: '<h1>Ryan</h1><img src="/ok.png" alt=""/><img src="/projects/evoikio/cover.png" width="10"/>' }), '/pt');
  assert.equal(problems.length, 1);
  assert.match(problems[0], /alt/);
  assert.match(problems[0], /\/projects\/evoikio\/cover\.png/);
});

test('the skip link and its #conteudo target must both exist', () => {
  const noTarget = checkPage(page({ mainAttrs: 'tabindex="-1"' }), '/pt');
  assert.equal(noTarget.length, 1);
  assert.match(noTarget[0], /conteudo/);
  const noLink = checkPage(page({ skip: '' }), '/pt');
  assert.equal(noLink.length, 1);
  assert.match(noLink[0], /skip link/i);
});

test('<title> must be non-empty and a canonical link must exist', () => {
  assert.match(checkPage(page({ title: '  ' }), '/pt')[0], /title/);
  assert.match(checkPage(page({ head: '' }), '/pt')[0], /canonical/);
});

test('an SVG <title> in the body does not stand in for the document title', () => {
  const html = page({ title: '', body: '<h1>Ryan</h1><svg><title>Ícone</title></svg>' });
  assert.match(checkPage(html, '/pt')[0], /title/);
});

test('internal links must resolve to a built route or a public file', () => {
  const home = page({ body: '<h1>Ryan</h1><a href="/pt/projetos/evoikio">Evóikio</a><a href="/pt/projetos/nao-existe">?</a>' });
  const problems = site({ '/pt': home, '/pt/projetos/evoikio': page() });
  assert.equal(problems.length, 1);
  assert.match(problems[0], /^\/pt: .*\/pt\/projetos\/nao-existe/);
});

test('a link to a missing PDF is reported, an existing public file passes', () => {
  const home = page({
    body: '<h1>Ryan</h1><a href="/Ryan-Costa-Curriculo.pdf" download="">CV</a><a href="/Ryan-Costa-Resume.pdf">Resume</a><a href="/projects/evoikio/componentes.png">tela</a>',
  });
  const problems = site({ '/pt': home }, ['/Ryan-Costa-Curriculo.pdf', '/projects/evoikio/componentes.png']);
  assert.equal(problems.length, 1);
  assert.match(problems[0], /Ryan-Costa-Resume\.pdf/);
});

test('external links, mailto, protocol-relative, /_next/ assets and query strings are handled', () => {
  const home = page({
    body: '<h1>Ryan</h1><a href="https://github.com/x">gh</a><a href="mailto:a@b.c">mail</a><a href="//cdn.example.com/x">cdn</a><a href="/_next/static/x.js">js</a><a href="/pt?utm=a&amp;b=c">self</a><a href="/pt/">slash</a>',
  });
  assert.deepEqual(site({ '/pt': home }), []);
});

test('a fragment on another page must point to an id that exists there', () => {
  const project = page({ body: '<h1>Evóikio</h1><a href="/pt#projetos">voltar</a><a href="/pt#contato">contato</a>' });
  const home = page({ body: '<h1>Ryan</h1><div id="projetos"></div>' });
  const problems = site({ '/pt': home, '/pt/projetos/evoikio': project });
  assert.equal(problems.length, 1);
  assert.match(problems[0], /^\/pt\/projetos\/evoikio: .*\/pt#contato/);
});

test('same-page fragments resolve against the page itself', () => {
  const ok = page({ body: '<h1>Ryan</h1><nav><a href="#contexto">01</a></nav><article id="contexto"></article><footer><a href="#top">topo</a></footer>' });
  assert.deepEqual(site({ '/pt': ok }), []);
  const broken = page({ body: '<h1>Ryan</h1><a href="#decisoes">02</a>' });
  const problems = site({ '/pt': broken });
  assert.equal(problems.length, 1);
  assert.match(problems[0], /#decisoes/);
});

test('a bare href="#" is reported as a placeholder link', () => {
  const problems = site({ '/pt': page({ body: '<h1>Ryan</h1><a href="#">em breve</a>' }) });
  assert.equal(problems.length, 1);
  assert.match(problems[0], /href="#"/);
});

test('checkSite also runs the per-page checks', () => {
  const problems = site({ '/pt': page({ body: '<p>sem h1</p>' }) });
  assert.equal(problems.length, 1);
  assert.match(problems[0], /h1/);
});

test('prerendered file paths map to routes', () => {
  assert.equal(routeFromHtmlPath('pt.html'), '/pt');
  assert.equal(routeFromHtmlPath('pt/projetos/evoikio.html'), '/pt/projetos/evoikio');
  assert.equal(routeFromHtmlPath('index.html'), '/');
  assert.equal(routeFromHtmlPath('_not-found.html'), null);
  assert.equal(routeFromHtmlPath('pt/_private.html'), null);
});

test('missing meta description is reported', () => {
  const html = page().replace(/<meta name="description"[^>]*>/, '');
  assert.match(checkPage(html, '/pt').join('\n'), /description/);
  const empty = page().replace(/content="Engenheiro[^"]*"/, 'content=" "');
  assert.match(checkPage(empty, '/pt').join('\n'), /description/);
});

test('each hreflang alternate (pt-BR, en, x-default) must be present', () => {
  for (const lang of ['pt-BR', 'en', 'x-default']) {
    const html = page().replace(new RegExp(`<link rel="alternate" hrefLang="${lang}"[^>]*>`), '');
    assert.match(checkPage(html, '/pt').join('\n'), new RegExp(`hreflang.*${lang}`), lang);
  }
});

test('missing og:image is reported', () => {
  const html = page().replace(/<meta property="og:image"[^>]*>/, '');
  assert.match(checkPage(html, '/pt').join('\n'), /og:image/);
});

test('links and buttons need an accessible name', () => {
  const ok = page({
    body: [
      '<h1>Ryan</h1>',
      '<a href="#top">Topo</a>',
      '<a href="#top"><svg aria-hidden="true"></svg>LinkedIn</a>',
      '<button type="button" aria-label="Abrir menu"><svg aria-hidden="true"></svg></button>',
      '<a href="#top"><img src="/a.png" alt="Capa do projeto"/></a>',
      '<span id="lbl">Tema</span><button aria-labelledby="lbl"></button>',
    ].join(''),
  });
  assert.deepEqual(checkPage(ok, '/pt'), []);
  const bad = page({ body: '<h1>Ryan</h1><a href="#top"><svg aria-hidden="true"></svg></a><button> </button><a href="#top"><img src="/x.png" alt=""/></a>' });
  const problems = checkPage(bad, '/pt').filter((p) => /accessible name/.test(p));
  assert.equal(problems.length, 3, problems.join('\n'));
});

test('aria-labelledby must point to ids on the page', () => {
  const html = page({ body: '<section aria-labelledby="h-missing"><h1>Ryan</h1></section>' });
  assert.match(checkPage(html, '/pt').join('\n'), /aria-labelledby.*h-missing/);
});
