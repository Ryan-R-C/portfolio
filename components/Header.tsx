'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Locale } from '@/lib/i18n';
import type { Dictionary } from '@/content/types';
import { Close, Menu } from './Icons';
import { LangSwitch } from './LangSwitch';
import { ThemeToggle } from './ThemeToggle';

type Props = {
  locale: Locale;
  nav: Dictionary['nav'];
  anchors: Dictionary['anchors'];
  langHrefs: Record<Locale, string>;
  resume: { href: string; label: string };
  /** Section highlighted on project pages, where there is nothing to observe. */
  staticActive?: 'projects';
};

export function Header({ locale, nav, anchors, langHrefs, resume, staticActive }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(staticActive ? anchors.projects : null);
  const [open, setOpen] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const home = `/${locale}`;

  const links = [
    { id: anchors.projects, label: nav.projects, n: '01–02' },
    { id: anchors.about, label: nav.about, n: '03' },
    { id: anchors.stack, label: nav.stack, n: '04' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (staticActive) return;
    const ids = [anchors.projects, anchors.about, anchors.stack, anchors.contact];
    const targets = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!targets.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.25, 0.5, 1] },
    );
    targets.forEach((t) => io.observe(t));
    const onTop = () => window.scrollY < 200 && setActive(null);
    window.addEventListener('scroll', onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onTop);
    };
  }, [anchors, staticActive]);

  const close = useCallback(() => {
    setOpen(false);
    menuBtnRef.current?.focus();
  }, []);

  // Mobile sheet: lock scroll, trap focus, close on Escape.
  useEffect(() => {
    if (!open) return;
    const sheet = sheetRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusables = () =>
      Array.from(sheet?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      } else if (e.key === 'Tab') {
        const f = focusables();
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [open, close]);

  return (
    <header className={scrolled ? 'site-header is-scrolled' : 'site-header'}>
      <div className="wrap site-header-inner">
        <Link href={home} className="brand">
          Ryan Costa
        </Link>

        <nav aria-label={nav.mainNav} className="nav-desktop">
          {links.map((l) => (
            <a
              key={l.id}
              href={`${home}#${l.id}`}
              className="navlink"
              aria-current={active === l.id ? 'true' : undefined}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <LangSwitch locale={locale} hrefs={langHrefs} label={nav.language} />
          <ThemeToggle lightLabel={nav.lightTheme} darkLabel={nav.darkTheme} />
          <a href={`${home}#${anchors.contact}`} className="btn btn-secondary btn-sm">
            {nav.contact}
          </a>
        </div>

        <button
          ref={menuBtnRef}
          type="button"
          className="icon-btn icon-btn-bordered menu-btn"
          aria-label={nav.openMenu}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(true)}
        >
          <Menu size={20} />
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          ref={sheetRef}
          className="sheet"
          role="dialog"
          aria-modal="true"
          aria-label={nav.mainNav}
        >
          <div className="sheet-top">
            <Link href={home} className="brand" onClick={close}>
              Ryan Costa
            </Link>
            <button type="button" className="icon-btn icon-btn-bordered" aria-label={nav.closeMenu} onClick={close}>
              <Close size={20} />
            </button>
          </div>
          <nav className="sheet-nav" aria-label={nav.mainNav}>
            {[...links, { id: anchors.contact, label: nav.contact, n: '05' }].map((l) => (
              <a key={l.id} href={`${home}#${l.id}`} onClick={() => setOpen(false)}>
                <span>{l.label}</span>
                <span className="label">{l.n}</span>
              </a>
            ))}
          </nav>
          <div className="sheet-bottom">
            <div className="sheet-row">
              <span className="label">{nav.language}</span>
              <LangSwitch locale={locale} hrefs={langHrefs} label={nav.language} large />
            </div>
            <div className="sheet-row">
              <span className="label">{nav.theme}</span>
              <ThemeToggle lightLabel={nav.lightTheme} darkLabel={nav.darkTheme} withText />
            </div>
            <a className="btn btn-primary btn-block" href={resume.href} download>
              {resume.label}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
