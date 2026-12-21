# Claude Blog fact-check · Batch 30

Checked against local MDX at `b2b4cae` on 2026-12-21. Lines describe the pre-edit text.

19 claim groups. Verified (V) 1 · Paraphrase (P) 10 · Weak (W) 0 · Not found or mismatched (N) 1 · Rejected source (R) 4 · Unverified (U) 3.

## affiliate-marketing/saas-affiliate-programs

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 23,25 | HubSpot offers 30% recurring commission for up to one year | V | 1.0 | hub | Kept the offer and scoped the worked calculation to eligible payments. |
| 11,17,31,45 | SaaS and e-commerce pay by universally different rules, typical referral windows are 30–90 days, and paying after billing avoids reversals | U | N/A | - | Taught contract-specific terms and distinguished paying in arrears from adjustments after a refund. |

## ai-marketing/ai-chatbots-marketing-strategy

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 15,17,147 | Conversion 15–25% vs 3–5%; 58% and 63% adoption | R | 0.0 | wonder | The purported benchmark URL opens a chatbot creation guide. The qualification roundup lacks a comparable test sample. Removed the benchmarks. |
| 16,39,131 | 75% frustrated, 85% prefer human contact, 14% lose trust and interruptions explain much of the frustration | R | 0.0 | cxm | Media reports and the public survey landing page provide no applicable causal result or denominators for the combined claim. Kept disclosure and human access as design guidance. |
| 31 | Payscale reported 9x conversion rate, 12x pipeline and 13% to 57% lead-to-pipeline | P | 0.8 | lift | Scoped to the comparison in the vendor report. |
| 57 | Wrike reported 496% YoY in contributed pipeline and 15x+ ROI | P | 0.8 | drift | Scoped to the case and time period. |
| 63,88,90 | Fixed and generative paths can be combined; fixed flows are immune to failure and misuse | P | 0.8 | dialog | Official docs support combining paths. Removed absolute safety and reliability claims. |

## ai-marketing/ai-image-generation-social-content

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 14,72,123 | Model-independent 94–96% character accuracy, 2–4 errors per 60 words, new 95%+ benchmark | N | 0.0 | image | The platform documentation describes text limitations without these rates. The third-party summary provides no matching controlled baseline. Removed the quotas and kept proofreading and editable text. |
| 32 | HTML/CSS exports eliminate all spelling risk | P | 0.8 | stitch | Google documents export. Editable copy makes a correction easier and still needs review. |
| 50,52 | Nearmap cut feedback time by 95% and made 2,000+ designs | P | 0.8 | canva | Kept reported outcomes and tied the feedback reduction to Canva’s resizing workflow, with unsupported counts removed. |
| 58,81,101 | Fixed item-count and reference-image instructions guarantee consistency | U | N/A | - | Framed as workflow suggestions and asked learners to check output. |

## ai-marketing/ai-marketing-101

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,14,43,44,45,46,47,48,50,52,164 | Adoption 87% vs 51%, software market $47.3B to $107.5B at 36.6%, several productivity, production and hallucination estimates | R | 0.0 | stats | Roundups and mismatched universes lacked adequate primary evidence. The quoted endpoints imply about 31.5% annual growth over three years. Removed figures and explained measurement. |
| 29,35,38 | Klarna’s resolution speed and chat share, 45+ markets, $40M realized profit | P | 0.8 | klarna | Two-thirds of first-month chats and 11 minutes to under two are reported. The launch covered 23 markets and $40M was a forecast, so removed the market count and profit claim. |
| 107,110 | Vanguard 15.76% lift and 100% regulatory compliance in ads | U | N/A | - | The cited Persado case was inaccessible. Removed the example. |
| 131 | AI Ketchup used DALL-E 2 and Midjourney, always gave Heinz imagery and achieved 850M impressions, engagement and 25x media return | P | 0.8 | heinz | The campaign entry names DALL-E 2. Removed unsupported universality and mismatched outcome figures. |
| 135 | Adore Me saved time on product copy, saw 36% faster notes and 40% more non-branded traffic | P | 0.8 | writer | Retained the monthly 20 hours to 20 minutes figure as reported for third-party marketplace descriptions. |
| 139 | Verizon prevented churn among 100,000 customers and predicted 80% of incoming call reasons | R | 0.0 | verizon | The account described anticipated reduction in churn and where prediction was being deployed. Removed the example and its effect claims. |
| 142 | Tribunal ordered Air Canada to honor a refund; generative AI created the answer | P | 0.8 | crt | The tribunal awarded damages after an inaccurate chatbot representation. The decision does not establish the architecture or a universal rule. |
| 147 | IBM made 200+ images and over 1,000 variations, with 26x higher engagement and 20% executive audience | P | 0.8 | adobe | Scoped to Adobe’s reported asset and engagement figures and dropped the unsubstantiated audience figure. |

## Evidence

| ID | Tier | Opened source | Short excerpt |
| --- | --- | --- | --- |
| hub | T1 | [HubSpot Affiliate Program](https://www.hubspot.com/partners/affiliates) | “30% monthly recurring commission for up to one year and a 180-day cookie window” |
| wonder | T4 | [Wonderchat purported benchmark URL](https://wonderchat.io/blog/b2b-website-conversion-report-2026) | “A Complete Guide On How To Create Your Own AI Chatbot” |
| cxm | T4 | [CXM Today](https://cxmtoday.com/news/75-of-consumers-left-frustrated-by-ai-customer-service/) | “75% of Consumers Left Frustrated by AI Customer Service” |
| lift | T1 | [Lift AI Payscale case](https://www.lift-ai.com/case-studies/payscale) | “9x increase in Drift conversion rate compared to their previous page-based targeting approach” |
| drift | T1 | [Salesloft Wrike case](https://www.salesloft.com/resources/case-studies/bionic-wrike-chatbot-transformation) | “496% increase in contributed pipeline year over year (2023 compared with 2022)” |
| dialog | T1 | [Dialogflow CX](https://docs.cloud.google.com/dialogflow/cx/docs/generative-deterministic) | “You can choose from fully generative, partly generative, and deterministic features when designing your agent.” |
| image | T1 | [OpenAI image guide](https://developers.openai.com/api/docs/guides/image-generation) | “the model can still struggle with precise text placement and clarity” |
| stitch | T1 | [Google I/O](https://blog.google/innovation-and-ai/products/io-2025-tools-to-try-globally/) | “easily export your creations to CSS/HTML or Figma to keep going” |
| canva | T1 | [Canva Nearmap case](https://www.canva.com/case-studies/nearmap/) | “2,000+ designs created in 12 months” |
| stats | T4 | [Digital Applied roundup](https://www.digitalapplied.com/blog/ai-marketing-statistics-2026-adoption-data-points) | “AI Marketing Statistics 2026” |
| klarna | T1 | [Klarna launch announcement](https://www.klarna.com/international/press/klarna-ai-assistant-handles-two-thirds-of-customer-service-chats-in-its-first-month/) | “Customers now resolve their errands in less than 2 mins compared to 11 mins previously” |
| heinz | T1 | [AI Ketchup campaign submission](https://www.oneclub.org/awards/adcawards/-award/47293/ai-ketchup/) | “We turned to DALL-E 2” |
| writer | T1 | [WRITER Adore Me case](https://writer.com/blog/adore-me-customer-story/) | “Our third-party marketplace descriptions agent has allowed us to go from a 20-hour a-month process to 20 minutes.” |
| verizon | T3 | [Reuters interview with Verizon](https://www.investing.com/news/stock-market-news/verizon-uses-genai-to-improve-customer-loyalty-3488527) | “Verizon uses GenAI to improve customer loyalty” |
| crt | T1 | [Moffatt v. Air Canada, CRT decision](https://www.thesedonaconference.org/sites/default/files/meeting_paper/Moffet%20v%20AirCanada.pdf) | “I find Air Canada did not take reasonable care to ensure its chatbot was accurate.” |
| adobe | T1 | [Adobe March 2024 earnings transcript](https://www.adobe.com/cc-shared/assets/pdf/corporate/investor-relations/adbe-usq-transcript-2024-03-14.pdf#page=4) | “IBM used Adobe Firefly to generate 200 campaign assets and over 1,000 marketing variations” |
