import { getProduct, productLinkProps } from '@/lib/affiliates'

// Use inside MDX articles: <AffiliateLink id="projectionlab">ProjectionLab</AffiliateLink>
// Any product in lib/affiliates.ts. It's a plain link until the product's program approves the site, then an affiliate
// link with rel="sponsored" and the attributes Tag Manager uses for affiliate_click. The article page adds the
// disclosure line when any of these links is an affiliate link.
export default function AffiliateLink({ id, children }: { id: string; children: React.ReactNode }) {
  return <a {...productLinkProps(getProduct(id))}>{children}</a>
}
