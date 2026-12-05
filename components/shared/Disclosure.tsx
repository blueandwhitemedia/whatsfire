import Link from 'next/link'

// The line that sits before affiliate links: the FTC wants it close to the link and seen before the click
// (domains/whatsfire.com/affiliate-rules-2026-11-30.md). Amazon's sentence is required word for word wherever its
// links appear, so pages with Amazon links pass amazon.
export const AMAZON_LINE = 'As an Amazon Associate I earn from qualifying purchases.'

interface DisclosureProps {
  variant?: 'default' | 'inline' | 'article'
  amazon?: boolean
}

export default function Disclosure({ variant = 'default', amazon = false }: DisclosureProps) {
  if (variant === 'inline') {
    return (
      <span className="text-xs text-charcoal-400 italic">
        (affiliate link, see{' '}
        <Link href="/disclosure" className="underline hover:text-charcoal">
          disclosure
        </Link>
        )
      </span>
    )
  }

  const where = variant === 'article' ? 'this article' : 'this page'
  return (
    <div className={variant === 'article' ? 'disclosure-banner my-6' : 'disclosure-banner'}>
      <strong className="text-charcoal-600">Affiliate links:</strong> {amazon && `${AMAZON_LINE} `}
      Some links in {where} are affiliate links. If you buy or sign up through one, we may earn a commission, at no extra
      cost to you. A commission doesn&apos;t decide what we write or which products we mention.{' '}
      <Link href="/disclosure" className="underline hover:text-charcoal-600 transition-colors">
        How the site makes money
      </Link>
      .
    </div>
  )
}
