// Resolve hook for `npm test`: lets Node's built-in test runner load the site's
// TypeScript modules as Next does, without a bundler or extra dependencies.
// - "@/x" maps to the repo root (tsconfig "paths").
// - Extensionless relative imports try ".ts", ".tsx" and "/index.ts".
// - JSON imports work without an import attribute.
// - "next/server" maps to "next/server.js" (the package has no "exports" map, so
//   Node's ESM resolver needs the file name that Next's bundler finds by itself).
import { register } from 'node:module';
import { existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = new URL('../', import.meta.url);

export async function resolve(specifier, context, nextResolve) {
  let spec = specifier;
  if (spec === 'next/server') spec = 'next/server.js';
  if (spec.startsWith('@/')) spec = new URL(spec.slice(2), root).href;
  const isPath = spec.startsWith('.') || spec.startsWith('file:');
  if (isPath && !/\.[cm]?[jt]sx?$|\.json$/.test(spec)) {
    const base = context.parentURL ? new URL(spec, context.parentURL) : new URL(spec);
    for (const suffix of ['.ts', '.tsx', '/index.ts']) {
      const candidate = new URL(base.href + suffix);
      if (existsSync(fileURLToPath(candidate))) return nextResolve(candidate.href, context);
    }
  }
  return nextResolve(spec, context);
}

// Next imports JSON without `with { type: 'json' }`; Node requires the attribute.
export async function load(url, context, nextLoad) {
  if (url.endsWith('.json')) return nextLoad(url, { ...context, importAttributes: { ...context.importAttributes, type: 'json' } });
  return nextLoad(url, context);
}

// Registers this file as the hook when loaded with `node --import`.
if (!import.meta.url.includes('?hook')) register(`${import.meta.url}?hook`, pathToFileURL('./'));
