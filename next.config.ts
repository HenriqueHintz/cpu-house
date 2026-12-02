import type { NextConfig } from 'next';

// Static security headers (CSP is per-request in src/proxy.ts because it carries a nonce).
// HSTS is not set here: Vercel already sends `max-age=63072000`; see docs/auditoria/RELATORIO.md.
const securityHeaders = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()',
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  trailingSlash: false,
  skipTrailingSlashRedirect: true,
  // Tailwind CSS is small (~13 KB): inline it so the first paint does not wait on a stylesheet request.
  experimental: { inlineCss: true },
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2678400, // 31 days for optimized images
  },
  async headers() {
    return [
      { source: '/(.*)', headers: securityHeaders },
      {
        // shortcut: files in /public/images are not content-hashed; rename the file when replacing an image
        source: '/images/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
};

export default nextConfig;
