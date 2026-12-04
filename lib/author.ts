// The site's one author. Text approved by Jonathan in C:\Websites\domains\whatsfire.com\author-2026-12-01.md
// (#12.139, his answers Dec 3: no FIRE Institute mention, the AI line, no profile link). No photo, no sameAs,
// no credentials: he isn't a financial adviser, and nothing here may suggest otherwise.

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://whatsfire.com'

export const AUTHOR = {
  name: 'Jonathan Seal',
  path: '/authors/jonathan-seal',
  // Only hello@ forwards (Cloudflare Email Routing, checked Dec 3); contact@whatsfire.com doesn't exist.
  email: 'hello@whatsfire.com',
}

export const authorUrl = `${SITE}${AUTHOR.path}`

/** schema.org Person, as in section 5 of the author file. */
export const authorJsonLd = {
  '@type': 'Person',
  name: AUTHOR.name,
  url: authorUrl,
  jobTitle: 'Founder and editor',
  worksFor: { '@type': 'Organization', name: "What's FIRE?", url: SITE },
}
