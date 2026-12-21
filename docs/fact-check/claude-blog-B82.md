# Claude Blog fact-check · Batch 82

Checked against `b2b4cae` on 2026-12-21. Line references describe the original lessons.

24 claim groups. V 1 · P 12 · W 1 · N 2 · R 1 · U 7.

Shared quiz and project edits are in `scratch/verify527/shared82.json`.

## analytics/dark-social

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,13,15,23,63,65,75,76,77,78,79,80,160 | Dark social and missing referrer equivalence | P | 0.8 | direct | Direct is a missing-source category. The chart allows public or private links and does not assert the visit itself cannot be counted. |
| 34 | Madrigal's 2012 article | P | 0.8 | atl | Added author citation and described the original reporting observation. |
| 42,44,45,48 | SparkToro sources and rates | P | 0.8 | spark | Found the correct experiment URL and kept scope with 1,113 visits in ten days, subgroup figures and participants. |
| 53,55,57 | 300 visits and volunteer survey arithmetic | U | N/A | - | Hypothetical. 300 less 60 is 240 and 12 of 40 is 30% of respondents, not all visits. |
| 100,102,106,109,148 | Dropbox, Glossier, festival and Refine Labs growth estimates | U | N/A | - | No matching primary denominators established and Refine Labs link unavailable. Removed outcomes. |
| 124,126,130,132,136,138 | Tags, redirects and referral codes | P | 0.8 | utm | Tags must survive redirects. Logs and codes identify requests or redemptions, not the onward sharing app. |
| 201,208 | 2025 shortlist and 45% measurement difficulty | P | 0.8 | six | Maintained the shortlist rate with source scope, removed causal channel inference and unsupported 45%. |

## analytics/marketing-kpis-okrs

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 13,19,48,50,78,90 | OKR definition and cadence | P | 0.8 | okr | Separate ongoing indicators from a time-bounded goal. Removed universal cascade and cadence claims. |
| 22 | Full commitments, mean 0.7 for aspirational goals | P | 0.8 | googleokr | Kept the two expectations as distinct practices. |
| 37,38,39,42,43 | CAC, CLV, three-to-one and organic health | U | N/A | - | Defined consistent cost basis and removed universal ratio threshold. |
| 56,57,58,59,60,61,62 | Company, marketing and channel OKR diagram | U | N/A | - | Hypothetical. Made marketing objective directional and moved outcome targets into measured key results. |

## analytics/utm-tagging

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 14,17,75,77,79 | Adoption, accuracy and revenue lift claims | U | N/A | - | No matching comparable primary evidence found. Replaced with a tagging example and case-sensitivity explanation. |
| 15,37,100,176,177,201,207 | Case sensitivity and missing fields | N | 0.0 | utm | Values are case sensitive. Google recommends relevant parameters and notes missing values may appear as (not set). Fixed quiz and FAQ. |
| 40 | Urchin history and universal platform compatibility | U | N/A | - | Removed unrelated history and universal compatibility. |
| 111,117,119,120 | Altior +38% accuracy and 85% visibility | W | 0.4 | alt | Agency case does not supply an interpretable external accuracy comparison. Replaced with link validation. |
| 133,135 | Dynamic tracking values inherited everywhere | P | 0.8 | value | Google documents ValueTrack placeholders and tracking levels. Clarified no universal inheritance or equivalence with Google Ads auto-tagging. |
| 142,144,145,146 | Omnilux 659%, 728%, 671% | P | 0.8 | north | Vendor compared numbers attributed by two models. Campaign was described ahead of the holiday season. Removed claim about UTMs driving the change. |
| 16,171,205 | Internal UTMs start a new GA4 session | N | 0.0 | ga4 | GA4 associates new values with events and can use them in event attribution. The existing session continues. Fixed shared copies. |

## brand-strategy/brand-in-ai-era

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,65,103 | 25%, 44%/31%, 22%/37% and 70% | U | N/A | - | Forecast is not an observed outcome. Removed unverified product-discovery and budget figures and benchmark extrapolation. |
| 11 | 2024 58.5% zero-click search | V | 1.0 | zero | Dated US Google search panel finding. Kept as search context. |
| 23,24,25,28,31,36 | HubSpot decline, update causality and universal ranking predictor | R | 0.0 | ath | Third-party estimates, different baselines and no controlled comparison. Replaced with official guidance and observation method. |
| 14,31,33,36,43,45,47,49,63,65,93,95,97,100 | Training/retrieval, rank and purported citation signals | P | 0.8 | g | Kept Google-specific Search connection and evidence checks, removed claims about universal ranking weights and causal training effects. |
| 65 | GEO content changes | P | 0.8 | geo | Referenced as benchmark work, without applying effect sizes to real-world visibility. |
| 84,86,87,88,89,90 | HubSpot coined term, date and valuation | P | 0.8 | hall | Retained attribution, book and event. Removed coined date and valuation claims. |

## Evidence

Fetched 2026-12-21.

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| atl | T2 | [www.theatlantic.com](https://www.theatlantic.com/technology/archive/2012/10/dark-social-we-have-the-whole-history-of-the-web-wrong/263523/) | “Dark Social: We Have the Whole History of the Web Wrong” |
| direct | T1 | [support.google.com](https://support.google.com/analytics/answer/15258820) | “website traffic that doesn't have a clear referral source” |
| spark | T2 | [sparktoro.com](https://sparktoro.com/blog/new-research-dark-social-falsely-attributes-significant-percentages-of-web-traffic-as-direct/?trk=article-ssr-frontend-pulse_little-text-block) | “1,113 visits over 10 days … 100% of all visits from TikTok, Slack, Discord, Mastodon, and WhatsApp … 75% of visits from Facebook Messenger” |
| six | T2 | [6sense.com](https://6sense.com/science-of-b2b/the-leadbased-approach-has-failed-us-its-time-to-move-on) | “Buyers purchase from this list 95% of the time.” |
| okr | T2 | [www.whatmatters.com](https://www.whatmatters.com/faqs/okr-meaning-definition-example) | “Objectives and Key Results” |
| googleokr | T1 | [www.whatmatters.com](https://www.whatmatters.com/resources/google-okr-playbook) | “Aspirational OKRs have an expected average score of 0.7 … Teams are expected to rearrange their other priorities to ensure an on-schedule 1.0 delivery.” |
| utm | T1 | [support.google.com](https://support.google.com/analytics/answer/10917952) | “Parameter values are case sensitive … Missing UTM parameters will result in (not set) values being present in reporting.” |
| alt | T2 | [altiorco.com](https://altiorco.com/resources/blog/attribution-model-case-study) | “How We Fixed Attribution for a $5M ARR SaaS” |
| value | T1 | [support.google.com](https://support.google.com/google-ads/answer/6305348) | “We suggest using ValueTrack parameters in your tracking template” |
| north | T2 | [www.northbeam.io](https://www.northbeam.io/blog/how-omnilux-drove-a-659-roas-lift-on-pinterest-with-northbeams-clicks-deterministic-views) | “659% lift in ROAS, 728% increase in transactions, and 671% increase in revenue compared to clicks-only attribution.” |
| ga4 | T1 | [support.google.com](https://support.google.com/analytics/answer/11242841?hl=en) | “a new session is not started when Google Analytics encounters a new campaign or traffic source” |
| zero | T2 | [sparktoro.com](https://sparktoro.com/blog/2024-zero-click-search-study-for-every-1000-us-google-searches-only-374-clicks-go-to-the-open-web-in-the-eu-its-360/) | “58.5% of American Google searches resulted in zero clicks” |
| ath | T4 | [athenahq.ai](https://athenahq.ai/blog/hubspot-lost-70-of-its-seo-trafficbut-that-doesnt-mean-its-losing) | “HubSpot Lost 70% of Its SEO Traffic” |
| g | T1 | [developers.google.com](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide?content_language=English) | “our generative AI features on Google Search are rooted in our core Search ranking and quality systems” |
| geo | T2 | [arxiv.org](https://arxiv.org/abs/2311.09735) | “GEO: Generative Engine Optimization” |
| hall | T1 | [ir.hubspot.com](https://ir.hubspot.com/management/brian-halligan) | “Brian coined the term “inbound marketing” and together with Dharmesh Shah built a movement around the concept” |
| growth | T3 | [growthhackers.com](https://growthhackers.com/growth-studies/hubspot/) | “How HubSpot Grew a Billion Dollar B2B Growth Engine” |
