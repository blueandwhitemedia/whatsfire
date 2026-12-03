import { NextResponse, type NextRequest } from 'next/server'
import { welcomeEmail } from '@/lib/email/messages.mjs'
import { addSubscriber, readConfirm, sendEmail, unsubscribeHeaders, unsubscribeUrl } from '@/lib/email/server'
import { newsletterOpen } from '@/lib/newsletter'

// The link in the confirmation email. Only now does the address go into Resend (this site's topic on), followed by
// the welcome email.
export async function GET(req: NextRequest) {
  const to = (path: string) => NextResponse.redirect(new URL(path, req.nextUrl.origin), 303)
  if (!newsletterOpen()) return to('/newsletter/link-expired')
  const confirmed = readConfirm(req.nextUrl.searchParams.get('t'))
  if (!confirmed) return to('/newsletter/link-expired')
  if (!(await addSubscriber(confirmed.email, confirmed.source))) return to('/newsletter/link-expired?retry=1')
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://whatsfire.com').replace(/\/$/, '')
  await sendEmail(
    confirmed.email,
    welcomeEmail({ siteUrl, unsubscribeUrl: unsubscribeUrl(confirmed.email) }),
    { headers: unsubscribeHeaders(confirmed.email), marketing: true }
  )
  return to('/newsletter/confirmed')
}
