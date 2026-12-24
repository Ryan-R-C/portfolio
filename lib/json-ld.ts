import { contact, getDictionary } from '@/content';
import { htmlLang, projectHref, siteUrl, type Locale } from '@/lib/i18n';
import type { Project } from '@/content/types';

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
  const t = getDictionary(locale);
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Ryan Costa',
    jobTitle: t.meta.personTitle,
    url: `${siteUrl}/${locale}`,
    image: `${siteUrl}/ryan-costa.png`,
    email: `mailto:${contact.email}`,
    address: { '@type': 'PostalAddress', addressCountry: 'BR' },
    worksFor: { '@type': 'Organization', name: 'Stefanini Brasil' },
    knowsAbout: t.stack.principal.map((s) => s.name),
    sameAs: [contact.linkedin, contact.github],
  };
}

/**
 * schema.org description of a project page: SoftwareSourceCode when the project
 * links to its GitHub repository, CreativeWork otherwise (a Figma prototype, the
 * confidential case study).
 */
export function projectJsonLd(locale: Locale, project: Project) {
  const github = project.links.find((l) => l.kind === 'github' && l.href);
  return {
    '@context': 'https://schema.org',
    '@type': github ? 'SoftwareSourceCode' : 'CreativeWork',
    name: project.title[locale],
    description: project.summary[locale],
    url: `${siteUrl}${projectHref(locale, project.slug)}`,
    inLanguage: htmlLang[locale],
    author: { '@type': 'Person', name: 'Ryan Costa', url: `${siteUrl}/${locale}` },
    ...(github ? { codeRepository: github.href } : {}),
    ...(project.coverImage ? { image: `${siteUrl}${project.coverImage.src}` } : {}),
  } as {
    '@context': string;
    '@type': string;
    name: string;
    description: string;
    url: string;
    inLanguage: string;
    author: { '@type': string; name: string; url: string };
    codeRepository?: string;
    image?: string;
  };
}

/** schema.org BreadcrumbList for a project page: home, then the project. */
export function projectBreadcrumbJsonLd(locale: Locale, project: Project) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ryan Costa', item: `${siteUrl}/${locale}` },
      { '@type': 'ListItem', position: 2, name: project.title[locale], item: `${siteUrl}${projectHref(locale, project.slug)}` },
    ],
  };
}
