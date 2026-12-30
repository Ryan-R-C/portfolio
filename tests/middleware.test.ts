import { test } from 'node:test';
import assert from 'node:assert/strict';
import { NextRequest } from 'next/server';
import { middleware } from '@/middleware';

function visit(path: string, { lang, cookie }: { lang?: string; cookie?: string } = {}) {
  const headers: Record<string, string> = {};
  if (lang !== undefined) headers['accept-language'] = lang;
  if (cookie !== undefined) headers.cookie = `lang=${cookie}`;
  const res = middleware(new NextRequest(new URL(path, 'https://ryancosta.vercel.app'), { headers }));
  const location = res.headers.get('location');
  return { status: res.status, to: location ? new URL(location).pathname : null, vary: res.headers.get('vary') };
}

test('first visit to "/": Portuguese browsers get pt, everyone else en', () => {
  assert.equal(visit('/', { lang: 'pt-BR,pt;q=0.9,en;q=0.8' }).to, '/pt');
  assert.equal(visit('/', { lang: 'pt-PT' }).to, '/pt');
  assert.equal(visit('/', { lang: 'en-US,en;q=0.9' }).to, '/en');
  assert.equal(visit('/', { lang: 'es-ES,es;q=0.9' }).to, '/en');
});

test('no Accept-Language (e.g. a search bot) lands on en', () => {
  assert.equal(visit('/').to, '/en');
});

test('a saved language choice wins over the browser language', () => {
  assert.equal(visit('/', { lang: 'pt-BR', cookie: 'en' }).to, '/en');
  assert.equal(visit('/', { lang: 'en-US', cookie: 'pt' }).to, '/pt');
});

test('an invalid saved value falls back to the browser language', () => {
  assert.equal(visit('/', { lang: 'pt-BR', cookie: 'xx' }).to, '/pt');
});

test('a link with an explicit language is never redirected', () => {
  for (const path of ['/pt', '/en', '/pt/projetos/ipsis', '/en/projects/ipsis']) {
    const res = visit(path, { lang: path.startsWith('/pt') ? 'en-US' : 'pt-BR', cookie: path.startsWith('/pt') ? 'en' : 'pt' });
    assert.equal(res.to, null, path);
  }
});

test('a path without a language keeps its rest and the redirect varies by language and cookie', () => {
  const res = visit('/projetos/ipsis', { lang: 'pt-BR' });
  assert.equal(res.status, 307);
  assert.equal(res.to, '/pt/projetos/ipsis');
  assert.equal(res.vary, 'Accept-Language, Cookie');
});
