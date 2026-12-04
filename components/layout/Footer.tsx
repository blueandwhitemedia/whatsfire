import Image from 'next/image'
import Link from 'next/link'

const CONTENT_LINKS = [
  { label: 'FIRE Basics', href: '/blog/fire-basics' },
  { label: 'Investing', href: '/blog/investing' },
  { label: 'Saving', href: '/blog/saving' },
  { label: 'Retirement', href: '/blog/retirement' },
  { label: 'Tax Strategy', href: '/blog/tax-strategy' },
  { label: 'Healthcare', href: '/blog/healthcare' },
  { label: 'Debt', href: '/blog/debt' },
  { label: 'Side Hustle', href: '/blog/side-hustle' },
]

const TOOLS_LINKS = [
  { label: 'FIRE Number Calculator', href: '/fire-number-calculator' },
  { label: 'FIRE Number Table', href: '/fire-number-table' },
  { label: 'Resources', href: '/resources' },
  { label: 'Start Here', href: '/start-here' },
  { label: 'Blog', href: '/blog' },
]

const LEGAL_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Editorial Policy', href: '/editorial-policy' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Disclaimer', href: '/disclaimer' },
  { label: 'Terms of Use', href: '/terms' },
  { label: 'Affiliate Disclosure', href: '/disclosure' },
  { label: 'Accessibility', href: '/accessibility' },
  // The opt-out link U.S. state privacy laws ask for, on every page (#40.39).
  { label: 'Do Not Sell or Share My Personal Information', href: '/privacy-choices' },
]

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      {/* CTA band */}
      <div className="bg-amber-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-display font-bold text-navy text-lg">
              Get the free FIRE Starter Kit.
            </p>
            <p className="text-navy/80 text-sm mt-1">
              Your number, your timeline and where the next dollar goes, with the 2026 and 2027 limits.
            </p>
          </div>
          <Link href="/start-here#email" className="btn-secondary shrink-0">
            Get the Free Guide
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center">
              <Image src="/brand/logo-white.svg" alt="What's FIRE?" width={174} height={28} className="h-7 w-auto" unoptimized />
            </Link>
            <p className="mt-3 text-sm text-white/60 leading-relaxed">
              Plain-English guides to financial independence and early retirement, for every income level.
            </p>
            <p className="mt-4 text-xs text-white/60">
              © {new Date().getFullYear()} Blue and White Media Inc. What&apos;s FIRE? is owned and operated by Blue and White Media Inc.
            </p>
          </div>

          {/* Topics */}
          <div>
            <h2 className="text-xs font-semibold tracking-[0.15em] uppercase text-amber-500 mb-4">
              Topics
            </h2>
            <ul className="space-y-2">
              {CONTENT_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools */}
          <div>
            <h2 className="text-xs font-semibold tracking-[0.15em] uppercase text-amber-500 mb-4">
              Tools & Guides
            </h2>
            <ul className="space-y-2">
              {TOOLS_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h2 className="text-xs font-semibold tracking-[0.15em] uppercase text-amber-500 mb-4">
              Company
            </h2>
            <ul className="space-y-2">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-10 pt-8 border-t border-white/10">
          <p className="text-xs text-white/60 leading-relaxed max-w-4xl">
            <strong className="text-white/80">Disclaimer:</strong> The information on What&apos;s FIRE? is for educational purposes only and is not financial, tax, or legal advice. Always consult a qualified financial advisor before making investment decisions. Some links on this site are affiliate links, and we may earn a commission at no extra cost to you. See our{' '}
            <Link href="/disclosure" className="underline hover:text-white transition-colors">
              affiliate disclosure
            </Link>{' '}
            for details.
          </p>
        </div>
      </div>
    </footer>
  )
}
