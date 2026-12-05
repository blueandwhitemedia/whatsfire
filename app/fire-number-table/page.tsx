import type { Metadata } from 'next'
import Link from 'next/link'
import CTABanner from '@/components/shared/CTABanner'
import AuthorBio from '@/components/blog/AuthorBio'
import TableOfContents from '@/components/blog/TableOfContents'
import PortfolioTable from '@/components/table/PortfolioTable'
import SpendingTable from '@/components/table/SpendingTable'
import RateNotes from '@/components/table/RateNotes'
import TableNote from '@/components/table/TableNote'
import AmountAnswer, { AmountJumpLinks } from '@/components/table/AmountAnswer'
import { HouseholdSpendingTable, NetWorthShareTable, SuccessRateTable } from '@/components/table/ReferenceTables'
import {
  BENGEN_URL,
  BLS_DECILES_URL,
  BLS_QUINTILES_URL,
  BLS_RELEASE_URL,
  BLS_YEAR,
  ERN_PART1_URL,
  ERN_SERIES_URL,
  ERN_SUCCESS_75_STOCKS,
  FACTS_CHECKED,
  IRS_EXCEPTIONS_URL,
  IRS_TOPIC_557_URL,
  MEDICARE_URL,
  MORNINGSTAR_40_YEAR_BP,
  MORNINGSTAR_URL,
  PORTFOLIO_ROWS,
  PUBLISHED,
  RATES,
  RULE_BP,
  SCF_DATA_URL,
  SCF_PUBLISHED_MEDIAN,
  SCF_RELEASE_URL,
  SCF_REPORT_URL,
  SCF_SHARE_65_PLUS_5M,
  SCF_SHARE_AT_LEAST,
  SCF_TOP_DECILE_MEDIAN,
  SCF_YEAR,
  SEARCHED_AMOUNTS,
  SPENDING_ROWS,
  amountWords,
  blsGroup,
  money,
  multiple,
  pct,
  portfolioNeeded,
  share,
  spendingSupported,
  withoutInsurancePensions,
} from '@/components/table/fire-table-data'
import { AUTHOR, authorJsonLd } from '@/lib/author'
import { SITE, SITE_NAME, SHARE_IMAGE, breadcrumbJsonLd, jsonLdHtml, publisherRef } from '@/lib/schema'
import type { TocItem } from '@/lib/toc'
import { formatDate } from '@/lib/utils'

// The FIRE Number Table, the site's linkable asset (#12.137, #40.110). Design: docs/linkable-asset.md (approved Nov 30,
// 2026). Page-1 study: C:\Websites\domains\whatsfire.com\seo\briefs\fire-number-table.md (approved Dec 4, 2026).
// Every number in the tables and in the sentences around them is worked out in components/table/fire-table-data.ts;
// survey figures and quotes are logged in C:\Websites\domains\whatsfire.com\seo\sources-fire-number-table-2026-12-04.md.

const PATH = '/fire-number-table'
const TITLE = 'FIRE Number Table: Is $3 Million Enough to Retire?'
const H1 = 'The FIRE Number Table: What $500,000 to $10 Million Supports'
const DESCRIPTION =
  'How much $1 million, $3 million, $5 million or $10 million supports a year at four withdrawal rates, and how much you need for any spending level from $20,000 to $250,000.'
const KEYWORDS = [
  'FIRE number table',
  'is 3 million enough to retire',
  'is 2 million enough to retire',
  'is 1 million enough to retire',
  'is 5 million enough to retire',
  'is 10 million enough to retire',
  'fat FIRE number',
]

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: KEYWORDS,
  authors: [{ name: AUTHOR.name, url: AUTHOR.path }],
  alternates: { canonical: PATH },
  // A page's openGraph replaces the layout's whole openGraph block, so the site name, locale and image are repeated.
  openGraph: {
    type: 'article',
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    siteName: SITE_NAME,
    locale: 'en_US',
    images: [SHARE_IMAGE],
    publishedTime: PUBLISHED,
    modifiedTime: FACTS_CHECKED,
    authors: [AUTHOR.name],
  },
}

// Short names for the figures the sentences use.
const M = 1_000_000
const at = (portfolio: number, bp: number) => money(spendingSupported(portfolio, bp))
const need = (spending: number, bp: number) => money(portfolioNeeded(spending, bp))
const decimal = (bp: number) => String(bp / 10_000)
const LOW = RATES[0].bp
const RULE = pct(RULE_BP)
const all = blsGroup('all')
const q1 = blsGroup('q1')
const q3 = blsGroup('q3')
const q4 = blsGroup('q4')
const q5 = blsGroup('q5')
const d10 = blsGroup('d10')
const allWithout = money(withoutInsurancePensions(all))
const ern = (bp: number, years: 30 | 40 | 50 | 60) => `${ERN_SUCCESS_75_STOCKS[bp][[30, 40, 50, 60].indexOf(years)]}%`
const firstPortfolio = PORTFOLIO_ROWS[0]
const lastPortfolio = PORTFOLIO_ROWS[PORTFOLIO_ROWS.length - 1]
const firstSpending = SPENDING_ROWS[0]
const lastSpending = SPENDING_ROWS[SPENDING_ROWS.length - 1]
const smallStep = SPENDING_ROWS[1] - SPENDING_ROWS[0]
const bigStep = SPENDING_ROWS[SPENDING_ROWS.length - 1] - SPENDING_ROWS[SPENDING_ROWS.length - 2]
const lastSmallRow = SPENDING_ROWS[SPENDING_ROWS.findIndex((s, i) => SPENDING_ROWS[i + 1] - s === bigStep)]
const exampleSpending = 200_000
const otherIncome = 10_000
const exampleInflationBp = 300
const firstYear = spendingSupported(3 * M, RULE_BP)
const yearTwo = money(firstYear + spendingSupported(firstYear, exampleInflationBp))

const TOC: TocItem[] = [
  { id: 'portfolio-table', text: `What does ${amountWords(firstPortfolio)} to ${amountWords(lastPortfolio)} support?` },
  { id: 'spending-table', text: 'How much do you need for your spending?' },
  { id: 'is-it-enough', text: `Is ${amountWords(SEARCHED_AMOUNTS[0])} to ${amountWords(lastPortfolio)} enough to retire?` },
  { id: 'withdrawal-rates', text: 'Which withdrawal rate fits which retirement?' },
  { id: 'how-to-read', text: 'How do you read the tables?' },
  { id: 'households', text: 'Where do most households sit?' },
  { id: 'before-65', text: 'What if you retire before 59½ or 65?' },
  { id: 'what-it-doesnt-mean', text: "What the table doesn't mean" },
  { id: 'questions', text: 'Questions people ask' },
  { id: 'sources', text: 'Sources' },
]

// Numbered like the articles' Sources lists: who, the linked title, where, when.
const SOURCES: { by: string; title: string; url: string; where?: string; when: string }[] = [
  { by: 'William P. Bengen', title: '"Determining Withdrawal Rates Using Historical Data,"', url: BENGEN_URL, where: 'Journal of Financial Planning', when: 'October 1994 (FPA reprint, March 2004).' },
  { by: 'Amy C. Arnott, Christine Benz, Jason Kephart and Tao Guo', title: '"The State of Retirement Income: 2025,"', url: MORNINGSTAR_URL, where: 'Morningstar', when: 'December 3, 2025.' },
  { by: 'Early Retirement Now', title: '"The Ultimate Guide to Safe Withdrawal Rates, Part 1: Introduction,"', url: ERN_PART1_URL, when: 'December 7, 2016, updated September 13, 2024.' },
  { by: 'Early Retirement Now', title: '"The Safe Withdrawal Rate Series,"', url: ERN_SERIES_URL, when: 'updated November 14, 2026.' },
  { by: 'U.S. Bureau of Labor Statistics', title: '"Consumer Expenditures, 2025,"', url: BLS_RELEASE_URL, when: 'October 29, 2026.' },
  { by: 'U.S. Bureau of Labor Statistics', title: 'Table 1101, quintiles of income before taxes, 2025,', url: BLS_QUINTILES_URL, where: 'Consumer Expenditure Surveys', when: 'October 2026.' },
  { by: 'U.S. Bureau of Labor Statistics', title: 'Table 1110, deciles of income before taxes, 2025,', url: BLS_DECILES_URL, where: 'Consumer Expenditure Surveys', when: 'October 2026.' },
  { by: 'Federal Reserve Board', title: '"Federal Reserve Board releases results of the 2025 Survey of Consumer Finances,"', url: SCF_RELEASE_URL, when: 'October 9, 2026.' },
  { by: 'Federal Reserve Board', title: 'Survey of Consumer Finances, 2025 summary extract public data (SCFP2025),', url: SCF_DATA_URL, when: 'October 2026. The shares of families by net worth on this page are our own calculation from this file.' },
  { by: 'Federal Reserve Board', title: '"Changes in U.S. Family Finances from 2022 to 2025,"', url: SCF_REPORT_URL, when: 'October 2026.' },
  { by: 'IRS', title: '"Retirement topics: Exceptions to tax on early distributions,"', url: IRS_EXCEPTIONS_URL, when: 'last reviewed November 13, 2026.' },
  { by: 'IRS', title: '"Topic no. 557, Additional tax on early distributions from traditional and Roth IRAs,"', url: IRS_TOPIC_557_URL, when: 'last reviewed November 19, 2026.' },
  { by: 'Medicare.gov', title: '"Get started with Medicare,"', url: MEDICARE_URL, when: 'read December 4, 2026.' },
]

export default function FireNumberTablePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${SITE}${PATH}#article`,
    mainEntityOfPage: `${SITE}${PATH}`,
    headline: H1,
    description: DESCRIPTION,
    image: [SHARE_IMAGE.url],
    datePublished: PUBLISHED,
    dateModified: FACTS_CHECKED,
    inLanguage: 'en-US',
    keywords: KEYWORDS.join(', '),
    author: authorJsonLd,
    publisher: publisherRef,
    isAccessibleForFree: true,
    citation: SOURCES.map((s) => s.url),
  }
  const breadcrumbs = breadcrumbJsonLd([['FIRE Number Table', PATH]])

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(jsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(breadcrumbs)} />

      {/* Hero: the answer first */}
      <section className="bg-navy py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="section-label-amber mb-4">Reference table</p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">{H1}</h1>
          <p className="text-white/80 text-lg leading-relaxed mb-4">
            At a {RULE} withdrawal rate, a portfolio supports {RULE} of its value a year: {at(1 * M, RULE_BP)} from{' '}
            {amountWords(1 * M)} and {at(3 * M, RULE_BP)} from {amountWords(3 * M)}. Turned around, you need{' '}
            {multiple(RULE_BP)} times your yearly spending at {RULE}, or about {multiple(LOW)} times at {pct(LOW)} for a
            retirement of 50 years or more.
          </p>
          <p className="text-white/60 leading-relaxed mb-8">
            The tables cover {amountWords(firstPortfolio)} to {amountWords(lastPortfolio)}, and {money(firstSpending)} to{' '}
            {money(lastSpending)} of yearly spending, at four rates. They come from historical research and forecasts, so
            treat them as starting points, not promises.
          </p>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/60">
            <span>
              By{' '}
              <Link href={AUTHOR.path} className="text-white/90 hover:text-white underline-offset-2 hover:underline">
                {AUTHOR.name}
              </Link>
            </span>
            <span aria-hidden="true">·</span>
            <span>Facts checked {formatDate(FACTS_CHECKED)}</span>
          </p>
        </div>
      </section>

      <article className="py-12 bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <TableOfContents items={TOC} />
          <AmountJumpLinks amounts={SEARCHED_AMOUNTS} />

          <div className="prose-fire mt-10">
            {/* 1. Portfolio to spending: the half people search for */}
            <h2 id="portfolio-table">
              What does {amountWords(firstPortfolio)} to {amountWords(lastPortfolio)} support?
            </h2>
            <p>
              Each figure is the portfolio multiplied by the withdrawal rate. That&apos;s the first year&apos;s withdrawal,
              before income tax. Under the {RULE} rule the dollar amount then goes up with inflation every year (
              <a href={BENGEN_URL}>Bengen, 1994</a>). The underlined amounts jump to a short answer for each one.
            </p>
            <PortfolioTable />
            <TableNote />

            <h3 id="rate-sources">Where the four rates come from</h3>
            <RateNotes />

            {/* 2. Spending to portfolio */}
            <h2 id="spending-table">How much do you need for your spending?</h2>
            <p>
              Divide a year&apos;s spending by the withdrawal rate. At {RULE} that&apos;s {multiple(RULE_BP)} times
              spending; at {pct(LOW)} it&apos;s about {multiple(LOW)} times. Rows go up in {money(smallStep)} steps to{' '}
              {money(lastSmallRow)}, then in {money(bigStep)} steps to {money(lastSpending)}.
            </p>
            <p>
              The amber lines show where average spending fell in {BLS_YEAR} for several income groups, from the{' '}
              <a href={BLS_QUINTILES_URL}>Bureau of Labor Statistics</a>. They leave out what BLS calls &ldquo;personal
              insurance and pensions&rdquo;, which is mostly retirement savings and Social Security tax, because those
              stop when the paychecks do.
            </p>
            <SpendingTable />
            <TableNote />

            {/* 3. One short answer per searched amount, each with its own anchor */}
            <h2 id="is-it-enough">
              Is {amountWords(SEARCHED_AMOUNTS[0])} to {amountWords(lastPortfolio)} enough to retire?
            </h2>
            <p>
              That depends on what you spend and how long the money has to last. Below is what each amount people
              search for supports, and how many U.S. families had at least that much net worth in {SCF_YEAR}, from the
              Federal Reserve&apos;s <a href={SCF_DATA_URL}>Survey of Consumer Finances</a>. Net worth counts home equity
              and businesses as well as investments, so it&apos;s a wider measure than a portfolio.
            </p>

            <AmountAnswer amount={1 * M}>
              <p>
                That&apos;s less than the {allWithout} the average U.S. household spent in {BLS_YEAR} once insurance and
                pensions are left out, and close to the {money(withoutInsurancePensions(q1))} spent by the lowest-income
                fifth of households (<a href={BLS_QUINTILES_URL}>BLS</a>). Covering an average budget from{' '}
                {amountWords(1 * M)} would take other income as well, such as Social Security or part-time work.
              </p>
            </AmountAnswer>

            <AmountAnswer amount={2 * M}>
              <p>
                At {RULE}, {at(2 * M, RULE_BP)} is a little above the {allWithout} the average U.S. household spent in{' '}
                {BLS_YEAR} without insurance and pensions. At {pct(LOW)}, the rate for a retirement of 50 years or more,
                it&apos;s {at(2 * M, LOW)}: a little under that average, but more than the{' '}
                {money(withoutInsurancePensions(q3))} spent by the middle fifth of households by income (
                <a href={BLS_QUINTILES_URL}>BLS</a>).
              </p>
            </AmountAnswer>

            <AmountAnswer amount={3 * M}>
              <p>
                At {RULE}, {at(3 * M, RULE_BP)} falls between what the second-highest fifth of households by income spent
                in {BLS_YEAR} ({money(withoutInsurancePensions(q4))}) and what the top fifth spent (
                {money(withoutInsurancePensions(q5))}), both without insurance and pensions (
                <a href={BLS_QUINTILES_URL}>BLS</a>).
              </p>
              <p>
                Retire at 55 and plan for the money to last to 95, and that&apos;s 40 years. Morningstar&apos;s 2025
                research puts the highest safe starting rate for 40 years at {pct(MORNINGSTAR_40_YEAR_BP)}, which is{' '}
                {at(3 * M, MORNINGSTAR_40_YEAR_BP)} a year from {amountWords(3 * M)} (
                <a href={MORNINGSTAR_URL}>Morningstar</a>). Retiring that early also means planning for the{' '}
                <a href="#before-65">early-withdrawal tax and health insurance</a>.
              </p>
            </AmountAnswer>

            <AmountAnswer amount={4 * M}>
              <p>
                At {RULE}, {at(4 * M, RULE_BP)} is a little more than the {money(withoutInsurancePensions(d10))} the top
                10% of households by income spent on average in {BLS_YEAR} without insurance and pensions (
                <a href={BLS_DECILES_URL}>BLS</a>). At {pct(LOW)} it&apos;s {at(4 * M, LOW)}, close to the top
                fifth&apos;s {money(withoutInsurancePensions(q5))}.
              </p>
            </AmountAnswer>

            <AmountAnswer amount={5 * M}>
              <p>
                Even the lowest column, {at(5 * M, LOW)}, is more than the {money(withoutInsurancePensions(d10))} the top
                10% of households by income spent in {BLS_YEAR} without insurance and pensions. At {RULE} it&apos;s{' '}
                {at(5 * M, RULE_BP)}, a little above the {money(d10.spending)} that group spent with insurance and
                pensions included (<a href={BLS_DECILES_URL}>BLS</a>).
              </p>
            </AmountAnswer>

            <AmountAnswer amount={10 * M}>
              <p>
                At {RULE}, {at(10 * M, RULE_BP)} a year is about twice the {money(d10.spending)} the top 10% of
                households by income spent on average in {BLS_YEAR}, insurance and pensions included (
                <a href={BLS_DECILES_URL}>BLS</a>). Even the {pct(LOW)} column, the one built for a retirement of 50
                years or more, gives {at(10 * M, LOW)}.
              </p>
            </AmountAnswer>

            {/* 4. Which rate */}
            <h2 id="withdrawal-rates">Which withdrawal rate fits which retirement?</h2>
            <p>
              The longer the money has to last, the lower the rate the research supports. Early Retirement Now ran every
              starting month from 1871 through U.S. stock and 10-year Treasury bond returns, with withdrawals raised each
              year for inflation (<a href={ERN_PART1_URL}>ERN, Part 1</a>). Here&apos;s how often each rate lasted with
              75% of the money in stocks:
            </p>
            <SuccessRateTable />
            <p className="text-sm">
              Share of starting months in which the money didn&apos;t run out before the end of the period. For periods
              that run past September 2016, ERN filled in assumed long-run returns rather than history, so the 50 and
              60-year figures for later start dates lean on those assumptions.
            </p>
            <p>
              Two other sources point the same way. In Bengen&apos;s 1994 study, with half the money in stocks, {RULE}{' '}
              never ran out in less than 33 years, and 3% to about 3.5% never in less than 50 (
              <a href={BENGEN_URL}>Bengen</a>). Morningstar&apos;s 2025 report, which uses forecasts instead of history,
              puts the safe starting rate at 3.9% for 30 years, 3.5% for 35 years and{' '}
              {pct(MORNINGSTAR_40_YEAR_BP)} for 40 years, each with a 90% chance of money left at the end (
              <a href={MORNINGSTAR_URL}>Morningstar</a>). The{' '}
              <Link href="/blog/fire-basics/the-4-percent-rule-explained">4% rule article</Link> goes through this
              research in more detail.
            </p>

            {/* 5. How to read it */}
            <h2 id="how-to-read">How do you read the tables?</h2>
            <p>
              Find your yearly spending in the second table and read across. For {money(exampleSpending)} a year at{' '}
              {RULE}, that&apos;s {money(exampleSpending)} ÷ {decimal(RULE_BP)} = {need(exampleSpending, RULE_BP)}. At{' '}
              {pct(LOW)} it&apos;s {money(exampleSpending)} ÷ {decimal(LOW)} = {need(exampleSpending, LOW)}.
            </p>
            <p>
              The first table runs the other way: {money(3 * M)} × {decimal(RULE_BP)} = {at(3 * M, RULE_BP)} in the
              first year. After that, the {RULE} rule raises the dollar amount with inflation instead of taking {RULE} of
              each new balance. If prices rose {pct(exampleInflationBp)} (an example, not a forecast), year two would be{' '}
              {yearTwo}.
            </p>
            <p>
              Other income lowers the target while it lasts. Each {money(otherIncome)} a year from a pension, rent or
              part-time work cuts the portfolio needed at {RULE} by {need(otherIncome, RULE_BP)}, because{' '}
              {money(otherIncome)} × {multiple(RULE_BP)} = {need(otherIncome, RULE_BP)}.
            </p>
            <p>
              For a figure between the rows, the <Link href="/fire-number-calculator">FIRE Number Calculator</Link> takes
              any spending and rate. <Link href="/blog/fire-basics/how-to-calculate-your-fire-number">How to calculate
              your FIRE number</Link> adds taxes to the picture, and{' '}
              <Link href="/blog/fire-basics/what-is-fire">What is FIRE?</Link> starts from the beginning.
            </p>

            {/* 6. BLS and SCF context */}
            <h2 id="households">Where do most households sit?</h2>
            <h3 id="household-spending">Spending by income, {BLS_YEAR}</h3>
            <p>
              Average yearly spending by income group from the BLS Consumer Expenditure Surveys (
              <a href={BLS_QUINTILES_URL}>Table 1101</a> and <a href={BLS_DECILES_URL}>Table 1110</a>, released{' '}
              <a href={BLS_RELEASE_URL}>October 29, 2026</a>). The last column takes out personal insurance and pensions.
            </p>
            <HouseholdSpendingTable />
            <p>
              The top 10% is why the spending table runs to {money(lastSpending)}: it leaves room above that group&apos;s
              average for higher-cost places and bigger households.
            </p>

            <h3 id="how-many-families">How many families have {amountWords(1 * M)} or more?</h3>
            <p>Share of U.S. families with at least each amount of net worth in {SCF_YEAR}.</p>
            <NetWorthShareTable />
            <p className="text-sm">
              The Fed doesn&apos;t publish these shares, so they&apos;re our own calculation from its {SCF_YEAR} Survey of
              Consumer Finances public data file (<a href={SCF_DATA_URL}>Federal Reserve</a>, released{' '}
              <a href={SCF_RELEASE_URL}>October 9, 2026</a>): the weighted share of families with net worth at or above
              each amount, averaged across the survey&apos;s five sets of imputed answers. As a check, the same file gives
              a median net worth that rounds to the Fed&apos;s published {money(SCF_PUBLISHED_MEDIAN)}. Net worth is
              everything a family owns, including a home, a business and cars, minus what it owes.
            </p>

            {/* 7. Early retirement */}
            <h2 id="before-65">What if you retire before 59½ or 65?</h2>
            <p>
              Two ages matter that the tables don&apos;t show. Money taken from an IRA or a workplace plan such as a
              401(k) before 59½ usually owes an additional 10% tax on top of income tax, unless an exception applies (
              <a href={IRS_EXCEPTIONS_URL}>IRS</a>, <a href={IRS_TOPIC_557_URL}>Topic 557</a>). One exception covers
              workplace plans: leaving the job during or after the year you turn 55.
            </p>
            <p>
              Health insurance is the other. Medicare is &ldquo;health insurance for people 65 or older&rdquo; who meet
              citizenship or residency requirements (<a href={MEDICARE_URL}>Medicare.gov</a>), so a retirement that starts
              earlier needs a plan for cover until then. Both costs belong in the spending figure you look up. The{' '}
              <Link href="/blog/fire-basics/how-to-calculate-your-fire-number">FIRE number guide</Link> works through the
              tax side with an example.
            </p>

            {/* 8. Limits */}
            <h2 id="what-it-doesnt-mean">What the table doesn&apos;t mean</h2>
            <ul>
              <li>
                <strong>It isn&apos;t a promise.</strong> The rates come from past U.S. returns and from forecasts. Future
                returns could be better or worse.
              </li>
              <li>
                <strong>It&apos;s before tax.</strong> Every figure is a withdrawal before income tax, and how much tax is
                due depends on the account the money comes from.
              </li>
              <li>
                <strong>Net worth isn&apos;t a portfolio.</strong> The survey shares count homes and businesses, which
                can&apos;t pay for groceries unless they&apos;re sold or borrowed against.
              </li>
              <li>
                <strong>It leaves out Social Security.</strong> Benefits, pensions and part-time pay all lower the
                portfolio you need while they last.
              </li>
            </ul>

            {/* 9. Questions from People also ask */}
            <h2 id="questions">Questions people ask</h2>
            <h3 id="how-long-will-2-million-last">How long will {amountWords(2 * M)} last in retirement?</h3>
            <p>
              It depends on how much you take each year. At {at(2 * M, RULE_BP)} ({RULE}), raised each year with
              inflation, Bengen&apos;s half-stock portfolio never ran out in less than 33 years (
              <a href={BENGEN_URL}>Bengen</a>). In ERN&apos;s data with 75% stocks, {RULE} lasted 30 years in{' '}
              {ern(RULE_BP, 30)} of starting months and 60 years in {ern(RULE_BP, 60)}. At {at(2 * M, LOW)} ({pct(LOW)}),
              it lasted 60 years in {ern(LOW, 60)} of them (<a href={ERN_PART1_URL}>ERN</a>).
            </p>
            <h3 id="what-percent-of-retirees-have-5-million">
              What percent of retirees have {amountWords(5 * M)}?
            </h3>
            <p>
              Among families headed by someone 65 or older, {share(SCF_SHARE_65_PLUS_5M)} had a net worth of{' '}
              {amountWords(5 * M)} or more in {SCF_YEAR}, against {share(SCF_SHARE_AT_LEAST[5 * M])} of all families (our
              calculation from the Fed&apos;s <a href={SCF_DATA_URL}>{SCF_YEAR} survey</a>, method{' '}
              <a href="#how-many-families">above</a>). That net worth includes the home.
            </p>
            <h3 id="is-a-5-million-net-worth-rich">Is a {amountWords(5 * M)} net worth rich?</h3>
            <p>
              It&apos;s near the top. {share(SCF_SHARE_AT_LEAST[5 * M])} of U.S. families had {amountWords(5 * M)} or more
              in {SCF_YEAR}, and the median for the top 10% of families by net worth was{' '}
              {money(SCF_TOP_DECILE_MEDIAN)} (<a href={SCF_REPORT_URL}>Federal Reserve</a>). Whether it pays for a rich
              retirement comes back to spending: {at(5 * M, RULE_BP)} a year at {RULE}, {at(5 * M, LOW)} at {pct(LOW)}.
            </p>

            {/* Sources, date, disclaimer: the same closing as every article */}
            <h2 id="sources">Sources</h2>
            <ol>
              {SOURCES.map((s) => (
                <li key={s.url}>
                  {s.by}, <a href={s.url}>{s.title}</a>{' '}
                  {s.where && (
                    <>
                      <em>{s.where}</em>,{' '}
                    </>
                  )}
                  {s.when}
                </li>
              ))}
            </ol>
            <p>Facts checked {formatDate(FACTS_CHECKED)}.</p>
            <hr />
            <p>
              <em>
                This page is general education, not financial advice. Past returns don&apos;t guarantee future results.
                See the <Link href="/disclaimer">Financial Disclaimer</Link>.
              </em>
            </p>
          </div>

          <div className="mt-10">
            <AuthorBio />
          </div>
        </div>
      </article>

      <CTABanner
        headline="Turn your number into a plan"
        subheadline="Get the free FIRE Starter Kit: how long it takes at your savings rate, which account gets the next dollar, and how to reach your money before 59½."
        ctaText="Get the Free Starter Kit"
        variant="navy"
      />
    </>
  )
}
