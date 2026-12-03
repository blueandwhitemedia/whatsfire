// Writes the newsletter's automated emails as HTML and text files Jonathan can open and read before signups open (#40.92).
//   node scripts/email-previews.mjs
// The links in the previews are examples; real ones are signed per address.
import fs from 'node:fs'
import path from 'node:path'
import { confirmEmail, welcomeEmail } from '../lib/email/messages.mjs'

const OUT = 'C:/Websites/domains/whatsfire.com/emails'
const site = 'https://whatsfire.com'
fs.mkdirSync(OUT, { recursive: true })
const emails = {
  '1-confirm': confirmEmail({ confirmUrl: `${site}/api/newsletter/confirm?t=example` }),
  '2-welcome': welcomeEmail({ siteUrl: site, unsubscribeUrl: `${site}/email/unsubscribe?t=example` }),
}
for (const [name, m] of Object.entries(emails)) {
  fs.writeFileSync(path.join(OUT, `${name}.html`), m.html)
  fs.writeFileSync(path.join(OUT, `${name}.txt`), `Subject: ${m.subject}\n\n${m.text}\n`)
  console.log(`${name}: "${m.subject}"`)
}
console.log('written to', OUT)
