import type { Metadata } from 'next'
import Link from 'next/link'
import PrivacyChoices from '@/components/analytics/PrivacyChoices'

// Where the footer's "Do Not Sell or Share My Personal Information" link goes (#40.39, #40.115). Wording adapted from
// datingtechniques.com's page; legal copy, so changes need Jonathan's OK.
export const metadata: Metadata = {
  title: 'Your Privacy Choices',
  description:
    "Opt out of the sale or sharing of your personal information on What's FIRE?, and turn off analytics and personalized ads.",
  alternates: { canonical: '/privacy-choices' },
}

export default function PrivacyChoicesPage() {
  return (
    <section className="py-16 bg-cream min-h-[60vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-charcoal mb-8">Your Privacy Choices</h1>
        <div className="prose-fire">
          <p>
            This is where you opt out of the &quot;sale&quot; or &quot;sharing&quot; of your personal information, and of
            targeted advertising, on this site. We don&apos;t sell your information for money, but some U.S. state
            laws count analytics and ad cookies as selling or sharing, so this switch works for everyone, wherever you
            live.
          </p>
          <p>
            Opting out stops Google Analytics and Google Tag Manager from loading for you here, and any ads you see
            won&apos;t be personalized. You&apos;ll still see ads where a page has them.
          </p>
          <PrivacyChoices />
          <p>
            Your choice is saved in a cookie in this browser, so you&apos;d repeat it on another browser or device, or
            after clearing your cookies. If your browser sends a Global Privacy Control signal, we already treat that as
            opting out.
          </p>
          <p>
            <Link href="/privacy">Read the full privacy policy</Link>
          </p>
        </div>
      </div>
    </section>
  )
}
