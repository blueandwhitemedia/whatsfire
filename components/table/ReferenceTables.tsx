import { cn } from '@/lib/utils'
import ScrollTable, { cell } from './ScrollTable'
import {
  BLS_GROUPS,
  BLS_YEAR,
  ERN_HORIZONS,
  ERN_SUCCESS_75_STOCKS,
  RATES,
  RULE_BP,
  SCF_SHARE_AT_LEAST,
  SCF_YEAR,
  incomeRange,
  money,
  pct,
  share,
  withoutInsurancePensions,
} from './fire-table-data'

/** BLS 2025: average yearly spending by income group, with and without personal insurance and pensions. */
export function HouseholdSpendingTable() {
  const id = 'bls-spending'
  return (
    <ScrollTable id={id} title={`What U.S. households spent in ${BLS_YEAR}`} hint="Swipe sideways for every column">
      <table aria-labelledby={`${id}-title`} className={cell.table}>
        <thead>
          <tr>
            <th scope="col" className={cell.headSticky}>
              Households
            </th>
            <th scope="col" className={cell.head}>
              Income before tax
            </th>
            <th scope="col" className={cell.head}>
              Average spending
            </th>
            <th scope="col" className={cell.head}>
              <span className="block">Without insurance</span>
              <span className="block">and pensions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {BLS_GROUPS.map((g, i) => (
            <tr key={g.id}>
              <th scope="row" className={cn(cell.rowSticky, cell.stripe(i), 'py-2.5')}>
                {g.label}
              </th>
              <td className={cn(cell.row, cell.stripe(i), 'py-2.5')}>{incomeRange(g)}</td>
              <td className={cn(cell.row, cell.stripe(i), 'py-2.5')}>{money(g.spending)}</td>
              <td className={cn(cell.row, cell.stripe(i), 'py-2.5 font-semibold text-charcoal')}>
                {money(withoutInsurancePensions(g))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </ScrollTable>
  )
}

/** SCF 2025: share of U.S. families with at least each amount of net worth (What's FIRE?'s calculation). */
export function NetWorthShareTable() {
  const id = 'scf-shares'
  const amounts = Object.keys(SCF_SHARE_AT_LEAST)
    .map(Number)
    .sort((a, b) => a - b)
  return (
    <ScrollTable id={id} title={`U.S. families by net worth, ${SCF_YEAR}`} hint={null}>
      <table aria-labelledby={`${id}-title`} className={cell.table}>
        <thead>
          <tr>
            <th scope="col" className={cell.headSticky}>
              Net worth of at least
            </th>
            <th scope="col" className={cell.head}>
              Share of families
            </th>
          </tr>
        </thead>
        <tbody>
          {amounts.map((amount, i) => (
            <tr key={amount}>
              <th scope="row" className={cn(cell.rowSticky, cell.stripe(i), 'py-2.5')}>
                {money(amount)}
              </th>
              <td className={cn(cell.row, cell.stripe(i), 'py-2.5 font-semibold text-charcoal')}>
                {share(SCF_SHARE_AT_LEAST[amount])}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </ScrollTable>
  )
}

/** Early Retirement Now: how often each rate lasted 30 to 60 years with 75% stocks. */
export function SuccessRateTable() {
  const id = 'ern-success'
  return (
    <ScrollTable id={id} title="How often each rate lasted, 75% stocks" hint="Swipe sideways for every length">
      <table aria-labelledby={`${id}-title`} className={cell.table}>
        <thead>
          <tr>
            <th scope="col" className={cell.headSticky}>
              Rate
            </th>
            {ERN_HORIZONS.map((years) => (
              <th key={years} scope="col" className={cell.head}>
                {years} years
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {RATES.map((r, i) => (
            <tr key={r.bp}>
              <th scope="row" className={cn(cell.rowSticky, cell.stripe(i), 'py-2.5', r.bp === RULE_BP && 'text-forest-700')}>
                {pct(r.bp)}
              </th>
              {ERN_SUCCESS_75_STOCKS[r.bp].map((value, j) => (
                <td key={ERN_HORIZONS[j]} className={cn(cell.row, cell.stripe(i), 'py-2.5')}>
                  {value}%
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </ScrollTable>
  )
}
