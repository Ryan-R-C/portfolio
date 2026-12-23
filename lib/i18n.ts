export const locales = ['pt', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

/** Path segment used for project pages in each language. */
export const projectSegment: Record<Locale, string> = {
  pt: 'projetos',
  en: 'projects',
};

export const htmlLang: Record<Locale, string> = {
  pt: 'pt-BR',
  en: 'en',
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'pt' ? 'en' : 'pt';
}

export function projectHref(locale: Locale, slug: string) {
  return `/${locale}/${projectSegment[locale]}/${slug}`;
}

/** An RFC 9110 qvalue: 0 to 1 with at most three decimals. */
const QVALUE = /^(0(\.\d{0,3})?|1(\.0{0,3})?)$/;

/**
 * Picks a locale from an Accept-Language header (RFC 9110): the range with the
 * highest q wins, the first listed on a tie. Spaces around ";" and "=" are
 * allowed; q=0 or an invalid q excludes a range. Portuguese → pt; anything
 * else, "*" or no usable range → the default locale.
 */
export function localeFromAcceptLanguage(header: string | null): Locale {
  const ranges = (header ?? '')
    .split(',')
    .map((part) => {
      const [tag, ...params] = part.split(';').map((s) => s.trim());
      const qParam = params.find((p) => /^q\s*=/i.test(p));
      const qText = qParam?.replace(/^q\s*=\s*/i, '');
      const q = qText === undefined ? 1 : QVALUE.test(qText) ? Number(qText) : 0;
      return { tag: tag.toLowerCase(), q };
    })
    .filter((range) => range.tag && range.q > 0);
  // Array#sort is stable, so equal q keeps the listed order.
  const best = ranges.sort((a, b) => b.q - a.q)[0];
  return best && (best.tag === 'pt' || best.tag.startsWith('pt-')) ? 'pt' : defaultLocale;
}

export const LOCALE_COOKIE = 'lang';

const ogLocale: Record<Locale, string> = { pt: 'pt_BR', en: 'en_US' };

/**
 * Open Graph fields every page needs. A page's `openGraph` replaces the
 * layout's instead of merging with it, so pages spread this in.
 */
export function ogBase(locale: Locale) {
  return { siteName: 'Ryan Costa', locale: ogLocale[locale], alternateLocale: [ogLocale[otherLocale(locale)]] };
}

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ryancosta.vercel.app'
).replace(/\/$/, '');
