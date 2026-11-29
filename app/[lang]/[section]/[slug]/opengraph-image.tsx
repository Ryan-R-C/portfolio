import { getProject } from '@/content/projects';
import { isLocale } from '@/lib/i18n';
import { ogImage, ogSize } from '@/lib/og';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'Ryan Costa — projeto / project';

export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const locale = isLocale(lang) ? lang : 'en';
  const p = getProject(slug);
  if (!p) return ogImage({ label: 'Ryan Costa', title: 'Ryan Costa', subtitle: '' });
  return ogImage({ label: p.type[locale], title: p.title[locale], subtitle: p.summary[locale] });
}
