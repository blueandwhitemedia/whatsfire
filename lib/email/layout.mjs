// One look for every What's FIRE? email: the navy header with the wordmark (amber question mark), a warm off-white
// card, and the footer with the mailing address (CAN-SPAM). Colors are the site's own (tailwind.config.ts). Plain .mjs
// so scripts/email-previews.mjs renders the same emails Jonathan reads before the newsletter is switched on.
// Email HTML rules kept on purpose: tables for layout, inline styles only, 600px wide, a table-based button, and
// explicit background colors so dark mode can't invert it. The button is amber with navy text: white on amber is too
// faint to read in an inbox.

export const FOOTER = {
  sender: 'What’s FIRE? · Blue and White Media',
  address: '138 E 12300 S, Ste C-1127, Draper, UT 84020, United States',
}

const SERIF = "Lora,Georgia,'Times New Roman',serif"
const SANS = "Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif"
const NAVY = '#1B2A4A', CREAM = '#F8F7F2', INK = '#1A1A2E', FOREST = '#2D6A4F', AMBER = '#F4A228', MUTED = '#C5CAD6'

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const inline = (s) => esc(s).replace(/\[(.+?)\]\((.+?)\)/g, `<a href="$2" style="color:${FOREST}; text-decoration:underline;">$1</a>`)
const plain = (s) => s.replace(/\[(.+?)\]\((.+?)\)/g, '$1 ($2)')

/**
 * @param {{ subject: string, preheader: string, blocks: ({ p: string } | { button: { label: string, href: string } })[], signature: string[], reason: string, unsubscribeUrl?: string }} c
 * @returns {{ subject: string, html: string, text: string }}
 */
export function renderEmail(c) {
  const body = c.blocks
    .map((b) =>
      'p' in b
        ? `<p style="margin:0 0 18px 0; font-family:${SANS}; font-size:17px; line-height:27px; color:${INK};">${inline(b.p)}</p>`
        : `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:6px 0 24px 0;"><tr><td style="background:${AMBER}; border-radius:8px;"><a href="${esc(b.button.href)}" style="display:inline-block; padding:15px 26px; font-family:${SANS}; font-size:16px; font-weight:700; color:${NAVY}; text-decoration:none;">${esc(b.button.label)}</a></td></tr></table>`
    )
    .join('')
  const sig = c.signature.map((l) => `<p style="margin:0; font-family:${SERIF}; font-size:18px; line-height:26px; color:${INK};">${esc(l)}</p>`).join('')
  const unsub = c.unsubscribeUrl ? ` <a href="${esc(c.unsubscribeUrl)}" style="color:${AMBER};">Unsubscribe</a>.` : ''
  const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light only"><title>${esc(c.subject)}</title></head>
<body style="margin:0; padding:0; background:${NAVY};">
<div style="display:none; max-height:0; overflow:hidden;">${esc(c.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${NAVY};"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px; width:100%;">
<tr><td align="left" style="padding:8px 4px 20px 4px;">
<p style="margin:0; font-family:${SERIF}; font-size:28px; line-height:34px; font-weight:700; color:${CREAM};">What’s FIRE<span style="color:${AMBER};">?</span></p>
</td></tr>
<tr><td style="background:${CREAM}; border-radius:10px; padding:32px 28px;">${body}${sig}</td></tr>
<tr><td style="padding:20px 8px; font-family:${SANS}; font-size:13px; line-height:20px; color:${MUTED}; text-align:center;">
${esc(c.reason)}${unsub}<br>${esc(FOOTER.sender)}<br>${esc(FOOTER.address)}
</td></tr>
</table></td></tr></table></body></html>`
  const text = [
    c.blocks.map((b) => ('p' in b ? plain(b.p) : `${b.button.label}: ${b.button.href}`)).join('\n\n'),
    c.signature.join('\n'),
    ['---', c.reason + (c.unsubscribeUrl ? ` Unsubscribe: ${c.unsubscribeUrl}` : ''), FOOTER.sender, FOOTER.address].join('\n'),
  ].join('\n\n')
  return { subject: c.subject, html, text }
}
