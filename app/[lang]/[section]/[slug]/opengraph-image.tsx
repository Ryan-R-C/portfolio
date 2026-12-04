import { getProject } from '@/content/projects';
import { isLocale } from '@/lib/i18n';
import { ogImage, ogSize, publicDataUri } from '@/lib/og';

export const contentType = 'image/png';

type Params = { lang: string; slug: string };

/** One image per page, with alt text in the page's language. */
export async function generateImageMetadata({ params }: { params: Params | Promise<Params> }) {
  const { lang, slug } = await params;
  const locale = isLocale(lang) ? lang : 'en';
  const p = getProject(slug);
  const alt = p ? `${p.title[locale]} — ${locale === 'pt' ? 'projeto de Ryan Costa' : 'a project by Ryan Costa'}` : 'Ryan Costa';
  return [{ id: 'og', alt, size: ogSize, contentType }];
}

export default async function Image({ params }: { params: Promise<Params> }) {
  const { lang, slug } = await params;
  const locale = isLocale(lang) ? lang : 'en';
  const p = getProject(slug);
  const photo = { kind: 'photo' as const, src: await publicDataUri('ryan-costa.png') };
  if (!p) return ogImage({ label: 'Ryan Costa', title: 'Ryan Costa', subtitle: '', visual: photo });
  const visual = p.coverImage ? { kind: 'cover' as const, src: await publicDataUri(p.coverImage.src.replace(/^\//, '')) } : photo;
  return ogImage({ label: p.type[locale], title: p.title[locale], subtitle: p.summary[locale], visual });
}
