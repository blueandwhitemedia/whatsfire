import type { Metadata } from 'next'
import Link from 'next/link'
import { AUTHOR } from '@/lib/author'
import { breadcrumbJsonLd, jsonLdHtml } from '@/lib/schema'

// The public version of docs/editorial-standards.md (#40.111). Keep the two in step: if the process changes there,
// change it here and update LAST_UPDATED.
const LAST_UPDATED = 'December 4, 2026'

export const metadata: Metadata = {
  title: 'Editorial Policy',
  description:
    "How What's FIRE? articles are researched, sourced, checked, kept up to date and corrected, and how products are compared.",
  alternates: { canonical: '/editorial-policy' },
}

export default function EditorialPolicyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdHtml(breadcrumbJsonLd([['Editorial Policy', '/editorial-policy']]))}
      />
      <section className="bg-navy py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="section-label-amber mb-4">How we work</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-6">Editorial Policy</h1>
          <p className="text-white/70 text-lg">
            How every article on What&apos;s FIRE? is researched, checked, kept current and corrected.
          </p>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose-fire">
            <p>
              This page explains how articles on What&apos;s FIRE? are made: where the facts come from, how they&apos;re
              checked, how often they&apos;re reviewed, what happens when something is wrong, and how products are
              chosen when an article compares them. It applies to every article on the site.
            </p>

            <h2>Who writes the articles</h2>
            <p>
              Every article is published under my name, Jonathan Seal, and I read and approve each one before it goes
              live. I&apos;m not a financial adviser, a CFP, a CPA or a tax professional.{' '}
              <Link href={AUTHOR.path}>More about me</Link>.
            </p>
            <p>
              I use AI tools to help research and draft articles. They don&apos;t have the last word: every figure is
              checked against its source, and nothing is published until I&apos;ve read it.
            </p>

            <h2>How topics are chosen</h2>
            <p>
              Articles answer the questions people search for once they&apos;re already saving and investing: accounts,
              withdrawals, taxes, platforms and the math of financial independence. Before an article is written, I
              read what already ranks for the question and look for what&apos;s missing, such as the current IRS
              figures, a worked example or the original research. If an article can&apos;t add something, it
              doesn&apos;t get written.
            </p>

            <h2>Where the facts come from</h2>
            <ul>
              <li>
                <strong>Primary sources first:</strong> the IRS, the Social Security Administration, the Federal
                Reserve, the Bureau of Labor Statistics, the U.S. Code and federal regulations, fund companies&apos; own
                pages and filings, and the original research papers.
              </li>
              <li>News stories and blogs are only used to find those sources. They aren&apos;t cited as the source.</li>
              <li>
                Every figure, limit, rate and date has its source linked next to it, and each article ends with a
                numbered list of its sources.
              </li>
              <li>
                Figures about past market returns or withdrawal rates name the years and the data they come from.
              </li>
            </ul>

            <h2>How each article is checked</h2>
            <p>Before an article is published:</p>
            <ol>
              <li>Every number, rule, limit and date in it is listed.</li>
              <li>Each one is matched to its source, and the source itself is read, not a summary of it.</li>
              <li>Every worked example is recalculated.</li>
              <li>Tax and account limits are checked against the IRS figures for the year they belong to.</li>
              <li>
                The article is read for anything that promises an outcome. Nothing here says you will retire by a
                certain date or that a return is guaranteed.
              </li>
            </ol>
            <p>
              The date of that check is shown on the article as &ldquo;Facts checked&rdquo;, at the top and at the
              end.
            </p>

            <h2>Keeping articles up to date</h2>
            <ul>
              <li>
                Articles with tax limits, rates or thresholds are rechecked every January, and sooner when the IRS or
                another source changes a figure.
              </li>
              <li>Every other article is reviewed at least every six months.</li>
              <li>
                The &ldquo;Facts checked&rdquo; date only changes when the facts were actually rechecked, never to
                make a page look newer.
              </li>
            </ul>

            <h2>Corrections</h2>
            <p>
              When something is wrong, the article is fixed, its date is updated and a note at the end says what
              changed. If you spot a mistake, email <a href={`mailto:${AUTHOR.email}`}>{AUTHOR.email}</a>.
            </p>

            <h2>How products are compared</h2>
            <p>Some articles compare brokers, funds or planning tools. Those comparisons follow four rules:</p>
            <ul>
              <li>
                Products are compared on facts from the company&apos;s own published pages, such as fees, expense
                ratios, minimums, account types and ways to get help, each with the date it was read.
              </li>
              <li>
                A commission never decides what an article says, which products it mentions or the order of a list.
                Some of the companies compared here pay the site nothing.
              </li>
              <li>We don&apos;t publish star ratings, and we don&apos;t quote customer reviews as evidence.</li>
              <li>
                Affiliate links are labeled where they appear. The{' '}
                <Link href="/disclosure">affiliate disclosure</Link> explains how they work.
              </li>
            </ul>

            <h2>Advertising</h2>
            <p>
              The site shows display ads, placed by an ad network. Advertisers don&apos;t choose, see or approve
              articles before they&apos;re published.
            </p>

            <h2>Education, not advice</h2>
            <p>
              Articles explain how the rules and the numbers work. They aren&apos;t advice for your situation. See the{' '}
              <Link href="/disclaimer">Financial Disclaimer</Link>.
            </p>

            <p className="text-sm text-charcoal-400">Last updated {LAST_UPDATED}.</p>
          </div>
        </div>
      </section>
    </>
  )
}
