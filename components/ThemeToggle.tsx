'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from './Icons';

type Props = { lightLabel: string; darkLabel: string; withText?: boolean };

export function ThemeToggle({ lightLabel, darkLabel, withText }: Props) {
  const [theme, setTheme] = useState<'light' | 'dark' | null>(null);

  // The header and the mobile menu each render a toggle: both follow the
  // <html data-theme> attribute instead of keeping their own copy.
  useEffect(() => {
    const root = document.documentElement;
    const read = () => setTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
    read();
    const mo = new MutationObserver(read);
    mo.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    return () => mo.disconnect();
  }, []);

  const next = theme === 'dark' ? 'light' : 'dark';
  const label = next === 'dark' ? darkLabel : lightLabel;

  function toggle() {
    const root = document.documentElement;
    const target = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = target;
    try {
      localStorage.setItem('theme', target);
    } catch {}
  }

  return (
    <button
      type="button"
      className={withText ? 'btn btn-secondary btn-sm btn-quiet' : 'icon-btn'}
      onClick={toggle}
      aria-label={withText ? undefined : label}
      suppressHydrationWarning
    >
      {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
      {withText && <span>{label}</span>}
    </button>
  );
}
