import { contact, getDictionary } from '@/content';
import { siteUrl, type Locale } from '@/lib/i18n';

const unsafe: Record<string, string> = {
  '<': '\\u003c',
  '>': '\\u003e',
  '&': '\\u0026',
  '\u2028': '\\u2028',
  '\u2029': '\\u2029',
};

/**
 * JSON for a `<script type="application/ld+json">` body. JSON.stringify leaves
 * "<" alone, so a string holding "</script>" or "<!--" would end the element;
 * these characters become \uXXXX escapes, which JSON.parse reads back unchanged.
 */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/[<>&\u2028\u2029]/g, (ch) => unsafe[ch]);
}

/** schema.org Person for the home page of one locale. */
export function personJsonLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Ryan Costa',
    jobTitle: getDictionary(locale).meta.personTitle,
    url: `${siteUrl}/${locale}`,
    email: `mailto:${contact.email}`,
    worksFor: { '@type': 'Organization', name: 'Stefanini Brasil' },
    sameAs: [contact.linkedin, contact.github],
  };
}
