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

/** Picks a locale from an Accept-Language header: Portuguese → pt, anything else → en. */
export function localeFromAcceptLanguage(header: string | null): Locale {
  if (!header) return defaultLocale;
  const first = header
    .split(',')
    .map((part) => {
      const [tag, q] = part.trim().split(';q=');
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q)[0];
  return first?.tag.startsWith('pt') ? 'pt' : 'en';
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
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://new-portfolio-16cx-ryanrcs-projects.vercel.app'
).replace(/\/$/, '');
