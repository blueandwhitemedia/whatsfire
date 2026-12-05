import type { NextConfig } from 'next'

// Security headers (#40.102), the same set as knifesets.com and datingtechniques.com.
// No script-src or img-src list on purpose: AdSense loads from many ad domains that change without notice, and a list
// that goes out of date blocks ads with no error anyone sees. The site has no logins or user content for a stricter
// policy to protect; the one form (the newsletter) posts to the site itself, which form-action 'self' allows.
const CSP = "object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests"
const SECURITY_HEADERS = [
  { key: 'Content-Security-Policy', value: CSP },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
]

const nextConfig: NextConfig = {
  pageExtensions: ['ts', 'tsx', 'mdx'],
  poweredByHeader: false,
  // Pages that moved before launch keep working at their old address (#40.21: the 4% rule article moved to FIRE Basics,
  // where the keyword plan puts it).
  async redirects() {
    return [
      {
        source: '/blog/investing/the-4-percent-rule-explained',
        destination: '/blog/fire-basics/the-4-percent-rule-explained',
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      { source: '/:path*', headers: SECURITY_HEADERS },
      // Once indexing is on, whatsfire.vercel.app serves the same pages as whatsfire.com. The canonical tags already
      // point at whatsfire.com; this keeps the vercel.app copies (and every preview) out of Google outright.
      {
        source: '/:path*',
        has: [{ type: 'host', value: '(?<vercelhost>.+)\\.vercel\\.app' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      // The Starter Kit PDF is for subscribers (sent in the welcome email), so search engines shouldn't list it.
      { source: '/downloads/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] },
    ]
  },
}

export default nextConfig
