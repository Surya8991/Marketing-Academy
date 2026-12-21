# Claude Blog fact-check · Batch 109

Checked against baseline `b2b4cae` on 2026-12-21. All four lessons matched the baseline before editing. Lines refer to the original text.

21 claim groups. V 5 · P 5 · W 0 · N 1 · R 0 · U 10.

## cro/social-proof-engineering

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 15,24,28,30,32,34,36,38 | Six types and universal relative credibility ranking | U | N/A | - | Retained teaching taxonomy. Removed predetermined rankings. |
| 44 | Five reviews and 270% higher purchase likelihood | V | 1.0 | sp | Original research center supports attributed, sample-specific comparison. |
| 48 | US incentives and disclosure | P | 0.8 | ftc | Distinguished the consumer review rule's sentiment restriction from FTC Act disclosures. |
| 58,64,76,78,84,96,100,102,104,116 | Named endorsements, invented outcomes, demographic and placement effects | U | N/A | - | Removed or converted to testable examples. No private testimonials consulted. |
| 110,114 | SOC 2 certified | N | 0.0 | soc | AICPA describes a controls examination and report. Corrected terminology. |
| 151,155,159,160,165,177,187,230,249 | Counter urgency, required cadence for tests and best placement | U | N/A | - | Removed guaranteed effects. Kept the proposed tests, existing heading targets and decision-specific placement. |

## email/abm-email-sequences

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 15 | 0.45% across more than 7.5 million sends in 2025 | V | 1.0 | bel | Defined denominator as emails sent. Reported unique replies exclude automation and bounce notifications. |
| 17 | CAN-SPAM also covers B2B | V | 1.0 | can | Federal guide covers commercial email and makes no B2B exception. |
| 21,25,29,35,42,55,63,71,93,103 | Six to ten buyers, two-week cadence, 150 words and performance guarantees | U | N/A | - | Removed committee statistic and length cap. Labeled cadence an example with stop conditions. |
| 77,79,81 | Snowflake outcome and date | P | 0.8 | snow | Separated high- versus lower-potential meeting comparison from LinkedIn creative test. April 3 is the release date. |
| 96 | Volume ruins primary domain | U | N/A | - | Replaced absolute with scoped Gmail sender guidance. |
| 96 | Replacement Gmail requirements | P | 0.8 | gmail | Google states requirements apply to personal Gmail recipients. |

## email/ai-email-personalization-scale

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 7,11,13,17,22,26,42,48,60,62,99,107,110,118 | Guaranteed unique output and comparative superiority of signals | U | N/A | - | Describe generated variants and test predictions. Architecture is an example. |
| 32 | Klaviyo product feeds can use behavioral signals | P | 0.8 | kla | Vendor docs mention catalog, past views and purchases. |
| 36 | Open-time Movable Ink creative | P | 0.8 | ink | Vendor documentation supports the mechanism. Advise checking client behavior. |
| 36,72,74,91 | Iterable and Persado capabilities, invented spam trigger and prompt guarantees | U | N/A | - | Removed unsupported claims and added explicit catalog checks with fallback. |
| 87 | 2% sends and 37% sales attributed to email | V | 1.0 | omni | 2024 platform activity reported in 2025. Cannot isolate AI effect. |
| 143,145,146,148 | Resource claims about conversion, revenue, opens and operating time | U | N/A | - | Removed promotional lift assertions and replaced resource list entries with verified body sources. |

## email/automation-drips

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 20 | 37% of 2024 email-attributed sales | V | 1.0 | omni | Platform attribution across automations. No trial-specific lift inferred. |
| 13,31,41,48,63,105 | Trial clock, repeat signups and diagram logic | U | N/A | - | Walked through synthetic cases. Added instruction to evaluate eligibility and skip state at every send. |
| 113,115,117 | 400 accounts, 52/200 versus 44/200 | U | N/A | - | Synthetic counts give 26% versus 22%, a four-point difference and eight more shares in the comparison. |

## Evidence

Fetched 2026-12-21. T1 indicates official sources, T2 original studies or first-hand accounts, T3 reporting and T4 a rejected roundup. The North­western result is specific to its review research. The Belkins and Omnisend figures describe their own vendor datasets.

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| sp | T2 | [spiegel.medill.northwestern.edu](https://spiegel.medill.northwestern.edu/how-online-reviews-influence-sales/) | “purchase likelihood for a product with five reviews is 270% greater than the purchase likelihood of a product with no reviews.” |
| ftc | T1 | [www.ftc.gov](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers) | “an express or implied requirement that the reviews have to express a particular sentiment” … “failing to disclose incentives could be a violation” |
| soc | T1 | [www.aicpa-cima.com](https://www.aicpa-cima.com/cpe-learning/publication/soc-2-reporting-on-an-examination-of-controls-at-a-service-organization-relevant-to-security-availability-processing-integrity-confidentiality-or-privacy-OPL) | “Reporting on an Examination of Controls at a Service Organization” |
| bel | T2 | [belkins.io](https://belkins.io/blog/cold-email-response-rates) | “average reply rate across all 2025 campaigns was 0.45%” … “7,530,489” … “unique replies ÷ emails sent, excluding auto-replies and bounce notifications” |
| can | T1 | [www.ftc.gov](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) | “The law makes no exception for business-to-business email.” |
| snow | T2 | [www.snowflake.com](https://www.snowflake.com/en/blog/ai-driven-abm-b2b-growth/) | “APR 03, 2025” … “2.3x lift in meetings booked in the high-potential accounts compared to the lower potential accounts” … “54% lift in CTR” |
| gmail | T1 | [support.google.com](https://support.google.com/mail/answer/81126) | “email senders must meet the requirements described here to send email to Gmail personal accounts.” |
| kla | T1 | [help.klaviyo.com](https://help.klaviyo.com/hc/en-us/articles/115005082787) | “Product feeds take in data from your product catalog and customer behavior” |
| ink | T1 | [movableink.com](https://movableink.com/privacy-security-and-compliance) | “Dynamic creative email content is automatically generated at the time of open.” |
| omni | T2 | [www.omnisend.com](https://www.omnisend.com/2025-ecommerce-marketing-report/) | “24 billion emails” … “sent in 2024” … “2% of total email volume accounted for an incredible 37% of all email-driven sales” |
