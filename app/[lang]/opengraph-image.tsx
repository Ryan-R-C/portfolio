import { getDictionary } from '@/content';
import { isLocale } from '@/lib/i18n';
import { ogImage, ogSize, publicDataUri } from '@/lib/og';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'Ryan Costa';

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
