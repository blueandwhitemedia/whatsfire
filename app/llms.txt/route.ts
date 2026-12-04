import { getAllPosts } from '@/lib/posts'
import { CATEGORY_LABELS } from '@/lib/utils'
import { SITE } from '@/lib/schema'

// /llms.txt (#40.122): a plain list of the site's pages for AI tools, built from the same posts as the sitemap so it
// never goes stale. Google says it doesn't use the file and no study shows it helps, so this is a free extra, not SEO
// work (_portfolio/seo-playbook.md). AI crawlers are all allowed by robots.txt once the site is live (#40.75).
export const dynamic = 'force-static'

export function GET() {
  const posts = getAllPosts()
  const byCategory = new Map<string, typeof posts>()
  for (const p of posts) byCategory.set(p.category, [...(byCategory.get(p.category) ?? []), p])

  const lines = [
    "# What's FIRE?",
    '',
    '> Guides to financial independence and early retirement (FIRE) for people who already save and invest: the math,',
    '> the accounts, the tax rules and the tools. Written by Jonathan Seal. General education, not financial advice.',
    '',
  ]
  for (const [category, list] of byCategory) {
    lines.push(`## ${CATEGORY_LABELS[category] ?? category}`, '')
    for (const p of list) lines.push(`- [${p.title}](${SITE}/blog/${p.category}/${p.slug}): ${p.description}`)
    lines.push('')
  }
  lines.push(
    '## Tools',
    '',
    `- [FIRE Number Calculator](${SITE}/fire-number-calculator): how much you need invested to cover your spending`,
    `- [FIRE Number Table](${SITE}/fire-number-table): what $500,000 to $10 million supports at 3.25% to 4.5%, and the portfolio needed for $20,000 to $250,000 a year`,
    '',
    '## About the site',
    '',
    `- [About](${SITE}/about): who runs the site, how it makes money and how articles are checked`,
    `- [Jonathan Seal](${SITE}/authors/jonathan-seal): the author`,
    `- [Disclaimer](${SITE}/disclaimer)`,
    `- [Affiliate disclosure](${SITE}/disclosure)`,
    '',
  )

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
