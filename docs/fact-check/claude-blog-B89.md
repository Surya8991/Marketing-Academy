# Claude Blog fact-check · Batch 89

Checked against local MDX at `b2b4cae` on 2026-12-21. Line references describe the original text. Related claims share rows. Shared replacements are in `scratch/verify527/shared89.json`.

19 claim groups. Verified (V) 2 · Paraphrase (P) 6 · Weak (W) 0 · Not found or mismatched (N) 1 · Rejected source (R) 0 · Unverified (U) 10.

## copywriting/b2b-copy

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 15,21,32,36,37,38,85 | 77%, 25 stakeholders, 89% stalls, 90% personalization, 76% credibility and motive claims | U | N/A | - | No comparable buyer populations and exact measures established. Removed fixed benchmarks and motive. |
| 39 | 6.6% B2B and 3.8% SaaS averages | P | 0.8 | un | Both are medians in the landing-page sample. 6.6% spans all industries. |
| 61,65,66 | DocSend 260% lift and doubled site conversion | U | N/A | - | Cited URL redirected to the blog index. Replaced with hypothetical proof example. |
| 99,103 | Gong 70% conversion lift and 5x requests booked | P | 0.8 | gong | Kept attributed form conversion and requests. Booking, submissions and causal effect of an individual copy change are distinct. |
| 137,145,147 | Notion, Playvox $14K attrition and 10x CPL improvement | U | N/A | - | Could not substantiate exact wording and copy-specific effect. In the new exercise $1,000/20 to $1,000/25 is a 20% decline in CPL. |

## copywriting/copy-for-ai-search

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,11,27,36,46,54,62,75,79,81,105,107,109,126 | Citation guarantees and formatting rules | U | N/A | - | Removed guaranteed preference and extraction limits. Kept checkable answers and transparent prompt sampling. |
| 21,22 | Semrush 13% to 32% in a month | V | 1.0 | sem | Original query set. Difference is 19 percentage points and 32/13 is about 2.46, so removed nearly tripled. |
| 34,52,71,72,73 | CLV formula and example email and video results | U | N/A | - | New hypothetical makes assumptions and gross margin explicit. Recomputed $100 × 75% × 36 = $2,700 before $2,000 acquisition cost, $700 after. Removed performance claims. |
| 87,89,90,91,92 | Otterly citations up 611% and 42% | P | 0.8 | ot | Vendor observed the change with scope limited to three pages. Qualified causal claims and amended quiz. |
| 97,99,101 | Schema is important for AI citation | N | 0.0 | gg | Google says structured data is unnecessary for generative AI in its search. Kept its distinct use for rich results. |

## cro/saas-cro

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 11,79,108 | Compounding funnel math and payment counts | U | N/A | - | Hypothetical. Checked 1.1 to the fifth equals 1.61051, 400 to 500 is 25% relative, paying 80 to 100, and 36 to 39 paying customers out of 300 starters. |
| 14 | 8% median and 200 products surveyed | V | 1.0 | cm | Retained sample scope and cohort caveat. |
| 25,27,29,31,39,41,43,45,51,55,57,65,69,75,89,91 | Broad upsell, pricing, signup, reminder and win-back claims | U | N/A | - | Converted guarantees, unverified tool examples and precise timing recommendations to test proposals. |
| 101,102,103,104,105 | Funnel denominator and net churn | U | N/A | - | Kept explicit cohorts. Clarified revenue losses include downgrades. |

## fundamentals/branding

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 20,49,164,165,166,167,168,169 | 23–33%, 80%, 81%, 50 ms, $8.3T and 59% | U | N/A | - | Matching primary populations, outcomes or periods unestablished. Replaced with measures and corrected quiz copies. |
| 34,38,39 | Wise rename and approximately 10M to 12.8M customers, £118.5B FY24 volume | P | 0.8 | wise | Kept FY24 active customers and volume. Removed unlike-count comparison and rebrand causal effect. |
| 55,60,61,100,102,104,107 | Monee growth and loans, and Airbnb logo effect on cumulative guests | U | N/A | - | Cited rebrand accounts do not support aligned measures or causal claims. Removed performance figures. |
| 70 | Seth Godin’s brand definition | P | 0.8 | seth | Paraphrased and linked. |
| 110,112 | Burger King’s design and improved preference | P | 0.8 | bk | Studio confirms visual system. Removed preference and award assertions. |

## Evidence

Fetched 2026-12-21. T1 refers to official and first-party sources. T2 refers to original results and methodology.

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| un | T2 | [Unbounce](https://unbounce.com/conversion-rate-optimization/b2b-conversion-rates/) | “median conversion rate of 6.6% across all industries … SaaS category median = 3.8%” |
| gong | T1 | [Chili Piper Gong case](https://www.chilipiper.com/customer-story/customers-gong) | “70% lift in demo request form conversions and a 5x increase in the number of demo requests.” |
| sem | T1 | [Semrush](https://www.semrush.com/blog/how-we-are-using-semrush-to-drive-llm-visibility/) | “from 13% to 32% for our target prompts … That 13% reflected our original 39-prompt set.” |
| ot | T2 | [Otterly.AI](https://otterly.ai/blog/schema-markup-real-impact-ai-search/) | “AI Overviews … +611% … To reduce external signals the scope was reduced to 3 studied pages” |
| gg | T1 | [Google Search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | “Structured data isn't required for generative AI search, and there's no special schema.org markup you need to add.” |
| cm | T2 | [ChartMogul](https://chartmogul.com/reports/saas-conversion-report-2/) | “The median free-to-paid conversion rate across all products is 8%.” |
| wise | T1 | [Wise FY24](https://wise.com/imaginary-v2/images/d1442409bf85ed7ad4b66b6050fc8036-Wise-plc-FY24.pdf) | “12.8m active customers served in FY24 (+29% YoY), moving £118.5bn” |
| seth | T1 | [Seth Godin](https://seths.blog/2009/12/define-brand/) | “the set of expectations, memories, stories and relationships” |
| bk | T1 | [JKR Burger King](https://www.jkrglobal.com/work/burger-king) | “Burger King transformed its business to reach the highest standards for food quality, sustainability, and restaurant experiences” |
