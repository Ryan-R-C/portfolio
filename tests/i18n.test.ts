import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isLocale, localeFromAcceptLanguage, otherLocale, projectHref } from '@/lib/i18n';

test('localeFromAcceptLanguage picks pt only when Portuguese is preferred', () => {
  assert.equal(localeFromAcceptLanguage(null), 'en');
  assert.equal(localeFromAcceptLanguage(''), 'en');
  assert.equal(localeFromAcceptLanguage('pt-BR,pt;q=0.9,en;q=0.8'), 'pt');
  assert.equal(localeFromAcceptLanguage('PT-pt'), 'pt');
  assert.equal(localeFromAcceptLanguage('en-US,en;q=0.9,pt-BR;q=0.8'), 'en');
  assert.equal(localeFromAcceptLanguage('en;q=0.5, pt-BR;q=0.9'), 'pt');
  assert.equal(localeFromAcceptLanguage('es-ES,es;q=0.9'), 'en');
});

test('project URLs use the translated section segment', () => {
  assert.equal(projectHref('pt', 'evoikio'), '/pt/projetos/evoikio');
  assert.equal(projectHref('en', 'evoikio'), '/en/projects/evoikio');
});

test('locale helpers', () => {
  assert.ok(isLocale('pt'));
  assert.ok(isLocale('en'));
  assert.ok(!isLocale('es'));
  assert.ok(!isLocale(''));
  assert.equal(otherLocale('pt'), 'en');
  assert.equal(otherLocale('en'), 'pt');
});
