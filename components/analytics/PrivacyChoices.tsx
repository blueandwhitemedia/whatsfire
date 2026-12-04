'use client'

import { useEffect, useState } from 'react'
import { OPT_OUT_COOKIE } from '@/lib/analytics'

// Tracking on or off for this browser. Off sets a first-party cookie that stops Tag Manager loading (and with it
// GA4 and any ads' personalization), the same as Global Privacy Control. The page reloads so a tag already running
// is gone.
export default function PrivacyChoices() {
  const [state, setState] = useState<'on' | 'off' | 'gpc' | null>(null)
  useEffect(() => {
    const gpc = Boolean((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl)
    setState(gpc ? 'gpc' : document.cookie.split('; ').includes(`${OPT_OUT_COOKIE}=1`) ? 'off' : 'on')
  }, [])
  const choose = (off: boolean) => {
    document.cookie = off
      ? `${OPT_OUT_COOKIE}=1; max-age=63072000; path=/; secure; samesite=lax`
      : `${OPT_OUT_COOKIE}=; max-age=0; path=/; secure; samesite=lax`
    window.location.reload()
  }
  // The same height while it reads the browser's setting, so the page doesn't jump.
  return (
    <div
      className="not-prose my-8 min-h-[8.5rem] rounded-xl border border-surface-border bg-white p-6"
      data-privacy-choices={state ?? 'loading'}
      aria-live="polite"
    >
      {state === 'gpc' && (
        <p className="text-charcoal-600">
          Your browser sends Global Privacy Control, so tracking is already off here. There&apos;s nothing else to do.
        </p>
      )}
      {state === 'off' && (
        <>
          <p className="text-charcoal-600 mb-4">
            <strong className="text-charcoal">Tracking is off in this browser.</strong> You&apos;ve opted out of the
            sale or sharing of your personal information on this site.
          </p>
          <button type="button" className="btn-outline" onClick={() => choose(false)}>
            Turn tracking back on
          </button>
        </>
      )}
      {state === 'on' && (
        <>
          <p className="text-charcoal-600 mb-4">
            <strong className="text-charcoal">Tracking is on in this browser.</strong>
          </p>
          <button type="button" className="btn-primary" onClick={() => choose(true)}>
            Opt out: turn tracking off
          </button>
        </>
      )}
    </div>
  )
}
