import Link from 'next/link'
import { AUTHOR } from '@/lib/author'

// The author box at the end of every article (author-2026-12-01.md, section 2). No photo, no avatar.
export default function AuthorBio() {
  return (
    <div className="bg-cream rounded-xl p-5 border border-surface-border">
      <p className="text-sm text-charcoal-600 leading-relaxed">
        <Link href={AUTHOR.path} className="font-display font-semibold text-charcoal hover:underline">
          {AUTHOR.name}
        </Link>{' '}
        started What&apos;s FIRE? in 2026. He has been saving and investing toward financial independence since 2017,
        and he writes here about what comes after the basics: accounts, tax rules, withdrawal rates and getting money
        out before 59½. He isn&apos;t a financial adviser, and every figure on this page links to its source.{' '}
        <Link href={AUTHOR.path} className="font-semibold text-forest hover:underline">
          More about Jonathan
        </Link>
      </p>
    </div>
  )
}
