# Claude Blog fact-check · Batch 85

Checked against `b2b4cae` on 2026-12-21. Line references describe the original lessons.

22 claim groups. V 3 · P 12 · W 0 · N 2 · R 0 · U 5.

Shared corrections are staged in `scratch/verify527/shared85.json`.

## mental-models/compounding-marketing

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 16,23,25,59 | Compound interest and steady-rate growth | V | 1.0 | secgloss | Kept the financial analogy and wrote down the arithmetic for the scenario. |
| 9,11,27,33,45,47,50,61 | Subscriber and visit examples | U | N/A | - | Checked model arithmetic: 1,331 after three months, 3,138.43 before rounding at twelve, 120 less 20 equals 100, and a further independent article adds 100 visits. |
| 35,38,41,53 | Compounding through referrals and campaign comparison | U | N/A | - | The examples describe testable mechanisms. Removed a universal result for consistency versus campaigns. |
| 65 | Agency property case and headline | P | 0.8 | etour | Kept the resource with a neutral label. One case cannot establish a general effect or the mechanism. |

## paid-ads/paid-ads-101

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 14,18,49,51,52,53,54,55,56,58,60,65,66,67,241 | Ad Rank, auction stages and Quality Score | P | 0.8 | rank, qs | Eligibility and ranking calculations for each location. Named the auction inputs and retained the diagnostic distinction. |
| 36,39,40,41,68,70,72,91 | Measurement, billing and chart assumptions | P | 0.8 | impr | Use impressions for CTR and scope the no-click label to CPC. ROAS uses attributed revenue and the reporting window. |
| 103,109,111,118,125,127,173,175,185,186,187,188,189,206 | Search and audience signals, copy and metrics heuristics | U | N/A | - | Preserved teaching and the illustrative comparison. Removed universal causal interpretations and fixed campaign setup directives. |
| 131 | Booking.com $5.9 billion, performance-only and Google share | N | 0.0 | filing | Reported $6.773 billion in aggregate Booking Holdings marketing expenses in 2023. Search is one expense category. |
| 136,138,139,140,141,143,219 | B2B and local budget arithmetic | U | N/A | - | Checked rounded yoga scenario: about 244 clicks, 17 leads, five customers, $400 initially and $4,800 if held twelve months. Other example gives 100 clicks and two conversions. |
| 212,224 | Fixed learning duration and load speed statistic | P | 0.8 | learn, psi | Google’s account status and performance stabilization are distinct. Removed general timing rule and unsupported abandon figure. |

## product-marketing/ai-product-positioning

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 16,20,21,22,23,28,117 | Grammarly audience and outcome positioning | P | 0.8 | gram | The announcement reports people and organizations, without the lesson’s daily active or Fortune 500 claims. |
| 9,30,34,36,38,44,46,48,68,70,72,74 | Buyer generalizations, funding count and model superiority | U | N/A | - | Reframed as buyer and product evaluation rather than empirical or unconditional claims. |
| 56,60,113,115 | Notion and Cursor examples | P | 0.8 | notion, cursor | Quoted current product activity in context. Removed universal jobs and unsupported positioning outcomes. |
| 82,84,85,86,87,88 | GitHub study design, result and dates | P | 0.8 | peng | The 2022 experiment recruited 95 participants. Timings were conditional on task completion. Corrected year, scope and metric, and removed the unrelated self-report. |
| 103,105,107,109 | Dunford positioning components and arithmetic | P | 0.8 | dun | Named all five components. Removed unsupported output extrapolation from illustrative task time. |

## social/bluesky

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,13,14,15,16,17,21,23,29,30,31,34,40,63,67,68,69,70,72,73,75,173,174,175,176 | Account and feed architecture, ad availability and audience figures | P | 0.8 | net, feeds, overview | Explained identity migration, hosted accounts and feed choice. Kept official 2025 period counts and removed unverified growth causes, demographics and platform-wide claims about ads and engagement. |
| 71 | Antisocial-behavior reports fell about 79% | P | 0.8 | trans | Scoped to platform-reported daily reports after reply filtering. Removed comparative safety conclusion. |
| 83,165,177 | Domain handle and verification | V | 1.0 | verification | Domain control and the distinct badge are documented. Removed uniform time estimate and automatic impersonation inference. |
| 133,135 | Starter pack mechanics | V | 1.0 | packs | Accounts and custom feed recommendations distributed by shareable link. Removed unsupported guaranteed growth. |
| 89,91,92,93,147,149 | Blueland return attributed to Bluesky | N | 0.0 | sprink | Cited source explicitly says this occurred off Bluesky. Used the case as inspiration for an experiment and removed the return claim. |
| 109,112,114,115,121,125,151,153,155,156 | Link distribution and campaign outcomes | P | 0.8 | sprink | Informal comparison reported secondhand. Removed result guarantees, unrelated purchase tally and platform-wide link claim. |
| 137,139,141,142,167,169,178 | Reply activity and comparison | P | 0.8 | feeds | Verified availability of multiple distribution surfaces. Removed reply-to-reach guarantee and made a reply schedule a planning example. |

## Evidence

Fetched 2026-12-21.

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| secgloss | T1 | [Investor.gov](https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest) | “Interest paid on principal and on accumulated interest.” |
| etour | T2 | [eTourism property case](https://www.etourism.com.au/blog/seo-compounding-24-months/) | “Twenty-four months of SEO compounding put one property 705% above baseline” |
| rank | T1 | [Google Ad Rank](https://support.google.com/google-ads/answer/1722122?hl=en) | “your Ad Rank is calculated first to determine whether your ad is eligible to show” |
| qs | T1 | [Google Quality Score](https://support.google.com/google-ads/answer/6167118) | “Quality Score is a diagnostic tool” |
| impr | T1 | [Google impression definition](https://support.google.com/google-ads/answer/6320?hl=en) | “An impression is counted each time your ad is shown” |
| filing | T1 | [Booking Holdings 2023 Form 10-K](https://www.sec.gov/Archives/edgar/data/1075531/000107553124000014/bkng-20231231.htm) | “Marketing expenses … 6,773 … 5,993”; “search engine keyword purchases” |
| learn | T1 | [Google Smart Bidding learning](https://support.google.com/google-ads/answer/13020501?hl=en) | “Smart Bidding performance typically converges to your new goal within 1 to 2 conversion cycles” |
| psi | T1 | [PageSpeed Insights](https://pagespeed.web.dev/) | “Make your web pages fast on all devices” |
| gram | T1 | [Grammarly 2025 announcement](https://www.grammarly.com/blog/company/forbes-cloud-100-list-2025/) | “over 40 million people and 50,000 organizations worldwide”; “communicate clearly, effectively, and confidently” |
| notion | T1 | [Notion AI](https://www.notion.com/product/ai) | “Trial AI capabilities like generating docs, or autofilling databases” |
| cursor | T1 | [Cursor](https://cursor.com/) | “Accelerate development by handing off tasks to Cursor” |
| peng | T2 | [Peng and colleagues](https://arxiv.org/html/2302.06590) | “95 professional programmers”; “Conditioning on completing the task”; “71.17 minutes and 160.89 minutes”; “55.8% reduction in completion time” |
| dun | T1 | [Dunford](https://www.aprildunford.com/post/my-positioning-book-obviously-awesome-launches-today) | “competitive alternatives, unique capabilities, differentiated value, target customers, market category” |
| net | T1 | [AT Protocol account specification](https://atproto.com/specs/account) | “Identities may migrate between hosting providers.” |
| feeds | T1 | [Bluesky custom feeds](https://bsky.social/about/blog/7-27-2023-custom-feeds) | “you’re given a few default feeds to start out with”; “you can easily swap them out” |
| overview | T1 | [Bluesky transparency overview](https://bsky.social/about/blog/01-29-2026-transparency-report-overview) | “In 2025, as Bluesky grew from 25 million to 41 million users” |
| trans | T1 | [Bluesky 2025 Transparency Report](https://bsky.social/about/blog/01-29-2026-transparency-report-2025) | “daily reports of anti-social behavior dropped by approximately 79%” |
| verification | T1 | [Bluesky verification](https://bsky.social/about/blog/04-21-2025-verification) | “it links your web presence to your social account”; “This is different from a verification badge.” |
| packs | T1 | [Introducing Bluesky Starter Packs](https://bsky.social/about/blog/06-26-2024-starter-packs) | “You can recommend up to 150 people and up to 3 custom feeds.” |
| sprink | T3 | [Sprinklr examples](https://www.sprinklr.com/blog/bluesky-marketing/) | “this campaign happened outside Bluesky”; “link posts saw thousands of likes, vs maybe a few dozen on other platforms” |
