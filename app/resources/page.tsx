import type { Metadata } from 'next'
import Link from 'next/link'
import { type Product, getProductsByGroup, isAffiliate, productLinkProps } from '@/lib/affiliates'
import { AMAZON_LINE } from '@/components/shared/Disclosure'
import CTABanner from '@/components/shared/CTABanner'
import SiteIcon, { type IconName } from '@/components/icons/SiteIcon'

// Books and tools (page-plan.md: "affiliate links only where a program approved the site"). Everything listed comes
// from lib/affiliates.ts. The books are Amazon affiliate links on the shared tag; the planning tools are plain links
// until their programs approve the site (#40.26, #40.108). Visible copy here needs Jonathan's OK.
export const metadata: Metadata = {
  title: 'FIRE Books and Tools',
  description:
    'Books on financial independence and index investing, and two planning tools with free plans. How each was chosen, and which links pay us.',
  alternates: { canonical: '/resources' },
}

const CHECKED = 'December 4, 2026'

const FREE_TOOLS = [
  {
    title: 'FIRE Number Calculator',
    desc: 'Your FIRE number and the years it could take to reach it, from your spending, savings, expected return and withdrawal rate.',
    href: '/fire-number-calculator',
    cta: 'Use the calculator',
  },
  {
    title: 'FIRE Number Table',
    desc: 'What $500,000 to $10 million supports a year at four withdrawal rates, and what you need for spending from $20,000 to $250,000.',
    href: '/fire-number-table',
    cta: 'See the table',
  },
  {
    title: 'Mega Backdoor Roth Calculator',
    desc: 'Your room for after-tax 401(k) contributions in the tax year you pick, inside the mega backdoor Roth guide.',
    href: '/blog/accounts/mega-backdoor-roth',
    cta: 'Open the guide',
  },
  {
    title: 'FIRE Starter Kit',
    desc: 'A free guide: your FIRE number, your timeline, where the next dollar goes, and the 2026 and 2027 limits.',
    href: '/start-here#email',
    cta: 'Get the free guide',
  },
]

function SectionHeading({ icon, children }: { icon: IconName; children: React.ReactNode }) {
  return (
    <h2 className="font-display text-2xl font-bold text-charcoal mb-3 flex items-center gap-2.5">
      <SiteIcon name={icon} className="w-7 h-7 flex-shrink-0 text-navy" />
      {children}
    </h2>
  )
}

function ToolCard({ tool }: { tool: Product }) {
  return (
    <div className="bg-white rounded-xl border border-surface-border p-6 flex flex-col">
      <h3 className="font-display font-bold text-charcoal text-lg mb-2">{tool.name}</h3>
      <p className="text-charcoal-600 text-sm mb-3">{tool.summary}</p>
      {tool.price && (
        <p className="text-sm text-charcoal mb-1">
          <strong>Price:</strong> {tool.price}
        </p>
      )}
      {tool.priceSource && (
        <p className="text-xs text-charcoal-600 mb-5">
          From{' '}
          <a href={tool.priceSource} target="_blank" rel="noopener" className="underline hover:text-charcoal">
            {tool.priceSource.replace(/^https:\/\/(www\.)?/, '')}
          </a>
          , checked {CHECKED}.
        </p>
      )}
      <div className="mt-auto">
        <Link {...productLinkProps(tool)} className="btn-outline">
          Visit {tool.name}
        </Link>
        {isAffiliate(tool) && <p className="text-xs text-charcoal-600 mt-2">Affiliate link</p>}
      </div>
    </div>
  )
}

function BookCard({ book }: { book: Product }) {
  return (
    <div className="bg-white rounded-xl border border-surface-border p-6 flex flex-col">
      <h3 className="font-display font-bold text-charcoal text-lg leading-snug">{book.name}</h3>
      <p className="text-sm text-charcoal-600 mt-1">{book.author}</p>
      <p className="text-xs text-charcoal-600 mb-3">{book.edition}</p>
      <p className="text-charcoal-600 text-sm mb-5">{book.summary}</p>
      <div className="mt-auto">
        <Link {...productLinkProps(book)} className="btn-outline">
          See it on Amazon
        </Link>
        {isAffiliate(book) && <p className="text-xs text-charcoal-600 mt-2">Affiliate link</p>}
      </div>
    </div>
  )
}

export default function ResourcesPage() {
  const planning = getProductsByGroup('planning')
  const ideas = getProductsByGroup('ideas')
  const investing = getProductsByGroup('investing')

  return (
    <>
      {/* Hero */}
      <section className="bg-navy py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="section-label-amber mb-3">Books and tools</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">FIRE Books and Tools</h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Books that explain financial independence and index investing, and planning tools for testing your own
            numbers.
          </p>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* How the list is chosen, and which links pay: before the first affiliate link (FTC) */}
          <div className="bg-white rounded-xl border border-surface-border p-6 text-sm text-charcoal-600 space-y-3">
            <h2 className="font-display text-lg font-bold text-charcoal">How this list works</h2>
            <p>
              Each book and tool is here because it does one job well for someone working toward financial
              independence: explaining the ideas, explaining index investing, or testing a plan. Nobody paid to be
              listed, and the order isn&apos;t by commission.
            </p>
            <p>
              <strong className="text-charcoal">Book links go to Amazon.</strong> {AMAZON_LINE}
            </p>
            <p>
              <strong className="text-charcoal">Tool links are plain links.</strong> No tool company pays us right
              now. If that changes, the link will be labeled.
            </p>
            <p>
              Prices and editions were checked on {CHECKED}. See{' '}
              <Link href="/editorial-policy" className="underline hover:text-charcoal">
                how we compare products
              </Link>{' '}
              and{' '}
              <Link href="/disclosure" className="underline hover:text-charcoal">
                how the site makes money
              </Link>
              .
            </p>
          </div>

          {/* Free tools on this site */}
          <div className="mt-12">
            <SectionHeading icon="calculator">Free tools on this site</SectionHeading>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              {FREE_TOOLS.map((tool) => (
                <div key={tool.title} className="bg-amber-50 border border-amber-100 rounded-xl p-6 flex flex-col">
                  <h3 className="font-display font-bold text-charcoal text-lg mb-2">{tool.title}</h3>
                  <p className="text-charcoal-600 text-sm mb-4">{tool.desc}</p>
                  <div className="mt-auto">
                    <Link href={tool.href} className="btn-primary">
                      {tool.cta}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Planning tools */}
          <div className="mt-12">
            <SectionHeading icon="goal">Planning tools: test your whole plan</SectionHeading>
            <p className="text-charcoal-600 max-w-3xl">
              The FIRE Number Calculator gives you a target. These model your whole plan year by year, and both have a
              free plan. Here&apos;s what each free plan covers and what the paid plan adds.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              {planning.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>

          {/* Books */}
          <div className="mt-12">
            <SectionHeading icon="fire-basics">Books: the ideas behind FIRE</SectionHeading>
            <p className="text-xs text-charcoal-600">Book links go to Amazon. {AMAZON_LINE}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              {ideas.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </div>

          <div className="mt-12">
            <SectionHeading icon="investing">Books: index fund investing</SectionHeading>
            <p className="text-xs text-charcoal-600">Book links go to Amazon. {AMAZON_LINE}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {investing.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
            <p className="text-charcoal-600 mt-6 max-w-3xl">
              Choosing where to buy index funds?{' '}
              <Link href="/blog/investing/fidelity-vs-vanguard" className="text-forest-700 underline hover:text-charcoal">
                Fidelity vs Vanguard
              </Link>{' '}
              compares two of the big brokerages on fees, funds and accounts, and the{' '}
              <Link href="/blog/investing" className="text-forest-700 underline hover:text-charcoal">
                investing articles
              </Link>{' '}
              cover the rest.
            </p>
          </div>
        </div>
      </section>

      <CTABanner variant="navy" />
    </>
  )
}
