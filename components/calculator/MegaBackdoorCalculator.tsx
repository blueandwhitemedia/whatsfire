'use client'

import { useId, useState } from 'react'
import { cn } from '@/lib/utils'

// IRS limits used by this calculator. Update every November when the IRS announces the next year.
// 2026: IRS "COLA increases for dollar limitations on benefits and contributions" (Notice 2025-67),
//   https://www.irs.gov/retirement-plans/cola-increases-for-dollar-limitations-on-benefits-and-contributions
// 2027: IRS Notice 2026-66 (Nov 12, 2026), https://www.irs.gov/pub/irs-drop/n-26-66.pdf
// totalAdditions = 26 USC 415(c)(1)(A); deferral = 402(g)(1); catchUp50 = 414(v)(2)(B)(i);
// catchUp60to63 = 414(v)(2)(E)(i). Catch-ups are outside 415(c) under 414(v)(3)(A).
const LIMITS = {
  2026: { totalAdditions: 72_000, deferral: 24_500, catchUp50: 8_000, catchUp60to63: 11_250 },
  2027: { totalAdditions: 75_000, deferral: 25_500, catchUp50: 8_500, catchUp60to63: 11_750 },
} as const

type TaxYear = keyof typeof LIMITS
const YEARS = Object.keys(LIMITS).map(Number) as TaxYear[]

type AgeBand = 'under50' | '50plus' | '60to63'

const AGE_BANDS: { value: AgeBand; label: string }[] = [
  { value: 'under50', label: 'Under 50' },
  { value: '50plus', label: '50 to 59, or 64 and older' },
  { value: '60to63', label: '60 to 63' },
]

function toAmount(raw: string): number {
  const n = Number(raw)
  return Number.isFinite(n) && n > 0 ? n : 0
}

function money(n: number): string {
  const rounded = Math.round(Math.abs(n))
  return `${n < 0 ? '−' : ''}$${rounded.toLocaleString('en-US')}`
}

function calculate(year: TaxYear, deferrals: number, employer: number, age: AgeBand) {
  const limits = LIMITS[year]
  const catchUpLimit =
    age === '60to63' ? limits.catchUp60to63 : age === '50plus' ? limits.catchUp50 : 0

  // Deferrals up to the 402(g) limit count toward 415(c). Anything above it, up to the
  // catch-up limit for the age band, is a catch-up and sits outside 415(c).
  const countedDeferrals = Math.min(deferrals, limits.deferral)
  const catchUp = Math.min(Math.max(deferrals - limits.deferral, 0), catchUpLimit)
  const overDeferralLimit = deferrals > limits.deferral + catchUpLimit

  const raw = limits.totalAdditions - countedDeferrals - employer
  const room = Math.max(raw, 0)

  return {
    limits,
    catchUpLimit,
    countedDeferrals,
    catchUp,
    overDeferralLimit,
    raw,
    room,
    totalInPlan: countedDeferrals + catchUp + employer + room,
  }
}

export default function MegaBackdoorCalculator() {
  const id = useId()
  const [year, setYear] = useState<TaxYear>(2026)
  const [deferralsInput, setDeferralsInput] = useState('24500')
  const [employerInput, setEmployerInput] = useState('10000')
  const [age, setAge] = useState<AgeBand>('under50')

  // A deferral left at one year's maximum follows the maximum when the year changes, so the starting figures match
  // the article's worked example ($37,500 in 2026, $39,500 in 2027). A typed amount stays as typed.
  function changeYear(next: TaxYear) {
    if (toAmount(deferralsInput) === LIMITS[year].deferral) setDeferralsInput(String(LIMITS[next].deferral))
    setYear(next)
  }

  const deferrals = toAmount(deferralsInput)
  const employer = toAmount(employerInput)
  const r = calculate(year, deferrals, employer, age)

  const ids = {
    deferrals: `${id}-deferrals`,
    deferralsHint: `${id}-deferrals-hint`,
    employer: `${id}-employer`,
    employerHint: `${id}-employer-hint`,
    age: `${id}-age`,
    ageHint: `${id}-age-hint`,
  }

  return (
    <div className="not-prose my-8 grid grid-cols-1 gap-4">
      {/* Inputs */}
      <div className="bg-white rounded-2xl border border-surface-border p-5 sm:p-8">
        <h3 className="font-display text-xl font-bold text-charcoal mb-5">Your numbers</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <fieldset className="sm:col-span-2">
            <legend className="input-label">Tax year</legend>
            <div className="grid grid-cols-2 gap-2">
              {YEARS.map((y) => (
                <label key={y} className="cursor-pointer">
                  <input
                    type="radio"
                    name={`${id}-year`}
                    value={y}
                    checked={year === y}
                    onChange={() => changeYear(y)}
                    className="peer sr-only"
                  />
                  <span
                    className={cn(
                      'flex items-center justify-center rounded-lg border px-4 py-3 text-sm font-semibold transition-colors duration-200',
                      'peer-focus-visible:ring-2 peer-focus-visible:ring-amber-500 peer-focus-visible:ring-offset-2',
                      year === y
                        ? 'bg-navy border-navy text-white'
                        : 'bg-white border-surface-border text-navy hover:border-navy'
                    )}
                  >
                    {y}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor={ids.deferrals} className="input-label">
              Your own 401(k) deferrals
            </label>
            <input
              id={ids.deferrals}
              type="number"
              inputMode="numeric"
              min={0}
              step={500}
              value={deferralsInput}
              onChange={(e) => setDeferralsInput(e.target.value)}
              aria-describedby={ids.deferralsHint}
              className="input"
            />
            <p id={ids.deferralsHint} className="text-xs text-charcoal-400 mt-1.5">
              Pre-tax and Roth, including any catch-up. {year} limit: {money(r.limits.deferral)}
              {r.catchUpLimit > 0 && <> plus {money(r.catchUpLimit)} catch-up</>}.
            </p>
          </div>

          <div>
            <label htmlFor={ids.employer} className="input-label">
              Employer contributions
            </label>
            <input
              id={ids.employer}
              type="number"
              inputMode="numeric"
              min={0}
              step={500}
              value={employerInput}
              onChange={(e) => setEmployerInput(e.target.value)}
              aria-describedby={ids.employerHint}
              className="input"
            />
            <p id={ids.employerHint} className="text-xs text-charcoal-400 mt-1.5">
              Match, profit sharing and any forfeitures added to your account this year.
            </p>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor={ids.age} className="input-label">
              Your age at the end of {year}
            </label>
            <select
              id={ids.age}
              value={age}
              onChange={(e) => setAge(e.target.value as AgeBand)}
              aria-describedby={ids.ageHint}
              className="input"
            >
              {AGE_BANDS.map((band) => (
                <option key={band.value} value={band.value}>
                  {band.label}
                </option>
              ))}
            </select>
            <p id={ids.ageHint} className="text-xs text-charcoal-400 mt-1.5">
              Only matters for catch-ups. Catch-up contributions sit outside the{' '}
              {money(r.limits.totalAdditions)} limit, so they don&apos;t reduce your after-tax room.
            </p>
          </div>
        </div>
      </div>

      {/* Result */}
      <div className="bg-navy rounded-2xl p-5 sm:p-8 text-white" aria-live="polite">
        <p className="section-label-amber mb-3">Room for after-tax contributions in {year}</p>
        <p className="font-display text-4xl sm:text-5xl font-bold text-amber-400 mb-3">
          {money(r.room)}
        </p>
        <p className="text-sm text-white/80 leading-relaxed break-words">
          {money(r.limits.totalAdditions)} limit − {money(r.countedDeferrals)} deferrals −{' '}
          {money(employer)} employer = <strong className="text-white">{money(r.raw)}</strong>
          {r.raw < 0 && <> (no room left)</>}
        </p>
        {r.catchUp > 0 && (
          <p className="text-sm text-white/70 mt-2">
            Your {money(r.catchUp)} catch-up isn&apos;t subtracted: catch-ups sit outside the{' '}
            {money(r.limits.totalAdditions)} limit.
          </p>
        )}
        {r.raw < 0 ? (
          <p className="text-sm text-white/70 mt-2">
            Your deferrals and employer money already pass the {year} limit. Your plan decides how
            that gets corrected.
          </p>
        ) : (
          <p className="text-sm text-white/70 mt-2">
            Everything going into the plan: {money(r.totalInPlan)}.
          </p>
        )}
      </div>

      {r.overDeferralLimit && (
        <p className="rounded-lg border border-amber-100 bg-amber-50 px-4 py-3 text-sm text-charcoal-600">
          {money(deferrals)} is more than you can defer in {year} at that age (
          {money(r.limits.deferral + r.catchUpLimit)}). The calculator counts only{' '}
          {money(r.countedDeferrals + r.catchUp)}.
        </p>
      )}

      <p className="text-xs text-charcoal-400 leading-relaxed">
        Illustration, not advice; your plan&apos;s rules decide what&apos;s allowed. The total limit is
        also capped at 100% of your pay, and your plan can set a lower cap on after-tax contributions.
        Limits: IRS, 2026 and 2027 (Notice 2026-66).
      </p>
    </div>
  )
}
