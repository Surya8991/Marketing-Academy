# Claude Blog fact-check · Batch 124

Checked against local MDX at `b2b4cae` on 2026-12-21. Lines refer to the pre-edit text. Scores measure support in the fetched source.

19 claim groups. Verified (V) 2 · Paraphrase (P) 11 · Weak (W) 0 · Not found or mismatched (N) 0 · Rejected source (R) 1 · Unverified (U) 5.

## email/email-101

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 25 | Omnisend groups by send type | P | 0.8 | omni | Kept purpose as a separate classification axis. |
| 40,47,49,55,56,118,133 | Transactional and promotional email distinction | P | 0.8 | ftc | Kept purpose checks and example decisions. |
| 63,102,103,104,105,139,147 | Trigger delays, fixed welcome length and highest engagement | U | N/A | - | Removed unsupported fixed counts and effectiveness assertions. |
| 109 | Apple MPP inflates opens | P | 0.8 | mpp | Kept provider explanation. |
| 124 | Welcome flow list trigger | P | 0.8 | welcome | Kept test of expected resource and eligibility. |

## email/frequency-send-time-optimization

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 28,32,33 | Frequency test outcomes and revenue | U | N/A | - | Hypothetical and randomized. Five more orders, six extra opt-outs, $250 extra revenue. |
| 49,51,71,101 | Universal schedules and ceiling deadlines | U | N/A | - | Removed timing assumptions and used campaign metrics plus test conditions. |
| 55 | Mailchimp 24-hour campaign optimization | V | 1.0 | mail | Kept documented behavior. |
| 56 | Klaviyo personalized scheduling | P | 0.8 | klay | Cited prior engagement and sending window. |

## email/gdpr-can-spam

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 27,43,44,45,46,47,48 | US purpose and opt-out requirements | P | 0.8 | ftc | Retained ten business days, accurate headers and other FTC requirements. |
| 32,33,34,35,37 | Verkada settlement and date | P | 0.8 | verk | Used $2.95 million, corrected FTC announcement date and checked signed order. |
| 70,71,72,73,75 | LinkedIn enforcement, penalty and date | P | 0.8 | li | Decision notified October 22 and announced October 24, 2024. |
| 78 | LinkedIn procedural status | V | 1.0 | fines | Added current pending appeal status from regulator register. |
| 79,132,133,136 | Right to object and suppression | P | 0.8 | commission | Kept direct marketing scope, and practical test. |
| 97,99 | Irish existing customer exception and 12 months | P | 0.8 | ire | Retained similar products and opportunities to object as conditions. |

## fundamentals/marketing-org-chart

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 14,16,100,121 | Median staffing, reporting percentages and role mix | R | 0.0 | org | Secondary roundup without sufficient original study support. Removed. |
| 24,25,26,27,29 | ASUS automation and 90 hours | P | 0.8 | asus | Kept attributed vendor case estimate and removed unsupported date. |
| 53,54,55,56,58,64,66,68,110,121,122 | Google reorg and fixed team thresholds | U | N/A | - | Replaced with practical operating model comparisons. |
| 106,108,110,123,124 | Coordination and approvals | U | N/A | - | Used as workflow design considerations and avoided frequency claims. |

## Evidence

Fetched 2026-12-21.

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| omni | T2 | [www.omnisend.com](https://www.omnisend.com/2025-ecommerce-marketing-report/) | “a mere 2% of total email volume accounted for an incredible 37% of all email-driven sales” |
| ftc | T1 | [www.ftc.gov](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) | “You must honor a recipient’s opt-out request within 10 business days.” |
| mpp | T1 | [mailchimp.com](https://mailchimp.com/help/apple-privacy-faq/) | “reported opens by Apple Mail users inflate your overall open rates” |
| welcome | T1 | [help.klaviyo.com](https://help.klaviyo.com/hc/en-us/articles/115002775172) | “someone can only receive messages in a list-triggered flow once.” |
| mail | T1 | [mailchimp.com](https://mailchimp.com/help/use-send-time-optimization/) | “when your contacts are most likely to open your email within 24 hours of the date you select.” |
| klay | T1 | [www.klaviyo.com](https://www.klaviyo.com/blog/personalized-send-time-optimization) | “determines an optimal send time for each recipient of the campaign based on their past engagement” |
| verk | T1 | [www.ftc.gov](https://www.ftc.gov/news-events/news/press-releases/2024/08/ftc-takes-action-against-security-camera-firm-verkada-over-charges-it-failed-secure-videos-other) | “$2.95 million monetary penalty to settle allegations” |
| order | T1 | [www.ftc.gov](https://www.ftc.gov/system/files/ftc_gov/pdf/2123068verkadasignedorder.pdf) | “provide a physical postal address of the sender” |
| li | T1 | [www.dataprotection.ie](https://www.dataprotection.ie/en/news-media/press-releases/irish-data-protection-commission-fines-linkedin-ireland-eu310-million) | “notified to LinkedIn on 22 October 2024” … “administrative fines totalling €310 million.” |
| fines | T1 | [www.dataprotection.ie](https://www.dataprotection.ie/en/dpc-guidance/decisions/fines) | “€310,000,000” … “Pending Appeal” |
| commission | T1 | [commission.europa.eu](https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/dealing-requests-individuals_en) | “Where a person objects to processing for direct marketing purposes, the company/organisation may no longer process their personal data for such purposes.” |
| ire | T1 | [dataprotection.ie](https://dataprotection.ie/en/faqs/direct-marketing/consent-explicitly-required-all-cases-electronic-direct-marketing) | “The initial direct marketing communication must be sent within 12 months of the date of the original sale to the customer.” |
| org | T4 | [www.digitalapplied.com](https://www.digitalapplied.com/blog/marketing-team-structure-2026-headcount-benchmarks) | “Per Gartner Marketing Survey 2026, 61% of CMOs report directly to the CEO” |
| asus | T2 | [improvado.io](https://improvado.io/customer/asus) | “Improvado saves about 90 hours per week and allows us to focus on data analysis” |
