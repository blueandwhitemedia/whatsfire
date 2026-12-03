import { affiliates } from '@/lib/affiliates'

// Use inside MDX articles: <AffiliateLink id="projectionlab">ProjectionLab</AffiliateLink>
// The URL comes from lib/affiliates.ts, so links are managed in one place and always carry rel="sponsored".
export default function AffiliateLink({ id, children }: { id: string; children: React.ReactNode }) {
  const affiliate = affiliates[id]
  if (!affiliate) throw new Error(`Unknown affiliate id: ${id}`)
  return (
    <a href={affiliate.url} target="_blank" rel="nofollow noopener sponsored">
      {children}
    </a>
  )
}
