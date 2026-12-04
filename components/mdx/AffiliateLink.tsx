import { affiliates, affiliateLinkProps } from '@/lib/affiliates'

// Use inside MDX articles: <AffiliateLink id="projectionlab">ProjectionLab</AffiliateLink>
// The URL comes from lib/affiliates.ts, so links are managed in one place and always carry rel="sponsored" and the
// attributes Tag Manager uses for affiliate_click.
export default function AffiliateLink({ id, children }: { id: string; children: React.ReactNode }) {
  const affiliate = affiliates[id]
  if (!affiliate) throw new Error(`Unknown affiliate id: ${id}`)
  return (
    <a {...affiliateLinkProps(affiliate)}>
      {children}
    </a>
  )
}
