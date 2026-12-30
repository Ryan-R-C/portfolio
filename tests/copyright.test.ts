import { test } from 'node:test';
import assert from 'node:assert/strict';
import { copyright } from '@/lib/copyright';

test('the footer copyright shows the year of the given date', () => {
  assert.equal(copyright(new Date('2026-12-30T12:00:00Z')), '© 2026 Ryan Costa');
  assert.equal(copyright(new Date('2027-01-01T12:00:00Z')), '© 2027 Ryan Costa');
});

test('the year follows Brazil, not UTC, around New Year', () => {
  // 2027-01-01 01:00 UTC is still 2026-12-31 22:00 in São Paulo (UTC−3).
  assert.equal(copyright(new Date('2027-01-01T01:00:00Z')), '© 2026 Ryan Costa');
  assert.equal(copyright(new Date('2027-01-01T03:00:00Z')), '© 2027 Ryan Costa');
});

test('without a date it uses the current year in São Paulo', () => {
  const year = new Intl.DateTimeFormat('en', { year: 'numeric', timeZone: 'America/Sao_Paulo' }).format(new Date());
  assert.equal(copyright(), `© ${year} Ryan Costa`);
});
