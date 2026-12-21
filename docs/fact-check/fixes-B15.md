# Fixes for pilot B15 (2026-12-20)

## fundamentals/brand-vs-performance
| Report # | Status | Change made |
|---|---|---|
| 1 | VERIFIED (contradiction) | Quick Summary: "the research-backed split that drives sustained profit growth" → "a research-based starting point, and the right balance varies by category" |
| 2 | WRONG | Duolingo InAction benefit → "Revenue roughly doubled, from $369.5 million (2022) to $748 million (2024)..."; removed 39% CTR claim; source → SEC 10-K https://www.sec.gov/Archives/edgar/data/1562088/000156208825000042/duol-20241231.htm |
| 3 | NOT FOUND | Liquid Death InAction benefit → "2022 revenue was projected at $130 million; the company reported $263 million in retail sales for 2023 and a $1.4 billion valuation in March 2024"; source → https://en.wikipedia.org/wiki/Liquid_Death; timeframe "2022 to 2024", date "2024" |
| 4 | VERIFIED | Added IPA "next chapter" link on Binet and Field conclusion |
| 5 | PARAPHRASE | "In most categories, only 3-5%..." → B2B 95:5 rule wording with LinkedIn B2B Institute link |
| 6 | PARAPHRASE | "increase performance marketing spend at the expense of" → "prioritize performance marketing over"; added Nielsen 2024 link |
| 7 | VERIFIED | Added Mediaweek link for Interbrand $3.5T |
| 8 | UNSOURCED | Removed Kantar 72% vs 20% bullet |
| 9 | UNSOURCED | Removed WARC 30-50% CAC bullet |
| 10 | UNSOURCED | Removed Nielsen 2.5x conversion bullet |
| 11 | WEAK | Airbnb: "20% increase in direct traffic" → "overall traffic rose more than 25% versus Q2 2019" in campaign countries, with SEC shareholder-letter link; removed the unsourced "CPA dropped" sentence; example callout no longer claims a direct-traffic increase |
| 12 | PARAPHRASE | Nike: removed all-time-high stock and $6B valuation bullets; now "online sales rose 31% over the Labor Day weekend (Edison Trends e-receipt data)" with Fortune link |

Needs manual check: "UK retail media study... 45%" and "nearly 60% of long-term sales impact (Nielsen, 2024)" bullets (not checked, no source); Airbnb "slashed its marketing budget by more than 50%"; B2B "65-70% brand".

## fundamentals/marketing-budgeting-101
| Report # | Status | Change made |
|---|---|---|
| 1-3 | VERIFIED | Added Gartner 2026 CMO Spend Survey link on the headline-number paragraph |
| 4 | WEAK | Removed "top 9%... averaged 11%" sentence (Gartner primary returned 403 on retry; no other source) |
| 5 | WRONG | Industry list now matches HubSpot (CPG ~18%, professional services ~11%, tech software ~9%, manufacturing ~7%, energy ~3%) with HubSpot link; dropped "2026" |
| 6 | UNSOURCED | Stage ranges (Quick Summary and body) labelled as rules of thumb, not survey benchmarks |
| 8 | WEAK | "996 IPA case studies" → "hundreds of IPA case studies" (Quick Summary and body) |
| 9 | PARAPHRASE | "inspired more than 70 academic follow-up studies" → "cited in more than 70 academic papers and textbooks" with IPA link |
| 10 | WRONG | 62.6% now described as awareness + conversion vs loyalty/retention under 15% (Marketing Dive link); deleted the "close to 60/40, confirming..." inference |
| 11 | PARAPHRASE | RealVNC InAction: dropped sequencing claim from `what` and `benefit`; benefit now "71% more chat conversions and a 216% increase in sales efficiency after adding lead scoring" |
| 12 | VERIFIED (contradiction) | Reconciled channel breakdown with 60/40: lead-in now says smaller teams start more performance-heavy and grow brand share toward the 60/40 default |

Needs manual check: RealVNC InAction `date="2026"` is not on the source page. ResourceList title still says "IPA 996 Studies" (ResourceList not touched per brief).

## growth/aarrr
| Report # | Status | Change made |
|---|---|---|
| 1 | PARAPHRASE | Opening line → "In Userpilot's 2025 sample of 62 SaaS companies, the average activation rate was 37.5%" |
| 4 | PARAPHRASE | Removed 90%/root-cause bullet and Purchasely citation; replaced with a qualitative line |
| 5 | PARAPHRASE | Amplitude claim → "for half of all products, more than 98% of new users are inactive two weeks after their first action" with link (body and Key Takeaways) |
| 6 | NOT FOUND | 74% retention / 120% NRR → "median net revenue retention about 101% (Benchmarkit 2024)" at both locations; removed unsourced "top performers above 85%" |
| 9 | PARAPHRASE | Airbnb InAction: removed "$75 for the host"; now "a double-sided $25 travel-credit reward" (growsurf gives $25 only) |
| 10 | VERIFIED | Added Dropbox deck link; softened unsourced "10% overnight" and "500MB" to qualitative wording |
| 11 | PARAPHRASE | Slack → "93% of teams that had exchanged 2,000 messages were still using Slack" with First Round link |
| 12 | UNSOURCED | Facebook 7-friends attributed "as described by former growth lead Chamath Palihapitiya" (both mentions) |

Needs manual check: #7 CB Insights "2024 analysis of 431... 43%" (403; year may be 2026), lines 39 and 196 left unchanged. Airbnb InAction `date="2014"` (required prop) not on growsurf page; `why` claim "sat almost unused for three years" also not on page. Headspace InAction `date="2023"` not on the Phiture page.

## mental-models/pareto-and-constraints
| Report # | Status | Change made |
|---|---|---|
| 2 | PARAPHRASE | Airbnb InAction: removed Paul Graham clause, "within about a month", "without any increase in traffic or ad spend"; timeframe → "2009" |
| 3 | PARAPHRASE | "noticed in 1906" → "observed, in work from 1896 to 1906" with Wikipedia link |
| 6 | WRONG | "a real funnel" → "an illustrative funnel"; both levers now +150 paid customers (traffic needs double the spend) |
| 7 | UNSOURCED | "## A Real Example" → "## An Illustrative Example" with a line stating the numbers are hypothetical (no project anchor uses `a-real-example` for this lesson; checked mental-models.ts) |

## Shared-file changes needed
| File | Key / location | Old text | New text | Why |
|---|---|---|---|---|
| src/lib/quizzes.ts | "fundamentals/brand-vs-performance" Q5 option index 1 | "A pure brand campaign with zero direct-response elements can still drive measurable sales and valuation gains" | "A pure brand campaign with zero direct-response elements can still drive measurable sales gains" | $6B valuation claim removed (#12) |
| src/lib/quizzes.ts | "fundamentals/brand-vs-performance" Q5 explanation | "Despite having no direct-response elements, online sales jumped 31% within weeks, Nike's stock hit an all-time high, and brand valuation rose roughly $6 billion, showing brand trust..." | "Despite having no direct-response elements, online sales rose 31% over the Labor Day weekend (Edison Trends e-receipt data), showing brand trust..." (rest unchanged) | Stock/valuation claims unsupported (#12) |
| src/lib/quizzes.ts | "mental-models/pareto-and-constraints" Q2 explanation | "Doubling traffic yields ~200 more paid customers; fixing activation from 20% to 40% at current traffic yields ~300 more, with no extra spend." | "Doubling traffic yields ~150 more paid customers but needs double the spend; fixing activation from 20% to 40% at current traffic also yields ~150 more, with no extra spend." | Arithmetic error (#6) |
| src/lib/quizzes.ts | "fundamentals/marketing-budgeting-101" Q3 option index 1 | "Roughly 60% brand, 40% performance marketing, based on Binet and Field's analysis of 996 IPA case studies" | "Roughly 60% brand, 40% performance marketing, based on Binet and Field's analysis of hundreds of IPA case studies" | 996 count unconfirmed (#8) |
| src/lib/quizzes.ts | "fundamentals/marketing-budgeting-101" Q3 explanation | "Les Binet and Peter Field's analysis of 996 IPA case studies found" | "Les Binet and Peter Field's analysis of hundreds of IPA case studies found" | 996 count unconfirmed (#8) |
| src/lib/quizzes.ts | "fundamentals/marketing-budgeting-101" Q5 option index 1 | "Organizations with mature AI capabilities allocate 8.9% of revenue to marketing, above the 7.8% average, and the top 9% with fully optimized AI averaged 11%" | "Organizations with mature AI capabilities allocate 8.9% of revenue to marketing, above the 7.8% average" | 11% figure removed (#4) |
| src/lib/quizzes.ts | "fundamentals/marketing-budgeting-101" Q5 explanation | "...versus the 7.8% average, and the top 9% with fully optimized AI averaged 11%, showing teams..." | "...versus the 7.8% average, showing teams..." | 11% figure removed (#4) |
