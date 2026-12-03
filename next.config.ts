import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  pageExtensions: ['ts', 'tsx', 'mdx'],
  // The Starter Kit PDF is for subscribers (sent in the welcome email), so search engines shouldn't list it.
  async headers() {
    return [{ source: '/downloads/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] }]
  },
}

export default nextConfig
