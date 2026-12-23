import { test } from 'node:test';
import assert from 'node:assert/strict';
import { defaultLocale, localeFromAcceptLanguage } from '@/lib/i18n';

const pick = localeFromAcceptLanguage;

test('Accept-Language: existing behaviour is unchanged', () => {
  assert.equal(pick('pt-BR,pt;q=0.9,en;q=0.8'), 'pt');
  assert.equal(pick('en-US,en;q=0.9'), 'en');
  assert.equal(pick(null), 'en');
});

test('Accept-Language: optional whitespace around ";" and "="', () => {
  assert.equal(pick('pt-BR; q=0.1, en'), 'en');
  assert.equal(pick('pt-BR ; q=0.5, en;q=0.4'), 'pt');
  assert.equal(pick('en;q = 0.4, pt;q=0.5'), 'pt');
  assert.equal(pick('en ;q= 0.4 , pt ; q =0.5'), 'pt');
});

test('Accept-Language: q=0 means "not acceptable"', () => {
  assert.equal(pick('pt;q=0, en;q=0.5'), 'en');
  assert.equal(pick('pt-BR, en;q=0'), 'pt');
  assert.equal(pick('pt;q=0'), defaultLocale);
  assert.equal(pick('pt;q=0.000'), defaultLocale);
});

test('Accept-Language: an invalid q value excludes that language', () => {
  assert.equal(pick('pt;q=abc, en;q=0.5'), 'en');
  assert.equal(pick('pt;q=, en;q=0.5'), 'en');
  assert.equal(pick('pt;q=2, en;q=0.5'), 'en');
  assert.equal(pick('pt;q=abc'), defaultLocale);
});

test('Accept-Language: equal q keeps the order listed', () => {
  assert.equal(pick('pt, en'), 'pt');
  assert.equal(pick('en, pt'), 'en');
  assert.equal(pick('pt;q=0.5, en;q=0.5'), 'pt');
  assert.equal(pick('en;q=0.5, pt;q=0.5'), 'en');
});

test('Accept-Language: tags are case-insensitive', () => {
  assert.equal(pick('PT-br'), 'pt');
  assert.equal(pick('EN-us, PT;q=0.9'), 'en');
});

test('Accept-Language: wildcard, empty and whitespace headers fall back to the default', () => {
  assert.equal(pick('*'), defaultLocale);
  assert.equal(pick('*;q=0.1, pt'), 'pt');
  assert.equal(pick(''), defaultLocale);
  assert.equal(pick('   '), defaultLocale);
  assert.equal(pick(' , ;q=1'), defaultLocale);
});
