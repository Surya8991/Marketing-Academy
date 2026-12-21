# Claude Blog fact-check · Batch 87

Checked against local MDX at `b2b4cae` on 2026-12-21. Line references describe original claims. Related claims share rows. Shared baseline line replacements are in `scratch/verify527/shared87.json`.

25 claim groups. Verified (V) 1 · Paraphrase (P) 8 · Weak (W) 0 · Not found or mismatched (N) 1 · Rejected source (R) 3 · Unverified (U) 12.

## ai-marketing/automating-marketing-reports

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,81,87,93,115,119 | Orders drop, incomplete feed, 250 IDs and 310 rows, 18% rise and six-point decline | U | N/A | - | Examples are hypothetical. A join can produce 310 rows while retaining 250 distinct order IDs. An increase from 100 to 118 is 18%. A change from 30% to 24% is six points. Removed implied causality. |
| 13,14,23,32,33 | 5–10+ weekly hours, 22% and 39% efficiency groups, 80% clarity gap | R | 0.0 | fu | The vendor roundup lacks comparable denominators and a methodology for the cross-team inference. Replaced with hypothetical 120 minus 45 minutes. |
| 31,141 | $83,200 annual reporting cost | U | N/A | - | Cited page unavailable. Removed typical-cost claim. |
| 17,34,35 | n8n $180M funding, $2.5B valuation, 5x revenue increase and 230,000 users | P | 0.8 | n8 | Company confirms funding and valuation in its 2025 release. Removed market sizing and valuation digression plus causal pivot and user claims. |
| 37,54,64,75,77,104,106 | Automatic narrative and delivery, product capabilities and 70+ nodes | U | N/A | - | Replaced prescriptive tool claims with a validation and approval example, and revised quiz. |
| 43,47 | Layer task reduced from 10 hours to 20 minutes, no observed errors | V | 1.0 | la | Vendor customer study supports the task and its validation window. Attributed both. |
| 81 | Freshness setting controls cache reuse | P | 0.8 | lo | Official docs confirm the threshold. Source-period completeness remains a separate check. |

## ai-marketing/internal-gpt-knowledge-bases

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 7,9,11,16,21,29,38,66,70 | Retrieval adds context and guarantees accuracy or privacy | P | 0.8 | op | Official docs back retrieval and response synthesis. Replaced guarantees with access and review tests. |
| 13 | 70% adoption and $1.94B to $9.86B market forecast | R | 0.0 | co | Aggregator fails to support the broad market inference. Removed. |
| 55,59,60 | Experian hours-to-minutes and consistency | U | N/A | - | Source inaccessible. Replaced with an exercise. |
| 82,86,87 | Samsung ban and causal industry response | U | N/A | - | No primary basis for company-wide scope, specific impact, and adoption chain. Removed. |
| 93,95,97 | Access controls, 73% barrier and a reported attack benchmark | U | N/A | - | Preserved authorization at retrieval and defensive source governance. Removed unsubstantiated statistic and attack details. |
| 103 | AI Act all-input logging and August 2026 applicability | N | 0.0 | eu | Commission describes traceability obligations for high-risk systems. Replaced sweeping implementation and date claims with scope tied to classification. |
| 105,110,114,119 | Unnamed B2B and retail results of 40%, 60% and 18% | U | N/A | - | Changed undocumented cases to exercises and corrected quizzes and project copy. |

## analytics/ai-powered-insights

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 13,17,25 | Generated and custom analytics insights | P | 0.8 | ga | Google describes both classes. Removed universal monitoring claims in practice and graded quiz. |
| 19,21,41,53 | 18% checkout decline, 12% to 60% change and 10,000 to 200 tracking example | U | N/A | - | Used hypothetical figures with separate validation. Three of five and 3,000 of 5,000 both equal 60%. |
| 27,29 | Open and closed funnel entry | P | 0.8 | gf | Official guide distinguishes entry at any step from entry at the first step. |
| 33,35,39,45,47,55,59,61 | Universal dashboard and assistant capabilities | U | N/A | - | Rephrased as suggested responsibilities, coverage checks and review procedures. |

## analytics/attribution-models

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,13,20,22 | $120 credit exercise and additional email touch | U | N/A | - | Marked hypothetical. $120 divided across four touches gives $30 each and $60 for email. Position based leaves $24 for middle touches. |
| 34,37,38 | eBay paid brand-keyword value | P | 0.8 | eb | Primary author copy confirms holdout approach and no measurable short-term value, within this experiment. |
| 44,46 | 56 touches and 30–40% missing | R | 0.0 | cm | Vendor roundup supplies no generalizable evidence. Removed both benchmarks. |
| 48,64,67 | GA4 model retirements, 2026 features, default and DDA thresholds | P | 0.8 | dd | Google documents four November 2023 retirements. Kept those and clarified model mechanics. Removed the date of the beta and historical threshold. |
| 54,57,58 | Mercedes-Benz 37% increase after six weeks at the same spend | P | 0.8 | mb | Google confirms result for data-driven attribution combined with Maximize Conversions. Removed exact spend claim. |
| 69,72,73,74,80,82,84,85,86 | Model choice, 25% interpretation rule and channel causality | U | N/A | - | More credit does not establish causal influence. Kept rule mechanics and paired with incrementality. |
| 77 | Airbnb reduced spend by 50% versus 2019 and brand-led traffic exceeded 90% | U | N/A | - | Linked results page did not establish the combined comparison or a controlled effect. Removed the case. |

## Evidence

Fetched 2026-12-21. T1 denotes official sources and first-party records. T2 denotes original research. T4 records rejected sources.

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| fu | T4 | [funnel.io](https://funnel.io/blog/automated-reporting-tools) | “automated reporting tools” |
| n8 | T1 | [blog.n8n.io](https://blog.n8n.io/series-c/) | “We just raised $180 million in Series C funding, bringing our total funding to $240 million and our valuation to $2.5 billion.” |
| la | T1 | [supermetrics.com](https://supermetrics.com/case-studies/layer?trk=article-ssr-frontend-pulse_little-text-block) | “10-hour reporting tasks reduced to just 20 minutes … Zero hallucinations or data errors found during extensive, multi-week validation.” |
| lo | T1 | [docs.cloud.google.com](https://docs.cloud.google.com/data-studio/manage-data-freshness) | “Data freshness works by temporarily storing in memory the queries and result generated by your reports.” |
| op | T1 | [developers.openai.com](https://developers.openai.com/api/docs/guides/retrieval) | “Retrieval is useful on its own, but is especially powerful when combined with our models to synthesize responses.” |
| co | T4 | [coderslab.io](https://coderslab.io/blog/47-ai-adoption-statistics-that-define-enterprise-technology-in-2026/) | “47 AI Adoption Statistics” |
| eu | T1 | [digital-strategy.ec.europa.eu](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) | “logging of activity to ensure traceability of results” |
| ga | T1 | [support.google.com](https://support.google.com/analytics/answer/9443595) | “This Insights dashboard shows the most recent automated and custom insights for your property.” |
| gf | T1 | [support.google.com](https://support.google.com/analytics/answer/9327974) | “In a closed funnel, users must enter the funnel in the first step.” |
| eb | T2 | [faculty.haas.berkeley.edu](https://faculty.haas.berkeley.edu/stadelis/Tadelis.pdf) | “there is no measurable short-term value in brand keyword advertising.” |
| cm | T4 | [www.cometly.com](https://www.cometly.com/post/first-touch-vs-last-touch-attribution) | “First Touch vs Last Touch Attribution” |
| dd | T1 | [support.google.com](https://support.google.com/analytics/answer/10596866) | “The first click, linear, time decay, and position-based attribution models are no longer available as of November 2023.” |
| mb | T1 | [blog.google](https://blog.google/products/ads-commerce/turning-data-into-results-with-data-driven-attribution/) | “After running the experiment for six weeks, the campaigns using data-driven attribution with Maximize conversions saw a 37% increase in conversions.” |
