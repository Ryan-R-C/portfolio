import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: {
    // Inline the ~6 KB stylesheet: saves the render-blocking request on first load.
    inlineCss: true,
  },
  // Open Graph images read the photo and covers from public/ at runtime; the
  // serverless bundle doesn't ship public/ unless it's traced in explicitly.
  outputFileTracingIncludes: {
    '/**/opengraph-image/**': ['./public/ryan-costa.png', './public/projects/*/cover.png'],
  },
  images: {
    // WebP only: AVIF is ~40% smaller but takes 0.7–0.9 s to encode per image on a
    // cold cache (every deploy), versus ~0.1 s for WebP. See README › Desempenho.
    formats: ['image/webp'],
    deviceSizes: [390, 640, 768, 1024, 1280, 1600],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // No full CSP on purpose: a script/style policy would have to allow the
          // inlined CSS and the pre-paint theme script, and needs measuring first.
          // frame-ancestors (plus X-Frame-Options for old browsers) only blocks framing.
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
          // HSTS is left to Vercel, which already sends it on its domains.
        ],
      },
    ];
  },
};

export default nextConfig;
