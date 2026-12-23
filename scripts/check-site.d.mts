// Types for scripts/check-site.mjs, so tests/check-site.test.ts type-checks.
export function checkPage(html: string, route: string): string[];
export function checkSite(input: { pages: Map<string, string>; publicFiles: Set<string> }): string[];
export function routeFromHtmlPath(relPath: string): string | null;
