import type { Metadata } from 'next'
import Link from 'next/link'
import CTABanner from '@/components/shared/CTABanner'
import { AUTHOR } from '@/lib/author'

// Text approved by Jonathan in C:\Websites\domains\whatsfire.com\author-2026-12-01.md (#12.139, #40.18): the site's
// story, how it makes money and who checks the articles. His own story is on the author page (lib/author.ts).
export const metadata: Metadata = {
  title: { absolute: "About What's FIRE?" },
  description:
    "Who runs What's FIRE?, how the site makes money, and how every article is sourced, dated and checked.",
}

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="section-label-amber mb-4">About</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-6">
            About What&apos;s FIRE?
          </h1>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose-fire">
            <p>
              I&apos;m Jonathan Seal. I work in marketing, and I&apos;ve been putting my own money toward financial
              independence since 2017. I started What&apos;s FIRE? in 2026 for people at that same stage: already saving
              and investing, and working out what comes next. <Link href={AUTHOR.path}>More about Jonathan</Link>
            </p>
            <p>
              I&apos;m not a financial adviser, a CFP, a CPA or a tax professional, and I don&apos;t hold any financial
              license. Nothing on this site is advice for your situation.
            </p>

            <h2>Why this site</h2>
            <p>
              Getting started is well covered online. The questions after that are where the answers get thin. Roth or
              traditional? Is the mega backdoor Roth worth the paperwork? How much is enough, and how do you get at it
              before 59½? Search for them and much of page 1 is financial-adviser firms running the same syndicated
              article (one results page had eight copies of it), or forum threads where everyone answers differently.
            </p>
            <p>What&apos;s FIRE? takes those questions one at a time:</p>
            <ul>
              <li>
                <strong>The math is written out.</strong> Each article works through an example with real numbers, so you
                can check it and put in your own.
              </li>
              <li>
                <strong>Every figure has a source:</strong> the IRS, the Social Security Administration, fund companies,
                the original research. The link sits next to the number.
              </li>
              <li>
                <strong>Everything is dated.</strong> Limits and brackets change every year, so each article shows when
                its facts were last checked.
              </li>
              <li>
                <strong>It won&apos;t tell you what to do with your money.</strong> It explains how the rules work. For
                advice on your own situation, a fee-only financial planner or a CPA is the right person, and you&apos;ll
                have better questions for them.
              </li>
            </ul>

            <h2>How the site makes money</h2>
            <p>
              What&apos;s FIRE? is owned by Blue and White Media Inc., my company. It earns from display ads and from some
              affiliate links. A commission never decides what an article says or the order of any list. Details are on
              the <Link href="/disclosure">affiliate disclosure</Link> page.
            </p>

            <h2 id="who-checks-the-articles">Who checks the articles</h2>
            <p>
              What&apos;s FIRE? doesn&apos;t have an expert reviewer yet. No financial adviser, CFP, CPA or tax
              professional has reviewed these articles, and I don&apos;t hold those credentials myself. Here&apos;s what
              happens instead:
            </p>
            <ul>
              <li>
                Every figure links to where it came from, and it&apos;s checked against that source itself, not
                someone&apos;s summary of it.
              </li>
              <li>
                Each article shows the date its facts were last checked. Contribution limits, tax brackets and other IRS
                figures are rechecked every January, and sooner when the IRS changes them.
              </li>
              <li>
                When something is wrong, the article is fixed, the date is updated and a note at the end says what
                changed.
              </li>
              <li>
                If you spot a mistake, email <a href={`mailto:${AUTHOR.email}`}>{AUTHOR.email}</a>.
              </li>
            </ul>
            <p>
              I use AI tools to help research and draft articles. Every figure is then checked against its source, and I
              read and approve each article before it&apos;s published.
            </p>
            <p>
              If a CFP or CPA reviews articles here in the future, their name and credentials will be shown on each
              article they checked.
            </p>
            <p>
              The full process is on the <Link href="/editorial-policy">editorial policy</Link> page.
            </p>

            <h2>Get in touch</h2>
            <p>
              Spotted a mistake, or have a question you&apos;d like covered? Email{' '}
              <a href={`mailto:${AUTHOR.email}`}>{AUTHOR.email}</a>.
            </p>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
