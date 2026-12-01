import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // A plain folder of HTML, CSS and JS in out/, served by Cloudflare Workers static assets.
  output: 'export',
  // Cache Components is a request-time model; a static export has no request time.
  cacheComponents: false,
  typedRoutes: true,
  reactStrictMode: true,
  images: {
    // Static exports cannot run Next's optimiser, so Sanity's image CDN does the resizing.
    loader: 'custom',
    loaderFile: './src/sanity/imageLoader.ts',
    // Next 16 only allows listed qualities. 80 keeps skin texture and gradients clean.
    qualities: [80],
    deviceSizes: [640, 750, 828, 1080, 1200, 1600, 2048],
    imageSizes: [96, 160, 256, 384],
  },
}

export default nextConfig
