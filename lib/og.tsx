import { ImageResponse } from 'next/og';

export const ogSize = { width: 1200, height: 630 };

/** 1200×630 share image in the hero style: label, name, line, photo slot. */
export function ogImage({ label, title, subtitle }: { label: string; title: string; subtitle: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: '#F6F5F1',
          color: '#111318',
          padding: '72px 80px',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', width: 700 }}>
          <div style={{ fontSize: 26, color: '#4A4F5A', fontFamily: 'monospace' }}>{label}</div>
          <div style={{ fontSize: 96, fontWeight: 600, letterSpacing: -3, marginTop: 20, lineHeight: 1 }}>{title}</div>
          <div style={{ fontSize: 30, color: '#4A4F5A', marginTop: 32, lineHeight: 1.4 }}>{subtitle}</div>
          <div style={{ display: 'flex', alignItems: 'center', marginTop: 40, fontSize: 24, color: '#2E7D4F', fontFamily: 'monospace' }}>
            <div style={{ width: 14, height: 14, borderRadius: 7, background: '#2E7D4F', marginRight: 14 }} />
            ryan costa
          </div>
        </div>
        <div style={{ width: 300, height: 375, borderRadius: 16, background: '#ECEAE4', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', overflow: 'hidden' }}>
          <div style={{ width: 180, height: 220, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: 92, height: 92, borderRadius: 46, background: '#DDDAD3' }} />
            <div style={{ width: 180, height: 110, marginTop: 14, borderRadius: '90px 90px 0 0', background: '#DDDAD3' }} />
          </div>
        </div>
      </div>
    ),
    ogSize,
  );
}
