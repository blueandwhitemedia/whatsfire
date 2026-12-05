import Link from 'next/link'
import { type Product, isAffiliate, productLinkProps } from '@/lib/affiliates'
import { AMAZON_LINE } from '@/components/shared/Disclosure'
import SiteIcon from '@/components/icons/SiteIcon'

// A product box for articles (#40.108), built from the central list in lib/affiliates.ts. A product is a plain link
// until its program approves the site; only affiliate links get the "Affiliate link" label (and Amazon's sentence).
interface AffiliateCTAProps {
  product: Product
  variant?: 'inline' | 'card' | 'sidebar'
}

function buttonText(product: Product) {
  return product.retailer === 'Amazon' ? 'See it on Amazon' : `Visit ${product.name}`
}

function SmallPrint({ product, className }: { product: Product; className: string }) {
  if (!isAffiliate(product)) return null
  return (
    <p className={className}>
      {product.retailer === 'Amazon' ? AMAZON_LINE : 'Affiliate link.'}{' '}
      <Link href="/disclosure" className="underline">
        Disclosure
      </Link>
    </p>
  )
}

export default function AffiliateCTA({ product, variant = 'card' }: AffiliateCTAProps) {
  const label = product.kind === 'book' ? 'Book' : 'Planning tool'

  if (variant === 'inline') {
    return (
      <span className="inline-flex items-center gap-1">
        <Link {...productLinkProps(product)} className="text-forest-600 font-medium hover:underline">
          {product.name}
        </Link>
        {isAffiliate(product) && <span className="text-xs text-charcoal-400 italic">(affiliate link)</span>}
      </span>
    )
  }

  if (variant === 'sidebar') {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
        <p className="text-xs font-semibold tracking-wider uppercase text-amber-700 mb-2">{label}</p>
        <h4 className="font-display font-bold text-charcoal text-base mb-1">{product.name}</h4>
        {product.author && <p className="text-xs text-charcoal-600 mb-2">{product.author}</p>}
        <p className="text-sm text-charcoal-600 mb-4">{product.summary}</p>
        <Link {...productLinkProps(product)} className="btn-primary w-full text-center text-sm">
          {buttonText(product)}
        </Link>
        <SmallPrint product={product} className="text-xs text-charcoal-600 text-center mt-2" />
      </div>
    )
  }

  // Card variant (in-article box)
  return (
    <div className="bg-navy rounded-xl p-6 my-8 not-prose">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-10 h-10 bg-amber-500/20 rounded-lg flex items-center justify-center">
          <SiteIcon name="star" className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <p className="text-xs font-semibold tracking-wider uppercase text-amber-400 mb-1">{label}</p>
          <h4 className="font-display font-bold text-white text-lg mb-1">{product.name}</h4>
          <p className="text-white/70 text-sm mb-4">{product.summary}</p>
          <Link {...productLinkProps(product)} className="btn-primary text-sm">
            {buttonText(product)}
          </Link>
          <SmallPrint product={product} className="mt-3 text-xs text-white/60" />
        </div>
      </div>
    </div>
  )
}
