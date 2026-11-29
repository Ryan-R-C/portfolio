import type { Locale } from '@/lib/i18n';
import { ArrowUp } from './Icons';
import { LangSwitch } from './LangSwitch';

export function Footer({ locale, top, langHrefs, langLabel }: { locale: Locale; top: string; langHrefs: Record<Locale, string>; langLabel: string }) {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer-inner">
        <p className="label">© 2026 Ryan Costa</p>
        <a href="#top" className="label footer-top">
          {top}
          <ArrowUp size={14} />
        </a>
        <LangSwitch locale={locale} hrefs={langHrefs} label={langLabel} />
      </div>
    </footer>
  );
}
