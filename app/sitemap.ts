import type { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/posts'

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://whatsfire.com'

// Updates itself: every MDX post in content/posts is listed with its own date (#40.62).
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/start-here', '/blog', '/fire-number-calculator', '/fire-number-table', '/resources', '/about', '/editorial-policy', '/authors/jonathan-seal', '/contact', '/disclosure', '/disclaimer', '/privacy', '/privacy-choices', '/terms', '/accessibility']
  const posts = getAllPosts()
  const categories = Array.from(new Set(posts.map((p) => p.category)))

  return [
    ...pages.map((p) => ({ url: `${BASE}${p}` })),
    ...categories.map((c) => ({ url: `${BASE}/blog/${c}` })),
    ...posts.map((p) => ({
      url: `${BASE}/blog/${p.category}/${p.slug}`,
      lastModified: new Date(p.updated ?? p.date),
    })),
  ]
}
