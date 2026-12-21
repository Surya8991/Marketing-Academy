# Claude Blog fact-check · Batch 62

Checked against local MDX at `b2b4cae` on 2026-12-21. The four assigned MDX files matched the baseline before editing. Line numbers refer to that baseline. Scores describe support from the opened source.

29 claim groups. Verified (V) 7 · Paraphrase (P) 14 · Weak (W) 0 · Not found or mismatched (N) 1 · Rejected source (R) 0 · Unverified (U) 7.

## fundamentals/stp

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 32 | Survey on personalization expectations and frustration | V | 1.0 | mc | Attributed dated findings to McKinsey. |
| 35,180 | 81% firmographics, 760% email lift and 20–30% conversion lift | U | N/A | - | Switched to segmentation decision and testing examples. |
| 59,68 | Canva Enterprise and Fortune 500 use | P | 0.8 | can | Kept company-wide use and governance, removed unsupported revenue and seat metrics. |
| 99,109 | Freshworks positioning and 2021 business outcomes | P | 0.8 | fresh | Used filed positioning, removed unsupported causality and ambiguous IPO size. |
| 128,141 | Dollar Shave Club case | P | 0.8 | dsc | Kept founder-reported spend and orders, removed unsupported demographic and market-share estimates. |
| 144,150 | Airbnb business travelers | P | 0.8 | air | Kept documented product feature and removed 30% result. |
| 152,156 | Wrapped and personalization positioning | P | 0.8 | wrap | Treated positioning as interpretation and removed 25% retention claim. |

## growth/ab-testing

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 17,24,30,54,100,108,116 | Randomized design, power, example and stopping rule | V | 1.0 | r | Checked arithmetic and updated flow outcome to include harmful effects. |
| 39,47,122 | Netflix 70% repeated-check simulation | V | 1.0 | nf | Kept simulation context and sequential monitoring scope. |
| 126 | Booking.com's experiment repository | V | 1.0 | bk | Used experimentation paper for sharing results. |
| 129,131 | Obama sign-up test and fundraising extrapolation | V | 1.0 | ob | Kept visits and sign-up rates, distinguished later modeled estimate. |
| 136,146 | LinkedIn's email decrease and complaint change | P | 0.8 | li | Attributed reported result to optimization and experimentation, avoided inventing historical guardrails. |
| 162,166 | Mid-test design changes and downstream losses | P | 0.8 | nf | Qualified changed design and used a guardrail comparison. |

## growth/engagement-loops

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 25,33 | Hooked stages and Wrapped mechanics | P | 0.8 | hk | Cited Eyal and removed unsupported social-share total. |
| 33 | Wrapped recap | V | 1.0 | wrap | Described the published product experience. |
| 38,44,137,139 | Retention arithmetic and diagnostics | U | N/A | - | Retained 45 of 100 and 30 of 100 examples with causal test. |
| 62,73,185,194 | Frequency, audience share and opt-out cutoffs | U | N/A | - | Replaced universal thresholds with event- and audience-specific tracking. |
| 77,109,173 | Strava and LinkedIn outcomes and universal reward claims | U | N/A | - | Replaced unsupported rates with worked examples. |
| 147,152 | Duolingo Day 14 retention | V | 1.0 | du | Kept relative increase and checked the example. |
| 155,159 | Dropbox referral reward and growth attribution | P | 0.8 | db | Used program mechanics, removed unsupported growth attribution. |

## growth/freemium-vs-free-trial

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 14,44,64 | Cross-model conversion benchmarks | P | 0.8 | cm | Replaced mismatched rates with denominators from one survey. |
| 21,31 | HubSpot free CRM and reported growth outcomes | P | 0.8 | crm | Used plan scope and removed unsupported historical causal figures. |
| 84,90,182 | Optimal length and 24-hour activation benchmarks | U | N/A | - | Replaced with observation and planning guidance. |
| 135,150 | Reverse trial dominance and Loom conversion | U | N/A | - | Used conditional mechanics and removed lift. |
| 156 | Spotify 2024 subscriber ratio versus cohort conversion | P | 0.8 | sp | Corrected denominator interpretation. |
| 158,160 | Ahrefs paid trial | N | 0.0 | ah | Used current offering. Preserved anchor for projects. |
| 163 | Notion tier scope and company growth | P | 0.8 | no | Used plan comparison and omitted user totals and enterprise revenue attribution. |
| 167 | Canva plan mix and automatic trial | P | 0.8 | cp | Kept offered plans and removed automatic-enrollment claim. |
| 174 | Free-user serving cost example | U | N/A | - | Checked one-month arithmetic and distinguished serving cost from total acquisition cost. |

## Evidence

Fetched 2026-12-21. T1 denotes official guidance or a primary disclosure. T2 denotes original reporting by a case participant or study authors. T3 denotes secondary reporting and T4 denotes a rejected commercial roundup. Ellipses separate excerpts.

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| mc | T1 | [www.mckinsey.com](https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights/the-value-of-getting-personalization-right-or-wrong-is-multiplying) | “71 percent of consumers expect companies to deliver personalized interactions. And 76 percent get frustrated when this doesn’t happen.” |
| can | T1 | [www.canva.com](https://www.canva.com/newsroom/news/one-year-canva-enterprise/) | “Today, Canva is used by 95% of the Fortune 500” |
| fresh | T1 | [www.sec.gov](https://www.sec.gov/Archives/edgar/data/1544522/000162828022003537/frsh-20211231.htm) | “being intuitive and easy to use, rapid to onboard, agile, and affordable” |
| dsc | T2 | [www.inc.com](https://www.inc.com/magazine/201707/lindsay-blakely/how-i-did-it-michael-dubin-dollar-shave-club.html) | “shot it in one day for $4,500; within 48 hours, we received 12,000 orders” |
| air | T1 | [news.airbnb.com](https://news.airbnb.com/wp-content/uploads/sites/4/2018/08/The-Airbnb-Story-Timeline-EN-GLOBAL.pdf#page=1) | “The Business Travel feature launches, making it easier to book work trips via Airbnb.” |
| wrap | T1 | [newsroom.spotify.com](https://newsroom.spotify.com/2024-wrapped/) | “We’re Commemorating a Decade of Spotify Wrapped With Our Best and Boldest Wrapped Yet” |
| r | T1 | [www.stat.ethz.ch](https://www.stat.ethz.ch/R-manual/R-devel/library/stats/html/power.prop.test.html) | “Compute the power of the two-sample test for proportions, or determine parameters to obtain a target power.” |
| nf | T1 | [netflixtechblog.com](https://netflixtechblog.com/sequential-a-b-testing-keeps-the-world-streaming-netflix-part-1-continuous-data-cba6c7ed49df) | “70% of simulations declare a significant difference at some point in time” |
| bk | T1 | [arxiv.org](https://arxiv.org/pdf/1710.08217) | “a central repository of successes and failures to allow for knowledge sharing” |
| ob | T2 | [www.optimizely.com](https://www.optimizely.com/field-notes/articles/how-obama-raised-60-million-by-running-a-simple-experiment) | “a total of 310,382 visitors; The winning variation had a sign-up rate of 11.6%. The original page had a sign-up rate of 8.26%.” |
| li | T1 | [www.linkedin.com](https://www.linkedin.com/blog/engineering/messaging-notifications/how-experimentation-helped-linkedin-improve-email-communication) | “40 percent less email and reduce email complaints by half” |
| hk | T1 | [www.nirandfar.com](https://www.nirandfar.com/hooked-for-the-enterprise/) | “The trigger, the action, and the variable reward engage the user.” |
| du | T1 | [blog.duolingo.com](https://blog.duolingo.com/improving-the-streak/) | “separating the two mechanics led to a 3.3% increase in Day 14 retention; all results are reported in terms of relative changes” |
| db | T1 | [help.dropbox.com](https://help.dropbox.com/storage-space/earn-space-referring-friends) | “Friends who sign up to Dropbox through your referral earn 500 MB of additional free storage.” |
| cm | T1 | [chartmogul.com](https://chartmogul.com/reports/saas-conversion-report/) | “Ungated freemium experiences see 70 free signups and 5.6 paying customers. Credit card required trials see 35 free signups and 10.5 paying customers.” |
| crm | T1 | [www.hubspot.com](https://www.hubspot.com/products/crm) | “Get free CRM” |
| sp | T1 | [newsroom.spotify.com](https://newsroom.spotify.com/2025-02-04/spotify-reports-fourth-quarter-2024-earnings/) | “Monthly Active Users grew 12% Y/Y to 675 million. Subscribers increased 11% Y/Y to 263 million.” |
| ah | T1 | [ahrefs.com](https://ahrefs.com/pricing) | “Starter; $; 29; /mo; Ahrefs Free” |
| no | T1 | [www.notion.com](https://www.notion.com/pricing) | “Free, Plus, Business, & Enterprise” |
| cp | T1 | [www.canva.com](https://www.canva.com/en_au/pricing/) | “You can start a free trial of Canva Pro or Canva Business.” |
