import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { newsletterOpen } from '@/lib/newsletter'
import SignupEvent from '@/components/analytics/SignupEvent'

// Where the confirm link lands, and the signup's conversion page: SignupEvent sends GA4's sign_up key event (#40.46).
export const metadata: Metadata = { title: 'You’re on the list', robots: { index: false, follow: false } }

export default function ConfirmedPage() {
  if (!newsletterOpen()) notFound()
  return (
    <section className="py-16 bg-cream min-h-[60vh]">
      <SignupEvent />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="section-label-amber-dark mb-3">Confirmed</p>
        <h1 className="font-display text-3xl font-bold text-charcoal mb-4">You&apos;re on the list.</h1>
        <p className="text-lg text-charcoal-600 mb-8">
          Thanks. Your FIRE Starter Kit is ready below, and we&apos;ve emailed you a link to it too. New guides will
          follow, at most once a week.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          {/* A plain link to the PDF in public/downloads/: it opens in the browser's PDF viewer, where it can be saved. */}
          <a href="/downloads/whats-fire-starter-kit.pdf" className="btn-primary">
            Download the Starter Kit (PDF)
          </a>
          <Link href="/start-here" className="btn-secondary">
            Start here
          </Link>
        </div>
      </div>
    </section>
  )
}
