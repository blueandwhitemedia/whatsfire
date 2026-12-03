'use server'

import { headers } from 'next/headers'
import { confirmEmail } from '@/lib/email/messages.mjs'
import { confirmUrl, sendEmail } from '@/lib/email/server'
import { newsletterOpen } from '@/lib/newsletter'

// Newsletter signup, step one (#40.91). Nothing is stored here: the person gets a confirmation email, and their
// address only reaches Resend when they tap its link (app/api/newsletter/confirm). This replaced the GoHighLevel
// version, which dropped every signup after that account was canceled while still saying "check your inbox".

export type SubscribeResult =
  | { success: true; message: string }
  | { success: false; error: string }

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,}$/i
const SOURCE = /^[a-z0-9/-]{1,80}$/
const CHECK =
  'We’ve sent you a link to confirm your signup. Tap it and your FIRE Starter Kit is on its way. If it isn’t in your inbox in a minute or two, look in spam or promotions.'

// A light brake on repeat requests from one address: 5 in 10 minutes per server instance.
const hits = new Map<string, number[]>()
function tooMany(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > 5
}

export async function subscribeToList(formData: FormData): Promise<SubscribeResult> {
  const email = String(formData.get('email') ?? '').trim()

  // Bots: a hidden field people never fill in, and a form sent faster than a person could. They get the same answer
  // as a real signup, so they learn nothing, but no email goes out.
  if (formData.get('website') || Date.now() - Number(formData.get('startedAt')) < 2500) {
    return { success: true, message: CHECK }
  }
  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (tooMany(ip)) return { success: false, error: 'Too many tries. Please wait a few minutes and try again.' }
  if (!EMAIL.test(email)) return { success: false, error: 'Please enter a valid email address.' }
  if (!newsletterOpen()) return { success: false, error: 'Email signups aren’t open yet. Please check back soon.' }

  const raw = String(formData.get('source') ?? '')
  const source = SOURCE.test(raw) ? raw : 'website'
  const sent = await sendEmail(email, confirmEmail({ confirmUrl: confirmUrl(email, source) }))
  return sent ? { success: true, message: CHECK } : { success: false, error: 'Something went wrong. Please try again.' }
}
