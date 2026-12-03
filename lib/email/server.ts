import { createHmac, timingSafeEqual } from 'node:crypto'

// The newsletter's server side (#40.91), ported from datingtechniques.com, which follows adventuresofnikoandlira.com
// and freecredittips.com. It replaced the GoHighLevel signup (that account was canceled 2026-10-23).
//
// Env (names only, in Vercel): RESEND_API_KEY, EMAIL_FROM (hello@mail.whatsfire.com), EMAIL_REPLY_TO
// (hello@whatsfire.com), EMAIL_LINK_SECRET (signs confirm and unsubscribe links; changing it breaks every link already
// sent), RESEND_SEGMENT_ID (the shared "General" segment, 069cb5c0-3d7f-4c55-a8b3-403f45bb5332: Resend's 3 segments
// are used, #40.3) and RESEND_TOPIC_ID ("What's FIRE newsletter", 8fe5897d-b775-4c62-9c60-8b1cbbf91143).
//
// Contacts in Resend are shared by every site in the account, so everything here goes through this site's topic.
// It never sets a contact's account-wide "unsubscribed" flag, which would stop email from every site.

const base = () => (process.env.NEXT_PUBLIC_SITE_URL || 'https://whatsfire.com').replace(/\/$/, '')

// ---- Signed links ----
function sign(data: string) {
  return createHmac('sha256', process.env.EMAIL_LINK_SECRET!).update(data).digest('base64url')
}
function make(payload: object) {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url')
  return `${data}.${sign(data)}`
}
function read(token: string | null | undefined): Record<string, unknown> | null {
  if (!token || !process.env.EMAIL_LINK_SECRET) return null
  const [data, mac] = token.split('.')
  if (!data || !mac) return null
  const want = Buffer.from(sign(data))
  const got = Buffer.from(mac)
  if (want.length !== got.length || !timingSafeEqual(want, got)) return null
  try {
    return JSON.parse(Buffer.from(data, 'base64url').toString('utf8'))
  } catch {
    return null
  }
}

// Confirm links last 7 days. The address only reaches Resend once the person taps it.
export const confirmUrl = (email: string, source: string) =>
  `${base()}/api/newsletter/confirm?t=${make({ e: email.toLowerCase(), s: source, x: Date.now() + 7 * 864e5 })}`
export function readConfirm(token: string | null) {
  const p = read(token)
  return p && typeof p.e === 'string' && typeof p.x === 'number' && p.x > Date.now()
    ? { email: p.e, source: typeof p.s === 'string' ? p.s : 'website' }
    : null
}

// Unsubscribe links never expire: they have to work for as long as the email sits in an inbox.
const unsubToken = (email: string) => make({ u: email.toLowerCase() })
export const unsubscribeUrl = (email: string) => `${base()}/email/unsubscribe?t=${unsubToken(email)}`
export function readUnsubscribe(token: string | null) {
  const p = read(token)
  return p && typeof p.u === 'string' ? p.u : null
}
// Gmail and Yahoo require one-click unsubscribe on marketing email.
export const unsubscribeHeaders = (email: string) => ({
  'List-Unsubscribe': `<${base()}/api/email/unsubscribe?t=${unsubToken(email)}>`,
  'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
})

// ---- Resend ----
// Failures are logged with only the endpoint and status (Vercel runtime logs): Resend's messages can quote the address.
async function resend(method: string, path: string, body?: unknown) {
  try {
    const r = await fetch(`https://api.resend.com${path}`, {
      method,
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'content-type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
    const json = await r.json().catch(() => null)
    if (!r.ok && r.status !== 404) console.error(`[whatsfire] Resend ${method} /${path.split('/')[1]} ${r.status}`)
    return { ok: r.ok, status: r.status, json }
  } catch (e) {
    console.error('[whatsfire] Resend network error', e instanceof Error ? e.message : String(e))
    return { ok: false, status: 0, json: null }
  }
}

export async function sendEmail(
  to: string,
  m: { subject: string; html: string; text: string },
  o: { headers?: Record<string, string>; marketing?: boolean } = {}
) {
  const r = await resend('POST', '/emails', {
    from: process.env.EMAIL_FROM,
    to: [to],
    reply_to: process.env.EMAIL_REPLY_TO,
    subject: m.subject,
    html: m.html,
    text: m.text,
    headers: o.headers,
    // Marketing email carries the site's topic, so Resend won't send it to anyone who turned it off.
    ...(o.marketing ? { topic_id: process.env.RESEND_TOPIC_ID } : {}),
  })
  return r.ok
}

const at = (email: string) => `/contacts/${encodeURIComponent(email.toLowerCase())}`

// Confirmed: into the segment with this site's topic on. An existing contact (from another site) is only updated,
// never re-created, because re-creating resets its "unsubscribed" flag (found on fireinstitute, 2026-10-21).
export async function addSubscriber(email: string, source: string) {
  const topics = [{ id: process.env.RESEND_TOPIC_ID, subscription: 'opt_in' }]
  const current = await resend('GET', at(email))
  if (current.status === 404)
    return (
      await resend('POST', '/contacts', {
        email: email.toLowerCase(),
        properties: { wf_source: source },
        segments: [{ id: process.env.RESEND_SEGMENT_ID }],
        topics,
      })
    ).ok
  const seg = await resend('POST', `${at(email)}/segments/${process.env.RESEND_SEGMENT_ID}`)
  const top = await resend('PATCH', `${at(email)}/topics`, topics)
  return seg.ok && top.ok
}

// Unsubscribe from this site only: its topic off. Other sites' email to the same address is untouched.
export async function removeSubscriber(email: string) {
  return (await resend('PATCH', `${at(email)}/topics`, [{ id: process.env.RESEND_TOPIC_ID, subscription: 'opt_out' }])).ok
}
