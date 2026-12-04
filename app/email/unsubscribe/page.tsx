import type { Metadata } from 'next'
import UnsubscribeButton from './UnsubscribeButton'

// From the link in every newsletter email. The button posts the link's signed token to /api/email/unsubscribe.
export const metadata: Metadata = { title: 'Unsubscribe', robots: { index: false, follow: false } }

export default function UnsubscribePage() {
  return (
    <section className="py-16 bg-cream min-h-[60vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="section-label-amber-dark mb-3">Newsletter</p>
        <h1 className="font-display text-3xl font-bold text-charcoal mb-6">Unsubscribe</h1>
        <UnsubscribeButton />
      </div>
    </section>
  )
}
