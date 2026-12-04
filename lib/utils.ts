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

export const CATEGORY_LABELS: Record<string, string> = {
  'fire-basics': 'FIRE Basics',
  'investing': 'Investing',
  'accounts': 'Accounts',
  'saving': 'Saving',
  'retirement': 'Retirement',
  'tax-strategy': 'Tax Strategy',
  'healthcare': 'Healthcare',
  'debt': 'Debt',
  'side-hustle': 'Side Hustle',
}

/** Every blog topic, in menu order. The blog index and the /blog/<category> hubs read this list. */
export const CATEGORIES = Object.keys(CATEGORY_LABELS)

export const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  'fire-basics': 'Learn the fundamentals of financial independence and early retirement.',
  'investing': 'Index funds, brokers, asset allocation, and portfolio strategy.',
  'accounts': '401(k)s, IRAs and Roth accounts: the limits, the rules and how each one works if you retire early.',
  'saving': 'Budgeting, savings rate, expense optimization, and frugality.',
  'retirement': 'Planning, withdrawal strategies, and early retirement lifestyle.',
  'tax-strategy': 'Roth conversions, capital gains, tax-loss harvesting and other tax moves for FIRE.',
  'healthcare': 'Health insurance, COBRA, ACA, and HSA strategies in early retirement.',
  'debt': 'Student loans, mortgages, and payoff strategies to reach FIRE faster.',
  'side-hustle': 'Freelancing, passive income, and building additional revenue streams.',
}

// Topic icons are drawn, not emoji: components/icons/SiteIcon.tsx (CategoryIcon).
