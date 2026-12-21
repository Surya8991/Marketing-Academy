# Claude Blog fact-check · Batch 15

Checked local MDX against `b2b4cae` on 2026-12-21. Line numbers describe the original text. The four target lessons had no pre-existing edits.

23 claim groups. Verified (V) 2 · Paraphrase (P) 6 · Weak (W) 0 · Not found or mismatched (N) 2 · Rejected source (R) 2 · Unverified (U) 11.

## tools/marketing-tool-migration

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 13,14,21,25,28 | 80% overrun, half of CRM migrations derailed, 64% data quality, 60% higher failure | U | N/A | - | Population and comparison unavailable. Removed figures and reframed as preparation steps. |
| 37,38,39,40,41,42,43 | Checkpoint migrated 50,000+ in eight weeks, zero downtime, 40% cost reduction and 48%→94% adoption in 60 days; 200→34 workflows | P | 0.8 | check | Kept consultant-reported outcomes and actual methods. The opened case did not establish 34 final workflows or publication year. |
| 15,82,84,88,98 | ESP change always resets IP reputation, 4–8 weeks required, 28%→6% opens and two-month recovery | P | 0.8 | warm | AWS describes a gradual monitored ramp for new identities, not a universal fixed timeline. Labeled the 50,000-person scenario hypothetical and removed forecasts. |
| 67,70,71,72,73 | J.Jill kept roughly 100% placement throughout all three migrations | P | 0.8 | jj | The primary case’s body gives 99.7% during the latest migration and a temporary fall to 96.8%, despite its broad title. Kept scope and flagged the publisher. |
| 47,49,51,53,55,57 | Phase durations are typical and determine migration success | U | N/A | - | Treated as a planning example. |

## psychology/habit-loops

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,13,31,75 | 1999 rat study showed a three-step commercial neurological loop firing hundreds of times daily | P | 0.8 | gray | Scoped to the study’s chamber/maze task and temporal pattern in the rat striatum. |
| 15 | Duhigg’s model and Eyal’s investment step | P | 0.8 | hook | See also duhigg for the three stages. Kept models as design descriptions. Eyal identifies time, effort and other inputs and does not establish a general switching-cost effect. |
| 24,25,27 | Strava 5.69 vs 4.25 days and 74.2% vs 32.3% retention | N | 0.0 | strava | Cited page lacks these measurements. If the cohorts matched, the comparisons would be 33.88% and 41.9 points; removed as evidence is absent. |
| 35,63,64,65,76,77 | Pepsodent half of America within ten years, one-minute Duolingo minimum, dopamine and variable rewards universally strongest | U | N/A | - | No supporting population or protocol. Replaced with design example and clear feedback. |
| 42,45,46,47 | Peloton 19.9 workouts and 2.65× engagement caused by badges and leaderboard | R | 0.0 | pel | Third-party teardown does not isolate causal effect. Removed example. |
| 51,58 | Duolingo 3×, +36%, +25% push uplift and ~12M to 40M with under-10-minute sessions attributed to Leagues | R | 0.0 | young | Roundup provides no defensible causal comparison. Replaced with Mazal’s firsthand description of broader experiments. |
| 53,55 | Spotify switching costs and TikTok under one second, most addictive | U | N/A | - | Removed unverified timing, comparative and mechanism claims. |
| 69 | 2023 Meta action and alleged product conduct | P | 0.8 | meta | Confirmed filing and treated conduct as alleged. Removed definitive account of internal materials and mechanisms. |

## psychology/endowment-effect

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,15,16,25,27,29,91 | 1990 mug results and valuation gap | V | 1.0 | mug | Kept one experiment’s median $7.12 seller and $2.87 buyer values. Removed universal doubling or exclusive causal mechanism. |
| 41,94 | 340% greater SaaS conversion traced to 48-hour ownership | U | N/A | - | No primary analysis or causal design. Replaced with trial fit example. |
| 43,93 | Chrysler 30-day guarantee, under 1% returned, proof of endowment effect | U | N/A | - | No matching sourced denominator, cohort or causal comparison. Removed. |
| 45,92 | Wish lists prove virtual ownership changes valuation and removal through one mechanism | U | N/A | - | Cited Wiley page unavailable. Recast as an interface example without a measured effect. |
| 82,83 | FTC amended click-to-cancel rule currently governs | N | 0.0 | court | Added July 2025 vacatur. |

## fundamentals/revops-for-marketers

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- |
| 7,21,25,27,47,89,95,97 | Most important decade shift, universal historical causes, mandatory org structure and exactly visible attribution | U | N/A | - | Clarified how a team can use shared reporting and handoff definitions, without assigning universal outcomes. |
| 43,45,85 | 500 vs 5,000 leads, 24-hour SLA and 5%→30% proves root cause | U | N/A | - | Kept numbers as hypotheticals and made SLA contingent. Investigate allocation, routing and follow-up rather than guessing. |
| 57,58,59,60 | Motorola unified 123,000 records and generated millions from one cross-sell | U | N/A | - | HubSpot returned navigation and no matching extract. Removed case. |
| 73,76,77,78,79 | Experian +25% win rates, +10% sales volume using pipeline scores and risk alerts | V | 1.0 | gong | Kept as the vendor’s 2026 case results and publication date. No measurement window or comparison group supplied. |
| 99 | RevOps +36% growth, +28% profitability and ≥10% misalignment cost | U | N/A | - | No primary dataset or cohort method. Removed. |

## Evidence

Opened 2026-12-21. Case metrics are reports from vendors or implementers.

| ID | Tier | Opened source | Short passage |
| --- | --- | --- | --- |
| check | T2 | [Checkpoint GTM](https://checkpointgtm.com/case-studies/crm-migration.html) | “0 days of downtime”; “CRM adoption jumped from 48% to 94% within 60 days” |
| warm | T1 | [AWS SES](https://aws.amazon.com/blogs/messaging-and-targeting/guide-to-ip-and-domain-warming-and-migrating-to-amazon-ses/) | “Have a plan to gradually increase traffic for each identity and monitor engagement metrics.” |
| jj | T2 | [Validity case](https://www.validity.com/customers/j-jill-case-study/) | “the company maintained a strong 99.7 percent inbox placement rate throughout the process” |
| gray | T1 | [MIT’s study announcement](https://news.mit.edu/1999/behavior) | “the start and end of the sequence evoked a stronger neural response.” |
| hook | T1 | [Nir Eyal](https://www.nirandfar.com/how-to-manufacture-desire/) | “some combination of time, data, effort, social capital or money.” |
| strava | T3 | [Trophy teardown](https://trophy.so/blog/strava-gamification-case-study) | “Strava Gamification Case Study” |
| pel | T4 | [Propel teardown](https://www.trypropel.ai/resources/blogs/peloton-retention-strategy-teardown) | “Peloton Retention Strategy Teardown” |
| young | T4 | [Young Urban Project case](https://www.youngurbanproject.com/duolingo-case-study/) | “Duolingo Case Study – Gamification Reimagined” |
| mazal | T2 | [Jorge Mazal](https://www.lennysnewsletter.com/p/how-duolingo-reignited-user-growth) | “leaderboards, streaks, notifications, and innovative growth model” |
| meta | T1 | [New York Attorney General](https://ag.ny.gov/press-release/2023/attorney-general-james-and-multistate-coalition-sue-meta-harming-youth) | “today filed a federal lawsuit against Meta” |
| mug | T2 | [Kahneman, Knetsch, and Thaler](https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Behavioral_Decision_Theory/Kahneman_et_al_1990_Experimental_tests.pdf) | “The median valuations were $7.12 for sellers, $3.12 for choosers, and $2.87 for buyers.” |
| court | T1 | [Eighth Circuit](https://media.ca8.uscourts.gov/opndir/25/07/243137P.pdf) | “we grant the petitions for review and vacate the Rule.” |
| gong | T2 | [Gong’s Experian case](https://www.gong.io/customers/case-studies/how-experian-boosted-win-rates-by-25-and-achieved-sustainable-growth-with-gong-s-ai-insights) | “Experian's sales enablement team increased win rates by 25% and grew sales volume by 10%.” |
| duhigg | T1 | [Study guide](https://charlesduhigg.com/wp-content/uploads/2025/01/Teachers-Guide-Duhigg-Power-of-Habit-Study-Guide.pdf) | “First, there is a cue” … “the routine, the behavior that leads to the reward” … “The third part is the reward.” |
