import { cn } from '@/lib/utils'
import ScrollTable, { cell } from './ScrollTable'
import RateHeadings from './RateHeadings'
import { PORTFOLIO_ROWS, RATES, RULE_BP, SEARCHED_AMOUNTS, amountId, money, spendingSupported } from './fire-table-data'

// Portfolio to spending: what $500,000 to $10 million supports in the first year at each rate (portfolio x rate).
// The amounts people search for link down to their own answer block.
export default function PortfolioTable() {
  const id = 'portfolio-to-spending'
  return (
    <ScrollTable id={id} title="Yearly spending each portfolio supports, before tax">
      <table aria-labelledby={`${id}-title`} className={cell.table}>
        <thead>
          <tr>
            <th scope="col" className={cell.headSticky}>
              Portfolio
            </th>
            <RateHeadings />
          </tr>
        </thead>
        <tbody>
          {PORTFOLIO_ROWS.map((portfolio, i) => {
            const searched = SEARCHED_AMOUNTS.includes(portfolio)
            return (
              <tr key={portfolio}>
                <th scope="row" className={cn(cell.rowSticky, cell.stripe(i), searched ? 'py-0' : 'py-3')}>
                  {searched ? (
                    <a
                      href={`#${amountId(portfolio)}`}
                      className="block py-3 text-forest-600 underline decoration-forest/40 underline-offset-4 hover:text-navy"
                    >
                      {money(portfolio)}
                    </a>
                  ) : (
                    money(portfolio)
                  )}
                </th>
                {RATES.map((r) => (
                  <td
                    key={r.bp}
                    className={cn(cell.row, cell.stripe(i), 'py-3', r.bp === RULE_BP && 'font-semibold text-charcoal')}
                  >
                    {money(spendingSupported(portfolio, r.bp))}
                  </td>
                ))}
              </tr>
            )
          })}
        </tbody>
      </table>
    </ScrollTable>
  )
}
