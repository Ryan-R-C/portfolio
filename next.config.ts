import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: {
    // Inline the ~6 KB stylesheet: saves the render-blocking request on first load.
    inlineCss: true,
  },
  images: {
    // WebP only: AVIF is ~40% smaller but takes 0.7–0.9 s to encode per image on a
    // cold cache (every deploy), versus ~0.1 s for WebP. See README › Desempenho.
    formats: ['image/webp'],
    deviceSizes: [390, 640, 768, 1024, 1280, 1600],
  },
};

export default nextConfig;
