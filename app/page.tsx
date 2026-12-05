import type { Metadata } from 'next'
import Link from 'next/link'
import Hero from '@/components/home/Hero'
import PillarGrid from '@/components/home/PillarGrid'
import RecentPosts from '@/components/home/RecentPosts'
import CTABanner from '@/components/shared/CTABanner'
import SiteIcon from '@/components/icons/SiteIcon'

export const metadata: Metadata = {
  title: "What's FIRE? A Guide to Financial Independence and Early Retirement",
  description:
    'Learn how to achieve financial independence and retire early. Plain-English guides, calculators, and tools for every income level. Calculate your FIRE number today.',
}

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* FIRE explainer strip */}
      <section className="py-16 bg-cream border-b border-surface-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="section-label mb-3">The FIRE Concept</p>
            <h2 className="font-display text-display-md font-bold text-charcoal">
              So, what exactly is FIRE?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {([
              {
                step: '01',
                icon: 'saving',
                title: 'Save Aggressively',
                body: 'The higher your savings rate, the sooner you get there, because you need less to live on and put more away each year. At a 50% savings rate, every year of work pays for a year of spending.',
              },
              {
                step: '02',
                icon: 'investing',
                title: 'Invest in Index Funds',
                body: 'The FIRE approach puts the savings into low-cost index funds, using tax-advantaged accounts like 401(k)s and IRAs first. Over decades, growth on that money does much of the work.',
              },
              {
                step: '03',
                icon: 'goal',
                title: 'Reach Your FIRE Number',
                body: 'Your FIRE number is 25 times a year of spending, the target behind the 4% rule. In U.S. market history since 1926, a 4% first-year withdrawal, raised with inflation each year, lasted at least 30 years. Longer retirements call for a lower rate.',
                link: { label: 'How the 4% rule was tested', href: '/blog/fire-basics/the-4-percent-rule-explained' },
              },
            ] as const).map((item) => (
              <div key={item.step} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-navy rounded-2xl text-white mb-4">
                  <SiteIcon name={item.icon} className="w-9 h-9" />
                </div>
                <p className="section-label-amber-dark mb-2">Step {item.step}</p>
                <h3 className="font-display text-xl font-bold text-charcoal mb-3">{item.title}</h3>
                <p className="text-charcoal-600 text-sm leading-relaxed">{item.body}</p>
                {'link' in item && (
                  <Link
                    href={item.link.href}
                    className="inline-block mt-3 text-sm font-semibold text-forest-700 underline underline-offset-4 hover:text-navy"
                  >
                    {item.link.label}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <PillarGrid />

      <RecentPosts />

      <CTABanner
        headline="Calculate your FIRE number in 60 seconds."
        subheadline="Use the free calculator to estimate how many years until you could retire, and what would bring that date closer."
        ctaText="Try the Calculator"
        ctaHref="/fire-number-calculator"
        variant="amber"
      />
    </>
  )
}
