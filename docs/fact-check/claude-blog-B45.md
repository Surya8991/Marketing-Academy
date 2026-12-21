# Claude Blog fact-check · Batch 45

Checked against local MDX at `b2b4cae` on 2026-12-21. Lines describe the pre-edit text.

21 claim groups. Verified (V) 2 · Paraphrase (P) 10 · Weak (W) 0 · Not found or mismatched (N) 0 · Rejected source (R) 1 · Unverified (U) 8.

## tools/slack-teams-marketing-workflows

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 13,29,97 | Native no-code workflow tools support workflow setup | P | 0.8 | workflows | Slack labels Workflow Builder a paid feature. Microsoft separately documents creating flows from templates or scratch in the Teams Workflows app. |
| 43 | Salesforce decision making and responses improved 37% and 36% | P | 0.8 | slackcase | Attributed to the cited broader metrics and removed implication that one marketing flow drove both. |
| 16,79,92 | Daily 117 emails, 153 messages, 8.5 hours, 85% work stress | U | N/A | - | Removed mismatched and unsourced productivity measures. |
| 53,57,99 | Named tools all offer native Slack alerts and routing cuts response time 5x | U | N/A | - | Replaced with a configurable workflow and explicit timing measurements. |
| 73 | Slack rebuilt notifications, raising settings engagement 5x and cutting support tickets | P | 0.8 | eng | Retained settings engagement as reported, dropped unsupported ticket claim. |

## tools/tools-stack-by-stage

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 13 | 2025 landscape listed 15,384 solutions, up 9% | V | 1.0 | martech | Historical statement matches the publisher. Updated to the publisher’s 2026 count with historical context. |
| 17,19,37,39,41,44,46,50,52,54,56,60,65,67,78,80,110,118,120,127,128 | Fixed spend tiers, plan prices, usage and revenue thresholds, 53.6% vs 20% integration tool usage and 120 vs 8–12 tools | U | N/A | - | Kept company stages as examples and removed unsupported prices, tiers and growth cutoffs. The opened MarTech survey did not supply matching denominators. |
| 21 | 35% solo founders in 2024, up from 17% in 2015 | P | 0.8 | carta | Scoped to companies incorporated on Carta and removed the uncited 2015 point. |
| 31,34 | SaaS growth of 258% and 162% after HubSpot migration, with results in under 3 months | P | 0.8 | mole | Kept year-over-year new visitor figure with combined migration/SEO context. |
| 97,98 | Citron leads increased 120% with six weeks of work | P | 0.8 | citron | Kept the consultant’s reported lead increase and separated implementation from outcome timing. |
| 113 | Notion’s adoption sequence, $40K savings and six-month breakeven | U | N/A | - | Removed timeline and kept the decision as a hypothetical evaluation. |

## paid-ads/meta-ads

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 21,165,171,172,173,174,178,179,180,184,185,186,271 | WordStream lead and traffic benchmarks, both from 726 campaigns and Meta cheaper than Google | P | 0.8 | word | Corrected benchmark samples and distinguished a descriptive platform comparison from an expected price difference. |
| 22,128,131,231 | 27% higher ROAS in Advantage+, 70% Shelf Shop, 40% CPC improvement and 82% usage | U | N/A | - | No matching primary outcome data. Replaced guarantees with setup comparison. |
| 36 | Seltzer Goods achieved 9.68x ROAS, $4.87 CPA and 785% attributable revenue increase | P | 0.8 | seltzer | Source distinguishes Facebook attribution from sitewide revenue. |
| 42 | Meta earned $196B in 2025 advertising revenue, up 22% | V | 1.0 | meta | Sourced directly to SEC filing and removed inference about advertiser returns. |
| 120,123,124,144,214 | Bouygues creative and brand lift, Airbnb ROAS and CPA, Lenskart market share | U | N/A | - | Searches surfaced the Bouygues lead but the source and two other cited case links were not accessible on opening. Removed the claims and used a measurable practice. |
| 161,199,201,225,227,243,267 | Hard audience-size, event, spend, watch-mode, and aspect-ratio prescriptions | U | N/A | - | Replaced absolute triggers and thresholds with practical tests and the platform's learning status. |

## social/community-building

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- |
| 9,10,12,13,19,145,163,181,205,245,248,249,250 | 40% retention, 46% lifetime value, 14/70, 42% AMA effect, 3.8x polls, 32% CAC and $6.40 in return | R | 0.0 | ltb | Aggregate statistics did not support universal estimates. Replaced with measurable behaviors and incremental economics. |
| 11,23,73,89,101,211 | Private engagement, Discord growth, lifespan, first 48 hours and Peloton retention and NPS | U | N/A | - | No matching controlled evidence and Peloton URL could not be opened. Removed. |
| 175,178 | LEGO Ideas sets fetch 30% higher prices and sell 50% faster | P | 0.8 | lego | Official program confirms the 10,000-supporter threshold for consideration, not the price/sell-through effects. |
| 220,224,227 | Sephora revenue and cross-sell, Trailblazer scale and financial outcomes, Gymshark origin and growth | P | 0.8 | trail | Kept only what the Salesforce community offers. Removed unsupported membership and revenue claims and the unrelated historical projections. |

## Evidence

| ID | Tier | Opened source | Short excerpt |
| --- | --- | --- | --- |
| workflows | T1 | [Slack Workflow Builder](https://slack.com/features/workflow-automation) | “Workflow Builder is a paid feature included in the Slack Pro, Business+ and Enterprise subscriptions.” |
| teams | T1 | [Microsoft Teams Workflows](https://learn.microsoft.com/en-us/power-automate/teams/teams-app-create) | “create flows from a template or from scratch” |
| slackcase | T1 | [Slack Salesforce metrics](https://slack.com/blog/collaboration/salesforce-marketing-teams-use-automation-to-simplify-processes-and-fuel-productivity) | “パートナーへの対応スピードが 36% 上がり、チーム全体の意思決定も 37% 速くなった” |
| eng | T1 | [Slack engineering](https://slack.engineering/how-slack-rebuilt-notifications/) | “Settings engagement increased 5x and sustained for weeks” |
| martech | T1 | [chiefmartec 2026 landscape](https://chiefmartec.com/2026/05/2026-marketing-technology-landscape-supergraphic-peak-martech-achieved-maybe/) | “now with 15,505 products” |
| martech25 | T1 | [chiefmartec 2025 landscape](https://chiefmartec.com/2025/05/2025-marketing-technology-landscape-supergraphic-100x-growth-since-2011-but-now-with-ai/) | “up 9% to 15,384 solutions” |
| carta | T1 | [Carta founder report](https://carta.com/data/founder-ownership/) | “startups incorporated on Carta that are led by a solo founder” |
| mole | T1 | [Mole Street case](https://www.molestreet.com/case-studies/global-award-winning-b2b-saas-migrates-to-hubspot-marketing-and-cms-enterprise-for-huge-results) | “258% YOY new visitors” |
| citron | T1 | [Innovation Visual case](https://www.innovationvisual.com/case-studies/citron-hygiene-hubspot-integration) | “utilising HS tech stack has increased number of leads by 120%” |
| word | T1 | [WordStream benchmarks](https://www.wordstream.com/blog/facebook-ads-benchmarks-2025) | “The average cost per lead in Facebook ads for leads campaigns across all industries is $27.66.” |
| seltzer | T1 | [Inflow case](https://www.goinflow.com/blog/facebook-ads-case-study-seltzer-goods/) | “9.68x ROAS with Facebook attribution” |
| meta | T1 | [Meta annual filing](https://www.sec.gov/Archives/edgar/data/1326801/000162828026003942/meta-20251231.htm) | “Advertising revenue in 2025 increased $35.54 billion, or 22%, compared to 2024” |
| ltb | T4 | [Marketing LTB roundup](https://marketingltb.com/blog/statistics/community-marketing-statistics/) | “Community Marketing Statistics 2026: 99+ Stats & Insights” |
| lego | T1 | [LEGO Ideas](https://www.lego.com/en-us/themes/ideas/about) | “either by reaching 10,000 supporters or being selected through a challenge” |
| trail | T1 | [Trailblazer Community](https://trailhead.salesforce.com/trailblazercommunity) | “Join groups to meet and collaborate with Trailblazers” |
