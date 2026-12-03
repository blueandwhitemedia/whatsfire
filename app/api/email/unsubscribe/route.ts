import { NextResponse, type NextRequest } from 'next/server'
import { readUnsubscribe, removeSubscriber } from '@/lib/email/server'

// Unsubscribe: the one-click button in mail apps (List-Unsubscribe-Post, which Gmail and Yahoo require) and the button
// on /email/unsubscribe both post here. It turns off this site's emails only.
export async function POST(req: NextRequest) {
  const email = readUnsubscribe(req.nextUrl.searchParams.get('t'))
  if (!email) return NextResponse.json({ ok: false }, { status: 400 })
  const ok = await removeSubscriber(email)
  return NextResponse.json({ ok }, { status: ok ? 200 : 502 })
}
