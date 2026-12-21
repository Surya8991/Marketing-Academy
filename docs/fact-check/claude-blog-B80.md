# Claude Blog fact-check · Batch 80

Checked against `b2b4cae` on 2026-12-21. Line references describe the original lessons.

30 claim groups. V 0 · P 12 · W 1 · N 5 · R 2 · U 10.

Shared quiz corrections are in `scratch/verify527/shared80.json`.

## mental-models/goodharts-law

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9 | Short quote attributed to Goodhart in 1975 | U | N/A | - | Removed quote and invented ranking. Cambridge and Oxford extracts pointed to a later restatement but full sources did not open. |
| 24,25,26,27,28 | Quotas, unauthorized accounts and penalties | P | 0.8 | doj | Retained investigation findings and the $3B resolution in 2020. Removed detailed quota, firing and timeline claims. |
| 40,44 | Claims about DoorDash, Uber, Facebook and Google | R | 0.0 | wiki | Unverifiable combination of product changes and causal allegations. Substituted an SEO example. |
| 54,55 | Zillow $421M quarterly, $900M write-down and shutdown | N | 0.0 | zillow | Kept November 2021 wind-down and Q3 inventory write-down at $304M. Removed inferred objective and fabricated net-loss connection. |
| 91,99,101,103 | Guardrail and sales example | U | N/A | - | Explicitly fictional. Arithmetic 200 times 22% is 44, 380 times 11% is 41.8 and 290 times 24% is 69.6. No contract value supplied for revenue comparison. |
| 117 | Apple Mail inflates open rates by 30–40% | P | 0.8 | mpp | Platform confirms preloads, not a universal percentage. Removed percentage. |

## mental-models/opportunity-cost-thinking

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,14,22,24 | Opportunity cost is bigger or systematically discounted | U | N/A | - | Keep the economic definition and compare explicit alternatives. |
| 28 | 2024 McKinsey 30% held by inertia | U | N/A | - | No matching study identified. Removed. |
| 30 | 4x versus 1.5x return and 62% difference | U | N/A | - | Made hypothetical, held spend capacity constant and computed $2.50 difference per dollar. |
| 66 | Ten minutes yields highest ROI | U | N/A | - | Removed ranking. |
| 74,76,78 | Basecamp killed profitable email product in 2019 and grew from focus | N | 0.0 | rise | Highrise is a CRM and closed to new signups in 2018. Existing users continued to have access. |
| 74,76 | Fried's statement about development | P | 0.8 | fried | First-person announcement supports ending feature development and continuing service. No growth effect inferred. |

## paid-ads/first-party-data-activation

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9 | Chrome third-party cookies are gone | N | 0.0 | chrome | Google retained user choice in April 2025. |
| 9,25,77,85,87 | ATT blocks Meta pixels and server tracking restores opt-out data | N | 0.0 | apple | ATT concerns app tracking across companies. Reframed server delivery around the same permission requirements. |
| 14,55,57,63,65,67,79,81,109,123 | CPA, ROI, behavioral, purchase and adoption benchmarks | U | N/A | - | No comparable primary evidence identified. The linked Children's Place case was inaccessible. Removed generalized performance guarantees. |
| 79,82 | Full Harbor sales and CAPI case | R | 0.0 | ignite | Agency explainer does not establish the alleged causal outcomes. |
| 23,35,43 | CSV deprecated, API mandatory and field normalization | N | 0.0 | upload | Official Help documents data-file upload. The April 2026 restriction concerns new Google Ads API integrations. |
| 43 | Data Manager changes | P | 0.8 | api | Kept scoped migration guidance for new integrations. |
| 89,92,95 | Pixel/CAPI dedup based on ID alone and partner automation | P | 0.8 | meta | Added the event-name requirement and testing. Removed blanket partner handling claims. |
| 27,101,105,107 | Enhanced Conversions matching and setup | P | 0.8 | ec | First-party documents support hashed supplemental matching. Removed unsupported setup and reliability claims. |
| 117 | GDPR/CCPA blanket opt-in and universal rejection claims | U | N/A | - | Replaced with purpose-specific permission and opt-out workflow, without asserting a universal legal rule. |

## paid-ads/mmm-vs-mta

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 25,44 | Adoption and generalized 15–20% improvement | U | N/A | - | No comparable cohort, repeated instrument or causal estimate established. Removed. |
| 36,37,39 | Delhaize 60% and budget timing | P | 0.8 | gain | Media lead describes 60% over four years with both methods, and 2022 budget above 2021, not an isolated 2022 effect. |
| 49 | Chrome policy | P | 0.8 | chrome | Kept dated policy account. |
| 60,66,79,175 | Privacy, model inputs and incomplete paths | P | 0.8 | cal | Defined channels and carryover without universal privacy or causal claims. Used experiment calibration guidance. |
| 116,121,123 | Airbnb, average YouTube ROAS and Cassandra gains | U | N/A | - | Replaced unverified results with a labeled impression-to-search scenario. |
| 119 | Nexon model finding | P | 0.8 | nex | Google's campaign case identifies a South Korean FC Online campaign and attributes findings to the model. |
| 197,198,199,200 | BARK timing and subscriptions | W | 0.4 | bark | Opened event discussion does not establish the precise dated result. Removed. |
| 205,206 | Meridian launch and Robyn availability | P | 0.8 | mer | Meridian made generally available January 2025. Removed adoption assertion. |
| 206 | Robyn open-source package | P | 0.8 | robyn | Kept documented availability. |

## Evidence

Fetched 2026-12-21.

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| doj | T1 | [www.justice.gov](https://www.justice.gov/usao-cdca/pr/wells-fargo-agrees-pay-3-billion-resolve-criminal-and-civil-investigations-sales) | “agreed to pay $3 billion … pressuring employees to meet unrealistic sales goals” |
| wiki | T4 | [en.wikipedia.org](https://en.wikipedia.org/wiki/Goodhart%27s_law) | “Goodhart's law” |
| zillow | T1 | [investors.zillowgroup.com](https://investors.zillowgroup.com/news-and-events/news/news-details/2021/Zillow-Group-Reports-Third-Quarter-2021-Financial-Results--Shares-Plan-to-Wind-Down-Zillow-Offers-Operations/default.aspx) | “a write-down of inventory of approximately $304 million within the Homes segment” |
| mpp | T1 | [mailchimp.com](https://mailchimp.com/help/apple-privacy-faq/) | “Apple Mail will preload pixels, even if your contact hasn’t opened the email” |
| rise | T1 | [highrisehq.com](https://highrisehq.com/) | “As of August 20, 2018, we're no longer accepting new signups for Highrise.” |
| fried | T1 | [highrisehq.com](https://highrisehq.com/future-of-highrise/) | “we're making the hard call to end development of Highrise … current customers can continue to use Highrise forever” |
| chrome | T1 | [privacysandbox.google.com](https://privacysandbox.google.com/blog/privacy-sandbox-next-steps) | “maintain our current approach to offering users third-party cookie choice in Chrome” |
| apple | T1 | [support.apple.com](https://support.apple.com/en-gb/102420) | “apps must ask for permission before tracking your activity across other companies’ apps and websites” |
| ignite | T4 | [ignitevisibility.com](https://ignitevisibility.com/facebook-offline-conversions-api-complete-guide/) | “What is Facebook Conversions API & Why Do You Need It?” |
| upload | T1 | [support.google.com](https://support.google.com/google-ads/answer/10589050) | “Create a Customer Match list by uploading a data file” |
| api | T1 | [developers.google.com](https://developers.google.com/ads/blog/posts/2026/03/changes-to-customer-match-support-in?hl=en) | “Starting on April 1, 2026, the Google Ads API will no longer accept new adopters of Customer Match.” |
| meta | T1 | [github.com](https://github.com/meta/facebook-python-business-sdk/blob/main/facebook_business/adobjects/serverside/event.py) | “This is used with event_name to determine if events sent from both server and browser are identical.” |
| ec | T1 | [support.google.com](https://support.google.com/google-ads/answer/9888656) | “The feature uses a secure one-way hashing algorithm called SHA256 on your first party customer data” |
| gain | T2 | [gaintheory.com](https://gaintheory.com/how-proving-effectiveness-is-helping-one-retailer-to-defend-media-budgets/) | “In combination with MMM we have improved effectiveness every year for the past four years – during this period, ROI has increased by 60%.” |
| cal | T1 | [developers.google.com](https://developers.google.com/meridian/docs/advanced-modeling/roi-priors-and-calibration) | “translating them into an MMM prior involves an additional layer of uncertainty” |
| nex | T2 | [business.google.com](https://business.google.com/ca-en/think/measurement/marketing-mix-modelling-growth-engine/) | “FC Online, a popular online football game in South Korea … Google Display Network, out of all the media channels Nexon used, contributed the highest ROI” |
| bark | T2 | [bark.london](https://bark.london/blog/meta-project-robyn-open-source-measurement-event/) | “BARK talks MMM at Meta Open Source Measurement Global Community Connect.” |
| mer | T1 | [blog.google](https://blog.google/products/ads-commerce/meridian-marketing-mix-model-open-to-everyone/) | “Meridian is now available to everyone … Jan 29, 2025” |
| robyn | T1 | [github.com](https://github.com/facebookexperimental/Robyn) | “open sourced Marketing Mix Modeling (MMM) package from Meta Marketing Science” |
| expdb | T3 | [incidentdatabase.ai](https://incidentdatabase.ai/cite/149/) | “allegedly not able to accurately forecast housing prices three to six months in advance” |
| mc | T3 | [www.mckinsey.com](https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights) | “Growth, Marketing & Sales Insights” |
| recast | T3 | [getrecast.com](https://getrecast.com/mmm-examples/) | “Who is talking about using MMM?” |
| wellswiki | T4 | [en.wikipedia.org](https://en.wikipedia.org/wiki/Wells_Fargo_cross-selling_scandal) | “Wells Fargo cross-selling scandal” |
