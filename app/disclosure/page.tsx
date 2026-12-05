import type { Metadata } from 'next'
import Link from 'next/link'
import { AUTHOR } from '@/lib/author'
import { AMAZON_LINE } from '@/components/shared/Disclosure'

// Rewritten Dec 4, 2026 (#40.26) for how the site actually earns: Amazon book links on the shared Associates account,
// AdSense once approved, and plain tool links until a program approves the site (lib/affiliates.ts). Legal copy: any
// change needs Jonathan's OK, and the date below changes with it.
export const metadata: Metadata = {
  title: 'Affiliate Disclosure',
  description:
    "How What's FIRE? makes money: Amazon book links, ads, and how affiliate links are labeled. A commission never decides what we write.",
  alternates: { canonical: '/disclosure' },
}

const EMAIL = AUTHOR.email

export default function DisclosurePage() {
  return (
    <section className="py-16 bg-cream min-h-[60vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-charcoal mb-8">Affiliate Disclosure</h1>
        <div className="prose-fire">
          <p>
            <strong>Last updated: December 4, 2026</strong>
          </p>
          <p>
            What&apos;s FIRE? is free to read. It&apos;s paid for by commissions on some links and, on some pages, by
            ads. This page explains both.
          </p>

          <h2>Amazon</h2>
          <p>{AMAZON_LINE}</p>
          <p>
            The book links on our <Link href="/resources">Books and Tools</Link> page, and in some articles, go to
            Amazon. If you buy through one, Amazon pays us a small share of the sale. You pay Amazon&apos;s normal
            price. We don&apos;t show Amazon prices, star ratings or customer reviews.
          </p>

          <h2>Other affiliate links</h2>
          <p>
            Right now Amazon is the only company that pays us for links. Links to planning tools and other companies
            are plain links. If we join a company&apos;s affiliate program later, its links will say &quot;Affiliate
            link&quot; where they appear, and an article that has one will say so at the top.
          </p>
          <p>
            In the page&apos;s code, every affiliate link is marked <code>rel=&quot;sponsored&quot;</code>, which tells
            search engines it&apos;s a paid link.
          </p>

          <h2>What a commission doesn&apos;t change</h2>
          <p>
            A commission never decides what an article says, which products it mentions or the order of a list. Some
            of the products we write about pay us nothing. Nobody can pay for a review, a ranking or a place on a list,
            and we don&apos;t publish star ratings. Our <Link href="/editorial-policy">editorial policy</Link> explains
            how products are compared.
          </p>

          <h2>Ads</h2>
          <p>
            Some pages may show ads from Google AdSense. Google chooses those ads, not us, and an ad isn&apos;t a
            recommendation. Advertisers don&apos;t see or approve articles before they&apos;re published.
          </p>

          <h2>Questions</h2>
          <p>
            Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        </div>
      </div>
    </section>
  )
}
