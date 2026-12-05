import type { Metadata } from 'next'
import { Inter, Lora } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { siteJsonLd, jsonLdHtml } from '@/lib/schema'
import TagManager from '@/components/analytics/TagManager'
import { liveTopicLinks } from '@/lib/topics'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://whatsfire.com'),
  title: {
    default: "What's FIRE? Financial Independence and Early Retirement Guide",
    template: "%s | What's FIRE?",
  },
  description:
    'Learn how to achieve financial independence and retire early. Plain-English guides, calculators, and tools for every income level.',
  alternates: { canonical: './' },
  keywords: [
    'FIRE movement',
    'financial independence',
    'retire early',
    'FIRE number',
    '4% rule',
    'index fund investing',
    'early retirement',
  ],
  openGraph: {
    type: 'website',
    siteName: "What's FIRE?",
    locale: 'en_US',
    url: './',
  },
  twitter: {
    card: 'summary_large_image',
  },
  // Indexed only once SITE_INDEXABLE is "true" (set in Vercel production at launch); previews stay out of Google.
  // max-image-preview:large lets Google show big images, which Discover needs (#40.121).
  robots:
    process.env.SITE_INDEXABLE === 'true'
      ? { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 }
      : { index: false, follow: false },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${lora.variable}`}>
      <body>
        {/* Google Tag Manager: live site only, after consent defaults and never with Global Privacy Control (#40.43). */}
        <TagManager />
        {/* Organization and WebSite structured data, on every page (#40.64). */}
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(siteJsonLd)} />
        <Header topics={liveTopicLinks()} />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
