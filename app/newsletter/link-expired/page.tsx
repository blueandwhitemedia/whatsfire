import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'That link didn’t work', robots: { index: false, follow: false } }

export default function LinkExpiredPage() {
  return (
    <section className="py-16 bg-cream min-h-[60vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="section-label-amber-dark mb-3">Newsletter</p>
        <h1 className="font-display text-3xl font-bold text-charcoal mb-4">That link didn&apos;t work.</h1>
        <p className="text-lg text-charcoal-600 mb-8">
          Confirmation links last a week, so this one may have expired. Please sign up again and we&apos;ll send a new
          one.
        </p>
        <Link href="/start-here#email" className="btn-primary">
          Sign up again
        </Link>
      </div>
    </section>
  )
}
