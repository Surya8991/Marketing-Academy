# Claude Blog fact-check · Batch 110

Checked against baseline `b2b4cae` on 2026-12-21. All four lessons matched the baseline before editing. Lines refer to the original text.

27 claim groups. V 5 · P 10 · W 0 · N 1 · R 1 · U 10.

## email/rfm

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 13,15 | 1995 formalization and superiority of behavior over demographics | U | N/A | - | Removed origin and universal comparison. Cited a model based on the three indicators. |
| 13,15 | Replacement academic RFM description | P | 0.8 | rfm | Study uses RFM for lifetime value estimates. Does not establish universal weights. |
| 17,37,42,46,87,95,128,133,135,139,144 | 125 combinations, percentile norms, fixed refresh, windows and weights | U | N/A | - | Five cubed equals 125. Marked five-level quintiles as exercise, accounted for ties and overlaps and removed fixed weights and refresh guarantees. |
| 17,46 | Replacement vendor threshold example | P | 0.8 | kla | Recency uses days and frequency may use percentiles or fixed counts. Monetary thresholds are configurable. |
| 22 | PersonaClick 12% to 28% with 40% fewer sends | R | 0.0 | persona | Opened vendor explainer lacks the named fashion case and causal detail. Removed. |
| 22,28,29 | 760% more revenue, 30% opens, 50% clicks, 10–30% retention and 50–70% concentration | U | N/A | - | Sources did not establish scope, timeframe or denominators. Replaced with controlled tests and internal measurement. |
| 53,55,56 | KnifeWorks six segments, three years and 15% of sale revenue | V | 1.0 | knife | Attributed to Klaviyo. Not a randomized incrementality test. |
| 56,57,58 | 31% and 21% over six months after campaign and year 2024 | P | 0.8 | knife2 | Window is first six months with Marketing Analytics. Campaign year not shown. |
| 78,80,81,82,83 | Ruffwear 49%, $6,500, 10% and 9% over different windows | P | 0.8 | ruff | 49% belongs to CDP adoption. $6,500 is the first-month figure labeled incremental by vendor without documented holdout. Kept these two and removed ambiguous date and aggregate results from the box. |

## email/transactional-emails

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 19,21,33,49,56,57,114,118,122,131,136 | Universal taxonomy, timing, visibility and formatting | U | N/A | - | Removed guaranteed delivery and comparative open claims. Qualified example categories and measure actual delivery. |
| 24 | Apple Mail can preload tracking pixels | P | 0.8 | mpp | Mailchimp confirms when MPP is enabled. |
| 154,156,158 | US primary-purpose test and exemption | V | 1.0 | can | FTC confirms most provisions exempt for qualifying content alone. Mixed subject and placement tests retained. |
| 172,188,190,192 | Reset funnel and 85% completion | U | N/A | - | Diagram is a measurement example. Checked 85 out of 100, 2 refusals and 5 who used the link without completing. |

## email/welcome-series

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 17,18,51,53,71,128,137,148 | Five-minute deadline and three sends outperform one | U | N/A | - | Klaviyo’s suggested schedule is an example. Removed guarantees and strict deadline. |
| 26 | Klaviyo starts flow with list | V | 1.0 | wel | Official list trigger and first-message guidance. |
| 42 | Omnisend 2% volume, 37% attributed sales | V | 1.0 | omni | Vendor platform report. Not a one- versus three-message test. |
| 75,76,105 | Open-based branch and privacy effects | P | 0.8 | mpp | Replaced resend based on opens with eligibility check. Privacy effect remains scoped to enabled features. |
| 100,104,110,112,139,143 | Universal platforms, prescribed subject length, testing claims and guaranteed coupon leak | U | N/A | - | Removed unverified feature and outcome absolutes, kept descriptive actions and eligibility. |
| 120 | Early opens protect all future sends | U | N/A | - | Provider does not guarantee placement based on open data. |
| 120 | Replacement Google spam reports guidance | P | 0.8 | gmail | Google connects frequent reports with future spam placement for personal Gmail accounts. |

## email/whatsapp-marketing

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 4,13,27,54 | Dominant channel, API-only marketing and mandatory BSP | N | 0.0 | platform | WhatsApp offers direct or partner integration. Removed unsupported dominance and exclusivity. |
| 17,22,23,45 | 2025 limits, read rates, exact rollout date, global mute feature and numeric send cap | P | 0.8 | meta | Meta confirms limits and read-rate feedback. Removed precise thresholds and rollout dates not evidenced. |
| 21,28,46,55 | November 2024 consent change, exact audits and strike thresholds | P | 0.8 | policy | Policy requires opt-in and compliance with applicable law. Developer page failed to open. Removed dates and guaranteed strike thresholds. |
| 29,30,31,32,48 | Categories and universal price ranking | P | 0.8 | price | Utility, marketing and authentication uses retained. Rate varies by category and market. |
| 33,47 | 24-hour rule and reset | V | 1.0 | window | Confirmed in current policy. |
| 34,35,49 | Quality color outcomes, rich formats always outperform and localization guarantees | U | N/A | - | Kept feedback and comparative testing. Removed guaranteed outcomes. |
| 38,40 | 45 and 35 per 500 | U | N/A | - | Synthetic arithmetic checked. 9% and 7% yield a two-point difference before uncertainty. |

## Evidence

Fetched 2026-12-21. T1 indicates official sources, T2 original studies or first-hand accounts, T3 reporting and T4 a rejected roundup. The developer opt-in URL did not open directly. Current rules were checked against the business policy and platform pages.

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| rfm | T2 | [journals.sagepub.com](https://journals.sagepub.com/doi/abs/10.1509/jmkr.2005.42.4.415) | “links the well-known RFM (recency, frequency, and monetary value) paradigm with customer lifetime value” |
| kla | T1 | [help.klaviyo.com](https://help.klaviyo.com/hc/en-us/articles/17797889315355) | “Recency definitions use the maximum number of days since purchase” … “Change your RFM scores using percentiles” … “Change your RFM scores using values” |
| persona | T4 | [personaclick.com](https://personaclick.com/how-rfm-segmentation-makes-email-marketing-blog/) | “Imagine this” |
| knife | T2 | [www.klaviyo.com](https://www.klaviyo.com/customers/case-studies/new-west-knifeworks) | “all 6 RFM segments, 15% of total campaign revenue came from their “Inactive” segment” … “people who hadn’t purchased in 3+ years” |
| knife2 | T2 | [www.klaviyo.com](https://www.klaviyo.com/customers/case-studies/new-west-knifeworks) | “31%” … “YoY growth in customers converted in first 6 months with Marketing Analytics” … “21%” … “YoY growth in Klaviyo revenue” |
| ruff | T2 | [www.klaviyo.com](https://www.klaviyo.com/uk/customers/case-studies/ruffwear-cdp) | “49%” … “increase in campaign click rate in 90 days after CDP adoption” … “$6.5K” … “in incremental revenue from RFM-triggered retention flows” |
| mpp | T1 | [mailchimp.com](https://mailchimp.com/help/apple-privacy-faq/) | “If a contact enables Apple MPP, Apple Mail will preload pixels, even if your contact hasn’t opened the email” |
| can | T1 | [www.ftc.gov](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) | “it may not contain false or misleading routing information, but is otherwise exempt from most provisions” … “content does not appear mainly at the beginning” |
| wel | T1 | [help.klaviyo.com](https://help.klaviyo.com/hc/en-us/articles/115002775172) | “Before setting up a welcome series, you must connect it to a list of your choosing.” |
| omni | T2 | [www.omnisend.com](https://www.omnisend.com/2025-ecommerce-marketing-report/) | “24 billion emails” … “sent in 2024” … “2% of total email volume accounted for an incredible 37% of all email-driven sales” |
| gmail | T1 | [support.google.com](https://support.google.com/mail/answer/81126) | “If messages from your domain are frequently reported as spam, future messages from you are more likely to be marked as spam.” |
| platform | T1 | [whatsappbusiness.com](https://whatsappbusiness.com/products/business-platform/) | “Connect directly to the WhatsApp Business Platform” … “Pick a partner and onboard through their embedded signup” |
| meta | T1 | [about.fb.com](https://about.fb.com/news/2025/04/ways-to-manage-your-businesses-chats-on-whatsapp/) | “limits to the number of marketing messages that people can receive” … “provide businesses with basic information like read rates” |
| policy | T1 | [whatsappbusiness.com](https://whatsappbusiness.com/policy/) | “they have given you their mobile phone number or username” … “you have received opt-in permission from the recipient” |
| price | T1 | [whatsappbusiness.com](https://whatsappbusiness.com/products/platform-pricing/) | “marketing, utility, authentication, and service” … “Our rates vary by market” |
| window | T1 | [whatsappbusiness.com](https://whatsappbusiness.com/policy/) | “within the 24-hour” … “which opens and resets with each user message” … “only send messages via approved Message Templates” |
