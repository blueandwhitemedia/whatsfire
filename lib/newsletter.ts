// The newsletter is open only once all five settings exist in Vercel (names only; the values live there).
// RESEND_API_KEY, EMAIL_FROM and EMAIL_LINK_SECRET were set on Dec 3, 2026 (#40.8). RESEND_SEGMENT_ID and
// RESEND_TOPIC_ID are added only after Jonathan has read both automated emails (#40.92) and the signup boxes promise
// what the emails deliver (#40.24, the Starter Kit question). Until then the form says signups aren't open yet, and
// nothing is sent or stored. Adding the two settings and redeploying opens it with no code change.
export const newsletterOpen = () =>
  Boolean(
    process.env.RESEND_API_KEY &&
      process.env.EMAIL_FROM &&
      process.env.EMAIL_LINK_SECRET &&
      process.env.RESEND_SEGMENT_ID &&
      process.env.RESEND_TOPIC_ID
  )
