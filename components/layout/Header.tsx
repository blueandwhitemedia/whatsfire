'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { cn } from '@/lib/utils'

// The topics come from the layout: only topics with at least one article (lib/topics.ts, #40.21). The desktop bar fits
// three next to Calculator and Resources at 1024px and four from 1280px (a fourth wrapped onto two rows at 1024);
// the phone menu lists them all.
const DESKTOP_TOPICS = 4

export default function Header({ topics }: { topics: { label: string; href: string }[] }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-surface-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo A, "Flame dot" (approved Dec 1 and Dec 3, board #12.13 and #40.127). Source files:
              domains/whatsfire.com/logo/a-flame-dot. */}
          <Link href="/" className="flex items-center flex-shrink-0">
            <Image src="/brand/logo.svg" alt="What's FIRE?" width={174} height={28} className="h-7 w-auto" priority unoptimized />
          </Link>

          {/* Desktop nav: from 1024px. Between 768 and 1024 the links and buttons didn't fit and ran 95px off screen. */}
          <nav className="hidden lg:flex items-center gap-1">
            {topics.slice(0, DESKTOP_TOPICS).map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'px-3 py-2 text-sm font-medium text-charcoal-600 hover:text-navy rounded-md hover:bg-white transition-colors duration-150',
                  i >= 3 && 'hidden xl:block'
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/fire-number-calculator"
              className="px-3 py-2 text-sm font-medium text-charcoal-600 hover:text-navy rounded-md hover:bg-white transition-colors duration-150"
            >
              Calculator
            </Link>
            <Link
              href="/resources"
              className="px-3 py-2 text-sm font-medium text-charcoal-600 hover:text-navy rounded-md hover:bg-white transition-colors duration-150"
            >
              Resources
            </Link>
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link href="/start-here" className="text-sm font-semibold text-navy hover:text-forest-600 transition-colors">
              Start Here
            </Link>
            <Link href="/start-here#email" className="btn-primary text-sm px-4 py-2">
              Free Starter Kit
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 rounded-md text-charcoal hover:bg-white transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          'lg:hidden border-t border-surface-border bg-cream transition-all duration-200',
          mobileOpen ? 'block' : 'hidden'
        )}
      >
        <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
          {topics.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3 py-2.5 text-sm font-medium text-charcoal rounded-md hover:bg-white transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/fire-number-calculator"
            className="px-3 py-2.5 text-sm font-medium text-charcoal rounded-md hover:bg-white transition-colors"
            onClick={() => setMobileOpen(false)}
          >
            Calculator
          </Link>
          <Link
            href="/resources"
            className="px-3 py-2.5 text-sm font-medium text-charcoal rounded-md hover:bg-white transition-colors"
            onClick={() => setMobileOpen(false)}
          >
            Resources
          </Link>
          <div className="pt-2 border-t border-surface-border mt-2">
            <Link
              href="/start-here#email"
              className="btn-primary w-full text-center"
              onClick={() => setMobileOpen(false)}
            >
              Get the Free FIRE Starter Kit
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}
