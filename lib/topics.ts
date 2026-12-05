import { getAllPosts } from '@/lib/posts'
import { CATEGORIES, CATEGORY_LABELS } from '@/lib/utils'

// Topic hubs (#40.21, #40.67). Server only: it reads content/posts.

/**
 * The topics that have at least one article, in menu order. Only these show in the menus, on the home page and in the
 * sitemap, and only these have a page: an empty topic page is thin content, and Google and AdSense count it against
 * the site.
 */
export function liveCategories(): string[] {
  const used = new Set(getAllPosts().map((p) => p.category))
  return CATEGORIES.filter((c) => used.has(c))
}

export function liveTopicLinks(): { label: string; href: string }[] {
  return liveCategories().map((c) => ({ label: CATEGORY_LABELS[c], href: `/blog/${c}` }))
}

/**
 * Each topic page's intro (page-plan.md: 80 to 150 words). Plain text; [words](url) becomes a link. No figures without
 * a source, no em dashes, and nothing that promises an article before it exists.
 */
export const TOPIC_INTROS: Record<string, string[]> = {
  'fire-basics': [
    'FIRE stands for financial independence, retire early. The idea is simple to state: save and invest until your investments can cover your spending, then work because you want to, not because you have to.',
    'The math behind it is where the questions start. How big does your portfolio need to be? How much can you take out each year without running out? What happens if the market drops right after you stop working? The articles here work through those questions with real numbers, and show where the common rules of thumb come from, so you can test them against your own plan.',
  ],
  'investing': [
    'Many FIRE plans run on low-cost index funds: funds that hold every stock in a market index, such as the S&P 500, instead of trying to pick winners. The choices that are left are smaller but still matter: which fund, which brokerage, how to split money between stocks and bonds, and what each choice costs you every year.',
    "The articles here compare funds and brokerages on facts from each company's own published pages, such as expense ratios, minimums and account types, with the date we checked them. None of it is advice for your situation.",
  ],
  'accounts': [
    'Where you hold your investments matters as well as what you buy. A 401(k), a traditional IRA, a Roth IRA and an HSA each have their own yearly limits, tax rules and rules for taking money out, and the best mix can change if you plan to stop working well before 59½.',
    'The articles here explain the accounts in plain terms, with the current IRS limits and a source for every number, and show how the accounts work together in an early retirement plan.',
  ],
  'early-withdrawals': [
    'Money taken out of a 401(k) or a traditional IRA before age 59½ usually costs a 10% additional tax on top of income tax, unless an exception applies ([IRS](https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-exceptions-to-tax-on-early-distributions)). For anyone retiring earlier, the question is how to reach that money without paying it.',
    'There are several legal ways: the rule of 55 for a workplace plan when you leave a job, a series of substantially equal payments under section 72(t), a Roth conversion ladder, and the separate rules for 457(b) plans. Each has its own conditions and traps. The articles here explain how each one works and who it fits.',
  ],
  'tax-strategy': [
    "Retiring early can leave you in a low tax bracket for years, and that opens up moves most workers can't use: selling investments in the 0% long-term capital gains bracket, converting traditional IRA money to Roth at a low rate, harvesting losses in down years, and keeping your income in the range where health insurance subsidies apply before Medicare.",
    'The articles here explain each move with the current IRS thresholds and show how they interact, because one move can push another out of reach.',
  ],
  'earning-more': [
    'Your savings rate has two sides: what you spend and what you earn. This topic covers the earning side, for people who already save and invest.',
    'The articles here look at how 1099 contract work compares with a W-2 job once self-employment tax and benefits are counted, and at how to negotiate pay. Every pay figure comes with its source.',
  ],
}

/** Tools that belong with a topic, shown under its intro. */
export const TOPIC_TOOLS: Record<string, { label: string; href: string }[]> = {
  'fire-basics': [
    { label: 'FIRE Number Calculator', href: '/fire-number-calculator' },
    { label: 'FIRE Number Table', href: '/fire-number-table' },
  ],
  'accounts': [{ label: 'Mega Backdoor Roth Calculator', href: '/blog/accounts/mega-backdoor-roth' }],
  'investing': [{ label: 'Books and tools', href: '/resources' }],
}
