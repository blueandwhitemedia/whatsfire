import { cn } from '@/lib/utils'
import ScrollTable, { cell } from './ScrollTable'
import RateHeadings from './RateHeadings'
import {
  BLS_GROUPS,
  BLS_YEAR,
  RATES,
  RULE_BP,
  SPENDING_ROWS,
  money,
  pct,
  portfolioNeeded,
  withoutInsurancePensions,
} from './fire-table-data'

// Spending to portfolio: the portfolio needed for $20,000 to $250,000 a year at each rate (spending / rate).
// Amber lines sit where the BLS 2025 average spending of each income group falls (without personal insurance and
// pensions), so readers can see where $60,000 or $150,000 a year sits.
export default function SpendingTable() {
  const id = 'spending-to-portfolio'
  const markers = BLS_GROUPS.filter((g) => g.showMarker)
    .map((g) => ({ g, value: withoutInsurancePensions(g) }))
    .sort((a, b) => a.value - b.value)
  const columns = RATES.length + 1

  return (
    <ScrollTable id={id} title="Portfolio needed for each level of yearly spending">
      <table aria-labelledby={`${id}-title`} className={cell.table}>
        <thead>
          <tr>
            <th scope="col" className={cell.headSticky}>
              Spending a year
            </th>
            <RateHeadings />
          </tr>
        </thead>
        <tbody>
          {SPENDING_ROWS.map((spending, i) => {
            const next = SPENDING_ROWS[i + 1] ?? Infinity
            const here = markers.filter((m) => m.value >= spending && m.value < next)
            return [
              <tr key={spending}>
                <th scope="row" className={cn(cell.rowSticky, cell.stripe(i), 'py-2')}>
                  {money(spending)}
                </th>
                {RATES.map((r) => (
                  <td
                    key={r.bp}
                    className={cn(cell.row, cell.stripe(i), 'py-2', r.bp === RULE_BP && 'font-semibold text-charcoal')}
                  >
                    {money(portfolioNeeded(spending, r.bp))}
                  </td>
                ))}
              </tr>,
              ...here.map((m) => (
                <tr key={`bls-${m.g.id}`}>
                  <td colSpan={columns} className="border-y border-amber-100 bg-amber-50 p-0">
                    <p className="sticky left-0 w-fit max-w-[21rem] border-l-4 border-amber-500 px-3 py-1.5 text-xs leading-snug text-charcoal-600 sm:max-w-none">
                      <span className="font-semibold text-charcoal">
                        {m.g.marker}, {BLS_YEAR}:
                      </span>{' '}
                      {money(m.value)} a year, or {money(portfolioNeeded(m.value, RULE_BP))} at {pct(RULE_BP)}
                    </p>
                  </td>
                </tr>
              )),
            ]
          })}
        </tbody>
      </table>
    </ScrollTable>
  )
}
