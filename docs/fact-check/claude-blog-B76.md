# Claude Blog fact-check · Batch 76

Checked against local MDX at `b2b4cae` on 2026-12-21. Line references describe the pre-edit text.

37 claim groups. V 2 · P 12 · W 2 · N 0 · R 3 · U 18.

Scoring follows Batch 02. A dash means no matching primary passage was established. Shared quiz and project fixes are in `scratch/verify527/shared76.json`.

## ai-marketing/ai-search-ranking

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 18,53,55,160,162 | Different ranking mechanisms, authority and citation rules | P | 0.8 | g | Google describes its own systems. Replaced universal ranking claims with its narrower guidance and an observation exercise. |
| 20 | GEO study date and efficacy | P | 0.8 | geo | The benchmark tests source-text methods. Corrected the preprint date and removed the universal citation-rate claim. |
| 23 | Clarity 14.2% versus 2.8%, and prequalification | U | N/A | - | Comparable conversion denominators and causal mechanism unverified. Removed. |
| 35,36,37,38 | 7.9% Sephora, 3.3% Ulta | V | 1.0 | sw | Similarweb opted-in US desktop panel from July through December 2025. Seven-day visits after Sephora was recommended. Corrected the survey denominator and causal wording. |
| 39 | Search Engine Journal report on post-recommendation visits | P | 0.8 | sej | Used the upstream panel study in the lesson. |
| 42,44,48,164 | Overlap, predictiveness and community citation benchmarks | U | N/A | - | The cohorts and measurement definitions are missing or insufficient for generalization. Replaced with a panel method. |
| 97,101,102,104 | 50% mentions, 30% links, four overlap | U | N/A | - | Explicitly hypothetical. Recalculation gives 10/20 mentions, 6/20 citations and 12/20 answers with at least one. |
| 134,136,137,139 | Traffic decline, volatility and growth figures | U | N/A | ppc | Reporting covers launch and estimates. The lesson combines figures without comparable populations or windows. Removed. |
| 135 | HubSpot public volatility and traffic dashboard | P | 0.8 | hub | Current tool page describes landscape metrics and scope. Substituted direct documentation. |
| 150,152,154 | Company restructures and citation or demo lifts | U | N/A | - | Unverified company outcomes. Replaced with an observation exercise. |

## ai-marketing/multimodal-ai

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,13,21,23,59,66,67,85,87,89 | All formats supported and aligned in a single run | U | N/A | - | Reframed around tool-dependent input and output support and an explicitly supervised workflow. |
| 14,31,159,166 | Market baseline, forecasts and 51.8% usage share | W | 0.4 | market | Baseline appears as an estimate. The live forecast has shifted and the segment figure does not establish usage. Removed. |
| 15,17,35,37 | Gartner, usage, ROI, agent adoption and tool-count forecasts | U | N/A | - | Unverified scope or primary attribution. Removed from the lesson. |
| 25 | Veo reference images and sound | P | 0.8 | veo | First-party announcement describes image guidance and native audio. |
| 16,33,41,167 | Lens search volume and shopping proportion | P | 0.8 | lens | Dated to October 2024 and retained nearly 20 billion and 20%. Their product is roughly 4 billion searches, which gives no estimate of brand invisibility. |
| 41 | IKEA camera search, matching and personalization | U | N/A | - | Tool configuration and inventory integration unverified. Removed. |
| 50,52,53,54,112,114 | Coca-Cola automation, spend, revenue and holiday tooling | R | 0.0 | alm | The agency recap does not establish automatic approval or a cost effect. Replaced with the launch announcement. |
| 51,52,112 | Create Real Magic selected assets and submission opportunity | P | 0.8 | coke | Kept the March 2023 launch, archival assets and opportunity to be featured. |
| 123,124,129,131 | Sephora conversion, returns, training and support outcomes | R | 0.0 | cut | The recap describes 11% higher appointment booking for a different product. Replaced the outcomes with a try-on design exercise. |
| 136 | Nike AIR, returns and revenue causality | U | N/A | - | No supporting comparison for the figures or causal attribution. Removed. |
| 93,96,144,146,148,150,153,160,161,162 | Comparative performance, ROI and hallucination claims | U | N/A | - | Converted to test and review steps. |

## analytics/experimentation-platforms

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 11 | Feature flags, holdouts and planned interim decisions | U | N/A | - | Retained as method definitions, with decisions subject to the stated procedure. |
| 13,15 | Unexpected allocation and exposure health checks | P | 0.8 | srm | Statsig checks exposures against expected allocation. The 6,000/4,000 example is hypothetical. |
| 19,21 | Flicker in client-side tests | U | N/A | - | Conditional implementation example. Server delivery can avoid an initial browser swap. |
| 25,27,31,33 | Hypothesis, power, p-value and coverage | U | N/A | - | Hypothetical target and standard sampling definitions, conditional on the procedure and assumptions. |
| 35,37 | 64% familywise probability and 0.0025 threshold | P | 0.8 | bon | Arithmetic yields 1 minus 0.95 to the twentieth power, or 64.15%, and 0.05 divided by 20. |
| 41,43,45 | Peeking, conflicting tests and novelty | U | N/A | - | Kept as conditional design mechanisms and mitigations. |
| 49,55 | Impact and lift examples | U | N/A | - | Removed arbitrary example figures and emphasized recorded uncertainty. |

## brand-strategy/brand-book

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,14,29,30,31,32,33,34,36,192 | Guideline adoption, revenue, recognition and loyalty benchmarks | R | 0.0 | omni | Roundup combines studies and relays secondhand claims. Removed blanket causal and adoption figures. |
| 23,41 | Franchise consistency and Airbnb rebrand scale and attribution | U | N/A | - | No evidence tying consistency or listing scale to a guide. Replaced with a collaborator exercise. |
| 73,74,75 | Uber global brand and 1,000-hour research chronology | U | N/A | - | Original link inaccessible. Retained only better-supported scope and launch timing. |
| 72,77 | Wolff Olins and the 2018 program | P | 0.8 | wolff | The agency describes its global system and September launch. |
| 124,125,126,127 | Carbon release history, 47% and 2,000 hours | W | 0.4 | carbon | Study reports 47% faster, but relative elapsed-time reduction from the supplied medians is about 52%. Kept medians and scope for the eight developers and removed the wider savings claim. |
| 126 | Carbon medians 4.2 hours and 2 hours | V | 1.0 | carbon | Same developers coded from scratch first and used Carbon second. Retained both medians. |
| 159 | Mailchimp's public voice and tone rules | P | 0.8 | mail | Retained the distinction with a teaching exercise. Acquisition and brand attribution removed. |
| 163,166 | Spotify partner guidelines, scale and accessibility checker | P | 0.8 | spotify | Official design guide supports logo downloads and usage rules. Removed reach, universal use, contracts and checker claims. |
| 132,140,172,181,184 | Universal failure and adoption thresholds | U | N/A | - | Removed rankings, length cutoffs and staffing or allocation claims. |

## Evidence

Fetched 2026-12-21. Ellipses separate excerpts.

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| g | T1 | [developers.google.com](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide?content_language=English) | “our generative AI features on Google Search are rooted in our core Search ranking and quality systems” |
| geo | T2 | [arxiv.org](https://arxiv.org/abs/2311.09735) | “Submitted on 16 Nov 2023 … last revised 28 Jun 2024” |
| sw | T2 | [aisearch.similarweb.com](https://aisearch.similarweb.com/blog/after-ai-recommends-your-brand/) | “opted-in panel (US, desktop, July–December 2025) … tracked them for seven days … Sephora … 7.9% … 3.3% (Ulta)” |
| sej | T3 | [www.searchenginejournal.com](https://www.searchenginejournal.com/ai-recommended-brands-saw-2-5x-more-site-visits-similarweb/580241/) | “people are more likely to visit that brand’s site over the following week” |
| ppc | T3 | [ppc.land](https://ppc.land/hubspot-aeo-sensor-goes-live-as-chatgpt-traffic-hits-12-month-low/) | “weekly AI-referred traffic trend estimates modeled from anonymized HubSpot customer data” |
| hub | T1 | [www.hubspot.com](https://www.hubspot.com/ai-search-sensor) | “tracking shifts in citation and mention frequency, trends in AI-referred traffic, and estimated benchmarks by industry” |
| market | T2 | [www.precedenceresearch.com](https://www.precedenceresearch.com/multimodal-ai-market) | “USD 2.51 billion in 2025 … approximately USD 51.76 billion by 2035” |
| veo | T1 | [developers.googleblog.com](https://developers.googleblog.com/en/introducing-veo-3-1-and-new-creative-capabilities-in-the-gemini-api/) | “including using reference images to guide video generation” |
| lens | T1 | [blog.google](https://blog.google/products/ads-commerce/google-lens-ai-overviews-ads-marketers/) | “people use Lens for nearly 20 billion visual searches, and 20 percent of all Lens searches are shopping-related” |
| coke | T1 | [www.coca-colacompany.com](https://www.coca-colacompany.com/media-center/coca-cola-invites-digital-artists-to-create-real-magic-using-new-ai-platform?+Trends+Report=undefined) | “access to dozens of branded elements … artists can download and submit their work for the opportunity to be featured” |
| alm | T4 | [almcorp.com](https://almcorp.com/blog/how-coca-cola-uses-ai-in-marketing-and-product-development/) | “In March 2023, Coca-Cola launched Create Real Magic, a consumer-facing AI platform built using GPT-4 and DALL-E.” |
| cut | T4 | [cut-the-saas.com](https://cut-the-saas.com/ai/beauty-and-the-bot-how-sephora-reimagined-customer-experience-with-ai) | “it drove an 11% higher booking rate” |
| srm | T1 | [docs.statsig.com](https://docs.statsig.com/experiments/monitoring/srm) | “the number of units in each experiment group differs from your configured split by more than randomness explains” |
| bon | T1 | [docs.statsig.com](https://docs.statsig.com/experiments/statistical-methods/methodologies/bonferroni-correction) | “Statsig divides the significance level (α) by the number of comparisons it evaluates” |
| omni | T4 | [www.omnibound.ai](https://www.omnibound.ai/blog/brand-consistency-statistics) | “Organizations still dealing with off-brand content despite guidelines … 81%” |
| wolff | T1 | [bites.wolffolins.com](https://bites.wolffolins.com/wolo/lon7.html) | “we moved towards a universal ‘beyond-simple’ global brand … The brand launched in September 2018” |
| carbon | T2 | [sparkbox.com](https://sparkbox.com/foundry/design_system_roi_impact_of_design_systems_business_value_carbon_design_system) | “We recruited eight Sparkbox developers … The median time for the scratch submissions was 4.2 hours compared to the 2 hour median time for Carbon submissions.” |
| mail | T1 | [styleguide.mailchimp.com](https://styleguide.mailchimp.com/voice-and-tone/) | “Our voice doesn’t change much from day to day, but our tone changes all the time.” |
| spotify | T1 | [developer.spotify.com](https://developer.spotify.com/business/documentation/design) | “Our full logo is the combination of our logo icon and the wordmark.” |
