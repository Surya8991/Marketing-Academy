# Claude Blog fact-check · Batch 94

Checked against local MDX at `b2b4cae` on 2026-12-21. Line references describe original claims. Shared baseline changes are in `scratch/verify527/shared94.json`.

15 claim groups. Verified (V) 3 · Paraphrase (P) 7 · Weak (W) 0 · Not found or mismatched (N) 1 · Rejected source (R) 1 · Unverified (U) 3.

## ai-marketing/ai-marketing-governance-compliance

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 14,37,62,114,125 | Article 50 applies to all marketing and has uniform fines | P | 0.8 | eu | Scoped duties by role, content and exception. Removed blanket penalties. |
| 27,28 | Growth Cave $48,597,538 | V | 1.0 | gc | FTC describes judgments partially suspended. Corrected monetary context. |
| 35,124 | FTC enforcement unit, universal labeling and $53,088 per ad | N | 0.0 | ft | FTC guidance addresses fake or false claims and specific rules. Removed universal penalty and labeling claims. |
| 49,53,54 | Air AI $18M paid and ban | P | 0.8 | aa | FTC release describes proposed judgment largely suspended. |
| 17,39,65,98,101,104,114,119 | DPA universal gate, one-page policy prevents 90% and actual breach example | U | N/A | - | Used processor role and applicable requirements. Replaced incident with hypothetical. |

## ai-marketing/ai-marketing-team-org-design

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- |
| 13,16,23,49,117,123 | 6%, 24%, 15–22%, 23%, 31%, salary and 65% hiring benchmarks | R | 0.0 | gr | Vendor recaps do not establish comparable jobs and outputs or an AI effect. Removed from lesson and quiz. |
| 15 | 16% to 36% automation by 2028 | V | 1.0 | ga | Kept as surveyed marketing leaders’ expectations. |
| 33,37,38 | HubSpot 433% rise and first-ranked CRM visibility | P | 0.8 | hu | Kept first-party citation increase and scoped to tracked prompts. |
| 61,65,66 | Coca-Cola decision cycle from two weeks to one hour | P | 0.8 | cf | Company representative describes redesigning meeting and tool together. Corrected AI-only implication. |
| 43,45,51,99,103 | Job categories emerged suddenly and AI always saves time | U | N/A | - | Defined responsibilities and evaluation. Removed market generalizations. |

## analytics/analytics-101

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- |
| 22,67,73,77,81,83,85,91,95 | Scroll, sessions, engagement and active-user mechanics | P | 0.8 | gs | Verified timeout and linked engagement definition. Quick exit may still qualify. Enhanced measurement and active-user docs support narrower scopes. |
| 33,172 | GA4 key events and Chrome cookie controls | P | 0.8 | ch | Kept distinct key event and advertising conversion. Kept Chrome’s dated announcement as a historical statement. |

## analytics/clean-rooms

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- |
| 9,13,15,28,29,40,41,42 | Cookies gone, generic match rates and minimum threshold, standardized identifiers and only legal option | U | N/A | - | Replaced with platform-specific privacy checks and approved schemas. No general match-rate minimum. |
| 19 | AMC access for Sponsored Ads and all platforms free | P | 0.8 | am | Official announcement confirms AMC access. Removed all-platform price claim. |
| 21,32,34,39 | 40% CPA and 80% signal coverage, Meta and Netgear comparisons | V | 1.0 | tc | Amazon case confirms CPA and scoped call-center and in-store coverage. Removed unsupported Meta, Netgear and activation-value benchmarks. |

## Evidence

Fetched 2026-12-21. T1 denotes official and first-party sources. T3 denotes named reporting. T4 denotes rejected vendor material. Also opened [Google enhanced measurement](https://support.google.com/analytics/answer/9216061), [active-user definitions](https://support.google.com/analytics/answer/12253918?hl=en), [key events](https://support.google.com/analytics/answer/13965727) and [Ads Data Hub privacy checks](https://developers.google.com/ads-data-hub/guides/privacy-checks).

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| eu | T1 | [European Commission](https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act) | “clearly label deepfakes and AI-generated or manipulated text published on matters of public interest without human review or editorial control” |
| gc | T1 | [FTC Growth Cave](https://www.ftc.gov/news-events/news/press-releases/2026/01/ftc-secures-settlement-banning-growth-cave-defendants-marketing-selling-business-opportunities) | “judgments of $48,597,538 against the defendants, which will be partially suspended based on their inability to pay.” |
| ft | T1 | [FTC review rule](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers) | “could be liable if it wrote or created fake or false reviews” |
| aa | T1 | [FTC Air AI](https://www.ftc.gov/news-events/news/press-releases/2026/03/air-ai-its-owners-will-be-banned-marketing-business-opportunities-settle-ftc-charges-company-misled) | “includes a monetary judgment of $18 million, which will be largely suspended” |
| gr | T4 | [GrowthMarketer](https://growthmarketer.com/blog/ai-native-marketing-org-chart/) | “AI-Native Marketing Org Chart for 2026” |
| ga | T1 | [Gartner](https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-survey-reveals-marketing-leaders-expect-ai-automation-of-marketing-work-to-double-to-36-percent-by-2028) | “Marketing leaders expect AI-driven automation of marketing work to more than double, from 16% in 2026 to 36% by 2028” |
| hu | T1 | [HubSpot](https://blog.hubspot.com/marketing/hubspot-aeo-case-study) | “We increased citations by 433%” |
| cf | T3 | [CFO Dive](https://www.cfodive.com/news/inside-coca-colas-use-ai-marketing-spend-agility/821679/) | “went from two weeks to one hour … in terms of the decision cycle.” |
| gs | T1 | [GA4 sessions](https://support.google.com/analytics/answer/9191807) | “By default, a session ends or times out after 30 minutes of user inactivity.” |
| ch | T1 | [Google Privacy Sandbox](https://privacysandbox.google.com/blog/privacy-sandbox-next-steps) | “continue to offer users third-party cookie choice in Chrome” |
| am | T1 | [Amazon Ads](https://advertising.amazon.com/resources/whats-new/direct-access-to-amc-for-sponsored-ads-advertiser) | “Direct Access to AMC for Sponsored Ads Advertisers” |
| tc | T1 | [Amazon Ads telecom case](https://advertising.amazon.com/library/case-studies/amazon-marketing-cloud-telcom-iprospect) | “approximately 80% of their purchases that come from call centers and in-store into Amazon DSP.” |
