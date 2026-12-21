# Claude Blog fact-check · Batch 34

Checked against `b2b4cae` on 2026-12-21. Related pre-edit claims share rows. Scores describe evidence support.

15 claim groups. Verified (V) 1 · Paraphrase (P) 4 · Weak (W) 0 · Not found or mismatched (N) 4 · Rejected (R) 0 · Unverified (U) 6.

## content/topic-clusters

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 31,35,39 | Link clusters guarantee PageRank and ranking gains | U | N/A | - | Framed around navigation and distinct questions. Avoid ranking guarantees. |
| 115,116,117,123 | 37,900% HubSpot gain, 400 posts, 30 clusters, authority and click lifts | N | 0.0 | forge | The source describes a single ecommerce client of an agency. Rounded endpoints do not independently establish exact percentage. Kept rounded counts. |
| 127,135,136,137 | Orthodontics 472/380%, Typeform 3,000 pages and 621K visits | U | N/A | - | Replaced with clearly illustrative structures. |

## content/webinars

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 42,44,45,46,47 | 19,000+ webinars, 418 brands, 33%, 216, 31% rewatch, 45% on demand | P | 0.8 | gold | Retained verified size, year and attendance ratio. Removed other figures. |
| 26,29,51,53,57,58,59,106,132 | Pipeline rates, ROI, higher registrations, engagement and CPL | U | N/A | - | Removed unsupported compound benchmarks and recommended measuring separately. |
| 138,139,140,156 | FloQast 400% and six weeks, repurposing lifts and format shares | U | N/A | - | Removed case and guide-level lifts from the playbook; some vendor figures are cohort-level, not expected results. |
| 162,163,164 | Uber for Business 25% more influenced pipeline and twice the derivative content | P | 0.8 | uber | Kept as one vendor case. Pipeline influence is not sourced pipeline or causal impact. |
| 171,193,208,211,220 | 30% general series result and 67% pipeline from people who missed live | N | 0.0 | gold | Report discusses titles containing series and a live attendance rate. Neither number establishes the causal pipeline inference. |

## cro/cro-for-ai-referred-traffic

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 14,25 | Adobe 42% better and comparison dates and population | P | 0.8 | adobe | Kept 42% relative conversion comparison within sampled March 2026 U.S. retail visits. Removed speculative causal claims. |
| 15,25,88 | 70.6% no referrer, Shopify 50%/14% and Adobe engagement bundle | U | N/A | - | Removed claims without matched direct evidence. Separate identified referrals from unclassified visits. |
| 88 | Search Console has no way to report generative clicks | N | 0.0 | sc | Google announced dedicated clicks and CTR in December 2026. Corrected the claim. |

## cro/statistical-pitfalls-in-cro

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 10,23,24,25,35,37 | 80% simulation and 20%+ common peeking rate | P | 0.8 | molas | Kept simulation-specific 80%, removed universal daily rate. Posterior cutoff was 0.95, not a guarantee of 5% frequentist error. |
| 53,54,55 | 41 shades and $200M from rigorous corrections | U | N/A | - | Removed unsupported causal and methods claim. |
| 11,63,72 | 64% for 20 independent true nulls and statistical corrections | V | 1.0 | statsig | Recalculated 1−0.95^20≈64.15%. Explained family-wise versus false discovery error. |
| 86,90,91,92,94,96 | Simpson combined 1.68% and 1.20% | N | 0.0 | opti | Preserved the hypothetical structure. Recalculated 24,998/1,490,000≈1.68% and 6,230/510,000≈1.22%. |

## Evidence

Fetched 2026-12-21.

| ID | Tier | Source | Short passage |
| --- | --- | --- | --- |
| forge | T1 | [HubSpot agency case](https://blog.hubspot.com/customers/ignite-organic-growth-topic-cluster-strategy-hubspot) | “we’ve grown organic blog traffic from 500 visitors per month to nearly 190,000” |
| gold | T2 | [Goldcast benchmark](https://www.goldcast.io/reports/b2b-webinar-benchmark-report-2025) | “we reviewed 19,531 webinars across 418 B2B brands for the calendar year of 2024” |
| uber | T1 | [Goldcast Uber case](https://www.goldcast.io/customer-stories/uber-for-business) | “25% increase in pipeline influenced by webinars” |
| adobe | T2 | [Adobe Digital Insights](https://business.adobe.com/resources/sdk/.2026-q2-ai-traffic-report/q2-2026-adi-ai-sourced-traffic-insights.pdf#page=8) | “In March 2026, they converted 42% more.” |
| sc | T1 | [Google Search Console December 2026](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights) | “Starting today, we are adding clicks and average CTR to both reports.” |
| molas | T2 | [Molas simulation](https://www.alexmolas.com/2025/10/30/bayesian-ab-test-peeking.html) | “the false positive rate increases to” |
| statsig | T1 | [Statsig multiple comparisons](https://www.statsig.com/perspectives/multiple-comparisons-abtests-care) | “Now you're looking at a 64% chance that at least one of those "significant" results is bogus.” |
| opti | T1 | [Optimizely segment documentation](https://docs.optimizely.com/experimentation-strategy/docs/simpson-s-paradox-discover-possibilities-with-your-segments-not-shipping-decisions) | “Interpreting metric movements at the segment level” |
| gb | T1 | [GrowthBook multiple testing corrections](https://docs.growthbook.io/statistics/multiple-corrections) | “simply multiplies p-values by the number of tests in the family.” |
