# Claude Blog fact-check · Batch 18

Checked local MDX against `b2b4cae` on 2026-12-21. The target lessons had no local edits when opened. Line numbers describe the pre-edit text.

26 claim groups. Verified (V) 5 · Paraphrase (P) 12 · Weak (W) 0 · Not found or mismatched (N) 1 · Rejected source (R) 1 · Unverified (U) 7.

## psychology/maslow-marketing

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 13,15,114 | Five needs and a fixed order, later overturned | P | 0.8 | maslow | Maslow’s 1943 paper offers a theory and expressly allows exceptions. |
| 15,116 | Tay and Diener: 60,865 across 123 countries | V | 1.0 | tay | Kept scope as the number asked the relevant items. Explained observed associations with well-being rather than a direct experimental test of purchasing order. |
| 43,44,46,47,48,49,50 | 1M members in 25 countries, 2× rides, 30% more spending and company turnaround | U | N/A | - | No matched membership, purchase or ride survey. Replaced with documented membership features. |
| 57,77 | Dove campaign 20 years old in 2024, sales doubled and video exceeded 163M views | P | 0.8 | dove | Kept anniversary and campaign theme. No attribution study, time series, or comparable view tally. |
| 58 | Patagonia transferred ownership to a climate trust, grew revenue to $1.5B+ | P | 0.8 | patagonia | Voting and nonvoting shares transferred to different entities. No verified comparative revenue figure. |
| 59,60,61 | Ring nearly all safety copy, Airbnb positioning and DoorDash/Liquid Death motives | U | N/A | - | No systematic ad analysis. Replaced with a hypothetical safety message. |
| 66,68,69,70,71 | Dollar Shave Club spent $4,500; founder reports 12,000 orders within 48 hours and shutdown; $1B acquisition | P | 0.8 | shave | Firsthand interview verifies production cost, reported orders and site outage. Removed acquisition figure from the launch example to keep its scope. |
| 55,81,82,84,89,97,98 | Brands must choose one tier, fixed best channel per tier, new buyers on lower tiers and FTC targeted the pattern | U | N/A | - | No controlled comparative results or matching enforcement examples. Reframed as research and testing decisions. |

## tools/headless-cms-selection

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 13,21,25,105 | API separates content from frontend | P | 0.8 | wp | Kept architecture description and checked distinct frontend responsibilities. |
| 15,61,63,65 | Market consolidated to three brands and products have deepest/safest/best features | R | 0.0 | comparison | Competitor-authored list cannot establish market shares or a universal winner. Replaced with vendor plan and product descriptions. |
| 16,98,108 | Typical 0.25–0.5 FTE or $50K–$100K each year | U | N/A | - | No cohort, operating baseline or labor cost analysis. Removed the benchmark. |
| 35,36,37,38,39 | Morning Brew six engineers/13 brands; 3× developer speed and launch under one week | P | 0.8 | brew | Kept six engineers, thirteen brands, and shared content. Source does not establish the two launch velocity figures or the case year. |
| 54,55,56,57 | Intercom 13× deployments from 20–30 minutes to 90 seconds and 5× time to market | P | 0.8 | intercom | Vendor card reports 13× and 5×. Body says approximately 20 minutes to about 90 seconds (20 ÷ 1.5 ≈ 13.3). Kept two weeks to about two days as a separate observation. |
| 61 | $300 Contentful Team plan | N | 0.0 | lite | Current pricing page calls it Lite. Corrected the name and linked first-party pricing. |
| 63,65,67 | Sanity pricing and collaboration, Strapi operation, WordPress theme/plugin continuity | P | 0.8 | strapi | See also sanity and cloud. SaaS plans and self-hosted responsibilities depend on product and tier. Replaced absolutes with specific plan differences and compatibility checks. |

## affiliate-marketing/affiliate-cookie-tracking-technical

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 13,15 | Cookie includes affiliate ID and timestamp; fixed common 30-day default since 1990s | P | 0.8 | ico | Storage and retrieval supported. Field shape and attribution windows belong to implementations. Removed historical and prevalence assertions. |
| 21 | WebKit default third-party cookie blocking | V | 1.0 | webkit | Kept scoped browser behavior. |
| 23 | Chrome retained cookie choice in April 2025 and did not launch the separate prompt | V | 1.0 | chrome | Kept dated decision. |
| 25,79 | Meaningful or half of referred sales lost | U | N/A | - | No denominator or tested setup. Reframed as a diagnosis of mismatches. |
| 29,31,33,40,52 | Postback reports orders without requiring the browser pixel and can still lose the initial ID | P | 0.8 | ico | ICO describes storage, access and web signals. Kept existing model conditional on permitted identifier collection. The originally cited ICO guide could not be fetched; cited the opened impact assessment. |
| 56,58,69 | Pixels always tiny images, generally easier than postbacks, fallback norm, five-minute test catches months of problems | P | 0.8 | ico | Defined pixels by communication instead of size or image-only implementation. Removed prevalence and QA timing claims. |

## affiliate-marketing/influencer-vs-affiliate

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 17,18,19,20,44,51 | Fee pays for delivery, commissions for agreed results, hybrid combines those incentives | P | 0.8 | impact | Consistent with survey categories and compensation discussion. Kept contract-dependent definitions. |
| 36,38 | Impact.com 2025 creator survey n=421, 38% novice commission, 31% flat fee and 29% hybrid in the experienced group | V | 1.0 | impact | Opened the source using its page 28 URL. Rates apply within surveyed experience groups, 421 is the overall sample. |
| 58,60,62,66,67,68,70,72,74,76 | 50 at $80 and five returns yield 45 eligible orders; comparison and sensitivities | U | N/A | - | Arithmetic is hypothetical rather than a sourced outcome. Verified 45×80=$3,600, $360 and $380; at 50 eligible all $400; at 60 eligible $480/$440/$400; at 40 eligible $320/$360/$400. |
| 82 | Before/after sales comparison provides incremental credit | U | N/A | - | Clarified that a similar period gives context and a control group can help estimate incremental demand. |
| 84,86 | FTC advises a clear disclosure instead of only “affiliate link” | V | 1.0 | ftc | Kept a sample disclosing both sponsor payment and commissions near the recommendation. |

## Evidence

Opened 2026-12-21. Vendor comparisons and dated price lists do not establish market share or future availability.

| ID | Tier | Opened source | Short passage |
| --- | --- | --- | --- |
| maslow | T2 | [Maslow 1943](https://psychclassics.yorku.ca/Maslow/motivation.htm) | “it is not nearly as rigid as we may have implied.” |
| tay | T2 | [Tay and Diener](https://www.apa.org/pubs/journals/releases/psp-101-2-354.pdf?source=post_page---------------------------#page=3) | “Altogether, 60,865 individuals were asked the relevant survey items” |
| hog | T1 | [Harley Owners Group](https://www.harley-davidson.com/us/en/content/hog.html) | “H.O.G. Chapters”; “H.O.G. Rallies” |
| dove | T1 | [Dove campaign anniversary](https://www.dove.com/dach/stories/campaigns/20-jahre-keep-beauty-real.html) | “2024 feierten wir das 20-jährige Jubiläum” |
| patagonia | T1 | [Patagonia ownership](https://www.patagonia.com/ownership/) | “100% of the company’s voting stock transfers to the Patagonia Purpose Trust” |
| shave | T2 | [Michael Dubin interview](https://www.inc.com/magazine/201707/lindsay-blakely/how-i-did-it-michael-dubin-dollar-shave-club.html) | “within 48 hours, we received 12,000 orders.” |
| wp | T1 | [WP Engine platform docs](https://wpengine.com/support/headless/) | “WordPress functions primarily as the backend for content management and provides data through its API.” |
| comparison | T4 | [Sanity vendor list](https://www.sanity.io/top-5-headless-cms-platforms-2026) | “Top 5 Headless CMS Platforms” |
| brew | T2 | [Sanity Morning Brew case](https://www.sanity.io/customers/morning-brew) | “Morning Brew runs 13 brands, multiple studios, and coordinated ad/editorial workflows, all powered by six engineers” |
| intercom | T2 | [Contentful Intercom case](https://www.contentful.com/case-studies/intercom/) | “from 20 minutes to about 90 seconds. The average page build time shrank from about two weeks to closer to two days.” |
| lite | T1 | [Contentful pricing](https://www.contentful.com/pricing/) | “Lite”; “$300 / month” |
| strapi | T1 | [Strapi docs](https://docs.strapi.io/cms/intro) | “Strapi 5 is an open-source headless CMS” |
| ico | T1 | [ICO April 2026 impact assessment](https://ico.org.uk/media2/q2vfsrak/guidance-on-the-use-of-storage-and-access-technologies-impact-assessment.pdf) | “Their purpose is to create a communication between the user’s client and a server.” |
| webkit | T1 | [WebKit tracking prevention](https://webkit.org/tracking-prevention/) | “ITP by default blocks all third-party cookies.” |
| chrome | T1 | [Google’s April 2025 announcement](https://privacysandbox.google.com/blog/privacy-sandbox-next-steps) | “will not be rolling out a new standalone prompt for third-party cookies.” |
| impact | T2 | [Impact.com survey](https://impact.com/downloads/research-reports/state-of-affiliate-marketing-report-1125.pdf#page=28) | “with pure commissions (38%) as the top choice”; “favoring flat fees (31%) and hybrid models (29%)” |
| ftc | T1 | [FTC Endorsement Guides FAQ](https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking) | “You should disclose your relationship to the retailer clearly and conspicuously on your site” |
| sanity | T1 | [Sanity plans](https://www.sanity.io/pricing) | “Up to 20 user seats” … “API requests (per month)” |
| cloud | T1 | [Strapi Cloud](https://strapi.io/pricing-cloud) | “Find the hosting plan that works for you” … “per project / month” |
