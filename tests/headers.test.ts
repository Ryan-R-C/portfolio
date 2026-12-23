import { test } from 'node:test';
import assert from 'node:assert/strict';
import nextConfig from '@/next.config';

type Header = { key: string; value: string };

async function allRoutesHeaders(): Promise<Header[]> {
  assert.equal(typeof nextConfig.headers, 'function', 'next.config.ts must define headers()');
  const rules = await nextConfig.headers!();
  const rule = rules.find((r) => r.source === '/(.*)');
  assert.ok(rule, 'expected a headers rule for every path ("/(.*)")');
  return rule.headers;
}

const expected: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  'Content-Security-Policy': "frame-ancestors 'none'",
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
};

test('every route sends the basic security headers', async () => {
  const headers = await allRoutesHeaders();
  for (const [key, value] of Object.entries(expected)) {
    const found = headers.find((h) => h.key.toLowerCase() === key.toLowerCase());
    assert.ok(found, `missing header ${key}`);
    assert.equal(found.value, value, `wrong value for ${key}`);
  }
});

test('CSP stays limited to frame-ancestors until a script policy is measured', async () => {
  const headers = await allRoutesHeaders();
  for (const h of headers.filter((h) => h.key.toLowerCase() === 'content-security-policy')) {
    assert.doesNotMatch(h.value, /script-src/, 'a script policy needs measuring first (inline CSS, theme script)');
  }
});
