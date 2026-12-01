import type { MetadataRoute } from 'next'

// Search engines only see the site once SITE_INDEXABLE is "true" in Vercel production, which is set at launch (#40).
// Until then every deployment, whatsfire.vercel.app included, tells crawlers to stay out (#40.126).
export default function robots(): MetadataRoute.Robots {
  if (process.env.SITE_INDEXABLE !== 'true') return { rules: { userAgent: '*', disallow: '/' } }
  return { rules: { userAgent: '*', allow: '/' } }
}
