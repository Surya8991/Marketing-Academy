# Claude Blog fact-check · Batch 88

Checked against local MDX at `b2b4cae` on 2026-12-21. Line references describe the original claims. Related claims share rows. Shared edits use the baseline line numbers in `scratch/verify527/shared88.json`.

18 claim groups. Verified (V) 1 · Paraphrase (P) 6 · Weak (W) 1 · Not found or mismatched (N) 1 · Rejected source (R) 2 · Unverified (U) 7.

## analytics/experimentation-program-roi

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,21,23 | 40 tests, 12 winners and $160K from 8% of $2M | U | N/A | - | Labeled hypothetical. 28 tests did not win, which does not prove they all lost. $160K is projected revenue if traffic and order value are fixed. |
| 14,29,33 | Program ROI includes tool and staff cost | P | 0.8 | convert | Source supports cost categories. Defined profit before program costs to avoid double deduction. Worked ROI is ($120K − $10K − $80K) ÷ $80K = 37.5%. |
| 15,16,49 | $1.6B market, 30–50% higher growth and learning velocity | R | 0.0 | stats | Vendor roundup did not give comparable cohorts for the claimed connection. Removed and corrected quiz. |
| 37 | Optimizely 286% ROI over three years | U | N/A | - | Underlying matching model and population not confirmed. Removed. |
| 23,41,43,47,52 | Necessarily delayed returns and rising ROI | P | 0.8 | convert | Source discusses opportunity cost. Use a plausible alternative rollout and count losses once. |

## analytics/reading-dashboards-for-non-analysts

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 23,25,29 | Axes can exaggerate changes | P | 0.8 | uk | Guidance supports line-range caveat and zero bar baseline. At 95, bar lengths are five and ten for a 5% increase. |
| 41 | eBay found no measurable short-term gain from brand-keyword ads | P | 0.8 | eb | Linked accessible author copy. Result applies to the specific cases and time period. |
| 54,70,75 | Dollar and percent examples | U | N/A | - | Illustrations. Two to six is +200%, and 11 to 16 is +45.45%, rounded. Discussed checking denominator and variation. |

## analytics/session-recording

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 7,10,20,76,89 | Pixel-by-pixel video capture | N | 0.0 | replay | Clarity documents reconstruction from HTML and actions. Corrected text, diagram and quiz. |
| 32 | Clarity has three masking modes, with Balanced as default | V | 1.0 | mask | Kept mode and examples. Check all elements with test data. |
| 41,45,46,47,48,49,95,101,105,109,212,220 | Replay explains motivation and implies a universal rage-click benchmark | U | N/A | - | Can reveal behavior and suggest a hypothesis. Removed the 5% threshold and guaranteed discovery. |
| 130,148,161,169 | Targeted sample, bot removal and 100 conversions per variant | U | N/A | - | Kept sample targets as exploratory suggestions. Removed universal traffic and bot claims. |
| 178,181,193 | Tool prices, limits and comparative quality | U | N/A | - | Removed time-sensitive price and plan figures and unsupported value rankings. |
| 199 | Consent signal from October 31, 2025 for EEA, UK and Switzerland | P | 0.8 | signal | Vendor requirement for full feature functionality. Kept jurisdiction-specific legal obligations separate. |
| 229 | Recordings drove a 132.7% revenue increase | W | 0.4 | hj | Vendor reports overall engagement revenue increase. No isolated effect of recordings. Revised resource labels. |

## brand-strategy/founder-brand

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,15,16,17,35,36,37,38,39,97,168 | Reach, preference, reputation, engagement, buying journey and cadence benchmarks | R | 0.0 | sg | Roundups aggregate different metrics without a basis for universal claims. Removed comparisons. |
| 40 | Casper Studios CEO reported 90% inbound leads from organic LinkedIn | P | 0.8 | hs | HubSpot attributes to the CEO. Retained as a reported lead mix in one company. |
| 112,116,119,130,161,167,168,169 | Beehiiv, Retention.com and Stan growth attributed to founder posting, plus general time and ROI promises | U | N/A | - | The supported replacement is the Casper Studios report. The earlier causal and performance claims remain unverified. Added a clearly hypothetical exercise. |

## Evidence

Fetched 2026-12-21. T1 denotes official sources and first-party accounts. T2 denotes original research. T3 denotes a named original attribution reported in industry coverage or industry practitioner guidance. T4 marks rejected roundups.

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| convert | T3 | [Convert ROI guide](https://www.convert.com/blog/a-b-testing/prove-roi-ab-testing-program/) | “This includes the cost of the tools used for A/B testing and the time required to conduct the testing.” |
| stats | T4 | [Convert statistics roundup](https://www.convert.com/blog/a-b-testing/ab-testing-stats/) | “A/B Testing & CRO Stats” |
| uk | T1 | [Government Analysis Function](https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/) | “If starting the numerical axis at zero stops you from telling the story clearly, consider an alternative chart” |
| eb | T2 | [eBay researchers’ paper](https://faculty.haas.berkeley.edu/stadelis/Tadelis.pdf) | “there is no measurable short-term value in brand keyword advertising.” |
| replay | T1 | [Microsoft Clarity recordings overview](https://learn.microsoft.com/en-gb/clarity/session-recordings/recordings-overview) | “a step-by-step visual reconstructions by capturing the HTML and user actions” |
| mask | T1 | [Microsoft Clarity masking](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-masking) | “Clarity provides three masking modes. The default mode is Balanced.” |
| signal | T1 | [Microsoft Clarity consent mode](https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-mode) | “Starting October 31, 2025, Clarity begins enforcing consent signal requirements” |
| hj | T1 | [Hotjar customer study](https://www.hotjar.com/customers/the-good/) | “boost their overall online revenue by a stunning 132.7%” |
| sg | T4 | [Supergrow LinkedIn roundup](https://www.supergrow.ai/blog/linkedin-statistics) | “100+ LinkedIn Statistics 2026” |
| hs | T3 | [HubSpot founder content guide](https://www.hubspot.com/startups/sales-and-marketing/founder-led-content-strategy) | “he said he’s been able to drive 90% of inbound leads organically through LinkedIn.” |
