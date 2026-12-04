import type { Metadata } from 'next'
import Link from 'next/link'
import { AUTHOR } from '@/lib/author'

// Rewritten Dec 4, 2026 (#40.33) from datingtechniques.com's policy, for what this site actually runs: GA4 through Tag
// Manager (lib/analytics.ts), the Resend newsletter, affiliate links and, once approved, AdSense. Legal copy: any change
// needs Jonathan's OK, and the date below changes with it.
export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    "How What's FIRE? (whatsfire.com) handles your information: what's collected, who it's shared with, your rights and how to opt out.",
}

const EMAIL = AUTHOR.email

export default function PrivacyPage() {
  return (
    <section className="py-16 bg-cream min-h-[60vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-charcoal mb-8">Privacy Policy</h1>
        <div className="prose-fire">
          <p><strong>Last updated: December 4, 2026</strong></p>
          <p>
            What&apos;s FIRE? (whatsfire.com) is owned and operated by Blue and White Media Inc., 138 E 12300 S, Ste
            C-1127, Draper, UT 84020, United States. Questions about this policy go to{' '}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>

          <h2>The short version</h2>
          <p>
            You don&apos;t need an account to use this site, and we never ask about your income, savings or accounts.
            We use analytics to see which pages people read, and some pages have affiliate links or ads. You can turn
            off analytics and personalized ads at any time with the &quot;Do Not Sell or Share My Personal
            Information&quot; link at the bottom of every page.
          </p>

          <h2>What we collect</h2>
          <p>
            When you visit, the tools below receive your IP address, cookie and device identifiers, your browser and
            device type, the pages you view, the links you click, the site that sent you here, and an approximate
            location based on your IP address. U.S. state privacy laws call these identifiers, internet activity and
            geolocation data.
          </p>
          <p>
            The calculators run in your browser. The numbers you type into them aren&apos;t sent to us or saved.
          </p>
          <p>
            If you email us, we get your address and your message. We use them only to reply, and we don&apos;t add
            you to the newsletter. We don&apos;t ask for sensitive information or payment details.
          </p>

          <h2>Newsletter</h2>
          <p>
            If you sign up for the newsletter, we keep your email address, the page you signed up on and your
            subscription choice. First we send one email asking you to confirm, and your address is saved only after
            you tap its link. We use it only to send the FIRE Starter Kit and our newest guides, at most once a week,
            and we never share or sell it. Our email provider, Resend, stores it and sends the emails for us. Every
            email has an unsubscribe link, and unsubscribing stops our emails straight away.
          </p>

          <h2>Analytics</h2>
          <p>
            We use Google Analytics, loaded through Google Tag Manager, to see which pages people read and which links
            they click, including links to our affiliate partners. We don&apos;t use it for advertising. You can also
            block it in your browser&apos;s cookie settings or with Google&apos;s opt-out add-on at
            tools.google.com/dlpage/gaoptout.
          </p>

          <h2>Ads</h2>
          <p>
            Some pages may show ads from Google AdSense, labeled &quot;Advertisement.&quot; Google and its partners
            use cookies to show you ads based on your visits to this site and other sites, and to measure how the ads
            perform. You can turn off personalized ads in Google&apos;s Ads Settings at adssettings.google.com, and opt
            out of personalized ads from many other companies at aboutads.info. Google explains how it uses information
            from sites that show its ads at policies.google.com/technologies/partner-sites.
          </p>

          <h2>Affiliate links</h2>
          <p>
            Some links go to companies that pay us a commission if you sign up or buy (see our{' '}
            <Link href="/disclosure">Affiliate Disclosure</Link>). When you click one, that company may use a cookie or
            the link itself to record that you came from What&apos;s FIRE?, so it can credit us. What it collects after
            that is covered by its own privacy policy.
          </p>

          <h2>Hosting</h2>
          <p>
            The site is hosted by Vercel, which processes technical request data such as IP addresses to deliver and
            protect it. Cloudflare manages our domain and forwards email sent to {EMAIL}. Our fonts are served from this
            site, not from Google.
          </p>

          <h2>Selling and sharing</h2>
          <p>
            We don&apos;t sell your personal information for money. Under some U.S. state privacy laws, though, the
            analytics and ad cookies described above can count as &quot;selling&quot; or &quot;sharing&quot; personal
            information for targeted advertising. That covers identifiers and internet activity, shared with Google and
            its advertising partners. We don&apos;t knowingly sell or share the information of anyone under 16.
          </p>

          <h2>How to opt out</h2>
          <p>
            Use the &quot;Do Not Sell or Share My Personal Information&quot; link at the bottom of every page, which
            goes to our <Link href="/privacy-choices">privacy choices</Link> page. Opting out stops Google Analytics and
            Tag Manager from loading for you here and makes any ads you see non-personalized. Your choice is saved in a
            cookie in that browser, so you&apos;d repeat it on another browser or device, or after clearing your
            cookies.
          </p>
          <p>
            If your browser sends a Global Privacy Control signal, we treat it as the same opt-out automatically.
          </p>

          <h2>Your rights</h2>
          <p>
            Depending on where you live, you may have the right to ask what personal information we hold about you,
            get a copy of it, correct it, delete it, and opt out of targeted advertising and the sale or sharing of
            your information. To make a request, email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. You can use an
            authorized agent if your state allows it. We&apos;ll respond within 45 days, and we won&apos;t treat you
            differently for asking.
          </p>
          <p>
            We don&apos;t have accounts, so for most visitors we can&apos;t connect analytics data to a name. We may
            need to ask for details to confirm a request is really yours. If we turn a request down, you can appeal by
            replying to our answer, and we&apos;ll respond within 60 days. If you still disagree, we&apos;ll tell you
            how to contact your state attorney general.
          </p>

          <h2>Visitors from Europe, the UK and Switzerland</h2>
          <p>
            Analytics and ad cookies stay off by default if you visit from the European Economic Area, the UK or
            Switzerland. On pages with ads, Google&apos;s consent message asks for your choice before ads use cookies
            or personal data, and you can change it later through the privacy settings link on the page.
          </p>

          <h2>How long we keep it</h2>
          <p>
            Google Analytics keeps event data for 14 months. Emails stay in our inbox until we no longer need them.
            Newsletter addresses stay with Resend until you ask us to delete them. After you unsubscribe, we keep your
            address marked as unsubscribed so we don&apos;t email you again.
          </p>

          <h2>Children and changes</h2>
          <p>
            This site is for adults. It isn&apos;t meant for anyone under 18, and we don&apos;t knowingly collect
            information from children under 13. If this policy changes, we&apos;ll update the date at the top.
          </p>
        </div>
      </div>
    </section>
  )
}
