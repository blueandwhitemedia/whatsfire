// Numbers for the FIRE Number Table at /fire-number-table (#12.137, design in docs/linkable-asset.md, study in
// C:\Websites\domains\whatsfire.com\seo\briefs\fire-number-table.md).
//
// Every table cell is worked out here from the arithmetic (spending / rate, portfolio x rate), so no figure in the two
// tables is typed by hand. The survey figures further down are copied from their sources; the source and the exact
// table cell for each are in C:\Websites\domains\whatsfire.com\seo\sources-fire-number-table-2026-12-04.md.
// When BLS or the Fed publish new data, update the figures here and the "Facts checked" date on the page.

/** The date the facts on the page were last checked against their sources (YYYY-MM-DD). */
export const FACTS_CHECKED = '2026-12-04'
/** First published. */
export const PUBLISHED = '2026-12-04'

export interface Rate {
  /** Basis points (325 = 3.25%). Whole numbers keep the arithmetic exact. */
  bp: number
  /** The retirement length each rate is drawn for, as the column notes explain. */
  horizon: string
}

/** The four withdrawal rates (docs/linkable-asset.md, unchanged by the study). */
export const RATES: Rate[] = [
  { bp: 325, horizon: '50 to 60 yrs' },
  { bp: 350, horizon: '35 to 50 yrs' },
  { bp: 400, horizon: '30 yrs' },
  { bp: 450, horizon: 'Under 30 yrs' },
]

/** "3.25%", "3.5%", "4%" */
export const pct = (bp: number) => `${bp / 100}%`

/** The 4% rule's column, highlighted in the tables. */
export const RULE_BP = 400

const range = (from: number, to: number, step: number) =>
  Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step)

/** Spending rows: $5,000 steps to $150,000, then $10,000 steps to $250,000 (37 rows). */
export const SPENDING_ROWS = [...range(20_000, 150_000, 5_000), ...range(160_000, 250_000, 10_000)]

/** Portfolio rows, $500,000 to $10 million (12 rows). */
export const PORTFOLIO_ROWS = [
  500_000, 750_000, 1_000_000, 1_500_000, 2_000_000, 2_500_000, 3_000_000, 4_000_000, 5_000_000, 6_000_000, 7_500_000,
  10_000_000,
]

/** Portfolio needed for a year's spending: spending / rate, to the nearest dollar. */
export const portfolioNeeded = (spending: number, bp: number) => Math.round((spending * 10_000) / bp)

/** First-year spending a portfolio supports: portfolio x rate, to the nearest dollar. */
export const spendingSupported = (portfolio: number, bp: number) => Math.round((portfolio * bp) / 10_000)

/** How many times spending the target is (25 at 4%), to one decimal place: "30.8", "25". */
export const multiple = (bp: number) => String(Math.round(100_000 / bp) / 10)

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
})

/** $1,250,000: whole dollars, never rounded to "$1.25M". */
export const money = (n: number) => usd.format(n)

/** "$500,000", "$1 million", "$2.5 million": for headings and sentences, never for table cells. */
export const amountWords = (n: number) => (n >= 1_000_000 ? `$${n / 1_000_000} million` : money(n))

/** Anchor for each searched amount's answer block: "is-3-million-enough-to-retire". */
export const amountId = (n: number) => `is-${n / 1_000_000}-million-enough-to-retire`.replace('.', '-')

/** The amounts people search for ("is 3 million enough to retire"), each with its own answer block. */
export const SEARCHED_AMOUNTS = [1_000_000, 2_000_000, 3_000_000, 4_000_000, 5_000_000, 10_000_000]

// ---------------------------------------------------------------------------------------------------------------
// BLS Consumer Expenditure Surveys, 2025 (released October 29, 2026).
// Table 1101 (quintiles of income before taxes) and Table 1110 (deciles), rows "Lower limit",
// "Average annual expenditures: Mean" and "Personal insurance and pensions: Mean". All households = the
// "All consumer units" column, the same in both tables.

export const BLS_YEAR = 2025
export const BLS_RELEASE_URL = 'https://www.bls.gov/news.release/cesan.nr0.htm'
export const BLS_QUINTILES_URL =
  'https://www.bls.gov/cex/tables/calendar-year/mean-item-share-average-standard-error/cu-income-quintiles-before-taxes-2025.xlsx'
export const BLS_DECILES_URL =
  'https://www.bls.gov/cex/tables/calendar-year/mean-item-share-average-standard-error/cu-income-deciles-before-taxes-2025.xlsx'

export interface SpendingGroup {
  id: string
  /** Name in the table. */
  label: string
  /** Name in the amber marker lines and sentences. */
  marker: string
  /** Lower income limit of the group ("Lower limit" row); null for the lowest group and for all households. */
  incomeFrom: number | null
  /** Lower limit of the next group up, so the range can be shown; null for the top groups. */
  nextFrom: number | null
  /** Average annual expenditures. */
  spending: number
  /** Personal insurance and pensions (mostly retirement savings and Social Security tax). */
  insurancePensions: number
  /** Shown as an amber line in the spending table. */
  showMarker: boolean
}

export const BLS_GROUPS: SpendingGroup[] = [
  { id: 'q1', label: 'Lowest 20%', marker: 'Lowest 20% by income', incomeFrom: null, nextFrom: 32_623, spending: 37_935, insurancePensions: 752, showMarker: true },
  { id: 'q2', label: 'Second 20%', marker: 'Second 20% by income', incomeFrom: 32_623, nextFrom: 60_056, spending: 51_405, insurancePensions: 2_948, showMarker: false },
  { id: 'q3', label: 'Middle 20%', marker: 'Middle 20% by income', incomeFrom: 60_056, nextFrom: 99_007, spending: 68_983, insurancePensions: 6_748, showMarker: true },
  { id: 'q4', label: 'Fourth 20%', marker: 'Fourth 20% by income', incomeFrom: 99_007, nextFrom: 160_635, spending: 92_250, insurancePensions: 12_281, showMarker: false },
  { id: 'q5', label: 'Highest 20%', marker: 'Highest 20% by income', incomeFrom: 160_635, nextFrom: null, spending: 159_512, insurancePensions: 28_264, showMarker: true },
  // Table 1110, "Highest 10 percent" column.
  { id: 'd10', label: 'Highest 10%', marker: 'Highest 10% by income', incomeFrom: 227_406, nextFrom: null, spending: 193_649, insurancePensions: 36_781, showMarker: true },
  { id: 'all', label: 'All households', marker: 'All U.S. households', incomeFrom: null, nextFrom: null, spending: 81_905, insurancePensions: 10_175, showMarker: true },
]

export const blsGroup = (id: string) => {
  const g = BLS_GROUPS.find((x) => x.id === id)
  if (!g) throw new Error(`No BLS group ${id}`)
  return g
}

/** Spending without personal insurance and pensions: closer to what a retiree spends. */
export const withoutInsurancePensions = (g: SpendingGroup) => g.spending - g.insurancePensions

/** "Under $32,623", "$32,623 to $60,055", "$160,635 and up", "All incomes" */
export const incomeRange = (g: SpendingGroup) => {
  if (g.incomeFrom === null && g.nextFrom === null) return 'All incomes'
  if (g.incomeFrom === null) return `Under ${money(g.nextFrom as number)}`
  if (g.nextFrom === null) return `${money(g.incomeFrom)} and up`
  return `${money(g.incomeFrom)} to ${money(g.nextFrom - 1)}`
}

// ---------------------------------------------------------------------------------------------------------------
// Federal Reserve, 2025 Survey of Consumer Finances (released October 9, 2026). The Fed doesn't publish the share of
// families above a dollar amount, so these are What's FIRE?'s own calculation from the public summary extract
// (scfp2025excel.zip, file SCFP2025.csv): the share of families, weighted by WGT, with NETWORTH at or above each
// amount, worked out in each of the five implicates and averaged. As a check, the same method gives a median net
// worth of $215,916 (Fed: $215,900) and a mean of $1,231,997 (Fed public-data Table 4: 1,232.0 thousand).
// Script and method: the source log above.

export const SCF_YEAR = 2025
export const SCF_DATA_URL = 'https://www.federalreserve.gov/econres/scfindex.htm'
export const SCF_RELEASE_URL = 'https://www.federalreserve.gov/newsevents/pressreleases/other20261009a.htm'
export const SCF_REPORT_URL = 'https://www.federalreserve.gov/publications/files/scf26.pdf'

/** Percent of all U.S. families with net worth at or above each amount, 2025, to one decimal place. */
export const SCF_SHARE_AT_LEAST: Record<number, number> = {
  500_000: 33.1,
  1_000_000: 21.5,
  2_000_000: 12.1,
  3_000_000: 8.2,
  4_000_000: 6.1,
  5_000_000: 4.9,
  10_000_000: 2.0,
}

/** Families whose reference person is 65 or older with net worth of $5 million or more, 2025 (same method). */
export const SCF_SHARE_65_PLUS_5M = 7.9

/** Fed press release, Oct 9, 2026: "real median net worth rose by 2 percent to $215,900". */
export const SCF_PUBLISHED_MEDIAN = 215_900

/** Fed report (scf26.pdf), Net Worth section: "Among families in the top decile, median net worth was ... $4,935,200 in 2025". */
export const SCF_TOP_DECILE_MEDIAN = 4_935_200

/** "21.5%", "2.0%" */
export const share = (n: number) => `${n.toFixed(1)}%`

// ---------------------------------------------------------------------------------------------------------------
// Early Retirement Now, "The Ultimate Guide to Safe Withdrawal Rates, Part 1" (Dec 7, 2016, modified Sep 13, 2024),
// table "Success Rates for different SWRs, by equity share and retirement horizon", 75% Stocks rows, Final Asset
// Value Target = 0: the share of starting months in which the money lasted the full period.

export const ERN_PART1_URL =
  'https://earlyretirementnow.com/2016/12/07/the-ultimate-guide-to-safe-withdrawal-rates-part-1-intro/'
export const ERN_SERIES_URL = 'https://earlyretirementnow.com/safe-withdrawal-rate-series/'

export const ERN_HORIZONS = [30, 40, 50, 60]

export const ERN_SUCCESS_75_STOCKS: Record<number, number[]> = {
  325: [100, 100, 100, 100],
  350: [100, 100, 99, 97],
  400: [99, 93, 88, 85],
  450: [90, 82, 76, 71],
}

// ---------------------------------------------------------------------------------------------------------------
// Other sources cited on the page.

export const BENGEN_URL =
  'https://www.financialplanningassociation.org/sites/default/files/2021-04/MAR04%20Determining%20Withdrawal%20Rates%20Using%20Historical%20Data.pdf'
export const MORNINGSTAR_URL =
  'https://assets.contentstack.io/v3/assets/blt9415ea4cc4157833/bltb73b87c5d0c70ead/The_State_of_Retirement_Income_2025.pdf'
export const IRS_TOPIC_557_URL = 'https://www.irs.gov/taxtopics/tc557'
export const IRS_EXCEPTIONS_URL =
  'https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-exceptions-to-tax-on-early-distributions'
export const MEDICARE_URL = 'https://www.medicare.gov/basics/get-started-with-medicare'

/** Morningstar 2025's highest safe starting rate for a 40-year retirement (basis points), quoted on the page. */
export const MORNINGSTAR_40_YEAR_BP = 330
