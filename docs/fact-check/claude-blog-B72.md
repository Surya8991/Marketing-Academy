# Claude Blog fact-check · Batch 72

Checked against baseline `b2b4cae` on 2026-12-21. The assigned lesson files matched the baseline before editing. Line references describe the pre-edit text.

26 claim groups. Verified (V) 0 · Paraphrase (P) 13 · Weak (W) 0 · Not found or mismatched (N) 2 · Rejected source (R) 2 · Unverified (U) 9.

## email/reengagement

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 21 | Apple MPP and open tracking | P | 0.8 | mail | Kept impact on observed opens and removed affected-user estimate. |
| 29,31,32,33 | PUMA results, treatment and date | P | 0.8 | puma | Corrected source date and retained vendor-reported revenue share, scoped to several changes over six months. |
| 37,39,44,146 | List decay, dormant share, inbox effects and 1.8× performance | U | N/A | - | Removed unsupported rates and deterministic delivery claims. |
| 54,55,57 | SendGrid preference center and 20% drop | P | 0.8 | twilio | Kept first-party reported total unsubscribes change. Removed uncertain rollout date. |
| 121,123 | Dr. Squatch and Ministry of Supply outcomes | U | N/A | - | Replaced with hypothetical test workflows. |
| 175 | 40 confirmations from 500 | U | N/A | - | Arithmetic checked as 8%. Hypothetical, no external claim. |

## fundamentals/4ps-7ps

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 26,28,292 | McCarthy and Booms/Bitner history | P | 0.8 | history | Added sources for historical attribution and removed unsupported popularization timeline. |
| 28 | Service mix extension to 7Ps | P | 0.8 | services | Named the extension and used the academic history. |
| 57,59 | Flipkart sales and visits | R | 0.0 | flip | Recap mixes Flipkart visits and aggregate sale estimates. Replaced with a margin exercise. |
| 74 | 2007 iPhone price | P | 0.8 | iphone | Specified the US model configurations from Apple’s launch release. |
| 76 | FY2024 iPhone revenue and share | N | 0.0 | sec | Corrected $122.5 billion to about $201.2 billion. $201.183 billion / $391.035 billion ≈ 51.4%. |
| 87,90 | Airbnb wishlisting and browse model | P | 0.8 | air | Kept category browsing from the release. Removed percentages with mismatched outcome definition. |
| 104 | Dollar Shave Club acquisition and claimed causal contribution | P | 0.8 | uni | Used transaction disclosure and direct-to-consumer model. Removed reported price and causal assertion. |
| 134,163,166 | Zappos valuation, Apple retail revenue and Netflix growth | U | N/A | - | Removed causal and numerical claims and used a generic streaming-service example. |

## fundamentals/customer-journey

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 25,30,194 | Mapping prevalence, buyer research percentages and repeat spending | U | N/A | - | Removed unsupported universal benchmarks and compared actual cohorts. |
| 45 | Spotify conversion, audience and share figures | P | 0.8 | spotify | Kept shareable recap example, removed uncertain reach and conversion figures. |
| 101,105,108 | Slack activation and financial retention | U | N/A | - | Original source inaccessible. Used a hypothetical team-chat event and removed causality. |
| 152,156 | Duolingo retention mechanics and user comparison | P | 0.8 | duo | Kept streak feature. Removed unsupported registrations and comparative performance. |
| 166,170,176 | Google simulated choices and 28% result | P | 0.8 | google | 28% applied to a fictional cereal challenger and was not the maximum or observed sales. |

## growth/activation

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 39,40,42,43,175,177 | Aggregate, vertical and revenue-lift rates | R | 0.0 | agile | Roundup mixes definitions and paraphrases sources. Replaced with own-cohort measurement. |
| 41,176 | 90% churn and 98% in two weeks | N | 0.0 | amp | 98% applies to inactivity for new users in half of observed products. Removed unsupported causal condition and permanent churn claim. |
| 44,156 | Day-seven readiness and enterprise median thresholds | U | N/A | - | Removed comparison without a consistent denominator and timeframe. |
| 47 | Activation arithmetic | U | N/A | - | Hypothetical math checked. 1,000 × .37 × .60 = 222 and 1,000 × .55 × .60 = 330. No paying-customer inference. |
| 66 | Canva activation growth rate and new active users | P | 0.8 | canva | Separated reported poster experiment lift from illustrative gains from iteration. |
| 86 | Headspace activation and first meditation | P | 0.8 | head | Kept agency metrics and scoped the first-meditation result to lead-up to a winter promotion. |
| 139,145,149,153,171 | Activation thresholds and company lifts | U | N/A | - | Replaced unsupported named cases with hypothetical tests and preserved old heading anchors. |

## Evidence

Fetched 2026-12-21. T1 denotes documentation or a first-party case, T2 original research, T3 historical secondary material and T4 rejected recaps. The original First Round Slack case could not be fetched.

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| mail | T1 | [mailchimp.com](https://mailchimp.com/help/apple-privacy-faq/) | “With Apple MPP, opens and open-related metrics are inflated on your reports.” |
| puma | T1 | [emarsys.com](https://emarsys.com/learn/blog/puma-europe-personalized-marketing/) | “April 19, 2021” … “a corresponding 5x increase in revenue share attributed to email for the business” |
| twilio | T1 | [www.twilio.com](https://www.twilio.com/en-us/blog/insights/the-power-of-an-email-preference-center) | “The preference center has caused a 20% drop in total unsubscribes from our email program.” |
| history | T3 | [api.pageplace.de](https://api.pageplace.de/preview/DT0400.9780273737827_A25063889/preview-9780273737827_A25063889.pdf#page=31) | “McCarthy (1960) presented the ‘marketing mix’, reconstructing Borden’s original 12 variables into the **4Ps model of marketing**” |
| services | T2 | [pure.southwales.ac.uk](https://pure.southwales.ac.uk/files/986956/Juli_James_PhD_2015.pdf#page=21) | “McCarthy’s P’s and Booms and Bitner’s 7P’s” |
| flip | T4 | [readon.substack.com](https://readon.substack.com/p/how-big-is-flipkarts-big-billion) | “Flipkart's Big Billion Days Sale 2023 saw” … “1.4 billion” … “visits!” |
| iphone | T1 | [www.apple.com](https://www.apple.com/newsroom/2007/06/28iPhone-Premieres-This-Friday-Night-at-Apple-Retail-Stores/) | “iPhone will be available in a 4GB model for $499 (US) and an 8GB model for $599 (US)” |
| sec | T1 | [www.sec.gov](https://www.sec.gov/Archives/edgar/data/320193/000032019324000123/R39.htm) | “$ in Millions” … “Net sales” … “391,035” … “iPhone” … “201,183” |
| air | T1 | [news.airbnb.com](https://news.airbnb.com/product-releases/airbnb-2022-summer-release) | “Airbnb Categories organize them into curated collections, with over 50 categories of homes” |
| uni | T1 | [www.unilever.com](https://www.unilever.com/files/origin/79524cdba4e993f9fd83a5d652c2c62ab46a55e6.pdf/unilever-annual-report-and-accounts-2016.pdf#page=130) | “Acquired Dollar Shave Club, a subscription-based direct-to-consumer male grooming business.” |
| spotify | T1 | [newsroom.spotify.com](https://newsroom.spotify.com/2024-12-04/10-years-spotify-wrapped/) | “2024 Wrapped” … “Summary Share Card” |
| duo | T1 | [blog.duolingo.com](https://blog.duolingo.com/how-duolingo-streak-builds-habit/) | “the feature that tracks the number of days in a row you’ve completed a lesson” |
| google | T2 | [business.google.com](https://business.google.com/us/think/consumer-insights/navigating-purchase-behavior-and-decision-making/) | “a fictional cereal brand, still managed to win 28% of shopper preference from the established favorite” |
| agile | T4 | [agilegrowthlabs.com](https://agilegrowthlabs.com/blog/user-activation-rate-benchmarks-2025) | “the average activation rate for SaaS and AI tools is 37.5%” |
| amp | T2 | [amplitude.com](https://amplitude.com/blog/time-to-value-drives-user-retention) | “For half of all products, more than 98% of new users aren’t active two weeks after their first action.” |
| canva | T1 | [www.appcues.com](https://www.appcues.com/blog/canva-growth-process) | “the 10% lift in activation that Xingyi saw from the poster experiment” |
| head | T1 | [phiture.com](https://phiture.com/success-stories/headspace-retention/) | “uplift in first meditation leading up to winter promo campaign” … “+26%” … “uplift new user activation” |
