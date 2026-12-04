import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const ogSize = { width: 1200, height: 630 };

/** Reads a file from /public as a data URI for ImageResponse. */
export async function publicDataUri(path: string) {
  const buf = await readFile(join(process.cwd(), 'public', path));
  return `data:image/png;base64,${buf.toString('base64')}`;
}

type Visual = { kind: 'photo' | 'cover'; src: string };

/** 1200×630 share image in the hero style: label, title, line and the photo or project cover. */
export function ogImage({ label, title, subtitle, visual }: { label: string; title: string; subtitle: string; visual: Visual }) {
  const isCover = visual.kind === 'cover';
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: '#F6F5F1',
          color: '#111318',
          padding: '72px 72px 72px 80px',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', width: isCover ? 520 : 700 }}>
          <div style={{ fontSize: 24, color: '#4A4F5A', fontFamily: 'monospace' }}>{label}</div>
          <div style={{ fontSize: isCover ? 64 : 96, fontWeight: 600, letterSpacing: -2, marginTop: 20, lineHeight: 1.05 }}>{title}</div>
          <div style={{ fontSize: isCover ? 26 : 30, color: '#4A4F5A', marginTop: 28, lineHeight: 1.4 }}>{subtitle}</div>
          <div style={{ display: 'flex', marginTop: 36, fontSize: 22, color: '#1F4FD6', fontFamily: 'monospace' }}>Ryan Costa</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={visual.src}
          alt=""
          width={isCover ? 560 : 300}
          height={isCover ? 350 : 375}
          style={{ borderRadius: 16, objectFit: 'cover', border: '1px solid #DDDAD3' }}
        />
      </div>
    ),
    ogSize,
  );
}
