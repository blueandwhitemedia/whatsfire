/**
 * The one list of outside product links (#40.26, #40.108): the tools and books on /resources, the <AffiliateLink> links
 * inside articles and the product boxes (components/blog/AffiliateCTA.tsx).
 *
 * A product links to its own site with a plain link until a program has approved What's FIRE?. When one does, read its
 * signed terms in the network dashboard, add them to domains/whatsfire.com/affiliate-rules-*.md, then set affiliateUrl
 * here: every link to that product becomes a labeled affiliate link at once (rel="sponsored", the disclosure line, and
 * GA4's affiliate_click through Tag Manager).
 *
 * Amazon books are affiliate links from the start, because every site shares the one Associates account and its tag,
 * blueandwhitem-20 (#40.100). Amazon's rules: no prices, images, star ratings or customer reviews on the page unless
 * they come from its API, and no Amazon links in emails or PDFs (affiliate-rules-2026-11-30.md).
 *
 * Every fact in a summary comes from the product's own page or the book's publisher listing, read on the date in
 * `checked`. Prices go stale: recheck them in the monthly maintenance run.
 */

export const AMAZON_TAG = 'blueandwhitem-20'

/** A book's Amazon page (ISBN-10 or ASIN) on the shared tag. No noreferrer: Amazon needs the referrer. */
export function amazonUrl(asin: string) {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`
}

export interface Product {
  id: string
  name: string
  kind: 'tool' | 'book'
  /** Which group it's listed under on /resources. */
  group: 'planning' | 'ideas' | 'investing'
  /** The product's own page, used while there is no affiliate link. */
  url: string
  /** Set only once a program has approved the site (Amazon books: from the start). */
  affiliateUrl?: string
  /** Who pays the commission, for GA4's retailer dimension. Defaults to the product's name. */
  retailer?: string
  /** One or two plain sentences, facts only. */
  summary: string
  /** Books: author(s) and the edition linked. */
  author?: string
  edition?: string
  /** Tools: the price line, and the page it came from. */
  price?: string
  priceSource?: string
  /** When the facts were read (YYYY-MM-DD). */
  checked: string
}

export const products: Record<string, Product> = {
  // Planning tools: plain links. Neither program has been applied to yet (applying is Jonathan's, after launch).
  projectionlab: {
    id: 'projectionlab',
    name: 'ProjectionLab',
    kind: 'tool',
    group: 'planning',
    url: 'https://projectionlab.com/',
    summary:
      'Builds your plan year by year. The free Basic plan includes Monte Carlo simulations (running the plan through many possible market paths) and historical backtesting (running it through past market years). Premium adds tax estimates, withdrawal strategies, Roth conversions and more.',
    price: 'Basic is free. Premium is $129 a year.',
    priceSource: 'https://projectionlab.com/pricing',
    checked: '2026-12-04',
  },
  boldin: {
    id: 'boldin',
    name: 'Boldin',
    kind: 'tool',
    group: 'planning',
    url: 'https://www.boldin.com/',
    summary:
      'A retirement planner, formerly called NewRetirement. The free Basic plan builds a personal plan and runs “what if” scenarios. PlannerPlus adds Monte Carlo stress tests, Roth conversion modeling and the 10% penalty for taking money out of retirement accounts before 59½.',
    price: 'Basic is free. PlannerPlus is $168 a year, or $14 a month.',
    priceSource: 'https://www.boldin.com/pricing',
    checked: '2026-12-04',
  },

  // Books: Amazon links on the shared tag. Editions and dates from each book's Amazon listing, Dec 4, 2026.
  'your-money-or-your-life': {
    id: 'your-money-or-your-life',
    name: 'Your Money or Your Life',
    kind: 'book',
    group: 'ideas',
    author: 'Vicki Robin and Joe Dominguez',
    edition: 'Revised 2018 edition (Penguin Books)',
    url: 'https://www.amazon.com/dp/0143115766',
    affiliateUrl: amazonUrl('0143115766'),
    retailer: 'Amazon',
    summary:
      'Treats money as the hours of your life you trade for it. Its nine steps start with tracking every dollar and end at the point where your investment income covers your costs, which the book calls the crossover point.',
    checked: '2026-12-04',
  },
  'simple-path-to-wealth': {
    id: 'simple-path-to-wealth',
    name: 'The Simple Path to Wealth',
    kind: 'book',
    group: 'ideas',
    author: 'JL Collins',
    edition: 'Updated edition, 2025 (Authors Equity)',
    url: 'https://www.amazon.com/dp/B0DQJMVM59',
    affiliateUrl: amazonUrl('B0DQJMVM59'),
    retailer: 'Amazon',
    summary:
      'Grew out of letters the author wrote to his daughter. It covers getting out of debt, a simple index fund portfolio and making the most of retirement accounts.',
    checked: '2026-12-04',
  },
  'quit-like-a-millionaire': {
    id: 'quit-like-a-millionaire',
    name: 'Quit Like a Millionaire',
    kind: 'book',
    group: 'ideas',
    author: 'Kristy Shen and Bryce Leung',
    edition: '2019 (Tarcher)',
    url: 'https://www.amazon.com/dp/0525538690',
    affiliateUrl: amazonUrl('0525538690'),
    retailer: 'Amazon',
    summary:
      'Kristy Shen grew up poor in rural China and retired at 31 with a million dollars. The book covers how she and Bryce saved and invested, how they planned for bear markets and how they use the 4% rule.',
    checked: '2026-12-04',
  },
  'die-with-zero': {
    id: 'die-with-zero',
    name: 'Die With Zero',
    kind: 'book',
    group: 'ideas',
    author: 'Bill Perkins',
    edition: '2020 (Mariner Books)',
    url: 'https://www.amazon.com/dp/0358099765',
    affiliateUrl: amazonUrl('0358099765'),
    retailer: 'Amazon',
    summary:
      'Argues for planning to spend your money while you can enjoy it, instead of dying with far more than you needed. Most useful once you are close to your number and thinking about the spending years.',
    checked: '2026-12-04',
  },
  'little-book-common-sense-investing': {
    id: 'little-book-common-sense-investing',
    name: 'The Little Book of Common Sense Investing',
    kind: 'book',
    group: 'investing',
    author: 'John C. Bogle',
    edition: '10th anniversary edition, 2017 (Wiley)',
    url: 'https://www.amazon.com/dp/1119404509',
    affiliateUrl: amazonUrl('1119404509'),
    retailer: 'Amazon',
    summary:
      'Bogle founded Vanguard and started the first index mutual fund for individual investors. This short book makes his case that, after costs, a low-cost index fund beats most actively managed funds over time.',
    checked: '2026-12-04',
  },
  'bogleheads-guide-to-investing': {
    id: 'bogleheads-guide-to-investing',
    name: "The Bogleheads' Guide to Investing",
    kind: 'book',
    group: 'investing',
    author: 'Taylor Larimore, Mel Lindauer and Michael LeBoeuf',
    edition: 'Second edition, 2014 (Wiley)',
    url: 'https://www.amazon.com/dp/1118921283',
    affiliateUrl: amazonUrl('1118921283'),
    retailer: 'Amazon',
    summary:
      "Named for the Bogleheads, the online community of John Bogle's followers. It walks through saving, low-cost index funds, asset allocation, taxes and rebalancing, in that order. Its contribution limits and tax rules are from 2014, so check current numbers.",
    checked: '2026-12-04',
  },
  'random-walk-down-wall-street': {
    id: 'random-walk-down-wall-street',
    name: 'A Random Walk Down Wall Street',
    kind: 'book',
    group: 'investing',
    author: 'Burton G. Malkiel',
    edition: '13th edition, 2023 (W. W. Norton). First published in 1973.',
    url: 'https://www.amazon.com/dp/1324051132',
    affiliateUrl: amazonUrl('1324051132'),
    retailer: 'Amazon',
    summary:
      "An economist's case that it is very hard to beat the market by picking stocks or timing it, with a practical guide to investing at different stages of life.",
    checked: '2026-12-04',
  },
}

export function getProduct(id: string): Product {
  const product = products[id]
  if (!product) throw new Error(`Unknown product id: ${id}`)
  return product
}

export function getProductsByGroup(group: Product['group']): Product[] {
  return Object.values(products).filter((p) => p.group === group)
}

export function isAffiliate(product: Product) {
  return Boolean(product.affiliateUrl)
}

/**
 * The attributes for a link to a product. An affiliate link carries rel="sponsored" (#40.26) and the data-* attributes
 * Tag Manager reads to send GA4's affiliate_click with the product and the company (#40.46, #40.56); GA4 records the
 * page by itself. A plain link is just a link: GA4's outbound-click measurement still counts it.
 */
export function productLinkProps(product: Product) {
  if (product.affiliateUrl) {
    return {
      href: product.affiliateUrl,
      target: '_blank',
      rel: 'nofollow noopener sponsored',
      'data-analytics': 'affiliate',
      'data-product-name': product.name,
      'data-retailer': product.retailer ?? product.name,
    } as const
  }
  return { href: product.url, target: '_blank', rel: 'noopener' } as const
}

/** The products an article links with <AffiliateLink id="...">, so the page knows which disclosure lines it needs. */
export function productsInArticle(content: string): Product[] {
  const ids = Array.from(content.matchAll(/<AffiliateLink\s+id="([^"]+)"/g), (m) => m[1])
  return Array.from(new Set(ids), getProduct)
}
