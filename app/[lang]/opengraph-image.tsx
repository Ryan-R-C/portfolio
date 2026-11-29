import { getDictionary } from '@/content';
import { isLocale } from '@/lib/i18n';
import { ogImage, ogSize, publicDataUri } from '@/lib/og';

export const contentType = 'image/png';

/** Alt text in the page's language. */
export async function generateImageMetadata({ params }: { params: { lang: string } | Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getDictionary(isLocale(lang) ? lang : 'en');
  return [{ id: 'og', alt: `Ryan Costa — ${t.hero.role}`, size: ogSize, contentType }];
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getDictionary(isLocale(lang) ? lang : 'en');
  return ogImage({
    label: t.hero.role,
    title: 'Ryan Costa',
    subtitle: t.hero.tagline.split('. ')[0] + '.',
    visual: { kind: 'photo', src: await publicDataUri('ryan-costa.png') },
  });
}
