import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <section className="bg-navy py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="section-label-amber mb-4">404</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-6">
          That page isn&apos;t here
        </h1>
        <p className="text-white/80 mb-8">
          The link may be old or mistyped. Try the guides or the FIRE number calculator instead.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/blog" className="bg-amber-500 text-navy font-semibold px-6 py-3 rounded">
            Read the guides
          </Link>
          <Link href="/fire-number-calculator" className="border border-white/40 text-white px-6 py-3 rounded">
            Calculate your FIRE number
          </Link>
        </div>
      </div>
    </section>
  )
}
