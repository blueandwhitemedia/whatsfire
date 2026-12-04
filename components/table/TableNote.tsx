import Link from 'next/link'

// The not-advice line that sits directly under each table (niche rules: the Financial Disclaimer beside the numbers).
export default function TableNote() {
  return (
    <p className="not-prose -mt-3 mb-6 rounded-lg border border-amber-100 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-charcoal-600">
      <strong className="text-charcoal">An illustration for learning, not advice or a prediction.</strong> The figures
      are before income tax and leave out Social Security, pensions and any other income. See the{' '}
      <Link href="/disclaimer" className="font-semibold text-forest-600 underline underline-offset-2 hover:text-navy">
        Financial Disclaimer
      </Link>
      .
    </p>
  )
}
