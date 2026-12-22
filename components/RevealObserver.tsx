'use client';

import { useEffect } from 'react';

/** Fades [data-reveal] elements in once as they enter the viewport. */
export function RevealObserver() {
  useEffect(() => {
    // Tells the inline ThemeScript fallback that the observer is running.
    document.documentElement.classList.add('reveal-on');
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.in)'));
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
  return null;
}
