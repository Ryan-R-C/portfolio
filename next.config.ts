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
};

export default nextConfig;
