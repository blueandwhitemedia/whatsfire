// schema.org structured data shared by every page (#40.64). Organization and WebSite go on every page from the root
// layout; pages add their own Article or BreadcrumbList. FAQ markup is left out on purpose: Google shows FAQ rich
// results only for government and health sites since 2023.

export const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://whatsfire.com'
export const SITE_NAME = "What's FIRE?"

/** The default share image (app/opengraph-image.png), 1200 x 630. */
export const SHARE_IMAGE = { url: `${SITE}/opengraph-image.png`, width: 1200, height: 630 }

const ORG_ID = `${SITE}/#organization`

export const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: SITE_NAME,
      url: SITE,
      // The question-mark icon from Logo A, 180 x 180 (app/apple-icon.png).
      logo: { '@type': 'ImageObject', url: `${SITE}/apple-icon.png`, width: 180, height: 180 },
      parentOrganization: { '@type': 'Organization', name: 'Blue and White Media Inc.' },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      name: SITE_NAME,
      url: SITE,
      inLanguage: 'en-US',
      publisher: { '@id': ORG_ID },
    },
  ],
}

export const publisherRef = { '@id': ORG_ID }

/** BreadcrumbList from [name, path] pairs, starting after Home. */
export function breadcrumbJsonLd(trail: [string, string][]) {
  const items: [string, string][] = [['Home', '/'], ...trail]
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: `${SITE}${path === '/' ? '' : path}`,
    })),
  }
}

/** Renders JSON-LD safely: "<" is escaped so text can never close the script tag. */
export const jsonLdHtml = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') })
