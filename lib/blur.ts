import blur from '@/content/blur.json';

const previews = blur as Record<string, string>;

/** next/image props for a blurred preview of a /public image, if one was generated (npm run blur). */
export function blurProps(src: string): { placeholder?: 'blur'; blurDataURL?: string } {
  const data = previews[src];
  return data ? { placeholder: 'blur', blurDataURL: data } : {};
}
