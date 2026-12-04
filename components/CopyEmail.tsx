'use client';

import { useState } from 'react';
import { Check, Copy } from './Icons';

export function CopyEmail({ email, copy, copied }: { email: string; copy: string; copied: string }) {
  const [done, setDone] = useState(false);

  async function onClick() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const input = document.createElement('textarea');
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      input.remove();
    }
    setDone(true);
    window.setTimeout(() => setDone(false), 2000);
  }

  return (
    <button type="button" className={done ? 'btn btn-secondary is-done' : 'btn btn-secondary'} onClick={onClick}>
      {done ? <Check /> : <Copy />}
      <span aria-live="polite">{done ? copied : copy}</span>
    </button>
  );
}
