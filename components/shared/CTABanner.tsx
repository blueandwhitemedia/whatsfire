import Link from 'next/link'

interface CTABannerProps {
  headline?: string
  subheadline?: string
  ctaText?: string
  ctaHref?: string
  variant?: 'amber' | 'navy' | 'forest'
}

export default function CTABanner({
  headline = 'Get the free FIRE Starter Kit',
  subheadline = 'Your FIRE number, how long it takes, where the next dollar goes and how to reach your money before 59½.',
  ctaText = 'Get the Free Guide',
  ctaHref = '/start-here#email',
  variant = 'navy',
}: CTABannerProps) {
  const bg = {
    amber: 'bg-amber-500',
    navy: 'bg-navy',
    forest: 'bg-forest-600',
  }[variant]

  const headlineColor = {
    amber: 'text-navy',
    navy: 'text-white',
    forest: 'text-white',
  }[variant]

  const subColor = {
    amber: 'text-navy/80',
    navy: 'text-white/70',
    forest: 'text-white/70',
  }[variant]

  // The small label above the headline: amber on navy, navy on amber, pale amber on green (each 4.5:1 or more).
  const labelColor = {
    amber: 'text-navy',
    navy: 'text-amber-500',
    forest: 'text-amber-100',
  }[variant]

  const btnClass = {
    amber: 'btn-secondary',
    navy: 'btn-primary',
    forest: 'btn-primary',
  }[variant]

  return (
    <section className={`${bg} py-16`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className={`text-xs font-semibold tracking-[0.15em] uppercase ${labelColor} mb-3`}>Free Resource</p>
        <h2 className={`font-display text-display-md font-bold ${headlineColor} mb-4`}>
          {headline}
        </h2>
        <p className={`text-lg ${subColor} mb-8 max-w-2xl mx-auto`}>
          {subheadline}
        </p>
        <Link href={ctaHref} className={btnClass}>
          {ctaText}
        </Link>
      </div>
    </section>
  )
}
