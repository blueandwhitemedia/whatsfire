import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { newsletterOpen } from '@/lib/newsletter'

// Where the confirm link lands, and the signup's conversion page (for GA4 once it's added).
export const metadata: Metadata = { title: 'You’re on the list', robots: { index: false, follow: false } }

export default function ConfirmedPage() {
  if (!newsletterOpen()) notFound()
  return (
    <section className="py-16 bg-cream min-h-[60vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="section-label-amber mb-3">Confirmed</p>
        <h1 className="font-display text-3xl font-bold text-charcoal mb-4">You&apos;re on the list.</h1>
        <p className="text-lg text-charcoal-600 mb-8">
          Thanks. A welcome email is on its way, and new guides will follow, at most once a week.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link href="/start-here" className="btn-primary">
            Start here
          </Link>
          <Link href="/fire-number-calculator" className="btn-secondary">
            FIRE number calculator
          </Link>
        </div>
      </div>
    </section>
  )
}
