import { BENGEN_URL, ERN_PART1_URL, ERN_SERIES_URL, ERN_SUCCESS_75_STOCKS, MORNINGSTAR_URL, RATES, pct } from './fire-table-data'

// One source note per column of the two tables (study, "What we add" 5: a source for each withdrawal rate).
// Quotes are exact; see sources-fire-number-table-2026-12-04.md.

const sixtyYears = (bp: number) => ERN_SUCCESS_75_STOCKS[bp][3]
const thirtyYears = (bp: number) => ERN_SUCCESS_75_STOCKS[bp][0]

export default function RateNotes() {
  const [r325, r350, r400, r450] = RATES.map((r) => r.bp)

  return (
    <dl className="not-prose mt-4 space-y-4 text-[15px] leading-relaxed text-charcoal-600 [&_a]:font-medium [&_a]:text-forest-600 [&_a:hover]:underline">
      <div id="rate-325" className="scroll-mt-24 border-l-4 border-forest-100 pl-4">
        <dt className="font-semibold text-charcoal">{pct(r325)}: retirements of 50 to 60 years</dt>
        <dd className="mt-1">
          Early Retirement Now (ERN), a long-running research series on withdrawal rates, tells early retirees to model
          &ldquo;a 50 or even 60-year horizon&rdquo; and finds that a rate &ldquo;in the 3.25-3.50% range&rdquo; would
          have survived &ldquo;even during the most catastrophic historical market conditions&rdquo; (
          <a href={ERN_SERIES_URL}>ERN</a>). With 75% in stocks, {pct(r325)} lasted 60 years in {sixtyYears(r325)}% of
          the starting months ERN tested from 1871 (<a href={ERN_PART1_URL}>ERN, Part 1</a>).
        </dd>
      </div>
      <div id="rate-350" className="scroll-mt-24 border-l-4 border-forest-100 pl-4">
        <dt className="font-semibold text-charcoal">{pct(r350)}: about 35 to 50 years</dt>
        <dd className="mt-1">
          Morningstar&apos;s 2025 report, which works from return forecasts rather than history, found that stretching
          retirement from 30 to 35 years &ldquo;reduces the starting safe withdrawal rate from 3.9% to 3.5%&rdquo; (
          <a href={MORNINGSTAR_URL}>Morningstar</a>). In William Bengen&apos;s 1994 study of U.S. returns since 1926,
          with half the money in stocks, about 3.5% never lasted less than 50 years (<a href={BENGEN_URL}>Bengen</a>).
        </dd>
      </div>
      <div id="rate-400" className="scroll-mt-24 border-l-4 border-forest-500 pl-4">
        <dt className="font-semibold text-charcoal">{pct(r400)}: a 30-year retirement (the 4% rule)</dt>
        <dd className="mt-1">
          Bengen found that &ldquo;a first-year withdrawal of 4 percent&rdquo;, raised with inflation after that,
          &ldquo;should be safe&rdquo; for a retirement of at least 30 years (<a href={BENGEN_URL}>Bengen, 1994</a>).
          Morningstar&apos;s forecast-based figure for 30 years is a little lower, at 3.9%, with a 90% chance of money
          left at the end (<a href={MORNINGSTAR_URL}>Morningstar, 2025</a>).
        </dd>
      </div>
      <div id="rate-450" className="scroll-mt-24 border-l-4 border-amber-100 pl-4">
        <dt className="font-semibold text-charcoal">{pct(r450)}: retirements shorter than 30 years</dt>
        <dd className="mt-1">
          The least cautious column. Using historical returns from 1926 to 2024 instead of forecasts, Morningstar found
          30-year safe starting rates of 4.4% with half the money in stocks and 4.7% with 90% in stocks, and its
          forecasts allow &ldquo;more than 5%&rdquo; for a 20-year retirement (<a href={MORNINGSTAR_URL}>Morningstar</a>).
          On the other side, Bengen found 4.25% &ldquo;could exhaust a portfolio in as little as 28 years&rdquo;, and in
          ERN&apos;s data {pct(r450)} lasted 30 years in {thirtyYears(r450)}% of starting months with 75% in stocks.
        </dd>
      </div>
    </dl>
  )
}
