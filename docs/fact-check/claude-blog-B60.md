# Claude Blog fact-check · Batch 60

Checked against local MDX at `b2b4cae` on 2026-12-21. The four assigned MDX files matched the baseline before editing. Line numbers refer to that baseline. Scores describe support from the opened source.

28 claim groups. Verified (V) 1 · Paraphrase (P) 13 · Weak (W) 0 · Not found or mismatched (N) 0 · Rejected source (R) 0 · Unverified (U) 14.

## ai-marketing/prompt-engineering-marketers

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 11,16,17,29,105,151 | 340% ROI, 30–50% quality, 76% error reduction | U | N/A | - | No matched study with task, comparator and result. Removed numbers from body, project and quiz. |
| 24,26 | Market valuation, 33% annual growth, 78% failures, 62% no training | U | N/A | - | No matching underlying evidence. Removed broad claims. |
| 42,43 | Duolingo GPT-4, 40% production and 51% daily users to 40M | P | 0.8 | oa | Vendor confirms the two features. No support for attributed growth or production numbers. |
| 93,95 | Chain-of-thought reduces errors | P | 0.8 | reason | OpenAI recommends direct prompts for reasoning models. Now asks for concise support and assumptions without a chain of thought. |
| 105 | Examples can illustrate patterns | P | 0.8 | prompt | Linked vendor guidance and recommend evaluating on the same briefs. |
| 130,132 | Bloomreach and Verizon case figures | U | N/A | - | Removed unsupported outcomes and causal attributions. |
| 164,165 | SisterLove 24 days in a year and organic number one results | P | 0.8 | zap | Primary account states more than 24 days in nine months. Its outcome reflects the overall automation workflow. |

## analytics/attribution

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 21,25,26,27,28,29 | Market size, 57/22/74/44/29% and 2.3x likelihood | U | N/A | - | No primary surveys or valuation data established for the stated populations. Replaced with documentation and method. |
| 53,54,55 | First-click credits skipped YouTube impression | P | 0.8 | google | Model needs eligible clicks or separately defined views. Earliest stated click is search if recorded. GA4 does not currently offer first click in its attribution reports. |
| 95 | gorjana 10x spend and 2x ROAS | V | 1.0 | gor | Replacement vendor case reports both across 20 paid channels after adoption. No isolated causal effect. |
| 127,129,131,134 | 530 vs 300 implies 230 duplicated orders, 10–50 impressions per click and always-inflated platforms | U | N/A | - | Sum and discrepancy calculate correctly. Deduplicated overlap requires aligned event definitions and matching rows. Removed other claims. |
| 144,147,148 | SimplePractice 30% CAC, 5–10% conversions and 10–20% spend | P | 0.8 | simpl | Replacement vendor case, counts only paid social and performance for CAC, removed unverified exact spend baseline and window. |
| 170,172,174 | 15–30% CAC, 40% ROI, 27% performance and $270K incremental value | U | N/A | - | Removed benchmarks and difference between spend and value. Kept reconciliation exercise with 35/40 = 87.5%. |
| 193,195,196 | Fixed lookback and quarter, 64% online research | U | N/A | - | Document windows and missing offline signals instead. |

## analytics/cohort-analysis

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 15,17,18,22,24 | Worked denominators and incomplete second week | P | 0.8 | amp | Arithmetic checks out. 34/100 and 10/40; reporting should exclude immature observations. |
| 31,52,145,149,177,181,205,209 | Flat tail proves PMF or onboarding causality and blanket timing rules | U | N/A | - | Replaced with scope, cohort comparison and conditional interpretation. |
| 56,58,62,63,64,65,203 | Retention, NRR split, sector and repeat-purchase benchmarks | U | N/A | - | Removed figures lacking matched primary denominators. |
| 108,109 | Calm reminder users almost 3x retention | P | 0.8 | calm | Vendor explicitly acknowledges selection risk in initial cohort comparison. Removed claim of causal validation from adopter comparison. |
| 154,156 | Spotify 25% and Netflix 18% | U | N/A | - | No direct comparable data. Replaced with hypothetical acquisition-group analysis. |
| 168,170 | GA4 calculations and device identifier | P | 0.8 | ga | Device data applies in Cohort exploration. User-ID is excluded for this report. |
| 191,193,195 | Duolingo Day-7 +14% | P | 0.8 | duo | Corrected name to Streak Wager and scoped to learners offered the feature. Removed unsupported date and signup qualifier. |

## brand-strategy/how-brands-grow

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 15,16,40,54,59 | Penetration and Double Jeopardy | P | 0.8 | bass | Institute describes B2B pattern with many more buyers who are slightly more loyal. Use category-specific buyer universe. |
| 19,37,234 | 82% penetration and 2% loyalty from IPA | U | N/A | - | No matching analysis and denominator established. Removed and kept core framework. |
| 38,162,168 | Top 4% Coke buyers and 25% volume, remaining 75% light buyers | U | N/A | - | Cited institute article does not show claimed distribution. Replaced with hypothetical 50 units per group. |
| 41,42,45 | Unidentified multinational, quote and theoretical proportions | U | N/A | - | Removed attribution and broad thresholds. |
| 95,97,100,192 | Tropicana 20% and $30M loss within two months | P | 0.8 | tro | Paper documents year-over-year 20% and reversal by end of February. Removed ambiguous loss figure. |
| 103,105,152,171,176,196,219,233 | Fixed superiority of distinctiveness, rankings, reach benchmarks and global brand behavior | U | N/A | - | Recast as category-based observations and testable decisions. |
| 174 | Replacement B2B physical availability research | P | 0.8 | avail | Primary authors discuss availability choices across channels. |

## Evidence

Fetched 2026-12-21. T1 denotes official guidance or a primary disclosure. T2 denotes original reporting by a case participant or study authors. T3 denotes secondary reporting and T4 denotes a rejected commercial roundup. Ellipses separate excerpts.

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| oa | T1 | [openai.com](https://openai.com/index/duolingo/) | “GPT‑4 to advance the product with two new features: Role Play … Explain my Answer” |
| reason | T1 | [developers.openai.com](https://developers.openai.com/api/docs/guides/reasoning-best-practices) | “Keep prompts clear and direct … Avoid chain-of-thought prompts” |
| prompt | T1 | [developers.openai.com](https://developers.openai.com/api/docs/guides/prompt-engineering) | “including a handful of input/output examples in the prompt” |
| zap | T2 | [zapier.com](https://zapier.com/customer-stories/sisterlove) | “saved more than 24 business days of work in nine months and created content that's ranked number one” |
| google | T1 | [support.google.com](https://support.google.com/analytics/answer/10596866) | “The first click, linear, time decay, and position-based attribution models are no longer available as of November 2023.” |
| gor | T2 | [www.rockerbox.com](https://www.rockerbox.com/customers/gorjana-boosts-confidence-in-spending-and-scalability-with-rockerbox) | “increased their ad spend by 10x since joining Rockerbox while also 2x-ing their ROAS across 20 paid channels.” |
| simpl | T2 | [www.rockerbox.com](https://www.rockerbox.com/customers/case-study-how-simplepractice-improved-efficiency-with-rockerbox-mmm) | “30% reduction in CAC for social media and performance sub-channel … increasing total spend by 10–20% … 5–10% lift in overall conversions” |
| amp | T1 | [amplitude.com](https://amplitude.com/docs/analytics/charts/retention-analysis/retention-analysis-calculation) | “How the Retention Analysis chart calculates retention” |
| calm | T2 | [amplitude.com](https://amplitude.com/case-studies/calm) | “almost 3x increase in retention for users who set Daily Reminders … they couldn’t know whether this was a causal relationship.” |
| ga | T1 | [support.google.com](https://support.google.com/analytics/answer/9670133) | “Cohorts are based on the user's device data only. User-ID is not considered when creating a cohort.” |
| duo | T1 | [blog.duolingo.com](https://blog.duolingo.com/how-streaks-keep-duolingo-learners-committed-to-their-language-goals/) | “Learners who were offered the Streak Wager came back to the app more frequently … Day-7 retention showing the greatest improvement at +14%.” |
| bass | T2 | [marketingscience.info](https://marketingscience.info/news-and-insights/the-double-jeopardy-law-in-b2b-shows-the-way-to-grow) | “A firm with more market share will have many more buyers who are slightly more loyal.” |
| tro | T2 | [www.sciencedirect.com](https://www.sciencedirect.com/science/article/abs/pii/S0969698910000792) | “Sales of the Tropicana Pure Premium line plummeted 20% between the end of December and February from the same period a year ago.” |
| avail | T2 | [marketingscience.info](https://marketingscience.info/news-and-insights/easy-to-find-being-where-b2b-buying-happens) | “channel types such as internal sales staff, third-party distributors, or trade shows” |
