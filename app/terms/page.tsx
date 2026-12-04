import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Terms of Use | What's FIRE?",
  description: "The terms for using What's FIRE? (whatsfire.com): what the site is, what it is not, and how you may use it.",
}

export default function TermsPage() {
  return (
    <section className="py-16 bg-cream min-h-[60vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-charcoal mb-8">Terms of Use</h1>
        <div className="prose-fire">
          <p><strong>Last updated: December 2026</strong></p>
          <p>
            What&apos;s FIRE? (whatsfire.com) is owned and operated by Blue and White Media Inc. By using the site you agree to these terms. If you do not agree, please do not use it.
          </p>
          <h2>Education, not advice</h2>
          <p>
            Everything on this site is general education. It is not financial, tax, legal or investment advice, and it is not tailored to your situation. Read our <a href="/disclaimer">Financial Disclaimer</a> before you act on anything here. Calculator results are estimates built on the assumptions you enter and on historical patterns that may not repeat.
          </p>
          <h2>Your use of the site</h2>
          <p>
            You may read the site, use the calculator and share links to our pages for personal, non-commercial use. Please do not scrape the site at scale, try to break or overload it, or use it in a way that breaks the law.
          </p>
          <h2>Our content</h2>
          <p>
            The articles, calculator, graphics, logo and the FIRE Starter Kit belong to Blue and White Media Inc. You may quote short excerpts with a link back to the source. Copying whole pages, or reselling or republishing our content, needs our written permission.
          </p>
          <h2>Affiliate links</h2>
          <p>
            Some links on the site are affiliate links. If you buy through one, we may earn a commission at no extra cost to you. See the <a href="/disclosure">Affiliate Disclosure</a> for how this works and how it affects what we write.
          </p>
          <h2>Links to other sites</h2>
          <p>
            We link to sites and products we do not control. We are not responsible for their content, prices or practices, and your dealings with them are between you and them.
          </p>
          <h2>No warranty and limit of liability</h2>
          <p>
            We work to keep the site accurate and available, but it is provided &quot;as is&quot; without warranties of any kind. Tax rules, limits and prices change. To the extent the law allows, Blue and White Media Inc. is not liable for any loss that results from using the site or relying on its content.
          </p>
          <h2>Newsletter</h2>
          <p>
            If you sign up for the newsletter, we use your email address as described in our <a href="/privacy">Privacy Policy</a>. You can unsubscribe at any time with the link in every email.
          </p>
          <h2>Changes</h2>
          <p>
            We may update these terms. The date at the top shows the latest version, and using the site after a change means you accept it.
          </p>
        </div>
      </div>
    </section>
  )
}
