import type { Metadata } from 'next'
import { AUTHOR } from '@/lib/author'
import { breadcrumbJsonLd, jsonLdHtml } from '@/lib/schema'

// Accessibility statement (#40.116), adapted from datingtechniques.com's. Change LAST_REVIEWED only after the checks
// described here are run again (Lighthouse accessibility at phone and laptop widths, keyboard focus).
const LAST_REVIEWED = 'December 4, 2026'

export const metadata: Metadata = {
  title: 'Accessibility',
  description: "How What's FIRE? stays accessible, and how to report a problem.",
  alternates: { canonical: '/accessibility' },
}

export default function AccessibilityPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdHtml(breadcrumbJsonLd([['Accessibility', '/accessibility']]))}
      />

      <section className="bg-navy py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="section-label-amber mb-4">Accessibility</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-6">A site everyone can use</h1>
          <p className="text-white/70 text-lg">What we do to keep What&apos;s FIRE? accessible, and how to tell us when it isn&apos;t.</p>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose-fire">
            <p>
              We want What&apos;s FIRE? to work for everyone, including people who use a screen reader, a keyboard or
              larger text. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.
            </p>

            <h2>How we check</h2>
            <p>
              We check pages with automated accessibility tools at phone and laptop widths, and we check that the
              calculators and forms work with a keyboard and that keyboard focus stays visible. Automated checks
              don&apos;t catch everything, and some parts come from other companies, such as ads, which we can&apos;t
              change.
            </p>

            <h2>Report a problem</h2>
            <p>
              If something doesn&apos;t work for you, email <a href={`mailto:${AUTHOR.email}`}>{AUTHOR.email}</a> and
              tell us the page, what you were trying to do and the device or tools you use. We&apos;ll usually reply
              within two business days, and we&apos;ll fix it or get you the information another way.
            </p>

            <p className="text-sm text-charcoal-400">Last reviewed {LAST_REVIEWED}.</p>
          </div>
        </div>
      </section>
    </>
  )
}
