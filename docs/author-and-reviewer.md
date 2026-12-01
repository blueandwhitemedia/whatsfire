# What's FIRE? author and reviewer (#12.139)

Draft for Jonathan's approval. Docs only. Nothing here changes the live site until the About page and author box are built from it.

## Who writes
Jonathan, under his real name, as on fireinstitute.com. No pen name, no photo (his call, Dec 1).

## The basis for writing it
This site's authority comes from what is true, not from credentials. The About page and every author box say so plainly:
- Jonathan works in marketing and has spent years on financial independence as a personal project.
- He is not a financial advisor, CPA or tax professional, and the site never says or implies otherwise.
- Every number is sourced to a primary document (IRS, SSA, BLS, fund company filings, the research papers behind the rules of thumb), and each article shows when it was last checked.

## How it differs from FIRE Institute
FIRE Institute is the beginner school and tells the "first $100, first rental" story. What's FIRE? is for people who already invest, so the story here is about the numbers, not the starting line.
- Angle: "I run the math so you can check it." The reader meets someone who reads the sources and shows the working.
- Use a different slice of his story: what he learned once the basics were in place (reading fund costs, comparing accounts, working out a spending number he can defend). Jonathan fills in the specifics in the draft below. Nothing is invented here.
- Different wording and structure from FIRE Institute's About page. No shared paragraphs.
- No link to or from fireinstitute.com (Nov 2 and Nov 30 decisions).

## Expert reviewer
None at launch. No invented reviewer, no stock-photo "CFP".
- Money, tax and withdrawal articles carry the line "Written by Jonathan. Not financial advice. Sources checked on [date]."
- If Jonathan later hires a fee-only CFP or CPA to review the highest-risk pages (tax moves, withdrawals), add a "Reviewed by" line only with their written OK, their real name and a link to their public license listing.

## Draft: About page author section (replaces the "researchers and practitioners" line)
> **Who writes this**
> I'm Jonathan. I work in marketing, and for years I've spent my spare time on one question: what does it take to stop needing a paycheck? I'm not a financial advisor, a CPA or a tax professional, and nothing here is advice for your situation.
>
> What I do is read the sources and show the math. When an article says a number, you can see where it came from and when I last checked it. When I get something wrong, I fix it and change the "updated" date on the page.
>
> [JONATHAN TO ADD: two or three sentences from his own story that fit an investing audience, for example the first time he compared fund fees or built his own spending number. Not copied from fireinstitute.com.]

## Draft: author box under every article
> **Jonathan** writes What's FIRE?. He works in marketing and studies financial independence on his own time. He is not a financial advisor. Sources are linked in each article. [Editorial standards](/editorial-policy) · [Disclaimer](/disclaimer)

## Build notes (for #40.18, #40.20, #40.68)
- Author name and bio live in one place (`lib/author.ts`), so the About page, author boxes and Article structured data all read the same data.
- Article schema `author` is a Person with the real name and the About page URL. No `jobTitle` that implies licensing.
- No photo: the author box is text only.

## Open questions for Jonathan
1. Surname: first name only (as on fireinstitute.com) or full name?
2. The two or three story sentences marked above.
3. Any plan for a paid expert reviewer later? If not, the "no reviewer" wording stays.
