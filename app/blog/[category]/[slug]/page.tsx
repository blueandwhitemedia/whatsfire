import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { compileMDX } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import AffiliateLink from '@/components/mdx/AffiliateLink'
import MegaBackdoorCalculator from '@/components/calculator/MegaBackdoorCalculator'
import { getPost, getAllPostSlugs, getPostsByCategory, getAllPosts } from '@/lib/posts'
import { formatDate, CATEGORY_LABELS } from '@/lib/utils'
import { CategoryIcon } from '@/components/icons/SiteIcon'
import AuthorBio from '@/components/blog/AuthorBio'
import Disclosure from '@/components/shared/Disclosure'
import { productsInArticle, isAffiliate } from '@/lib/affiliates'
import ArticleCard from '@/components/blog/ArticleCard'
import EmailCapture from '@/components/home/EmailCapture'
import TableOfContents from '@/components/blog/TableOfContents'
import { AUTHOR, authorJsonLd } from '@/lib/author'
import { rehypeHeadingIds, type TocItem } from '@/lib/toc'
import { SITE, SITE_NAME, SHARE_IMAGE, breadcrumbJsonLd, jsonLdHtml } from '@/lib/schema'

interface Props {
  params: Promise<{ category: string; slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params
  const post = getPost(category, slug)
  if (!post) return {}

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    authors: [{ name: AUTHOR.name, url: AUTHOR.path }],
    // A page's openGraph replaces the layout's whole openGraph block, so the site name, locale and image are repeated.
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      url: `/blog/${category}/${slug}`,
      siteName: SITE_NAME,
      locale: 'en_US',
      images: [SHARE_IMAGE],
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [AUTHOR.name],
    },
  }
}

export async function generateStaticParams() {
  return getAllPostSlugs().map(({ category, slug }) => ({ category, slug }))
}

export default async function ArticlePage({ params }: Props) {
  const { category, slug } = await params
  const post = getPost(category, slug)

  if (!post) notFound()

  // Three related articles: the same topic first, then the newest from other topics, so an article that is alone in its
  // topic still links on (page-plan.md: every article links to its hub and to siblings).
  const sameTopic = getPostsByCategory(category).filter((p) => p.slug !== slug)
  const related = [...sameTopic, ...getAllPosts().filter((p) => p.category !== category)].slice(0, 3)
  const relatedHeading = sameTopic.length >= 3 ? `More on ${CATEGORY_LABELS[category] ?? category}` : 'Keep reading'

  const categoryLabel = CATEGORY_LABELS[category] ?? category
  const path = `/blog/${category}/${slug}`
  // A product link is plain until its program approves the site (lib/affiliates.ts), so only these need disclosing.
  const affiliateProducts = productsInArticle(post.content).filter(isAffiliate)

  // Compiled here rather than with <MDXRemote> so the table of contents is known before the page renders.
  const toc: TocItem[] = []
  const { content } = await compileMDX({
    source: post.content,
    components: { AffiliateLink, MegaBackdoorCalculator },
    options: {
      // remark-gfm turns Markdown tables (| a | b |) into real tables; without it they print as raw text.
      mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeHeadingIds(toc)] },
    },
  })

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${SITE}${path}#article`,
    mainEntityOfPage: `${SITE}${path}`,
    headline: post.title,
    description: post.description,
    image: [SHARE_IMAGE.url],
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: 'en-US',
    articleSection: categoryLabel,
    keywords: post.tags.join(', '),
    author: authorJsonLd,
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE}/#organization`,
      name: SITE_NAME,
      url: SITE,
      logo: { '@type': 'ImageObject', url: `${SITE}/apple-icon.png`, width: 180, height: 180 },
    },
  }
  const breadcrumbs = breadcrumbJsonLd([
    ['Blog', '/blog'],
    [categoryLabel, `/blog/${category}`],
    [post.title, path],
  ])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(jsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(breadcrumbs)} />

      {/* Article hero */}
      <section className="bg-navy py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-white/50 mb-6">
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
            <span>/</span>
            <Link href={`/blog/${category}`} className="hover:text-white transition-colors flex items-center gap-1.5">
              <CategoryIcon category={category} className="w-4 h-4" /> {categoryLabel}
            </Link>
          </nav>

          <div className="flex items-center gap-2 mb-4">
            <span className="section-label-amber">{categoryLabel}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
            {post.title}
          </h1>
          <p className="text-white/70 text-lg leading-relaxed mb-8">{post.description}</p>
          {/* Byline (author-2026-12-01.md, section 1). "Facts checked" shows only once an article has an `updated`
              date, which changes only when its facts are rechecked (docs/editorial-standards.md). */}
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/60">
            <span>
              By{' '}
              <Link href={AUTHOR.path} className="text-white/90 hover:text-white underline-offset-2 hover:underline">
                {AUTHOR.name}
              </Link>
            </span>
            <span aria-hidden="true">·</span>
            {post.updated ? (
              <span>Facts checked {formatDate(post.updated)}</span>
            ) : (
              <span>Published {formatDate(post.date)}</span>
            )}
            {post.updated && post.updated !== post.date && (
              <>
                <span aria-hidden="true">·</span>
                <span>First published {formatDate(post.date)}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span>{post.readTime} min read</span>
          </p>
        </div>
      </section>

      {/* Article body */}
      <article className="py-12 bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Only articles that use an affiliate link say they do; the rest would be telling readers something untrue. */}
          {affiliateProducts.length > 0 && (
            <Disclosure variant="article" amazon={affiliateProducts.some((p) => p.retailer === 'Amazon')} />
          )}

          <TableOfContents items={toc} />

          <div className="prose-fire mt-8">{content}</div>

          {/* Tags */}
          {post.tags.length > 0 && (
            <div className="mt-10 pt-6 border-t border-surface-border">
              <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-400 mb-3">Topics</p>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-white border border-surface-border rounded-full text-xs text-charcoal-600">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Author bio */}
          <div className="mt-10">
            <AuthorBio />
          </div>
        </div>
      </article>

      {/* Email capture mid-page */}
      <section className="py-12 bg-white border-y border-surface-border">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <EmailCapture
            variant="card"
            source={`article-${slug}`}
            headline="Get the free FIRE Starter Kit"
            description="Your FIRE number, how long it takes at your savings rate, which account gets the next dollar, and seven ways to reach your money before 59½."
          />
        </div>
      </section>

      {/* Related articles */}
      {related.length > 0 && (
        <section className="py-16 bg-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-charcoal mb-6">
              {relatedHeading}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((p) => (
                <ArticleCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
