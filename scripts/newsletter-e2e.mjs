// whatsfire newsletter end-to-end test (#40.91; Starter Kit checks added for #40.24). Run from a local session: node scripts/newsletter-e2e.mjs <out dir>
// Afterwards delete .next (it was built with localhost test settings) before any other local build.
// Builds whatsfire with test settings held in this process only, starts `next start`, drives the real signup forms in
// headless Edge with real mouse input (elementFromPoint checked), reads the sent emails back from Resend, confirms,
// checks the contact's topic and segment, unsubscribes through the page and the one-click endpoint, checks the bot
// trap and the "not open yet" answer, then deletes the test contacts. Keys load from ~/.keys/.env and are never printed.
import { spawn, spawnSync } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

const keys = Object.fromEntries(readFileSync(join(homedir(), '.keys', '.env'), 'utf8').split(/\r?\n/).map((l) => l.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/)).filter(Boolean).map((m) => [m[1], m[2].replace(/^["']|["']$/g, '')]))
const KEY = keys.RESEND_API_KEY
const DIR = 'C:/Websites/sites/whatsfire'
const OUT = process.argv[2]
const SEG = '069cb5c0-3d7f-4c55-a8b3-403f45bb5332', TOPIC = '8fe5897d-b775-4c62-9c60-8b1cbbf91143'
const stamp = Date.now()
const TO = `delivered+wf-e2e-${stamp}@resend.dev`
const BOT = `delivered+wf-bot-${stamp}@resend.dev`
const CLOSED = `delivered+wf-closed-${stamp}@resend.dev`
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const log = (...a) => console.log(...a)
const R = []
const check = (name, ok, detail = '') => { R.push({ name, ok: !!ok, detail: String(detail).slice(0, 160) }); log(ok ? 'PASS' : 'FAIL', name, detail ? `(${String(detail).slice(0, 160)})` : '') }

const base = (port) => `http://localhost:${port}`
const envFor = (port, open) => {
  const e = { ...process.env, RESEND_API_KEY: KEY, EMAIL_FROM: 'What’s FIRE? <hello@mail.whatsfire.com>', EMAIL_REPLY_TO: 'hello@whatsfire.com', EMAIL_LINK_SECRET: LINK, RESEND_SEGMENT_ID: SEG, NEXT_PUBLIC_SITE_URL: base(port) }
  if (open) e.RESEND_TOPIC_ID = TOPIC
  return e
}
const LINK = randomBytes(32).toString('base64url')

async function api(method, path, body) {
  await sleep(550)
  const r = await fetch(`https://api.resend.com${path}`, { method, headers: { Authorization: `Bearer ${KEY}`, 'content-type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) })
  return { status: r.status, json: await r.json().catch(() => null) }
}
async function findEmail(to, subject, tries = 20) {
  for (let i = 0; i < tries; i++) {
    const l = await api('GET', '/emails?limit=50')
    const hit = (l.json?.data ?? []).find((e) => (e.to ?? []).includes(to) && (!subject || e.subject === subject))
    if (hit) return (await api('GET', `/emails/${hit.id}`)).json
    await sleep(1500)
  }
  return null
}

function killPort(port) {
  spawnSync('powershell', ['-NoProfile', '-Command', `Get-NetTCPConnection -LocalPort ${port} -State Listen -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }`], { stdio: 'ignore' })
}
async function startServer(port, open) {
  killPort(port)
  const p = spawn('npx', ['next', 'start', '-p', String(port)], { cwd: DIR, env: envFor(port, open), shell: true, stdio: 'ignore' })
  for (let i = 0; i < 60; i++) { try { if ((await fetch(base(port) + '/privacy')).ok) return p } catch {} await sleep(500) }
  throw new Error('server did not start on ' + port)
}

// ---- Edge ----
const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
const prof = mkdtempSync(join(process.env.TEMP, 'wfe2e-'))
const port = 9361
let proc, ws, browserWs, send, evalJs
const consoleErrors = []
async function startEdge() {
  proc = spawn(edge, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' })
  let ver; for (let i = 0; i < 60; i++) { try { ver = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json(); break } catch { await sleep(250) } }
  browserWs = new WebSocket(ver.webSocketDebuggerUrl); await new Promise((r) => (browserWs.onopen = r))
  const page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page')
  ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r))
  let id = 0; const pending = new Map()
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id) } else if (d.method === 'Runtime.exceptionThrown') consoleErrors.push(d.params.exceptionDetails?.exception?.description?.slice(0, 160)); else if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error') consoleErrors.push(d.params.entry.text.slice(0, 200)) }
  send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })) })
  await send('Page.enable'); await send('Runtime.enable'); await send('Log.enable')
  evalJs = async (e) => (await send('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true })).result?.result?.value
}
async function go(url) { await send('Page.navigate', { url }); for (let i = 0; i < 40; i++) { await sleep(250); if ((await evalJs('document.readyState')) === 'complete') break } await sleep(600) }
const setWidth = (w) => send('Emulation.setDeviceMetricsOverride', { width: w, height: 900, deviceScaleFactor: 1, mobile: w < 600 })
async function clickSel(sel) {
  await evalJs(`document.querySelector(${JSON.stringify(sel)})?.scrollIntoView({block:'center',behavior:'instant'})`); await sleep(200)
  const p = await evalJs(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});if(!e)return null;const r=e.getBoundingClientRect();const x=r.x+r.width/2,y=r.y+r.height/2;const hit=document.elementFromPoint(x,y);return {x,y,ok:!!hit&&(hit===e||e.contains(hit)),hit:hit?hit.tagName+'.'+String(hit.className).slice(0,60):'none'}})()`)
  if (!p) return 'missing ' + sel; if (!p.ok) return 'covered ' + sel + ' by ' + p.hit
  for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x: p.x, y: p.y, button: 'left', clickCount: 1 })
  await sleep(300); return 'ok'
}
async function typeInto(sel, text) { const r = await clickSel(sel); if (r !== 'ok') return r; await send('Input.insertText', { text }); await sleep(150); return 'ok' }
const text = (sel = 'main') => evalJs(`(document.querySelector(${JSON.stringify(sel)})||document.body).innerText.replace(/\\s+/g,' ')`)
async function waitText(sel, re, ms = 12000) { for (let t = 0; t < ms; t += 400) { const s = await text(sel); if (re.test(s)) return s; await sleep(400) } return await text(sel) }
async function shot(name) { const s = await send('Page.captureScreenshot', { format: 'png' }); writeFileSync(join(OUT, name + '.png'), Buffer.from(s.result.data, 'base64')) }

let serverA, serverB
try {
  // Build with the newsletter open, so the prerendered /newsletter/confirmed page exists.
  const b = spawnSync('npx', ['next', 'build'], { cwd: DIR, env: envFor(3107, true), shell: true, encoding: 'utf8' })
  check('build with test settings', b.status === 0, b.status === 0 ? '' : (b.stdout + b.stderr).slice(-300))
  serverA = await startServer(3107, true)
  await startEdge()

  // 1. Real signup on /start-here at phone width.
  await setWidth(390)
  await go(base(3107) + '/start-here')
  check('start-here: type email', (await typeInto('#email input[type=email]', TO)) === 'ok')
  await sleep(3000)
  check('start-here: click submit (real click)', (await clickSel('#email button[type=submit]')) === 'ok')
  const after = await waitText('#email', /Check your email/)
  check('start-here: shows "Check your email"', /Check your email/.test(after) && /sent you a link to confirm/.test(after) && /Starter Kit is on its way/.test(after), after.slice(0, 160))
  await shot('1-start-here-success-390')
  check('nothing stored before confirming', (await api('GET', `/contacts/${encodeURIComponent(TO)}`)).status === 404)

  // 2. The confirmation email as Resend sent it.
  const confirm = await findEmail(TO, 'Confirm your What’s FIRE? signup')
  check('confirmation email sent', !!confirm, confirm ? `from ${confirm.from}` : 'not found')
  const confirmLink = confirm?.html?.match(/href="([^"]*\/api\/newsletter\/confirm\?t=[^"]+)"/)?.[1]?.replace(/&amp;/g, '&')
  check('confirmation email has the confirm link', !!confirmLink)
  check('confirmation email: no em dash', confirm && !/—/.test(confirm.text ?? '') && !/—/.test(confirm.html ?? ''))

  // 3. Tap the link (the browser follows the redirect).
  await setWidth(1440)
  await go(confirmLink)
  const landed = await evalJs('location.pathname')
  check('confirm link lands on /newsletter/confirmed', landed === '/newsletter/confirmed', landed)
  check('confirmed page text', /You’re on the list|You're on the list/.test(await text()))
  // The Starter Kit: the download button on the confirmed page, the PDF itself, and its noindex header.
  const kitHref = await evalJs(`document.querySelector('main a[href$=".pdf"]')?.getAttribute('href')`)
  check('confirmed page has the Starter Kit download button', kitHref === '/downloads/whats-fire-starter-kit.pdf', kitHref)
  const kit = await fetch(base(3107) + '/downloads/whats-fire-starter-kit.pdf')
  const kitBytes = Buffer.from(await kit.arrayBuffer())
  check('Starter Kit PDF serves', kit.status === 200 && /application\/pdf/.test(kit.headers.get('content-type') ?? '') && kitBytes.subarray(0, 5).toString() === '%PDF-', `${kit.status} ${kit.headers.get('content-type')} ${kitBytes.length} bytes`)
  check('Starter Kit PDF is noindex', /noindex/.test(kit.headers.get('x-robots-tag') ?? ''), kit.headers.get('x-robots-tag'))
  await shot('2-confirmed-1440')
  const contact = await api('GET', `/contacts/${encodeURIComponent(TO)}`)
  check('contact created in Resend', contact.status === 200, `wf_source=${JSON.stringify(contact.json?.properties?.wf_source ?? contact.json?.properties)}`)
  const topics = await api('GET', `/contacts/${encodeURIComponent(TO)}/topics`)
  const t1 = (topics.json?.data ?? []).find((t) => t.id === TOPIC)
  check('topic "What’s FIRE newsletter" is opt_in', t1?.subscription === 'opt_in', JSON.stringify(t1 ?? topics.json).slice(0, 150))
  const segs = await api('GET', `/contacts/${encodeURIComponent(TO)}/segments`)
  check('contact is in the General segment', (segs.json?.data ?? []).some((s) => s.id === SEG), JSON.stringify(segs.json).slice(0, 150))

  // 4. Welcome email, with the unsubscribe link.
  const welcome = await findEmail(TO, 'Your FIRE Starter Kit')
  check('welcome email sent', !!welcome)
  check('welcome email: no em dash', welcome && !/—/.test(welcome.text ?? '') && !/—/.test(welcome.html ?? ''))
  const unsubLink = welcome?.html?.match(/href="([^"]*\/email\/unsubscribe\?t=[^"]+)"/)?.[1]?.replace(/&amp;/g, '&')
  check('welcome email has the unsubscribe link', !!unsubLink)
  check('welcome email links use the site address', /localhost:3107\/start-here/.test(welcome?.html ?? ''))
  check('welcome email has the Starter Kit download link', (welcome?.html ?? '').includes('href="http://localhost:3107/downloads/whats-fire-starter-kit.pdf"') && (welcome?.text ?? '').includes('http://localhost:3107/downloads/whats-fire-starter-kit.pdf'))

  // 5. A second confirm tap must not break anything (already subscribed).
  await go(confirmLink)
  check('second tap on the confirm link still lands on confirmed', (await evalJs('location.pathname')) === '/newsletter/confirmed')

  // 6. Unsubscribe page, real click.
  await setWidth(390)
  await go(unsubLink)
  check('unsubscribe page: click button', (await clickSel('main button')) === 'ok')
  const u = await waitText('main', /unsubscribed/)
  check('unsubscribe page confirms', /You’re unsubscribed|You're unsubscribed/.test(u), u.slice(0, 120))
  await shot('3-unsubscribed-390')
  const topics2 = await api('GET', `/contacts/${encodeURIComponent(TO)}/topics`)
  check('topic now opt_out', (topics2.json?.data ?? []).find((t) => t.id === TOPIC)?.subscription === 'opt_out')
  const c2 = await api('GET', `/contacts/${encodeURIComponent(TO)}`)
  check('account-wide unsubscribed flag left alone', c2.json?.unsubscribed === false, `unsubscribed=${c2.json?.unsubscribed}`)

  // 7. One-click endpoint (what Gmail's button calls) and bad tokens.
  const tok = new URL(unsubLink).searchParams.get('t')
  check('one-click unsubscribe POST answers 200', (await fetch(`${base(3107)}/api/email/unsubscribe?t=${encodeURIComponent(tok)}`, { method: 'POST' })).status === 200)
  check('unsubscribe with a forged token answers 400', (await fetch(`${base(3107)}/api/email/unsubscribe?t=abc.def`, { method: 'POST' })).status === 400)
  const bad = await fetch(`${base(3107)}/api/newsletter/confirm?t=abc.def`, { redirect: 'manual' })
  check('confirm with a forged token goes to link-expired', bad.status === 303 && /\/newsletter\/link-expired$/.test(bad.headers.get('location') ?? ''), `${bad.status} ${bad.headers.get('location')}`)

  // 8. Bot trap: a form sent within 2.5 seconds of appearing gets the normal answer but no email.
  await setWidth(1440)
  await send('Page.navigate', { url: base(3107) + '/' })
  // Wait only until React has hydrated the form (so the submit runs the action, not a native submit), then go fast.
  for (let i = 0; i < 60; i++) { await sleep(100); if (await evalJs(`(()=>{const f=document.querySelector('form');return !!f&&Object.keys(f).some(k=>k.startsWith('__react'))})()`)) break }
  await typeInto('form input[type=email]', BOT)
  await clickSel('form button[type=submit]')
  const botAns = await waitText('body', /Check your email/, 6000)
  check('hero form (desktop): fast submit gets the normal answer', /Check your email/.test(botAns))
  await sleep(4000)
  check('bot-speed submit sends no email', !(await findEmail(BOT, null, 3)))

  // 9. Hero form at desktop width, a real (slow) submit shows errors on desktop too: invalid address.
  await go(base(3107) + '/')
  await typeInto('form input[type=email]', 'not-an-email@x')
  await sleep(2800)
  await clickSel('form button[type=submit]')
  const inv = await waitText('form', /valid email/, 6000)
  check('hero form (desktop): error message visible', /valid email/.test(inv) && (await evalJs(`(()=>{const p=document.querySelector('form [role=alert]');if(!p)return false;const r=p.getBoundingClientRect();return r.width>0&&r.height>0})()`)), inv.slice(0, 100))
  await shot('4-hero-error-1440')

  // 10. Newsletter not open yet (no RESEND_TOPIC_ID): the form says so and nothing is sent.
  serverB = await startServer(3108, false)
  await setWidth(390)
  await go(base(3108) + '/start-here')
  await typeInto('#email input[type=email]', CLOSED)
  await sleep(3000)
  await clickSel('#email button[type=submit]')
  const closed = await waitText('#email', /aren’t open yet|aren't open yet/, 8000)
  check('not open yet: form says so', /open yet/.test(closed), closed.slice(-90))
  await shot('5-not-open-390')
  check('not open yet: no email sent', !(await findEmail(CLOSED, null, 3)))
  check('not open yet: confirm link refused', /link-expired/.test((await fetch(`${base(3108)}/api/newsletter/confirm?t=${encodeURIComponent(new URL(confirmLink).searchParams.get('t'))}`, { redirect: 'manual' })).headers.get('location') ?? ''))
} catch (e) {
  check('test run', false, e.stack)
} finally {
  // Clean up: test contacts out of Resend, servers and Edge stopped, profile deleted.
  for (const a of [TO, BOT, CLOSED]) { const d = await api('DELETE', `/contacts/${encodeURIComponent(a)}`); log('cleanup contact', a.replace(/\+.*@/, '+…@'), d.status) }
  check('test contact deleted', (await api('GET', `/contacts/${encodeURIComponent(TO)}`)).status === 404)
  try { browserWs?.send(JSON.stringify({ id: 1, method: 'Browser.close' })) } catch {}
  await sleep(1500); try { ws?.close(); browserWs?.close() } catch {}; proc?.kill()
  const tag = prof.split(/[\\/]/).pop()
  spawnSync('powershell', ['-NoProfile', '-Command', `Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -like '*${tag}*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }`], { stdio: 'ignore' })
  let gone = false; for (let i = 0; i < 8 && !gone; i++) { await sleep(1000); try { rmSync(prof, { recursive: true, force: true }); gone = true } catch {} }
  if (!gone) log('edge profile left at', prof)
  killPort(3107); killPort(3108)
  log('console errors:', consoleErrors.length, JSON.stringify([...new Set(consoleErrors)].slice(0, 6)))
  const pass = R.filter((r) => r.ok).length, fail = R.filter((r) => !r.ok).length
  log(`RESULT: ${pass} PASS, ${fail} FAIL`)
  writeFileSync(join(OUT, 'e2e.json'), JSON.stringify({ R, consoleErrors }, null, 1))
  process.exit(fail ? 1 : 0)
}
