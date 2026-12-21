# Claude Blog fact-check · Batch 48

Checked against local MDX at `b2b4cae` on 2026-12-21. Lines describe the pre-edit text.

21 claim groups. Verified (V) 4 · Paraphrase (P) 8 · Weak (W) 0 · Not found or mismatched (N) 1 · Rejected source (R) 2 · Unverified (U) 6.

## cro/hero-formula

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 14,32,79,138,140,141,142,143,144,146,149,160,168,176,182 | 2024 Ofspace study proved 74% fail, mobile faults 25%, and CTA mistakes cause poorer conversion | P | 0.8 | of | The 2025 audit describes 100 pages and CTA prevalence. Kept 27 of 100 as an observation and removed causal and unsupported outcome claims. |
| 15,16,31,33,38,95,183 | 37% leave before understanding, 38% mean lift, 86% video lift | U | N/A | - | Removed unsupported performance benchmarks. The 2% to 4% example remains hypothetical. |
| 35,36 | Navigation removal lifts conversion 336%, CRO yields 223% ROI | R | 0.0 | pink | Opened secondary roundups lack a matching transferable benchmark. Removed. |
| 34,128,130,133 | Hubstaff’s hero changes alone in 2024 raised submissions 34% | P | 0.8 | hub | Vendor reports 34% more email submissions, and the redesign changed multiple elements. Removed the date and isolated cause. |
| 67 | Kommunicate CTA clicks increased 25.53% | V | 1.0 | kommun | Vendor reports the click result. |
| 89 | Obama signup rate rose from 8.26% to 11.6%, accounting for $60M donations | P | 0.8 | obama | Retained signup result and clarified that estimated donations were extrapolated. |

## growth/viral-coefficient

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- |
| 26,29,53,62,65,66,127,135,163 | Robinhood milestones, benchmark bands, PayPal and Loom causal growth attribution | U | N/A | - | Removed unauthenticated outcome figures and industry targets. |
| 48 | Participation rates alone establish invites per user and resulting K | U | N/A | - | Added one invitation per participating user as an explicit hypothetical assumption. |
| 110,113,114,117,121 | Dropbox incentive, K of 1.225, rapid signup and user growth caused by referrals | P | 0.8 | drop | Dropbox documents rewards for both participants. Kept K as hypothetical arithmetic without attributing a measured K or growth to the program. |
| 123,172,198 | ReferralCandy meta-analysis found threefold lift from two-sided incentives | N | 0.0 | candy | The opened resource reports a different analysis by reward type, with cash commission nearly 3x. Removed two-sided performance claim. |
| 176,181,187,200 | Universal step loss, shorter cycles always compound faster, and higher paid conversions from referrals | U | N/A | - | Replaced with measurement advice and noted that each cohort still shrinks at K below 1. |

## growth/what-is-growth

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- |
| 12,42,43,44,46,49,51,54,219,222,239 | 223% ROI, 1.8x revenue, 12% win rate, 23% AI lift, 58% opinion, stock return and 41 shades estimate | R | 0.0 | shno | Secondary roundup does not establish comparable denominators or causal effects. Replaced with a controlled experiment case. |
| 47 | Bing's ad display test yielded $100M annual US revenue | P | 0.8 | bing | Source reports 12% measured change with an annualized estimate of more than $100M. |
| 168,170,172,175,180,184,187 | Dropbox growth and K, Airbnb 300%, Slack activation threshold and Booking.com growth caused by experimentation | U | N/A | - | Replaced outcomes with the documented Dropbox program and observed Slack usage, keeping activation as a metric to evaluate. |
| 184 | Slack usage during a defined time | V | 1.0 | slack | Slack's prospectus reports more than a billion messages in the seven days ended January 31, 2019. |

## paid-ads/bidding-strategies

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- |
| 19,106,144,172,180,193,204 | Universal eligibility and fixed ramp windows or adjustment percentages | P | 0.8 | google | Official guidance differentiates by campaign and strategy. Removed general cuts and added current documentation. |
| 21,86,146,210 | 14,584 account study, roughly 300% value-based advantage, definite best spend band | P | 0.8 | opt | Study is observational. Retained its scope and comparison context, removing prescriptive improvement and spend band. |
| 28,98,101,161,163 | Automatic CPA effect, Apex case metrics, adoption and Amazon dynamic bidding generalized outcomes | U | N/A | - | The Apex link could not be opened. Removed metrics without matching opened primary evidence. |
| 122,125 | Zurich Switzerland sales 9x, ROAS +52% in four weeks after switching bidding | P | 0.8 | zur | Google describes additional audience, data, and campaign changes. Scoped to reported combined case. |
| 134,137 | KEH 76.3% increase in revenue, 44.1% in transactions and 9.93x monthly average ROAS | V | 1.0 | keh | Agency compares Q1 2022 with Q1 2023. Retained as case figures. |
| 210 | Targets may react differently to budget changes as of August 2026 | V | 1.0 | aug | Google documents the rollout and implications for campaigns above targets. |

## Evidence

| ID | Tier | Opened source | Short excerpt |
| --- | --- | --- | --- |
| of | T1 | [Ofspace design audit](https://www.ofspace.co/blog/startup-hero-sections-analysis) | “27% of startups added two or more equally styled CTAs” |
| pink | T4 | [Cropink CRO roundup](https://cropink.com/conversion-rate-optimization-statistics) | “97+ Conversion Rate Optimization Statistics” |
| hub | T1 | [Hubstaff case](https://vwo.com/success-stories/hubstaff/) | “There was a 34% increase in visitors entering their emails on the homepage.” |
| kommun | T1 | [Kommunicate case](https://vwo.com/success-stories/kommunicate/) | “25.53% increase in CTA clicks” |
| obama | T1 | [Campaign experiment retrospective](https://www.optimizely.com/field-notes/articles/how-obama-raised-60-million-by-running-a-simple-experiment) | “The winning variation had a sign-up rate of 11.6%. The original page had a sign-up rate of 8.26%.” |
| drop | T1 | [Dropbox referral terms](https://help.dropbox.com/storage-space/how-much-free-space) | “Both you and your friend will receive bonus space” |
| candy | T1 | [ReferralCandy merchant data](https://www.referralcandy.com/blog/referral-program-incentives/) | “Cash commission nearly 3x average” |
| shno | T4 | [Shno experimentation roundup](https://www.shno.co/marketing-statistics/growth-experimentation-statistics) | “Growth Experimentation Statistics for 2026” |
| bing | T1 | [Kohavi and Thomke’s Bing account](https://hbr.org/2017/09/the-surprising-power-of-online-experiments) | “the change had increased revenue by an astonishing 12%” |
| slack | T1 | [Slack S-1](https://www.sec.gov/Archives/edgar/data/1764925/000162828019006616/slacks-1a1.htm) | “During the week ended January 31, 2019, more than 1 billion messages were sent in Slack.” |
| google | T1 | [Google Ads Bidding FAQ](https://support.google.com/google-ads/faq/10286469?hl=en) | “Search and Shopping campaigns: At least 15 conversions in the past 30 days at the conversion tracking level.” |
| opt | T1 | [Optmyzr study](https://www.optmyzr.com/blog/impact-of-ppc-bidding-strategies/) | “This study looks at all Google bidding strategies (with some inferences applicable to Microsoft Ads) across 14,584 accounts.” |
| zur | T1 | [Think with Google case](https://business.google.com/uk/think/ai-excellence/bidding-for-value-automation/) | “the company increased sales by an impressive 9X and saw a 52% rise in ROAS” |
| keh | T1 | [Inflow KEH case](https://www.goinflow.com/blog/performance-max-case-study/) | “76.3% increase in ad revenue” |
| aug | T1 | [Google’s August bidding changes](https://support.google.com/google-ads/answer/17061251?hl=en) | “deliver more consistent and predictable performance based on the targets you set” |
