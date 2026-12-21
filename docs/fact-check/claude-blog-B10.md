# Claude Blog fact-check · Batch 10

Checked local MDX against `b2b4cae` on 2026-12-21. The target lessons had no pre-existing lesson edits. Related claims share rows and line numbers refer to pre-edit text. A score indicates the match between the claim and the opened source.

33 claim groups. Verified (V) 4 · Paraphrase (P) 12 · Weak (W) 0 · Not found or mismatched (N) 5 · Rejected source (R) 1 · Unverified (U) 11.

## marketing-leadership/marketing-budget-planning

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 13,39 | Surveyed marketing budgets averaged 7.7% of overall company revenue in 2025 and 2024 | V | 1.0 | budget | Kept the historical finding, cited Gartner directly, and added the 402-person survey scope and company revenue profile. |
| 13 | 9.1% in 2023 | V | 1.0 | prior | Gartner’s 2024 release confirms the comparison. |
| 14 | Half of surveyed CMOs at 6% or less | U | N/A | - | No matching disclosure in Gartner’s releases. Removed. |
| 15,51 | 59% unable to execute strategy, share rose year over year | N | 0.0 | budget | Kept the 59%; Gartner says it fell five points year over year. |
| 35,37,39 | Paid media largest, technology/agency spend both grew, AI displacing retainers and brand | P | 0.8 | budget | Kept paid media share of 30.6% and reported plan to cut agency budgets among 39%. Removed unmeasured generalizations. |
| 23,25,27,43,53,57 | Prevalence of methods, universal budget challenges and fixed quarter required for attribution | U | N/A | - | Recommendations are planning choices. Removed universal and timing claims. |

## events-experiential/event-marketing-tech-stack

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,18,59,91 | 400 vs 220/300 leads or blanks reflect broken integration | U | N/A | - | Made 400/220 a clearly hypothetical discrepancy. The difference is 180 records before checking repeated scans, validation, or lag. Removed the other unsupported count. |
| 13,21,23,25,27,89 | Three functions supplied by separate vendors and data usually clean at registration | P | 0.8 | cvent | Kept three functions. Cvent can support capture, export, and CRM integration, so vendor count and data accuracy depend on setup. |
| 14,66 | Manual errors 12–18% | U | N/A | - | No primary benchmark for the named fields. Kept the testable mechanism. |
| 15,16 | Industry-wide 2% opportunity rate and 38–45% day-one follow-up open rates | U | N/A | - | No comparable scan population, qualification window, or email cohort. Removed both percentages. |
| 57,59,61,63,91 | Mapping is the biggest failure, premium tiers cause delays, CRM mapping preventable | P | 0.8 | bizz | Vendor supports pre-launch mapping and identity resolution. Removed frequency and pricing generalizations. |
| 75,79,84 | Ten synthetic records catch 90% of mapping issues and tags prove sync | U | N/A | - | Removed detection rate; kept a QA exercise with explicit problem cases and CRM verification. |

## tools/hootsuite-buffer

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,222 | Hootsuite $350M, 23K enterprise; Buffer 70K, $18.1M→$31.1M and 72% rise, no VC | U | N/A | - | No comparable company filings or metrics supporting the asserted cohort, fundraising, years, or causal claim. Removed the financial comparisons. The stated numbers imply 71.8% growth if comparable. |
| 13,14,29,33 | Scheduling support and optimal timing/guaranteed savings | P | 0.8 | hoot | Kept scheduler functionality, avoided promising results. |
| 16,65,66,67,68,71,133,134,266 | 30-day trial, Professional $99 with 10 accounts, Team $249 | N | 0.0 | hoot | Current regional page lists Essentials, Standard, Professional, Advanced and Enterprise and 14-day trials. Removed fixed dollar comparison because the fetched page quotes AUD billed annually. |
| 39,78,135 | Launch years and 11-vs-13 supported platforms | U | N/A | - | Removed unsupported historical and volatile platform counts. |
| 44,47,48,49,50,51 | Barceló acted on a recurring guest request; +46% new followers, +12% engagement, −30% reporting time | P | 0.8 | barcelo | Kept vendor case and specified one year for new followers. Removed unsupported 2024 date. |
| 55,57,59,61,137,138,139 | Hootsuite listening, ads, reporting and approvals | P | 0.8 | hoot | Kept features and scoped approvals to applicable plans. |
| 88,89,90 | About.com doubled Facebook, grew Twitter 60%, saved 1–2 hours and reported in 2015 | N | 0.0 | about | Published in 2014. Interview reports schedule flexibility and qualitative time savings. No matching follower figures or exact hours. |
| 93,95,97,99,104,105,106,107,136 | Buffer limits and rates, no AI limits, setup in 10 minutes | P | 0.8 | buffer | Free tier has three channels/ten queued posts, and AI Assistant. Used annual-billing monthly equivalents ($5 and $10 per channel) and removed unsupported time and AI limits. |
| 183,187,192 | Universal bulk import/report capability and $60 for five channels | P | 0.8 | buffer | Verify feature availability and metric definitions. New worked example uses hypothetical flat annual-rate cost at 5 × $10 = $50 monthly equivalent, $600/year before tax or discounts. |
| 220 | Washington Post approval practice across 30+ accounts | U | N/A | - | No verified case matching named workflow and count. Removed. |

## content/content-moats

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 25 | Google explicitly rewards firsthand research as a named ranking behavior | N | 0.0 | google | People-first guidance asks about originality and firsthand expertise; it is not a named ranking guarantee. |
| 25 | AI-first sites declined 34% on average and recognized authors gained | R | 0.0 | roundup | Cited source is a roundup rather than a matched, primary causal comparison. Removed. |
| 29 | Four of Ahrefs five most-linked blog pages were studies by 2020 | V | 1.0 | links | Retained the dated publisher-specific observation, not generalized to reader outcomes. |
| 48,49,50,51,147 | 11.8M results and top rank averaged 3.8x backlinks vs 2–10; all manual, 5,700 links from 2,300 domains | P | 0.8 | backlinko | Confirmed study size and correlation. No matching audited backlink snapshot, exclusive workflow, further citation totals or original publication date on the opened page. |
| 55,155 | Universal 400 respondents threshold and 500–1,000 desired | U | N/A | - | Depends on sampling, reporting goals and subgroup precision. Removed universal thresholds. |
| 56,58,65,67,112,125,158,166,167 | Exclusive authority sources, guaranteed institutional status, $20M newsletter, gating kills all citations | U | N/A | - | Removed strong comparative and monetary claims. Recast repeat editions and accessible citations as choices. |
| 121 | Ramp 40K businesses, billions of transactions, launch details and universal citation/inbound pipeline | P | 0.8 | ramp | Kept summer 2025 Nowcast and described active Ramp cohort weighting. Removed unwarranted scope, audience, and pipeline claims. |
| 125 | Cloudflare sixth edition, 10x DDoS growth year over year and no paid costs | P | 0.8 | radar | Around 10x growth in peak size measured in bytes per second over 2025 for hyper-volumetric network-layer attacks in the observed traffic. Removed unverified edition and costs or universal citation claims. |
| 136,143 | Wistia 2024 more than 90M uploaded videos and 2K professionals | V | 1.0 | wistia | Used original publisher’s account and clarified separate populations. |
| 137,143 | HubSpot citation anchor 82% watch rate, hundreds of inbound citations, no paid acquisition | N | 0.0 | hubspot | The current linked page concerns 2026 and has no matching 82% anchor. No audited incoming links or distribution budget. |
| 151 | Wynter panel took two years and no alternative exists | P | 0.8 | wynter | Replaced with documented 2024 research sample of 100 B2B SaaS marketing executives at companies with at least 200 employees. |

## Evidence

Opened on 2026-12-21. Vendor case studies report results for the named organizations. The cited metrics do not isolate causal effects.

| ID | Tier | Opened source | Short passage |
| --- | --- | --- | --- |
| budget | T2 | [Gartner 2025 survey](https://www.gartner.com/en/newsroom/press-releases/2025-05-12-gartner-2025-cmo-spend-survey-reveals-marketing-budgets-have-flatlined-at-seven-percent-of-overall-company-revenue) | “remain flat at 7.7% of overall company revenue”; “down by five percentage points since 2024”; “30.6% of marketing budgets”; “plan to cut back on agency budgets” |
| prior | T2 | [Gartner 2024 survey](https://www.gartner.com/en/newsroom/press-releases/2024-05-13-gartner-cmo-survey-reveals-marketing-budgets-have-dropped-to-seven-point-seven-percent-of-overall-company-revenue-in-2024) | “have fallen to 7.7% of overall company revenue, down from 9.1% in 2023” |
| bizz | T1 | [Bizzabo integration guide](https://www.bizzabo.com/blog/event-tech-stack-crm-integration-guide) | “registration system should map directly to CRM objects and campaign structures” |
| cvent | T1 | [Cvent LeadCapture](https://www.cvent.com/en/event-marketing-management/lead-capture) | “Leads can be exported or integrated with CRM and marketing systems” |
| hoot | T1 | [Hootsuite plans](https://www.hootsuite.com/plans) | “Get started with a 14-day trial or book a demo with our sales team. Prices displayed in AUD.” |
| barcelo | T2 | [Hootsuite Barceló case](https://www.hootsuite.com/resources/case-study/barcelo-hotel-group) | “increase in new followers after one year” |
| about | T2 | [Buffer About.com case](https://buffer.com/resources/buffer-case-study-about-com/) | “Buffer being as lightweight and quick as it is saves a lot of time.” |
| buffer | T1 | [Buffer pricing](https://buffer.com/pricing) | “Connect up to 3 channels”; “10 scheduled posts per channel”; “$120 billed yearly”; “Unlimited team members” |
| google | T1 | [Google people-first content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) | “While E-E-A-T itself isn't a specific ranking factor” |
| roundup | T4 | [Ahrefs AI statistics roundup](https://ahrefs.com/blog/ai-seo-statistics/) | “AI SEO Statistics” |
| links | T2 | [Ahrefs linkable assets](https://ahrefs.com/blog/linkable-assets/) | “four of the five most linked-to pages on our blog are studies.” |
| backlinko | T2 | [Backlinko search results analysis](https://backlinko.com/search-engine-ranking) | “the #1 results has an average of 3.8x more backlinks than the results rankings #2-#10.” |
| ramp | T2 | [Ramp Nowcast](https://ramp.com/data/the-ramp-business-spend-nowcast) | “we introduced our new flagship dataset: Nowcast, a pulse on American enterprise.” |
| radar | T2 | [Cloudflare Radar 2025](https://radar.cloudflare.com/year-in-review/2025?trk=public_post_comment-text) | “Throughout 2025, peak attack sizes have grown significantly across both metrics, up approximately 10x from a bytes perspective” |
| wistia | T2 | [Wistia’s 2024 report description](https://wistia.com/blog/prerecorded-webinar-content-analysis) | “we surveyed over 2,000 professionals”; “dug through more than 90 million uploaded videos.” |
| hubspot | T2 | [HubSpot’s current report page](https://blog.hubspot.com/marketing/state-of-video-marketing-new-data) | “State of Video in 2026: Video Marketing Statistics & Insights from Wistia” |
| wynter | T2 | [Wynter’s 2024 research](https://wynter.com/post/how-b2b-saas-marketing-leaders-buy-2024) | “we surveyed 100 B2B SaaS marketing executives from companies with 200+ employees” |
