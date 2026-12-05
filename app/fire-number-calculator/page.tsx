import type { Metadata } from 'next'
import Link from 'next/link'
import FireCalculator from '@/components/calculator/FireCalculator'
import CTABanner from '@/components/shared/CTABanner'

export const metadata: Metadata = {
  title: 'FIRE Number Calculator: How Much Do You Need to Retire Early?',
  description:
    'Calculate your FIRE number, the amount you need invested to retire early, from your spending, savings and expected return. Free, no sign-up.',
  keywords: [
    'FIRE number calculator',
    'how much to retire early',
    'financial independence calculator',
    'early retirement number',
    '4% rule calculator',
  ],
}

export default function FireNumberCalculatorPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="section-label-amber mb-3">Free Tool</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            FIRE Number Calculator
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            See how much you need invested to retire early, and how many years it&apos;ll take at your current savings rate.
          </p>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-16 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FireCalculator />
        </div>
      </section>

      {/* Explanation */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-charcoal mb-6">
            How Does the FIRE Number Calculator Work?
          </h2>
          <div className="prose-fire">
            <h3>The 4% Rule</h3>
            <p>
              Your FIRE number is based on the <strong>4% safe withdrawal rate</strong>, a rule of thumb from William Bengen&apos;s 1994 study of U.S. returns since 1926: take 4% in the first year, raise that amount with inflation each year, and in his data a half-stock, half-bond portfolio never ran out in less than 33 years. It was tested on 30-year retirements, so people retiring in their 30s or 40s often use 3% to 3.5% instead (<a href="/blog/fire-basics/the-4-percent-rule-explained">the research behind the 4% rule</a>).
            </p>
            <p>
              <strong>FIRE Number = Annual Expenses ÷ Withdrawal Rate</strong>
            </p>
            <p>
              If you spend $50,000/year and use the 4% rule: $50,000 ÷ 0.04 = <strong>$1,250,000</strong>
            </p>
            <p>
              For every spending level from $20,000 to $250,000 at four withdrawal rates, see the{' '}
              <Link href="/fire-number-table">FIRE Number Table</Link>.
            </p>

            <h3>Years to FIRE Formula</h3>
            <p>
              Once you know your FIRE number, the calculator estimates how long it will take to reach it based on:
            </p>
            <ul>
              <li>Your current savings</li>
              <li>How much you contribute each year</li>
              <li>Your expected investment return after inflation (it starts at 7%; try 5% as well, because no one knows future returns)</li>
            </ul>

            <h3>What&apos;s a Good Savings Rate?</h3>
            <p>
              The biggest driver of your FIRE timeline is your <strong>savings rate</strong>, the share of your take-home pay you invest. Starting from nothing at 25, with a 5% return after inflation and a target of 25 times your spending:
            </p>
            <ul>
              <li><strong>15%:</strong> about 43 years, so retiring in your late 60s</li>
              <li><strong>30%:</strong> about 28 years, in your early 50s</li>
              <li><strong>50%:</strong> about 17 years, in your early 40s</li>
              <li><strong>70%:</strong> about 9 years, in your mid 30s</li>
            </ul>

            <h3>Important Caveats</h3>
            <p>
              This calculator provides estimates based on simplified assumptions. Actual results will vary based on market returns, inflation, tax changes, and life circumstances. This is not financial advice. For a plan built around your own situation, talk to a qualified financial adviser.
            </p>
          </div>
        </div>
      </section>

      <CTABanner
        headline="Turn your number into a plan"
        subheadline="Get the free FIRE Starter Kit: how long it takes at your savings rate, which account gets the next dollar, and how to reach your money before 59½."
        ctaText="Get the Free Starter Kit"
        variant="navy"
      />
    </>
  )
}
