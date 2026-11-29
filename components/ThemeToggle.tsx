'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from './Icons';

type Props = { lightLabel: string; darkLabel: string; withText?: boolean };

export function ThemeToggle({ lightLabel, darkLabel, withText }: Props) {
  const [theme, setTheme] = useState<'light' | 'dark' | null>(null);

  useEffect(() => {
    const current = document.documentElement.dataset.theme;
    setTheme(current === 'dark' ? 'dark' : 'light');
  }, []);

  const next = theme === 'dark' ? 'light' : 'dark';
  const label = next === 'dark' ? darkLabel : lightLabel;

  function toggle() {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {}
    setTheme(next);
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
