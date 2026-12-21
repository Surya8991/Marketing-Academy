# Claude Blog fact-check · Batch 59

Checked against local MDX at `b2b4cae` on 2026-12-21. The four assigned MDX files matched the baseline before editing. Line numbers refer to that baseline. Scores describe support from the opened source.

32 claim groups. Verified (V) 4 · Paraphrase (P) 12 · Weak (W) 2 · Not found or mismatched (N) 0 · Rejected source (R) 4 · Unverified (U) 10.

## seo/search-intent

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 19,34,73,264 | Search-intent proportions | P | 0.8 | spark | Kept just over half informational and 0.69% transactional, scoped to US device panel and its query cutoff. Removed global and revenue inferences. |
| 45,48 | Zapier traffic 235K and growth from 1.19M to 9M | W | 0.4 | zap | Ahrefs shows public integration pages and examples. It does not substantiate those counts or period. Kept only observable page pattern. |
| 145 | Backlinko climbed to a featured snippet without new links | U | N/A | - | Guide supports analyzing results. Removed combined ranking, timeline and backlink claim. |
| 154,157,165 | Airbnb 100M annual visits, 2–3x conversion and largest channel | R | 0.0 | air | Agency recap did not establish company attribution counts and conversion cohorts. Kept format example. |
| 203 | 88% and other intent shares, 7,800 queries | P | 0.8 | sem | Semrush reports 88.1%, 8.69%, 1.76%, 1.43% following an analysis of over 10M keywords. Clarified denominator is observed triggering keywords. |
| 203,205,208 | 57.3%, 18.4B, up to 61% click loss and safest buyer-stage targeting | U | N/A | - | Removed unsupported results and inference from category shares to trigger probability. |
| 222,225,230,235,236,260 | Ranking penalty from quick return and engagement cutoffs | U | N/A | - | Removed asserted ranking path and specific numbers. Updated diagram, quiz and project references. |

## social/instagram

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,13,27,31,32,33 | 24% overall decline, 0.55% carousels, 17% images | P | 0.8 | social | Socialinsider observed overall 0.50% to 0.48% and reports brand-only format metrics based on likes and comments divided by followers. |
| 14,37,158 | Reels 1.36x reach versus carousels and 2.25x versus images | U | N/A | - | No matched source for the stated multipliers and cohorts. Removed. |
| 15,39,41,42,43,95,98,106,150,153 | Ranking weights, cuts, retention threshold and watermarks | R | 0.0 | ds | Commercial explainer cannot establish exact weight or eligibility rules. Replaced with observed metrics and a supported first-party feature. |
| 17,21,47 | 62.3% researching brands, playback totals and ad-placement shares | R | 0.0 | vid | Promotional compilation supplies no matching primary basis for the lesson's combined claims. Removed counts and format limits. |
| 49,52 | 27% to 11.25% follower growth, 33% increase in Reel volume | P | 0.8 | social | Scoped to 100K–1M brand cohort for follower growth. Kept monthly six to eight Reels in cited sample. |
| 86,140 | Duolingo follower totals and 4.01% engagement | W | 0.4 | brand | Vendor reports engagement but provides no matching controlled comparison or cohort for all causal claims. Replaced with a hypothetical Reel. |
| 80 | Trial Reels can initially reach non-followers | P | 0.8 | meta | First-party 2025 announcement. Treat availability in your account as a prerequisite. |
| 119,144 | Gymshark gains and Notion 3–4x saves | R | 0.0 | gym | Commercial case reproduces Gymshark numbers without data. No primary Notion cohort found. Replaced results with teaching examples. |
| 127,129,133,161 | Story counts and recommendation-reset claims | U | N/A | - | Replaced fixed volume with a testable publishing cadence and purpose. |

## tools/canva-figma

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 13,15,27,29,31,56,62 | Time guarantees, user and revenue counts, market share, AI usage and exact catalogue sizes | U | N/A | - | Removed ambiguous denominators and volatile counts. Use plan documentation for availability. |
| 16,107 | Salesforce +63% design output and −66% cost per design | V | 1.0 | sf | Canva case reports both metrics. Dropped internal team size attribution and unsourced rollout details. |
| 29,68,189 | Figma Buzz launched in 2025 and Canva-only templates | P | 0.8 | buzz | Figma's announcement describes open beta and publishing marketing templates. Corrected exclusivity language. |
| 43,44 | Expedia 8 hours to 20 minutes | V | 1.0 | ex | Case concerns adapting digital signage to Slack reminders and flyers. Not a generic timeframe. |
| 109,141 | Skyscanner rollout and anonymous 400-asset startup case | U | N/A | - | Removed unsupported outcomes and substituted hypothetical template check. |
| 111 | Flagship 50% editing reduction and 520+ hours annually | V | 1.0 | flag | Vendor distinguishes report editing from time on design feedback. |
| 152,154 | HP 98 minutes per capita, 80% of 400 and 500% annual time ROI | P | 0.8 | hp | Kept case attribution and distinguished Dev Mode survey from wider Veneer system. Unverified date removed. |
| 164,166 | Automatic library updates and automatic production match | U | N/A | - | Verify each adopted update and implementation. |
| 172,201,207,209,211 | Current AI access and pricing tables | P | 0.8 | price | Canva publishes region-specific plan comparisons and current tier names. Dropped fixed seat prices and listed vendor plan references. |
| 207,211 | Figma seat model | P | 0.8 | fp | Official pricing distinguishes access by seat type and plan. Avoided mixing annual and monthly prices. |

## tools/martech-stack

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 14,26,224 | Market coverage and growth | P | 0.8 | land | Primary compilers track more than 15,000 products in the 2026 landscape. Removed exact baseline comparison and growth claims from the lesson. |
| 40,50,141,143,144,145,201 | 72%, 65%, 49%, 33%, 61%, 91 services, 36%, 13% | U | N/A | - | The 49% primary Gartner page could not be opened. No usable comparable survey cohorts for other benchmarks. Replaced with instrumentation. |
| 115,119,121 | Verizon visual and ChurnZero 80% AI tools | P | 0.8 | stack | Award organiser documents both entries and attributes ChurnZero figure to the submitter. |
| 135 | Liquidity 50% cost, 70% sender score, 80% visibility | P | 0.8 | liq | Vendor case reports the figures. Replaced unsupported date and scope of costs. |
| 181 | G2 25% CPL decrease, 45% landing conversion, 138 leads | V | 1.0 | g2 | HubSpot's first-party case reports webinar campaign results. No generalized effect or price promise. |
| 150,171,189,225,226,227,228,229,230,231,237,238,239,240 | Six-month abandonment, audit yield, quotes, spending, adoption projections and starter stack cost | U | N/A | - | Removed results without comparable evidence. Table presents capabilities and costs to estimate. |

## Evidence

Fetched 2026-12-21. T1 denotes official guidance or a primary disclosure. T2 denotes original reporting by a case participant or study authors. T3 denotes secondary reporting and T4 denotes a rejected commercial roundup. Ellipses separate excerpts.

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| spark | T2 | [sparktoro.com](https://sparktoro.com/blog/new-research-we-analyzed-332-million-queries-over-21-months-to-uncover-never-before-published-data-on-how-people-use-google/) | “Just over half … are informational in nature … transactional keywords … comprise just 0.69% of all searches” |
| zap | T2 | [ahrefs.com](https://ahrefs.com/blog/zapier-seo-case-study/) | “Most, if not all, of those keywords already have corresponding programmatically generated landing pages.” |
| air | T4 | [www.omnius.so](https://www.omnius.so/blog/airbnb-case-study) | “Airbnb SEO Case Study - Road to $80B with Programmatic SEO” |
| sem | T2 | [www.semrush.com](https://www.semrush.com/blog/ai-overviews-traffic-loss/) | “10M+ keywords, 88.1% … Commercial queries represent only 8.69% … transactional queries 1.76%, and navigational queries 1.43%.” |
| social | T2 | [www.socialinsider.io](https://www.socialinsider.io/social-media-benchmarks/instagram) | “0.48% in 2025, down from 0.50% in 2024, with carousels leading at 0.55% … 100K - 1M followers … 27.00% … 11.25%” |
| ds | T4 | [www.dataslayer.ai](https://www.dataslayer.ai/blog/instagram-algorithm-2025-complete-guide-for-marketers) | “Instagram 2026 algorithm guide” |
| vid | T4 | [vidico.com](https://vidico.com/news/instagram-reels-statistics/) | “30+ Instagram Reels Statistics, Data & Trends (2026)” |
| brand | T3 | [brand24.com](https://brand24.com/blog/duolingo-social-media-strategy/) | “which stands for a 4.01% average engagement rate” |
| meta | T1 | [about.fb.com](https://about.fb.com/news/2025/06/inspiring-creativity-that-brings-people-together/) | “made trial reels available to everyone, which lets you share a reel with non-followers at first” |
| gym | T4 | [www.postlazy.com](https://www.postlazy.com/blog/how-gymshark-scaled-their-social-media-presence-in-2025-a-ca) | “Community engagement rates doubled over 2 years … Repeat purchase rates among community members rose by 30%.” |
| sf | T2 | [www.canva.com](https://www.canva.com/case-studies/salesforce/) | “63% surge in design production … 66% reduction in the cost per design within a year.” |
| buzz | T1 | [www.figma.com](https://www.figma.com/blog/introducing-figma-buzz/) | “designers can copy and paste their designs into Figma Buzz to publish as team templates” |
| ex | T2 | [www.canva.com](https://www.canva.com/case-studies/expedia-group/) | “convert digital signage to Slack reminders and physical flyers … from an eight-hour day to 20 minutes” |
| flag | T2 | [www.canva.com](https://www.canva.com/case-studies/flagship-facility-services/) | “Saved 520+ hours per year on design feedback … Reduced report editing time by 50%” |
| hp | T2 | [www.figma.com](https://www.figma.com/customers/dev-mode-helps-hp/) | “98 minutes per week per person … survey with 400 people using Dev Mode … 80% of respondents say they saw an efficiency gain” |
| price | T1 | [www.canva.com](https://www.canva.com/en_au/pricing/) | “100 Brand Kits, components, approvals, and on-brand AI” |
| fp | T1 | [www.figma.com](https://www.figma.com/pricing/) | “if you add new paid seats to your team during your annual subscription term, Figma charges you a separate monthly subscription” |
| land | T2 | [chiefmartec.com](https://chiefmartec.com/2026/05/2026-marketing-technology-landscape-supergraphic-peak-martech-achieved-maybe/) | “our analysis of what’s happening across 15,000+ martech products” |
| stack | T1 | [chiefmartec.com](https://chiefmartec.com/2024/05/26-magnificently-illustrated-martech-stacks-from-the-2024-stackie-awards-with-the-winners-revealed/) | “ChurnZero went with a fun musical themed hieraracy … They noted that 80% of the products in their stack use AI” |
| liq | T2 | [www.hubspot.com](https://www.hubspot.com/case-studies/liquidity-services) | “Cuts Costs 50% … 80% improved visibility into sales and marketing efforts … 70% increase in email sender scores” |
| g2 | T2 | [www.hubspot.com](https://www.hubspot.com/case-studies/g2) | “increased landing page conversion rate to 45%, generating 138 highly qualified leads … decreasing their cost per lead by 25%” |
| back59 | T3 | [Backlinko’s own page planning example](https://backlinko.com/hub/seo/search-intent) | “I took a look at the top 10 results in Google.” … “were about specific SEO courses.” |
| inst59 | T1 | [Meta recommendations](https://about.fb.com/news/2023/06/how-ai-ranks-content-on-facebook-and-instagram/) | “Our AI systems predict how valuable a piece of content might be to you” |
