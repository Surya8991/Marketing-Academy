# Claude Blog fact-check · Batch 73

Checked against baseline `b2b4cae` on 2026-12-21. The assigned lesson files matched the baseline before editing. Line references describe the pre-edit text.

17 claim groups. Verified (V) 1 · Paraphrase (P) 7 · Weak (W) 0 · Not found or mismatched (N) 0 · Rejected source (R) 1 · Unverified (U) 8.

## growth/product-led-sales

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 27,47,105,107,109 | Hybrid targets, conversion, payback, NRR and investment benchmarks | U | N/A | - | Removed rates and comparisons that lacked aligned cohorts and outcome definitions. |
| 37,39,41 | Slack 2,000 messages and reported sales contribution | R | 0.0 | idea | Secondary recap conflates paid conversion and continued use. Replaced with a hypothetical product signal. |
| 59,62 | OpenPhone conversions, contract values and incremental sales | P | 0.8 | pocus | Retained the vendor-reported increase in average contract value for a defined lead group. |
| 87 | Universal urgency and 90% capacity trigger | U | N/A | - | Reframed the prompt as a contextual example for account administrators. |

## mental-models/base-rates-forecasting

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 16,26,29,40,54,57 | Microsoft win rates, academic error reduction, and McKinsey outcome | U | N/A | - | Microsoft source inaccessible, HBR and Goodreads did not establish the claimed quantitative case. Removed magnitudes and attribution. |
| 40,50 | Reference-class forecasting for transport budgets | P | 0.8 | fly | Retained the method through Flyvbjerg’s account, no estimated effect on campaign forecasting. |
| 90,92,94,96 | Signup forecasts and historical class comparison | U | N/A | - | Converted to hypothetical. 2,500 is 3.47 times the mean and 2.27 times the class maximum. 720 × 1.30 × 1.10 × 1.15 ≈ 1,184. |
| 78,111,118 | Minimum case count and near-universal accuracy | U | N/A | - | Replaced general guarantees with careful class selection and post-outcome scoring. |

## paid-ads/landing-page-message-match

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 20,21,52,86,120,147 | Universal conversion/CPC improvements and component weights | U | N/A | - | Removed fixed weights and effect sizes. Revised diagram and mirrored quiz. |
| 50,56 | Quality Score versus auction-time quality | P | 0.8 | rank | Linked Ad Rank and separate diagnostic documentation. |
| 50 | Landing page experience as a component | P | 0.8 | qs | Kept official component and removed numerical weight. |
| 32,35 | Campaign Monitor conversion example | V | 1.0 | camp | Vendor reports 31.4% higher trial signup conversions over 77 days and 1,274 visits. |
| 103,105 | Zola improvements and comparative attribution | P | 0.8 | zola | Kept reported 5–20% more conversions, removing suggestion of a same-traffic controlled comparison. |

## pr-communications/digital-pr-link-building

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 18,20,22 | Ahrefs study scope and referring domain estimate | P | 0.8 | ahrefs | Kept reported zero-traffic estimate scoped to Ahrefs’ index. Removed unverified coverage and linking metrics. |
| 25,27,29,45,52,54,92,115 | PR adoption, link and placement volume, ROI, recruitment | U | N/A | - | Removed unsupported aggregate surveys and cases. Replaced examples with hypothetical setups. |
| 77,79 | Virgin Mobile engagement | U | N/A | - | Original source could not be fetched. Removed the campaign figures and used a direct pitching example. |
| 27,82 | Outreach reply rate and follow-up effect | P | 0.8 | pitch | Kept 8.5% in the 2019 dataset, distinguishing a reply from coverage and omitting guaranteed follow-up effects. |

## Evidence

Fetched 2026-12-21. T1 denotes product documentation or first-party case studies, T2 original research, and T4 a rejected recap. The linked Microsoft and Virgin Mobile sources were inaccessible.

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| idea | T4 | [www.ideaplan.io](https://www.ideaplan.io/case-studies/slack-product-led-growth) | “Slack's 2,000-Message Activation Metric Explained” |
| pocus | T1 | [www.pocus.com](https://www.pocus.com/case-studies/openphone-case-study) | “a 32% lift in ACV from leads surfaced through the free trial PQL Playbook” |
| fly | T2 | [arxiv.org](https://arxiv.org/abs/1302.3642) | “the first instance of practical reference class forecasting, which concerns cost forecasts for large transportation infrastructure projects” |
| rank | T1 | [support.google.com](https://support.google.com/google-ads/answer/1722122) | “auction-time measurements like expected CTR, ad relevance, and landing page experience, among other factors” |
| qs | T1 | [support.google.com](https://support.google.com/google-ads/answer/6167118?bbpage=1) | “Quality Score is not an input in the ad auction.” |
| camp | T1 | [unbounce.com](https://unbounce.com/a-b-testing/examples/) | “The A/B test ran for 77 days, during which the landing pages accumulated a total of 1,274 visits.” … “31.4% increase in conversions” |
| zola | T1 | [unbounce.com](https://unbounce.com/landing-pages/zola-case-study-targeted-marketing/) | “The Results: 300+ Active Landing Pages & 5-20% More Conversions” |
| ahrefs | T2 | [ahrefs.com](https://ahrefs.com/blog/search-traffic-study/) | “96.55% of all pages in our index get zero traffic from Google” |
| pitch | T2 | [backlinko.com](https://backlinko.com/email-outreach-study) | “We analyzed 12 million outreach emails” … “Only 8.5% of outreach emails receive a response.” |
