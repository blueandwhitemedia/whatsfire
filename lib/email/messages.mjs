import { renderEmail } from './layout.mjs'

// The newsletter's two automated emails, in What's FIRE?'s voice (docs/brand-voice.md: warm, plain, calm, no em
// dashes, no promises), signed by Jonathan (his Dec 1 note on #12.139: "You can use my real name here"). He reads both
// before signups open (#40.92): `node scripts/email-previews.mjs` writes them to C:\Websites\domains\whatsfire.com\emails\.
// The welcome email delivers the FIRE Starter Kit (#40.24), a PDF in public/downloads/ built from
// C:\Websites\domains\whatsfire.com\pdf-build\ (rebuild it there, then copy it here; the file name stays the same).

/** The double opt-in email: nothing is stored until they tap the button. @param {{ confirmUrl: string }} o */
export function confirmEmail({ confirmUrl }) {
  return renderEmail({
    subject: 'Confirm your What’s FIRE? signup',
    preheader: 'One tap and your FIRE Starter Kit is on its way.',
    blocks: [
      { p: 'Hi there,' },
      { p: 'Someone, hopefully you, asked for the free FIRE Starter Kit and the What’s FIRE? newsletter: our newest guides on the accounts, tax rules and math behind financial independence, at most once a week.' },
      { p: 'Tap the button to confirm. Your Starter Kit comes in the next email.' },
      { button: { label: 'Yes, sign me up', href: confirmUrl } },
      { p: 'If this wasn’t you, ignore this email. We haven’t saved your address, and you won’t hear from us again.' },
    ],
    signature: ['Jonathan Seal', 'What’s FIRE?'],
    reason: 'You’re getting this because this address was entered on whatsfire.com.',
  })
}

/** Sent once they confirm. @param {{ siteUrl: string, unsubscribeUrl: string }} o */
export function welcomeEmail({ siteUrl, unsubscribeUrl }) {
  return renderEmail({
    subject: 'Your FIRE Starter Kit',
    preheader: 'Your Starter Kit, and what you’ll get from us next.',
    blocks: [
      { p: 'Hi there,' },
      { p: 'Thanks for signing up. Here’s your FIRE Starter Kit: your FIRE number at 4% and 3.5%, how long it takes at your savings rate, which account gets the next dollar, the limits for 2026 and 2027, and seven ways to reach your money before 59½. It ends with a one-page plan you can fill in on screen or print.' },
      { button: { label: 'Download the Starter Kit (PDF)', href: `${siteUrl}/downloads/whats-fire-starter-kit.pdf` } },
      { p: 'I started What’s FIRE? for people who are already saving and investing and want to know what comes next: which accounts to use, how the tax rules work, how much is enough, and how to reach your money before 59½.' },
      { p: 'When new guides go up, I’ll send them to you, at most once a week. Every figure in them links to its source.' },
      { p: `A good place to start is the [Start Here page](${siteUrl}/start-here). If you want a number to aim for, try the [FIRE number calculator](${siteUrl}/fire-number-calculator).` },
      { p: 'I’m not a financial adviser, and nothing I send is advice for your situation. If an email ever stops being useful, the unsubscribe link is at the bottom of every one.' },
    ],
    signature: ['Thanks for reading,', 'Jonathan Seal'],
    reason: 'You signed up for the What’s FIRE? newsletter at whatsfire.com.',
    unsubscribeUrl,
  })
}
