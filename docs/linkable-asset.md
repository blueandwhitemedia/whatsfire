# What's FIRE? linkable asset (#12.137)

Approved by Jonathan on Nov 30, 2026 (his answers are under "Decisions" below). Docs only. Nothing here changes the live site.

## Recommendation
Build **the FIRE Number Table**: one reference page in two parts, beside the existing FIRE Number Calculator at `/fire-number-calculator`, which it links to.

1. **Spending to portfolio.** For annual spending from $20,000 to $250,000, the portfolio needed at a 3.25%, 3.5%, 4% and 4.5% withdrawal rate (spending divided by the rate). Rows go up in $5,000 steps to $150,000, then in $10,000 steps to $250,000: 37 rows.
2. **Portfolio to spending.** For a portfolio of $500,000, $750,000, $1 million, $1.5 million, $2 million, $2.5 million, $3 million, $4 million, $5 million, $6 million, $7.5 million and $10 million, the yearly spending it supports at the same four rates (portfolio times the rate). This is the half people actually search for (see the research below).

Why this one:
- People searching "how much do I need to retire early" want a lookup, not a lecture. A table is quick to read, easy to cite and easy for other sites to link to when they say "see the numbers for your spending level".
- It is built from arithmetic, so every figure can be checked. No invented data, no performance claims.
- The calculator already exists, so the table reuses its logic and adds a page with its own search targets ("is 5 million enough to retire", "FIRE number by spending").
- It fits the glossary-first plan: rows link to the matching glossary entry (lean, fat) where it applies.

## What the page contains
1. One-paragraph answer first: the rule (spending x 25 at 4%) and a one-line caveat that 4% is a starting point, not a promise.
2. The two tables, with a short note on each withdrawal rate and why a lower rate is more cautious.
3. A "how to read it" example with the arithmetic shown, for example: $200,000 a year at 4% is $200,000 / 0.04 = $5,000,000; at 3.25% it is $6,153,846.
4. A short "where most households sit" note using the BLS figures below, dated and linked, so readers can see where $150,000 or $250,000 of spending falls.
5. Link to the calculator and the Financial Disclaimer, shown next to the tables.
6. A "last checked" date. The page is reviewed when the editorial standards' update schedule says so, and the BLS figures are updated each year when the new Consumer Expenditure release comes out (usually in the fall).

## How high the table goes: the research (read Nov 30, 2026)

**Answer: spending rows stop at $250,000, and the portfolio table runs to $10 million.** $150,000 is too low.

1. **What high-spending households spend.** BLS Consumer Expenditure Survey, 2025 (released Oct 29, 2026):

   | Group | Income before taxes | Average yearly spending | Spending without "personal insurance and pensions" |
   |---|---|---|---|
   | All households | $110,847 average | $81,905 | $71,730 |
   | Top 20% (income $160,635 and up) | $286,188 average | $159,512 | $131,248 |
   | Top 10% (income $227,406 and up) | $384,045 average | $193,649 | $156,868 |

   "Personal insurance and pensions" is mostly Social Security tax and retirement savings, which stop when someone retires, so the last column is closer to what a retiree would spend. The top 10% average is about $157,000 to $194,000 a year depending on which column you use, and both are above the old $150,000 ceiling. $250,000 covers that with room for higher-cost areas and larger households.

   Sources: BLS, "Consumer Expenditures in 2025" news release, https://www.bls.gov/news.release/cesan.nr0.htm ; Table 1110, deciles of income before taxes, 2025, https://www.bls.gov/cex/tables/calendar-year/mean-item-share-average-standard-error/cu-income-deciles-before-taxes-2025.xlsx ; Table 1101, quintiles of income before taxes, 2025, https://www.bls.gov/cex/tables/calendar-year/mean-item-share-average-standard-error/cu-income-quintiles-before-taxes-2025.xlsx . All read Nov 30, 2026.

2. **What people search for.** Google US monthly search volume from DataForSEO (Google Ads data, read Nov 30, 2026):
   - Searches by yearly spending are almost empty at every level: "retire on 100k a year" and "retire on 200k a year" show about 10 searches a month, and "how much do I need to retire on 150k / 200k / 250k / 300k" too few to report.
   - Searches by portfolio size are where the demand is, and it reaches $10 million: "is 3 million enough to retire" 1,000 a month, "is 4 million enough to retire" 720, "is 5 million enough to retire" 1,000, "is 10 million enough to retire" 590. "Fat fire number" gets 170.
   - Page 1 for "is 5 million enough to retire" is weak: a programmatic calculator site (retirelab.dev), TheStreet, a gold dealer, a loan site and videos. That's an opening for a clear, sourced table.

   So the portfolio-to-spending table is what serves searchers, and it needs to reach $10 million. At 3.25% to 4.5%, $10 million supports $325,000 to $450,000 a year.

3. **What competing tables use.**
   - wealthvieu.com's FIRE number table runs from $30,000 to $150,000 of spending at 25x and 33x (page updated Oct 15, 2026), and defines Fat FIRE as "$100,000+" of spending. https://wealthvieu.com/retirement/fire/fire-number/
   - SmartAsset's FIRE number article has no table, only one $50,000 example (updated Oct 22, 2026). https://smartasset.com/blog/retirement/fire-number/
   - Fidelity's Fat FIRE page multiplies spending by 33 (a 3% withdrawal rate) and works an example of $125,000 a year, which "comes to $4,125,000" (dated May 1, 2025). https://www.fidelity.com/learning-center/personal-finance/what-is-fat-fire
   - Going to $250,000 and adding the $10 million portfolio table makes ours the widest of these, which is part of what makes it worth linking to.

## Other candidates considered
- **FIRE glossary.** Useful and fits the brief, but glossaries are common and rarely earn links alone. It stays in the plan as content, not as the linkable asset.
- **Original survey data.** Strong for links, but needs readers first and a method we can defend. Revisit after launch.
- **Healthcare cost by state.** Real demand, but it needs sourced data that goes stale quickly. Revisit once the site has an update routine.

## Decisions (Jonathan, Nov 30, 2026)
1. Is the FIRE Number Table the right asset to build first? **Yes.**
2. Should the table stop at $150,000 of spending, or go higher? He asked for research and was fine going higher. **From the research above: spending rows to $250,000, plus a portfolio table up to $10 million.**

## Rules this follows
Educational only, no guarantees, disclaimer visible beside the numbers, no links to fireinstitute.com, no em dashes. The BLS figures carry their year and link wherever they appear.
