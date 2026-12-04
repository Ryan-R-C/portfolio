'use client';

import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { LOCALE_COOKIE } from '@/lib/i18n';

type Props = { locale: Locale; hrefs: Record<Locale, string>; label: string; large?: boolean };

/** "PT | EN" as text. Remembers the manual choice in a cookie read by the middleware. */
export function LangSwitch({ locale, hrefs, label, large }: Props) {
  const remember = (l: Locale) => {
    document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
  };
  return (
    <div className={large ? 'lang lang-lg' : 'lang'} role="group" aria-label={label}>
      {(['pt', 'en'] as const).map((l, i) => (
        <span key={l} className="lang-item">
          {i > 0 && <span className="lang-sep" aria-hidden="true">|</span>}
          <Link
            href={hrefs[l]}
            hrefLang={l === 'pt' ? 'pt-BR' : 'en'}
            lang={l === 'pt' ? 'pt-BR' : 'en'}
            aria-current={l === locale ? 'true' : undefined}
            onClick={() => remember(l)}
          >
            {l.toUpperCase()}
          </Link>
        </span>
      ))}
    </div>
  );
}
