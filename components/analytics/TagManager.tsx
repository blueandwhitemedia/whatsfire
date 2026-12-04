import Script from 'next/script'
import { gtmBootstrap, isGtmEnabled } from '@/lib/analytics'

// On every page (root layout). Renders nothing unless analytics is switched on for production (lib/analytics.ts).
export default function TagManager() {
  if (!isGtmEnabled()) return null
  // After the page has loaded, so Tag Manager and gtag never hold up the first render on phones.
  return (
    <Script id="whatsfire-gtm" strategy="lazyOnload">
      {gtmBootstrap()}
    </Script>
  )
}
