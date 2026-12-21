# Claude Blog fact-check · Batch 58

Checked against local MDX at `b2b4cae` on 2026-12-21. The four assigned MDX files matched the baseline before editing. Line numbers refer to that baseline. Scores describe support from the opened source.

34 claim groups. Verified (V) 4 · Paraphrase (P) 12 · Weak (W) 0 · Not found or mismatched (N) 0 · Rejected source (R) 4 · Unverified (U) 14.

## brand-strategy/brand-equity

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,35,36,37,38 | Apple $1.3T and +28%, NVIDIA +152%, Amazon +50%, top 100 +29% | V | 1.0 | kantar | Kept 2025 estimates and attribution. Dropped implied purchasing motives and comparisons with investment asset classes. |
| 18,39,40,43 | Sector changes, geographic shares and ChatGPT debut | P | 0.8 | kantar | Geographic shares apply to total value of the ranked 100. Kept verified rank and shares. No causal inference about investments. |
| 16,17,50,55,58,59,69,70,104,120,214 | Royalty relief, fixed ranges and BSI cutoffs, BrandZ applications | P | 0.8 | bf | Brand Finance selects the rate from comparable deals and interpolates with its score. No universal 75 and 40 thresholds. Kept after-tax discounting and revised practice exercises. |
| 114,115,116,117,118 | Fixed weights and standard familiarity definition | U | N/A | - | Weights sum to 100% and serve as a hypothetical exercise. Removed claim that the weights represent the standard. |
| 128,130,133,178,184 | Apple repurchase, ecosystem causality, NVIDIA thesis, Amul valuation | U | N/A | - | Replaced valuation causal claims and unsupported customer measures. |
| 138,140,205,215 | Delta disruption and reputation effects | P | 0.8 | delta | Approximately 7,000 cancellations. $380M estimated revenue impact plus $170M non-fuel expense is $550M in separately estimated items. Removed inferred survey and recovery results. |
| 156,168 | Southwest NPS and recovery period | U | N/A | - | Original Vendasta URL inaccessible. Used separately verifiable operational facts. |
| 156 | Replacement Southwest 16,900 flight cancellations | V | 1.0 | dot | Official account covers the 2022 holiday disruption. |
| 19,152,181,196,206 | Fixed decay/recovery and discounting causality | U | N/A | - | Reframed as hypotheses and measurements. Removed timeline from project. |

## content/original-research-content

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 7 | 56% see web flooded with AI content | U | N/A | - | Report opened but exact construct unverified. Removed. |
| 9,17,117 | 8x links, 25% ranking lift, 100,000 backlinks, Semrush top linked in 90 days | U | N/A | - | No matched primary evidence for comparable outcomes. Removed. |
| 20,126 | 67.3% uses digital PR and 74% believes links affect AI search | P | 0.8 | rep | The original report instead highlights 34% naming digital PR as best. 74% is respondent opinion. Removed both claims from body. |
| 31,33,37 | Orbit started 2014, 25K backlinks, 4,200 domains and 15-domain counterexample | P | 0.8 | orbit | Timeline supported. Removed outcome and counterfactual counts. |
| 58,59 | 58.5% US and 59.7% EU no-click searches | V | 1.0 | spark | Primary study. Kept panel scope and search denominator. |
| 67,73 | Hard sample limits and universal margin of error | U | N/A | - | Use a design appropriate to the population and precision. Fixed copied minimum in quiz and project. |
| 79,81,84,87,98,102,124 | Tool costs, efficiency, post reach and gating assertions | U | N/A | - | Removed unverified benchmarks and recommendations recast as choices and test procedures. |

## cro/mobile-cro

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 4,9,13,36,37,207 | Global 79% landing page traffic and 2.3% vs 2.8% vs 3.1% | R | 0.0 | ltb | Removed roundup-based benchmarks. Documented a bounded platform sample. |
| 33 | Replacement Unbounce 83% mobile visits and 8% aggregate difference | V | 1.0 | unb | Sample is Unbounce landing pages, not the entire web. Relative aggregate difference. |
| 14,38,208 | 53% abandonment past three seconds | U | N/A | - | No matching primary study confirmed for the universal contemporary claim. Removed. |
| 35 | Mobile commerce projection $2.12T by 2030 | R | 0.0 | crop | No comparable primary market series established. Removed. |
| 39,40,72,197,200 | 30–45% lift, 52% wallet use, guaranteed checkout lift, 85–86% abandonment | R | 0.0 | nch | Wallet usage roundup cannot establish merchant conversion. Removed broad claims and made wallet adoption testable. |
| 54,57,61 | LCP threshold or universal savings | P | 0.8 | lcp | Target is 2.5 seconds or less at p75 on each device group. Removed CDN and image-processing time guarantees. |
| 78,210 | 44 by 44 CSS pixels for all targets | P | 0.8 | w3a | Level AAA enhanced criterion has exceptions. Level AA scoped separately. |
| 78 | Replacement 24 by 24 AA criterion with exceptions | P | 0.8 | w3m | Linked minimum-size criterion and spacing exception. |
| 134,138,139 | Walmart 98% mobile orders and 20% all-device lift in 2023 | R | 0.0 | fibr | Secondary roundup states figures. Replaced with the 2013 redesign announcement (nurun58), which establishes the launch only. |
| 145,147,148,150 | Vodafone 31% LCP and 8% sales with zero paid marketing | P | 0.8 | vod | 2021 landing-page A/B test used paid traffic. Kept the two metrics and corrected date and scope. |
| 153,166 | Broomberg popup case and Search Console path | U | N/A | - | Replaced unsourced case and corrected report name. |

## cro/multivariate-vs-ab

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 7,37 | $5.07B and $1.6B market sizes | U | N/A | - | No usable market definitions or primary figures established. Removed. |
| 13,97 | 67.6% A/B, under 1% MVT and 9% businesses have enough traffic | P | 0.8 | convert | 2026 vendor report from 2025 experiments on its platform. The 9% applies to experiments reaching 100K visitors. Kept scoped shares and removed eligibility inference. |
| 27,154 | Netflix 14% and classification as MVT | P | 0.8 | net | Primary account describes variant comparisons and defines take rate as qualified plays per impression. Removed unconfirmed exact comparison and contradictory MVT label. |
| 57,59 | comScore 69%, 30.5%, 14.8%, MVT, 2015 | P | 0.8 | opt | Vendor describes A/B/n and 69% better on lead conversion than original. Removed other results and date. |
| 44,45,200 | Stop at significance and declare a winner | U | N/A | - | Fix early stopping advice. Pre-specify decision rule and allow inconclusive results. |
| 76,87,88,101,102,104,119,121,124,167,180,197 | Cell math, hard traffic floors and max combination count | U | N/A | - | Eight and 16 cells are correct for 2³ and 2⁴. Removed universal traffic thresholds and caps. Replaced with explicit total sample math and corrected project arithmetic. |
| 206 | 30–50% higher revenue growth | U | N/A | - | HBR excerpt did not support the number. Removed figure and resource note. |

## Evidence

Fetched 2026-12-21. T1 denotes official guidance or a primary disclosure. T2 denotes original reporting by a case participant or study authors. T3 denotes secondary reporting and T4 denotes a rejected commercial roundup. Ellipses separate excerpts.

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| kantar | T2 | [www.kantar.com](https://www.kantar.com/inspiration/brands/kantar-brandz-2025-ranking-reveals-the-worlds-most-valuable-brands) | “Apple … 1,299,655 … 28% … Amazon … 866,118 … 50% … NVIDIA … 509,442 … 152% … $10.7tn; +29%” |
| bf | T1 | [brandfinance.com](https://brandfinance.com/insights/methodology-brands-annual-rankings) | “The brand strength score is applied to the royalty rate range … forecast royalties are discounted post-tax” |
| delta | T1 | [www.sec.gov](https://www.sec.gov/Archives/edgar/data/27904/000168316824005369/delta_8k.htm) | “approximately 7,000 flight cancellations over five days … direct revenue impact of the incident is estimated to be $380 million … estimated at $170 million” |
| dot | T1 | [www.transportation.gov](https://www.transportation.gov/briefing-room/dot-penalizes-southwest-airlines-140-million-2022-holiday-meltdown) | “cancelled 16,900 flights and stranded over two million passengers over the 2022 Christmas holiday” |
| rep | T2 | [www.reporteroutreach.com](https://www.reporteroutreach.com/blog/state-of-link-building) | “34% rate digital PR their best method, and 74% say backlinks affect AI search.” |
| orbit | T2 | [www.orbitmedia.com](https://www.orbitmedia.com/blog/blogging-statistics/) | “we’ve seen this every year since the inception of this research in 2014” |
| spark | T2 | [sparktoro.com](https://sparktoro.com/blog/2024-zero-click-search-study-for-every-1000-us-google-searches-only-374-clicks-go-to-the-open-web-in-the-eu-its-360/) | “59.7% of European Union Google searches and 58.5% of American Google searches resulted in zero clicks.” |
| ltb | T4 | [marketingltb.com](https://marketingltb.com/blog/statistics/conversion-rate-optimization-cro-statistics/) | “Conversion Rate Optimization (CRO) Statistics 2026: 96+ Stats & Insights” |
| unb | T2 | [unbounce.com](https://unbounce.com/conversion-benchmark-report/) | “Within our sample data, 83% of the visits we analyzed happened on mobile devices. … desktop converts 8% better than mobile” |
| crop | T4 | [cropink.com](https://cropink.com/conversion-rate-optimization-statistics) | “97+ Conversion Rate Optimization Statistics” |
| nch | T4 | [nchstats.com](https://nchstats.com/apple-pay-vs-google-pay/) | “Apple Pay vs Google Pay in the US 2025 - Usage Statistics and Market Share” |
| lcp | T1 | [web.dev](https://web.dev/articles/lcp) | “Largest Contentful Paint of 2.5 seconds or less … 75th percentile of page loads, segmented across mobile and desktop devices” |
| w3a | T1 | [www.w3.org](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html) | “Target Size (Enhanced) (Level AAA) … at least 44 by 44 CSS pixels except when” |
| w3m | T1 | [www.w3.org](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) | “Target Size (Minimum) (Level AA) … at least 24 by 24 CSS pixels, except when” |
| fibr | T4 | [fibr.ai](https://fibr.ai/conversion-rate-optimization/cro-case-studies) | “a 20 percent conversion increase and a 98 percent increase in mobile orders” |
| vod | T2 | [web.dev](https://web.dev/case-studies/vodafone) | “Published: March 17, 2021 … 31% improvement in LCP led to 8% more sales” |
| convert | T2 | [www.convert.com](https://www.convert.com/blog/a-b-testing/ab-testing-stats/) | “A/B tests account for 67.6% of all experiments … Multivariate testing sits below 1%.” |
| net | T1 | [netflixtechblog.com](https://netflixtechblog.com/selecting-the-best-artwork-for-videos-through-a-b-testing-f6155c4595f6?trk=public_post_comment-text) | “dividing number of plays (barring very short plays) by the number of impressions on the device” |
| opt | T2 | [www.optimizely.com](https://www.optimizely.com/optimization-glossary/conversion-rate) | “Through this A/B/n test … testimonials and logos performed 69% better than their original page” |
| nurun58 | T2 | [Nurun announcement published by Internet Retailer](https://www.digitalcommerce360.com/2013/11/12/nurun-launches-transactional-platform-walmart-canada/) | “Nov 12, 2013” … “A newly responsive Walmart.ca enables consumers to browse and shop” |
