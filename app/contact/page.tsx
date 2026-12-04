import type { Metadata } from 'next'
import Link from 'next/link'
import { AUTHOR } from '@/lib/author'
import { breadcrumbJsonLd, jsonLdHtml } from '@/lib/schema'

// #40.19. Written in Jonathan's voice, like the editorial policy and About pages. Only hello@whatsfire.com forwards
// (Cloudflare Email Routing), so every address on this page is AUTHOR.email.
export const metadata: Metadata = {
  title: 'Contact',
  description: "How to reach What's FIRE? with a question, a correction or a privacy request.",
  alternates: { canonical: '/contact' },
}

export default function ContactPage() {
  const email = <a href={`mailto:${AUTHOR.email}`}>{AUTHOR.email}</a>
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(breadcrumbJsonLd([['Contact', '/contact']]))} />

      <section className="bg-navy py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="section-label-amber mb-4">Get in touch</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-6">Contact</h1>
          <p className="text-white/70 text-lg">Questions, corrections and privacy requests all go to one inbox.</p>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose-fire">
            <p>
              The quickest way to reach me is email: {email}. I read every message myself and usually reply within two
              business days.
            </p>

            <h2>Found a mistake?</h2>
            <p>
              Tell me the page and what looks wrong, with a source if you have one. I check it against the source, fix
              the article if it&apos;s wrong and add a note at the end saying what changed. The{' '}
              <Link href="/editorial-policy">editorial policy</Link> explains how corrections work.
            </p>

            <h2>Questions about your own money</h2>
            <p>
              I can&apos;t give personal financial, tax or legal advice, or tell you what to do with your accounts.
              I&apos;m not a financial adviser. For a decision about your own situation, talk to a qualified
              professional, such as a fee-only financial planner or a CPA. The{' '}
              <Link href="/disclaimer">Financial Disclaimer</Link> says more.
            </p>

            <h2>Privacy requests</h2>
            <p>
              To ask what we hold about you, or to have it deleted, email the same address. The{' '}
              <Link href="/privacy">privacy policy</Link> explains your rights, and you can turn off tracking on the{' '}
              <Link href="/privacy-choices">privacy choices</Link> page.
            </p>

            <h2>Partnerships</h2>
            <p>
              We don&apos;t accept guest posts or sell links. If you make a tool or product for people working toward
              financial independence, you&apos;re welcome to tell me about it, but a pitch doesn&apos;t change what an
              article says.
            </p>

            <h2>By mail</h2>
            <p>
              What&apos;s FIRE?, Blue and White Media Inc., 138 E 12300 S, Ste C-1127, Draper, UT 84020, United States.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
