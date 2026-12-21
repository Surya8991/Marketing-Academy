# Claude Blog fact-check · Batch 39

Checked against local MDX at `b2b4cae` on 2026-12-21. Lines describe the pre-edit text.

13 claim groups. Verified (V) 2 · Paraphrase (P) 6 · Weak (W) 0 · Not found or mismatched (N) 1 · Rejected source (R) 1 · Unverified (U) 3.

## mental-models/margin-of-safety-marketing

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 15 | Benjamin Graham prescribed two universally binding thresholds and supplied a quoted rationale | R | 0.0 | trade | The financial promotion is secondary. Kept the explanation of a valuation cushion and removed the purported rule and quotation. |
| 15 | Graham and Dodd advocated a margin between estimated value and price | P | 0.8 | buff | Kept the concept as described by Buffett, a student of Graham. |
| 17 | Gartner’s 2025 mean budget held at 7.7% of revenue, 59% reported insufficient budget | V | 1.0 | spend | Kept as survey figures. |
| 25 | Google CPC rose 13% and 87% of industries saw an increase | P | 0.8 | cpc | Kept only the tracked industry share and stated that LocaliQ analyzed Google and Microsoft search ads. |
| 39,40,42,47 | Fixed reserve rules and $70 CAC at $200,000 breaks even at 2,850 customers | U | N/A | - | Worked math yields approximately 2,857 acquisitions. Framed 2,850 as a hypothetical volume target since breakeven needs margin data. |
| 52,56 | 81% had a contingency plan and just 21% of plan holders followed it | P | 0.8 | plan | The published 21% uses respondents. Removed the inference that 79% of plan holders failed to follow their plan. |

## mental-models/marketing-economics-elasticity-game-theory

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 13,15,25,28 | Definition, magnitude categories, midpoint calculation, and variation along a demand curve | V | 1.0 | econ | OpenStax confirms midpoint and magnitude. Worked result is approximately −1.11 before taking absolute value. |
| 21,23,72,74 | Revenue falls by 1%, each discounting seller earns $800,000 vs $1 million if neither discounts | U | N/A | - | Retained as internally consistent examples. Clarified that revenue effects and margins differ. |

## mental-models/regret-minimization-framework

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 21,23,25,83 | Bezos’s timing, two-hour walk, internet growth rate, age-80 quotation and lack of data | P | 0.8 | bezos | His testimony confirms 1994, the long walk, and the age-80 heuristic. Removed unsupported precision and no-data claims. |

## mental-models/writing-to-think

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 19 | Paul Graham said writing is nature’s way of showing sloppy thinking | N | 0.0 | pg | The cited essay makes a related point without those words. Replaced the quotation with a paraphrase. |
| 9,28,30 | Amazon uses six-page prose memos and requires 20 minutes of silent reading | P | 0.8 | amazon | The shareholder letter describes six pages and silent reading without a fixed duration. |
| 15,32,34,97,105 | Writing causes strategy influence in a year and prevents weak decisions | U | N/A | - | Replaced guarantees with an explanation of examining reasoning before discussion. |
| 83,85,87 | Stripe memo rule and writing hiring policy beat competitors with 10x headcount | P | 0.8 | stripe | Replaced outcomes and unsupported work policy with Stripe's own account of writing and circulating its operating principles. |

## Evidence

| ID | Tier | Opened source | Short excerpt |
| --- | --- | --- | --- |
| trade | T4 | [TradeAlgo article](https://www.tradealgo.com/trading-guides/stocks/margin-of-safety-benjamin-grahams-most-important-concept-for-stock-investors) | “serving as a built-in cushion against errors in analysis” |
| buff | T1 | [Buffett’s Columbia Business School essay](https://business.columbia.edu/insights/chazen-global-insights/superinvestors-graham-and-doddsville) | “look for values with a significant margin of safety relative to prices” |
| spend | T1 | [Gartner 2025 CMO Spend Survey](https://www.gartner.com/en/newsroom/press-releases/2025-05-12-gartner-2025-cmo-spend-survey-reveals-marketing-budgets-have-flatlined-at-seven-percent-of-overall-company-revenue) | “Fifty-nine percent of CMOs report they have insufficient budget to execute their strategy in 2025” |
| cpc | T1 | [LocaliQ search ads report](https://localiq.com/blog/advertising-benchmarks-for-agencies/) | “87% of industries saw an increase in cost per click (CPC)” |
| plan | T1 | [Gartner contingency survey](https://www.gartner.com/en/newsroom/press-releases/2023-04-17-gartner-survey-finds-81-percent-of-marketing-leaders-have-contingency-plans-in-response-to-disruptions-but-just-21-percent-follow-them) | “just 21% of respondents said they follow these plans” |
| econ | T1 | [OpenStax price elasticity](https://openstax.org/books/principles-economics-3e/pages/5-1-price-elasticity-of-demand-and-price-elasticity-of-supply) | “economists use the average percent change in both quantity and price” |
| bezos | T1 | [Jeff Bezos’s congressional statement](https://www.aboutamazon.com/news/policy-news-views/statement-by-jeff-bezos-to-the-u-s-house-committee-on-the-judiciary) | “When I’m 80 and reflecting back, I want to have minimized the number of regrets that I have in my life.” |
| pg | T1 | [Paul Graham essay](https://www.paulgraham.com/words.html) | “your ideas won't just be imprecise, but incomplete too” |
| amazon | T1 | [Amazon’s shareholder letter](https://www.aboutamazon.com/news/company-news/2017-letter-to-shareholders) | “we write narratively structured six-page memos” |
| stripe | T1 | [Stripe’s founding documents guide](https://stripe.com/gb/guides/atlas/creating-your-founding-documents) | “At Stripe, early drafts of the principles were written by employees.” |
