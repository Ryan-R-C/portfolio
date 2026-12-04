import type { Locale } from '@/lib/i18n';
import type { Dictionary } from './types';
import pt from './pt';
import en from './en';

const dictionaries: Record<Locale, Dictionary> = { pt, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export const contact = {
  email: 'ryan.r.c.339ac@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ryan-costa-7ba1b7216/',
  github: 'https://github.com/Ryan-R-C',
};
