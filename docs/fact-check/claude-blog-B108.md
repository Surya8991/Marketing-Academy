# Claude Blog fact-check · Batch 108

Checked against baseline `b2b4cae` on 2026-12-21. All four lessons matched the baseline before editing. Lines refer to the original text.

25 claim groups. V 6 · P 7 · W 0 · N 0 · R 1 · U 11.

## copywriting/ux-writing-microcopy

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,11,13,24,27,31,35,37,73,90 | Microcopy guarantees trust, conversions and support improvement or requires two to three words | U | N/A | - | Replaced outcomes and word limit with observable checks and a fitting label. |
| 42,48,50,56 | Validation timing and clearing corrected errors | P | 0.8 | bayval | Checkout research supports waiting for a full value and removing corrected errors. Scoped the diagram to one approach. |
| 48 | GOV.UK timing | P | 0.8 | govval | Wait until users try to progress. Kept the contrast between recommendations. |
| 44,95,108 | Eight-character passwords, two-minute demo and example finance signup | U | N/A | - | Referred to the product’s actual password rule. Other values are illustrative. |
| 100,102 | Duolingo one-lesson streak and 3.3% retention plus 1% daily learners | V | 1.0 | duo | Product experiment, reported relative changes. Removed unneeded year precision from the narrative. |

## copywriting/video-script-writing

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 21,23,25,28,31,34 | Three-second exercise, three hooks and 200 to 80,000 followers in six weeks | U | N/A | - | Preserved the exercise. Removed invented performance and treated separate organic posts as exploratory. |
| 39,41,43,45 | Most short videos are 60–90 seconds and one CTA always wins | U | N/A | - | Ranges are example timings. Choose the action needed for this video. |
| 53 | Percentage watching after 30 seconds | V | 1.0 | yt | YouTube definition matches. |
| 55,57,58,59,60,61,63 | Universal script template and interrupts every 60–90 seconds improve retention | U | N/A | - | Framed as a drafting structure. Check transitions and retention. |
| 67,75,79,80,81 | Ad recipe and narration word counts | U | N/A | - | Changed to a hypothetical 140 words per minute. Arithmetic gives 35, 70 and 140 words before pauses. |
| 87,91,104 | 12-word limit and production method determines retention | U | N/A | - | Replaced with a spoken timing test and concrete production advantages. |

## cro/button-design

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 22,40,55,101,110,123 | Marketer behavior and deterministic placement or size effects | U | N/A | - | Removed generalizations and kept specific decisions and tests. |
| 28,30 | Two 1,000-visitor groups | U | N/A | - | Synthetic arithmetic checked. Click rates 10% and 15%, trial rates 4% and 3.5%. |
| 94 | AA normal 4.5:1 and large 3:1 | V | 1.0 | wcag | Active control text claim matches criterion. Exceptions apply. |
| 103 | AA 24 by 24 CSS pixels | V | 1.0 | min | Criterion 2.5.8 with exceptions including spacing. |
| 104 | AAA 44 by 44 CSS pixels | V | 1.0 | max | Enhanced threshold with scope and exceptions. |
| 134 | HubSpot 202% better, more than 330,000 CTAs over six months | V | 1.0 | hub | September 2025 is the article update. No sample collection date established. |
| 142,144 | Copy and color test interpretation | U | N/A | - | Specified random assignment for joint effect. Vary wording alone to test text in isolation. |
| 158 | About 39,475 per group at 5% significance and 80% power | P | 0.8 | power | Recalculated two-sided normal-approximation formula as 39,474.76 before rounding up. |

## cro/progressive-disclosure-cognitive-load

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 15,81 | 5.1 steps, 11.3 fields and 7–8 possible | P | 0.8 | bench | 5.1 and 11.3 are 2024 benchmark values. New-user path includes cart and order review. |
| 15,63,67 | About one in five and surprise cost as top trigger | P | 0.8 | ab | Use 17% for long or complicated checkout. Extra costs too high and an unavailable total are separate response options. |
| 21,23,25,27,79 | Sweller, Miller, fixed field slots and decision count | P | 0.8 | sw | The work concerns working memory and learning. Treat checkout as an application, without fixed field slots. |
| 16,33,82 | 28–35% lift and segment-specific winners | R | 0.0 | carty | Commercial guide did not establish controlled comparison with that range. Removed. |
| 35,37,46,59,75 | Default hiding and certain benefits | U | N/A | - | Replaced universal design prescriptions and diagram promise with observable outcomes. |
| 69,83 | Two layers and universal abandonment | P | 0.8 | nng | Usability guidance describes common navigation difficulty. Removed universal cap and abandonment inference. |

## Evidence

Fetched 2026-12-21. T1 indicates official sources, T2 original studies or first-hand accounts, T3 reporting and T4 a rejected roundup. The Duolingo article verifies the experiment outcomes and treatment. Link text and benchmarks are scoped to the dates or samples stated in source.

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| bayval | T2 | [baymard.com](https://baymard.com/research-articles/inline-form-validation) | “as the user types in the full value or leaves the field” … “Remove error messages as soon as the field is corrected” |
| govval | T1 | [design-system.service.gov.uk](https://design-system.service.gov.uk/patterns/validation/) | “Wait until they try to move to the next part of the service” |
| duo | T2 | [blog.duolingo.com](https://blog.duolingo.com/improving-the-streak/) | “one lesson to extend their streak” … “a 3.3% increase in Day 14 retention” … “a 1% increase in our overall daily active learners” |
| yt | T1 | [support.google.com](https://support.google.com/youtube/answer/9314415) | “Intro tells you what percentage of your audience still watched your video after the first 30 seconds.” |
| wcag | T1 | [www.w3.org](https://www.w3.org/TR/WCAG22/#contrast-minimum) | “at least 4.5:1” … “Large-scale” … “at least 3:1” |
| min | T1 | [www.w3.org](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) | “The requirement is for targets to be at least 24 by 24 CSS pixels in size. There are five exceptions” |
| max | T1 | [www.w3.org](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html) | “at least 44 by 44 CSS pixels” |
| hub | T2 | [blog.hubspot.com](https://blog.hubspot.com/marketing/personalized-calls-to-action-convert-better-data) | “Updated: 09/26/25” … “more than 330,000 CTAs over a six-month timeframe” … “personalized CTAs convert 202% better than basic CTAs” |
| power | T1 | [www.stat.ethz.ch](https://www.stat.ethz.ch/R-manual/R-devel/library/stats/html/power.prop.test.html) | “Compute the power of the two-sample test for proportions, or determine parameters to obtain a target power.” |
| bench | T2 | [baymard.com](https://baymard.com/research-articles/checkout-flow-average-form-fields) | “average checkout flow in 2024 is 5.1 steps long and contains 11.3 form fields” … “counting from the” … “shopping cart step” … “order review step” |
| ab | T2 | [baymard.com](https://baymard.com/blog/cart-abandonment-rate) | “17% of US online shoppers have abandoned an order due to a “too long / complicated checkout process”” |
| sw | T2 | [link.springer.com](https://link.springer.com/article/10.1007/s10648-019-09465-5) | “all novel information first is processed by a capacity and duration limited working memory” |
| carty | T4 | [cartylabs.com](https://cartylabs.com/blog/one-page-vs-multi-step-checkout/) | “If most of your mobile traffic is first-time, multi-step is almost always the right answer on mobile specifically.” |
| nng | T2 | [www.nngroup.com](https://www.nngroup.com/articles/progressive-disclosure/) | “designs that go beyond 2 disclosure levels typically have low usability because users often get lost when moving between the levels” |
