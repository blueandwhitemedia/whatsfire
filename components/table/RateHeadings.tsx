import { cn } from '@/lib/utils'
import { RATES, RULE_BP, pct } from './fire-table-data'
import { cell } from './ScrollTable'

/** The four rate column headings, each with the retirement length its note under the first table explains. */
export default function RateHeadings() {
  return (
    <>
      {RATES.map((r) => (
        <th key={r.bp} scope="col" className={cn(cell.head, r.bp === RULE_BP && 'text-forest-700')}>
          <span className="block text-[15px]">{pct(r.bp)}</span>
          <span className="block text-[11px] font-normal leading-tight text-charcoal-400">{r.horizon}</span>
        </th>
      ))}
    </>
  )
}
