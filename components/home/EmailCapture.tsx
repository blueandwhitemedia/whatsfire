'use client'

import { useEffect, useRef, useState, useTransition } from 'react'
import { subscribeToList } from '@/app/actions/subscribe'
import { cn } from '@/lib/utils'

interface EmailCaptureProps {
  variant?: 'hero' | 'inline' | 'card'
  source?: string
  headline?: string
  description?: string
}

export default function EmailCapture({
  variant = 'inline',
  source = 'unknown',
  headline = 'Get the free FIRE Starter Kit',
  description = 'Your FIRE number, how long it takes at your savings rate, which account gets the next dollar, and seven ways to reach your money before 59½.',
}: EmailCaptureProps) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const [isPending, startTransition] = useTransition()
  // Bot checks (app/actions/subscribe.ts): a hidden field people never fill in, and when the form appeared.
  const trap = useRef<HTMLInputElement>(null)
  const startedAt = useRef(0)
  useEffect(() => {
    startedAt.current = Date.now()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const formData = new FormData()
    formData.set('email', email)
    formData.set('source', source)
    formData.set('website', trap.current?.value ?? '')
    formData.set('startedAt', String(startedAt.current))

    startTransition(async () => {
      const result = await subscribeToList(formData)
      if (result.success) {
        setStatus('success')
        setMessage(result.message)
        setEmail('')
      } else {
        setStatus('error')
        setMessage(result.error)
      }
    })
  }

  // Hidden from people (off screen, skipped by keyboard and screen readers); bots that fill every field give themselves away.
  const honeypot = (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Website
        <input ref={trap} type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  )

  if (status === 'success') {
    return (
      <div className={cn(
        'rounded-xl p-6 text-center',
        variant === 'hero' ? 'bg-white/10 border border-white/20' : 'bg-forest-50 border border-forest-100'
      )}>
        <p className={cn(
          'font-display font-bold text-lg',
          variant === 'hero' ? 'text-white' : 'text-charcoal'
        )}>
          Check your email
        </p>
        <p className={cn(
          'text-sm mt-1',
          variant === 'hero' ? 'text-white/70' : 'text-charcoal-600'
        )}>
          {message}
        </p>
      </div>
    )
  }

  // Hero variant — compact inline form
  if (variant === 'hero') {
    return (
      <form onSubmit={handleSubmit} className="max-w-xl">
        {honeypot}
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            // A name for screen readers (the placeholder isn't one) and the autofill hint WCAG 1.3.5 asks for (#40.29).
            aria-label="Email address"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            required
            disabled={isPending}
            className="flex-1 px-5 py-3.5 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm transition-all"
          />
          <button
            type="submit"
            disabled={isPending}
            className="btn-primary shrink-0 py-3.5 disabled:opacity-60"
          >
            {isPending ? 'Sending...' : 'Get the Free Kit'}
          </button>
        </div>
        {status === 'error' && (
          <p role="alert" className="text-red-300 text-sm mt-3">{message}</p>
        )}
      </form>
    )
  }

  // Card variant — with headline and description
  return (
    <div className={cn(
      'rounded-xl p-6 sm:p-8',
      variant === 'card' ? 'bg-navy text-white' : 'bg-white border border-surface-border'
    )}>
      <p className={cn(variant === 'card' ? 'section-label-amber' : 'section-label-amber-dark', 'mb-3')}>Free Resource</p>
      <h3 className={cn(
        'font-display text-2xl font-bold mb-3',
        variant === 'card' ? 'text-white' : 'text-charcoal'
      )}>
        {headline}
      </h3>
      <p className={cn(
        'text-sm leading-relaxed mb-6',
        variant === 'card' ? 'text-white/70' : 'text-charcoal-600'
      )}>
        {description}
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        {honeypot}
        <input
          type="email"
          aria-label="Email address"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          required
          disabled={isPending}
          className={cn(
            'input',
            variant === 'card' && 'bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:ring-amber-500'
          )}
        />
        <button
          type="submit"
          disabled={isPending}
          className="btn-primary w-full disabled:opacity-60"
        >
          {isPending ? 'Sending...' : 'Send Me the Starter Kit'}
        </button>
        {status === 'error' && (
          <p role="alert" className={cn('text-sm', variant === 'card' ? 'text-red-300' : 'text-red-600')}>{message}</p>
        )}
      </form>
      <p className={cn(
        'text-xs mt-3',
        variant === 'card' ? 'text-white/60' : 'text-charcoal-400'
      )}>
        Free. You&apos;ll also get new guides by email, at most once a week. Unsubscribe any time.
      </p>
    </div>
  )
}
