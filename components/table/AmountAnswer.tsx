import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import {
  RATES,
  RULE_BP,
  SCF_DATA_URL,
  SCF_SHARE_AT_LEAST,
  SCF_YEAR,
  amountId,
  amountWords,
  money,
  pct,
  share,
  spendingSupported,
} from './fire-table-data'

// The short answer for one searched amount ("Is $3 million enough to retire?"), with its own anchor so it can be
// linked to and quoted on its own. The numbers come from the same arithmetic as the tables; the paragraph in
// `children` is written per amount.
export default function AmountAnswer({ amount, children }: { amount: number; children: ReactNode }) {
  const id = amountId(amount)
  const low = RATES[0]
  const high = RATES[RATES.length - 1]
  const scf = SCF_SHARE_AT_LEAST[amount]

  return (
    <section
      aria-labelledby={id}
      className="not-prose mt-6 rounded-xl border border-surface-border bg-white p-5 sm:p-6 [&_a]:font-medium [&_a]:text-forest-600 [&_a:hover]:underline"
    >
      <h3 id={id} className="scroll-mt-24 font-display text-xl font-bold text-charcoal">
        Is {amountWords(amount)} enough to retire?
      </h3>
      <p className="mt-2 leading-relaxed text-charcoal-600">
        <strong className="text-charcoal">
          {amountWords(amount)} supports {money(spendingSupported(amount, low.bp))} to{' '}
          {money(spendingSupported(amount, high.bp))} a year before tax
        </strong>{' '}
        at withdrawal rates of {pct(low.bp)} to {pct(high.bp)}, and {money(spendingSupported(amount, RULE_BP))} at{' '}
        {pct(RULE_BP)}.
      </p>
      <dl className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {RATES.map((r) => (
          <div
            key={r.bp}
            className={cn('rounded-lg px-3 py-2', r.bp === RULE_BP ? 'bg-forest-50' : 'bg-cream')}
          >
            <dt className="text-xs text-charcoal-400">At {pct(r.bp)}</dt>
            <dd className="font-semibold tabular-nums text-charcoal">{money(spendingSupported(amount, r.bp))}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 space-y-3 leading-relaxed text-charcoal-600">{children}</div>
      {scf !== undefined && (
        <p className="mt-4 border-t border-surface-border pt-3 text-sm leading-relaxed text-charcoal-600">
          In {SCF_YEAR}, {share(scf)} of U.S. families had a net worth of {amountWords(amount)} or more (
          <a href={SCF_DATA_URL}>Federal Reserve, Survey of Consumer Finances</a>; <a href="#how-many-families">our calculation</a>).
        </p>
      )}
    </section>
  )
}

/** Chips that jump to each searched amount's answer. Big enough to tap on a phone. */
export function AmountJumpLinks({ amounts }: { amounts: number[] }) {
  return (
    <nav aria-label="Jump to an amount" className="mt-4 rounded-xl border border-surface-border bg-white p-5 sm:p-6">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-charcoal-400">Is it enough? Jump to</p>
      <ul className="flex flex-wrap gap-2">
        {amounts.map((amount) => (
          <li key={amount}>
            <a
              href={`#${amountId(amount)}`}
              className="inline-flex min-h-[44px] items-center rounded-full border border-surface-border bg-cream px-4 text-sm font-semibold text-forest-600 transition-colors hover:border-forest-600 hover:bg-forest-50"
            >
              {amountWords(amount)}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
