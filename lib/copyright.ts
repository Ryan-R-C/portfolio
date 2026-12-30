/**
 * Footer copyright line. Pages are static, so the year is the one of the
 * build (every merge into main deploys), taken in São Paulo time so a build
 * on the evening of 31 December does not show the next year.
 */
export function copyright(now: Date = new Date()): string {
  const year = new Intl.DateTimeFormat('en', { year: 'numeric', timeZone: 'America/Sao_Paulo' }).format(now);
  return `© ${year} Ryan Costa`;
}
