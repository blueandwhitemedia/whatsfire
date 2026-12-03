'use client'

import { useState } from 'react'

export default function UnsubscribeButton() {
  const [state, setState] = useState<'ready' | 'busy' | 'done' | 'error'>('ready')

  async function go() {
    setState('busy')
    const t = new URLSearchParams(window.location.search).get('t') ?? ''
    const r = await fetch(`/api/email/unsubscribe?t=${encodeURIComponent(t)}`, { method: 'POST' }).catch(() => null)
    setState(r?.ok ? 'done' : 'error')
  }

  if (state === 'done') {
    return (
      <p role="status" className="text-lg text-charcoal-600">
        You&apos;re unsubscribed. You won&apos;t get any more What&apos;s FIRE? emails.
      </p>
    )
  }
  return (
    <div className="space-y-5">
      <p className="text-lg text-charcoal-600">Stop getting the What&apos;s FIRE? newsletter at this address?</p>
      <button type="button" className="btn-primary disabled:opacity-60" onClick={go} disabled={state === 'busy'}>
        {state === 'busy' ? 'One moment…' : 'Unsubscribe'}
      </button>
      {state === 'error' && (
        <p role="alert" className="text-sm text-red-600">
          That didn&apos;t work. The link may be incomplete. Try the one in your latest email, or reply to any of our
          emails and we&apos;ll take you off the list.
        </p>
      )}
    </div>
  )
}
