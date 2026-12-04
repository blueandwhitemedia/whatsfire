import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Fragment } from 'react'
import { getPostsByCategory } from '@/lib/posts'
import ArticleCard from '@/components/blog/ArticleCard'
import { CATEGORY_LABELS, CATEGORY_DESCRIPTIONS } from '@/lib/utils'
import { liveCategories, TOPIC_INTROS, TOPIC_TOOLS } from '@/lib/topics'
import { CategoryIcon } from '@/components/icons/SiteIcon'
import CTABanner from '@/components/shared/CTABanner'
import Link from 'next/link'
import { breadcrumbJsonLd, jsonLdHtml } from '@/lib/schema'

// Topic hubs (#40.21): an intro, the topic's tools and every article in it, newest first. Only topics with at least one
// article get a page; the rest return 404 until their first article is published (lib/topics.ts).

interface Props {
  params: Promise<{ category: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params
  const label = CATEGORY_LABELS[category]
  if (!label) return {}

  return {
    title: `${label}: FIRE Guides and Articles`,
    description: CATEGORY_DESCRIPTIONS[category],
    alternates: { canonical: `/blog/${category}` },
  }
}

export async function generateStaticParams() {
  return liveCategories().map((category) => ({ category }))
}

/** Turns [words](url) in an intro into links: internal ones stay in the tab, outside sources open a new one. */
function withLinks(text: string) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g)
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (!m) return <Fragment key={i}>{part}</Fragment>
    const [, words, href] = m
    return href.startsWith('/') ? (
      <Link key={i} href={href} className="underline hover:text-white">
        {words}
      </Link>
    ) : (
      <a key={i} href={href} target="_blank" rel="noopener" className="underline hover:text-white">
        {words}
      </a>
    )
  })
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params

  const posts = getPostsByCategory(category)
  const label = CATEGORY_LABELS[category]
  if (!label || posts.length === 0) notFound()

  const intro = TOPIC_INTROS[category] ?? [CATEGORY_DESCRIPTIONS[category]]
  const tools = TOPIC_TOOLS[category] ?? []

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdHtml(breadcrumbJsonLd([['Blog', '/blog'], [label, `/blog/${category}`]]))}
      />
      <section className="bg-navy py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-white/60 hover:text-white transition-colors mb-6"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            All Articles
          </Link>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 bg-amber-500/20 rounded-2xl flex items-center justify-center text-white">
              <CategoryIcon category={category} className="w-8 h-8" />
            </div>
            <div>
              <p className="section-label-amber">Topic</p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">{label}</h1>
            </div>
          </div>
          <div className="space-y-4 text-white/80 text-lg max-w-3xl">
            {intro.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{withLinks(paragraph)}</p>
            ))}
          </div>
          {tools.length > 0 && (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="text-sm text-white/60">Tools for this topic:</span>
              {tools.map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="inline-flex items-center rounded-full border border-white/30 px-4 py-1.5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                >
                  {tool.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-charcoal mb-6">
            {posts.length} {posts.length === 1 ? 'article' : 'articles'} in {label}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <ArticleCard key={`${post.category}/${post.slug}`} post={post} />
            ))}
          </div>
        </div>
      </section>

      <CTABanner variant="navy" />
    </>
  )
}
