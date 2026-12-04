import type { Metadata } from 'next'
import Link from 'next/link'
import EmailCapture from '@/components/home/EmailCapture'
import SiteIcon from '@/components/icons/SiteIcon'

// Written for readers who already save and invest (audience decision, Nov 30, 2026: domains/whatsfire.com/brief.md).
// Each step points at the site's best first pages. Figures here are arithmetic or come from those pages' sources.
export const metadata: Metadata = {
  title: 'Start Here: The First Pages to Read If You Already Invest',
  description:
    'Already saving and investing? Start with these pages: what FIRE looks like in numbers, your FIRE number, the withdrawal research, the accounts and where to keep them.',
}

const STEPS = [
  {
    number: '01',
    title: 'See FIRE in numbers',
    body: 'What financial independence means in dollars, how few people actually do it, and what the withdrawal research says once a retirement runs past 30 years.',
    links: [{ label: 'What Is FIRE? The movement explained with real numbers', href: '/blog/fire-basics/what-is-fire' }],
  },
  {
    number: '02',
    title: 'Work out your number',
    body: 'Your FIRE number is a year of spending divided by your withdrawal rate: 25 times spending at 4%, about 28.6 times at 3.5%. Look up any amount in the table, or put your own figures into the calculator.',
    links: [
      { label: 'How to calculate your FIRE number', href: '/blog/fire-basics/how-to-calculate-your-fire-number' },
      { label: 'The FIRE Number Table', href: '/fire-number-table' },
      { label: 'FIRE Number Calculator', href: '/fire-number-calculator' },
    ],
  },
  {
    number: '03',
    title: 'Test the withdrawal rate',
    body: 'The 4% rule comes from a 1994 study of 30-year retirements. See what it was tested on, what later research found for 35, 40 and 50 years, and why the first few years of a retirement matter most.',
    links: [{ label: 'The 4% rule explained', href: '/blog/fire-basics/the-4-percent-rule-explained' }],
  },
  {
    number: '04',
    title: 'Use the accounts fully',
    body: 'How a 401(k) and a Roth IRA fit together, which to fund first, how each works if you stop before 59½, and how some plans let far more go into Roth through after-tax contributions.',
    links: [
      { label: '401(k) vs Roth IRA', href: '/blog/accounts/401k-vs-roth-ira' },
      { label: 'The mega backdoor Roth', href: '/blog/accounts/mega-backdoor-roth' },
    ],
  },
  {
    number: '05',
    title: 'Choose where to keep it',
    body: 'Fees come out of your return every year. Compare two of the big low-cost brokers on their own published fees, funds and service.',
    links: [{ label: 'Fidelity vs Vanguard', href: '/blog/investing/fidelity-vs-vanguard' }],
  },
]

// The same worked examples as the variants table in the What Is FIRE? article (spending x 25 at 4%).
const SIZES = [
  { type: 'Lean FIRE', spending: '$35,000 a year', target: '$875,000 at 4%', icon: 'lean-fire', desc: 'A smaller budget, so a smaller target.' },
  { type: 'FIRE', spending: '$71,730 a year', target: '$1,793,250 at 4%', icon: 'fire', desc: 'About average U.S. household spending in 2025, without personal insurance and pensions.' },
  { type: 'Fat FIRE', spending: '$150,000 a year', target: '$3,750,000 at 4%', icon: 'fat-fire', desc: 'A larger budget, and a target to match.' },
] as const

export default function StartHerePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="section-label-amber mb-4">Already investing?</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-6">
            Start Here.
          </h1>
          <p className="text-lg text-white/70 leading-relaxed">
            You already save and invest. These are the pages to read first: how big the target is and what the
            research says about it, how to get more into the right accounts, and where to keep the money. Every
            figure links to its source and shows when it was checked.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20 bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {STEPS.map((step, i) => (
              <div key={step.number} className="relative">
                {/* Connector line */}
                {i < STEPS.length - 1 && (
                  <div className="absolute left-8 top-16 bottom-[-3rem] w-0.5 bg-surface-border" />
                )}
                <div className="flex items-start gap-6">
                  {/* Step number */}
                  <div className="flex-shrink-0 w-16 h-16 bg-navy rounded-2xl flex items-center justify-center">
                    <span className="font-display text-sm font-bold text-amber-400">{step.number}</span>
                  </div>
                  {/* Content */}
                  <div className="flex-1 pb-2">
                    <h2 className="font-display text-xl font-bold text-charcoal mb-3">
                      {step.title}
                    </h2>
                    <p className="text-charcoal-600 leading-relaxed mb-4">{step.body}</p>
                    <ul className="flex flex-col gap-2">
                      {step.links.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-600 hover:text-forest-700 transition-colors"
                          >
                            {link.label}
                            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FIRE sizes */}
      <section className="py-16 bg-white border-y border-surface-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="section-label mb-3">The FIRE Spectrum</p>
            <h2 className="font-display text-2xl font-bold text-charcoal">
              FIRE isn&apos;t one-size-fits-all
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {SIZES.map((item) => (
              <div key={item.type} className="card text-center">
                <SiteIcon name={item.icon} className="w-12 h-12 mx-auto mb-3 text-navy" />
                <h3 className="font-display font-bold text-charcoal text-lg mb-1">{item.type}</h3>
                <p className="text-amber-700 text-sm font-semibold">{item.spending}</p>
                <p className="text-charcoal text-sm font-semibold mb-3">{item.target}</p>
                <p className="text-charcoal-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-charcoal-400 mt-6">
            The labels are informal and the spending figures are examples. More in{' '}
            <Link href="/blog/fire-basics/what-is-fire" className="underline underline-offset-2 hover:text-charcoal">
              What Is FIRE?
            </Link>
            , with the BLS source for the average.
          </p>
        </div>
      </section>

      {/* Email capture */}
      <section id="email" className="py-20 bg-cream">
        <div className="max-w-lg mx-auto px-4 sm:px-6 lg:px-8">
          <EmailCapture
            variant="card"
            source="start-here"
            headline="Get the FIRE Starter Kit"
            description="A free guide for people already investing: your FIRE number, your timeline, which account gets the next dollar, the 2026 and 2027 limits, and a one-page plan you can fill in."
          />
        </div>
      </section>
    </>
  )
}
