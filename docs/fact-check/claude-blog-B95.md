# Claude Blog fact-check · Batch 95

Checked against local MDX at `b2b4cae` on 2026-12-21. References describe original material. Shared replacements are in `scratch/verify527/shared95.json`.

14 claim groups. Verified (V) 4 · Paraphrase (P) 5 · Weak (W) 0 · Not found or mismatched (N) 1 · Rejected source (R) 1 · Unverified (U) 3.

## analytics/consent-mode

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,13,15,29,30,43,44 | Basic and advanced tag behavior and recovery of actual shopper path | P | 0.8 | cm | Official docs support mode distinction. Modeled paths cannot be treated as observations. Added a worked Tag Assistant check for default, acceptance, denial and withdrawal states. |
| 19,21,49,63 | 65–70%, 15–25%, Air France 9%, 90% loss and 40% recovery | R | 0.0 | ax | Recap mixes distinct outcomes and does not establish representative recovery. Removed and revised quiz. |
| 23,34,38,45,56,62,64 | DMA penalties and fixed enforcement, 700 clicks and 20% | N | 0.0 | bh | Removed blanket legal/platform claims and differentiated GA4 behavioral eligibility from Ads conversion modeling. |

## analytics/ga4-setup

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 89,93 | Duplicate GTM and gtag caused threefold overcounting | P | 0.8 | car | Attributed agency result and removed additional miscount claims. |
| 99,103 | Retention setting limits time window for explorations | P | 0.8 | re | Official docs distinguish aggregated reports. |
| 113 | Filter needs 24–36 hours | V | 1.0 | fi | Kept guidance for testing and reports. |
| 129,130 | 550%, 560% and 63% outcomes over two months | V | 1.0 | mc | Narrowed all outcomes to likely seven-day purchasers. |
| 137,141,149,152 | Custom dimension reporting delay, DebugView and 90% scroll | V | 1.0 | cd | Kept product docs and noted scope. |

## analytics/heatmaps

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 34,45,51,55,68,69,87,98 | Pointer and scroll establish gaze or reading, every visit captured | U | N/A | - | Reworked chart and cautions to describe measured cursor, scroll and time in view. Sampling varies. |
| 105,109,113,117 | F and Z are universal reading patterns from one study | P | 0.8 | nn | NN/g describes observed F-pattern and factors affecting it. Z retained as a layout suggestion, not verified eye-tracking rule. |
| 178,187,188,189 | 130.65% submissions, 126.12% conversion and 35.59% lower abandonment | V | 1.0 | ts | Found accessible first-party case at current domain. Kept metrics with separate definitions. Hypothetical 40/1000 to 50/1000 gives one point or 25% relative. |

## analytics/mmm

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,13,15,31,33,35 | ATT, trends, star counts, universal implementation cost and outputs | U | N/A | - | Removed adoption story and market claims. Labeled 156 weeks as hypothetical and added official model documentation. |
| 21,25,26 | Nexon 20% contribution increase | P | 0.8 | nx | Restored the measured case. Google describes a difference in its estimated contribution to Nexon’s core KPI. The lesson distinguishes this from measured revenue growth and adds a hypothetical $5,000 reallocation with a $3,000 point estimate and a range spanning zero. |
| 41,45,46,60 | Resident 20% quarterly revenue and DTC case with twice attributed contribution | U | N/A | - | Meta case did not expose performance figures in accessible page and article did not establish the claimed case. Removed both. |

## Evidence

Fetched 2026-12-21. T1 denotes first-party documentation and cases. T2 denotes a primary research account. T4 denotes a rejected roundup. Other opened product pages include [Google Tag Manager](https://support.google.com/tagmanager/answer/9442095), [DebugView](https://support.google.com/analytics/answer/7201382), [enhanced measurement](https://support.google.com/analytics/answer/9216061), [Google Ads consent mode](https://support.google.com/google-ads/answer/10000067), [Clarity](https://learn.microsoft.com/en-us/clarity/heatmaps/heatmaps-features) and [Meridian](https://developers.google.com/meridian/docs/basics/meridian-introduction).

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| cm | T1 | [Consent mode overview](https://developers.google.com/tag-platform/security/concepts/consent-mode) | “Google tags are completely blocked from firing.” |
| ax | T4 | [Axept.io](https://www.axept.io/blog/consent-mode-v2-data-modeling-adtech) | “Consent Mode V2” |
| bh | T1 | [GA4 behavioral modeling](https://support.google.com/analytics/answer/11161109) | “The property collects at least 1,000 events per day with analytics_storage='denied' for at least 7 days.” |
| car | T1 | [GA4 Experts](https://ga4experts.com/case-studies/) | “removed duplicate gtag.js and GTM installations … fixing 3x conversion overcounting” |
| re | T1 | [Google retention](https://support.google.com/analytics/answer/7667196) | “If you use a date range for non-aggregated reports, such as Explorations … longer than your retention period, then data for that additional time is not visible” |
| fi | T1 | [Google internal filters](https://support.google.com/analytics/answer/10104470) | “A data filter can take between 24 - 36 hours to apply.” |
| mc | T1 | [Google McDonald’s case](https://marketingplatform.google.com/about/resources/mcdonald-hong-kong-uses-google-analytics-4-to-increase-in-app-orders-by-550-percent/) | “increased their conversions 550% for ‘likely 7-day purchasers’ and decreased cost-per-acquisition 63% among that group.” |
| cd | T1 | [Google custom dimensions](https://support.google.com/analytics/answer/14239696) | “24-48 hours from when the custom data was sent and the custom dimension was created.” |
| nn | T2 | [Nielsen Norman Group](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/) | “F-Shaped Pattern of Reading: Misunderstood, But Still Relevant” |
| ts | T1 | [TopSpot](https://www.topspot.com/associated-spring-raymond/) | “a 130.65% increase in form submissions for Gas Strut products … form conversion rate increased by 126.12% and form abandonment decreased by 35.59%” |
| nx | T1 | [Google Nexon case](https://business.google.com/us/think/measurement/marketing-mix-modelling-growth-engine/) | “a 20% increase in Google’s incremental media contribution to Nexon’s core KPI” |
| cl | T1 | [Microsoft Clarity heatmap guide](https://learn.microsoft.com/en-us/clarity/heatmaps/heatmaps-features) | “You can also view the recordings of clicked data to understand and analyze user clicks.” |

The consent exercise follows Google’s [Tag Assistant debugging guide](https://developers.google.com/tag-platform/security/guides/consent-debugging). The updated MMM heading retains the three project links to `how-it-works--the-playbook`.
