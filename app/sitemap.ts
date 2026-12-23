import type { MetadataRoute } from 'next';
import { projects } from '@/content/projects';
import { projectHref, siteUrl } from '@/lib/i18n';

// Same hreflang set as each page's <link rel="alternate"> tags (see generateMetadata),
// including x-default → English, so the sitemap and the pages agree.

export default function sitemap(): MetadataRoute.Sitemap {
  const home = {
    url: `${siteUrl}/pt`,
    changeFrequency: 'monthly' as const,
    priority: 1,
    alternates: { languages: { 'pt-BR': `${siteUrl}/pt`, en: `${siteUrl}/en`, 'x-default': `${siteUrl}/en` } },
  };
  const homeEn = { ...home, url: `${siteUrl}/en` };
  const pages = projects.flatMap((p) => {
    const en = `${siteUrl}${projectHref('en', p.slug)}`;
    const languages = { 'pt-BR': `${siteUrl}${projectHref('pt', p.slug)}`, en, 'x-default': en };
    return [
      { url: languages['pt-BR'], changeFrequency: 'yearly' as const, priority: 0.7, alternates: { languages } },
      { url: languages.en, changeFrequency: 'yearly' as const, priority: 0.7, alternates: { languages } },
    ];
  });
  return [home, homeEn, ...pages];
}
