'use client'

import { useEffect } from 'react'

// Tells Tag Manager about a confirmed newsletter signup, once per page view and with nothing about the person
// (GA4 key event sign_up, #40.46). Tag Manager only runs on the live site, so previews push into an unused list.
export default function SignupEvent() {
  useEffect(() => {
    const w = window as unknown as { dataLayer?: object[] }
    ;(w.dataLayer = w.dataLayer || []).push({ event: 'sign_up', method: 'newsletter' })
  }, [])
  return null
}
