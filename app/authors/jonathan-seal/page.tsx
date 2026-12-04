import type { Metadata } from 'next'
import Link from 'next/link'
import ArticleCard from '@/components/blog/ArticleCard'
import { getAllPosts } from '@/lib/posts'
import { AUTHOR, authorJsonLd, authorUrl } from '@/lib/author'

// The author page every byline and author box links to (#40.112). Text approved in
// C:\Websites\domains\whatsfire.com\author-2026-12-01.md, section 3; the site's story is on /about.
export const metadata: Metadata = {
  title: AUTHOR.name,
  description:
    "Jonathan Seal started What's FIRE? in 2026 and has been saving and investing toward financial independence since 2017.",
}

export default function AuthorPage() {
  const posts = getAllPosts()
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: authorUrl,
    mainEntity: authorJsonLd,
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="bg-navy py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="section-label-amber mb-4">Author</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white">{AUTHOR.name}</h1>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose-fire">
            <p>
              I&apos;m Jonathan Seal. I work in marketing, and I&apos;ve been putting my own money toward financial
              independence since 2017. I started What&apos;s FIRE? in 2026 for people at that same stage: already saving
              and investing, and working out what comes next.
            </p>
            <p>
              I&apos;m not a financial adviser, a CFP, a CPA or a tax professional, and I don&apos;t hold any financial
              license. Nothing on this site is advice for your situation.
            </p>

            <h2>Where I started</h2>
            <p>
              I wasn&apos;t a natural saver. Money came in and went right back out, so in May 2017 I set up Acorns to pull
              a little out of my checking account automatically. I knew that was the only way I&apos;d save anything. That
              December my brother and I bought a second property together and moved in, which let me rent out my first
              place. In June 2018 I opened an IRA.
            </p>
            <p>
              The <Link href="/about">About page</Link> covers why I started the site, how it makes money and{' '}
              <Link href="/about#who-checks-the-articles">who checks the articles</Link>. Spotted a mistake? Email{' '}
              <a href={`mailto:${AUTHOR.email}`}>{AUTHOR.email}</a>.
            </p>
          </div>
        </div>
      </section>

      {posts.length > 0 && (
        <section className="py-16 bg-white border-t border-surface-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-charcoal mb-6">Articles by Jonathan</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((p) => (
                <ArticleCard key={`${p.category}/${p.slug}`} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
