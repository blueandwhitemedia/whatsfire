import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    // Front matter dates are YYYY-MM-DD, which JavaScript reads as UTC midnight; without this they show a day
    // early anywhere west of UTC.
    timeZone: 'UTC',
  })
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .trim()
}

/**
 * The six topic hubs, one per pillar of the keyword plan v2 (domains/whatsfire.com/seo/keyword-plan-2026-11-30.md,
 * approved Nov 30, 2026), in menu order. #40.21. A topic only appears (menus, home page, sitemap, its own page) once it
 * has at least one article: liveCategories() in lib/topics.ts. An article's topic is the folder it sits in under
 * content/posts.
 *   fire-basics        FIRE math and withdrawals
 *   investing          Investing and platforms
 *   accounts           Accounts
 *   early-withdrawals  Getting money out early
 *   tax-strategy       Tax moves
 *   earning-more       Earning more
 */
export const CATEGORY_LABELS: Record<string, string> = {
  'fire-basics': 'FIRE Basics',
  'investing': 'Investing',
  'accounts': 'Accounts',
  'early-withdrawals': 'Early Withdrawals',
  'tax-strategy': 'Tax Strategy',
  'earning-more': 'Earning More',
}

/** Every blog topic, in menu order, whether or not it has articles yet. */
export const CATEGORIES = Object.keys(CATEGORY_LABELS)

/** One line per topic: the topic page's meta description and the home page's topic cards. */
export const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  'fire-basics': 'What FIRE is, how to work out your FIRE number, and how the 4% rule and other withdrawal rules hold up.',
  'investing': "Index funds, fund matchups and brokerage comparisons, with fees and facts from each company's own pages.",
  'accounts': '401(k)s, IRAs and Roth accounts: the limits, the rules and how each one works if you retire early.',
  'early-withdrawals': 'Getting money out of retirement accounts before 59½: the rule of 55, 72(t) payments and Roth conversion ladders.',
  'tax-strategy': 'Tax moves for early retirees: 0% capital gains, Roth conversions, tax-loss harvesting and health insurance subsidies.',
  'earning-more': 'The earning side of your savings rate: 1099 vs W-2 work, self-employment tax and negotiating pay.',
}

// Topic icons are drawn, not emoji: components/icons/SiteIcon.tsx (CategoryIcon).
