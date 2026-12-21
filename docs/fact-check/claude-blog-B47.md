# Claude Blog fact-check · Batch 47

Checked against local MDX at `b2b4cae` on 2026-12-21. Line references describe the pre-edit text. Scores measure support in fetched text.

24 claim groups. V 6 · P 6 · N 2 · W 0 · R 0 · U 10.

## copywriting/ab-testing-copy

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,35,36,37,38 | Open-rate differences and test prevalence and impacts | U | N/A | - | Remove unsupported aggregate lifts and prevalence. |
| 35 | Randomized subject-line split | V | 1.0 | mail | Mailchimp recommends randomized groups and one variable for interpretable results. |
| 39,44,46,118,120,125,128,130,132,134 | Named copy-test outcomes and claimed psychological causes | U | N/A | - | Replace cases without matched primary evidence with clearly labeled examples. |
| 41 | Compounding stage changes | V | 1.0 | calc | Multiply conditional stage-rate multipliers if independently modeled as simultaneous stage changes. |
| 15,78,92,138,141,146,157 | Fixed seven days and open-ended significance rule | N | 0.0 | mail | Use a planned horizon or valid sequential method. Source supports using significance analysis but provides no universal duration rule. |
| 114,116 | Highrise lift and control wording | P | 0.8 | high | Reported 30% for a headline and subheadline combination. Remove causal claim about buyer motivation. |

## copywriting/sales-letter-anatomy

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,15,16,17,18,19,35,36,37,38,39,83,101,140,201,242 | Headline, readability, testimonial, market and urgency figures | U | N/A | - | Remove mismatched aggregate statistics. Keep observed Highrise case as a scoped example. |
| 35 | Highrise replacement example | V | 1.0 | high | The published result is for the bundled headline and subheadline variant. |
| 124,137,140,245 | Proof impact, Agora figures and order | U | N/A | - | Use appropriate independent corroboration and accurately contextualized buyer proof. |
| 140 | Testimonials and expected results | V | 1.0 | ftc | FTC staff guidance discusses disclosures when endorsements show above-average results. |
| 159,166,246 | Guarantees always lift conversion without changing refunds | U | N/A | - | State terms and measure both outcomes. |
| 218,222 | ClickFunnels launch and Copyhackers A/B lift | U | N/A | - | Replace unsupported case outcomes with clearly labeled synthetic examples. |

## cro/conversion-rate-math

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,25,33,70,71,72,73,75,83,88,90,91,93,97,101,102,103,104,180,192,217 | Revenue, relative lift, percentage points, CPA and RPV calculations | V | 1.0 | calc | Verified arithmetic under stated assumptions, including one order per buyer and fixed spend, traffic, and AOV. |
| 23 | Google Ads conversion-rate denominator | V | 1.0 | ads | Google divides conversions by eligible interactions. |
| 37,209 | Unbounce sample and median | P | 0.8 | un | Median and sample size confirmed. Scope to the benchmark and avoid implying different pages have identical goals. |
| 62,64,65,155 | Hanes 57% compared with a control | P | 0.8 | han | Adobe reports a campaign revenue increase. Remove unsupported control and no-incremental-spend claims. |
| 142,145,148,161,166,170 | Esri, Booking, test wins and retailer lifts | U | N/A | - | Replace with measurable hypotheses and transparent hypothetical calculations. |

## cro/form-optimization

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 4,9,13,29,31 | 55% form abandonment global average | P | 0.8 | zu | Zuko reports 45% completion in its aggregated data. Keep scope and denominator. |
| 14,16,17,32,33,34,40,41,42,43,45,47,50,117,168,182,193,196,198 | Universal device, field, step and copy effects | U | N/A | - | Use form-specific diagnostics. Remove or scope repeat statistics. |
| 95,96,98,99 | Kareo lift attributed to fewer fields | U | N/A | - | Linked vendor page lacks the stated field experiment evidence. |
| 125,127,129,130 | Imaginary Landscape conversion gain and year | P | 0.8 | imag | Source is before and after in 2008. Restore actual date and raw counts. |
| 142,185 | Test until statistically significant and isolate changes | N | 0.0 | mail | Randomize the comparison and control the change. No source supports an open-ended threshold. |
| 150,152,155,158,160,163 | Expedia and Arenaturist lifts and mechanisms | U | N/A | - | No primary support for precise outcomes. Add scoped UX guidance. |
| 160,163 | Single-column layout rationale | P | 0.8 | nn | NNGroup recommends single-column positioning with exceptions, rather than a blanket lift. |

## Fetched evidence

| ID | Tier | Source | Exact passage |
| --- | --- | --- | --- |
| mail | T1 | [Mailchimp subject-line testing](https://mailchimp.com/resources/subject-line-testing/) | “Make sure your groups are randomized to prevent any bias and test only one variable at a time” |
| high | T1 | [37signals Highrise headline test](https://signalvnoise.com/posts/1525-writing-decisions-headline-tests-on-the-highrise-signup-page) | “The winner: 30% better conversion than the original” |
| ftc | T1 | [FTC endorsement guide](https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking) | “what the generally expected results of following that same regimen are” |
| ads | T1 | [Google Ads metrics documentation](https://support.google.com/google-ads/answer/6270625) | “dividing “Conversions” by the total eligible interactions” |
| calc | T1 | [Google Ads metric examples](https://support.google.com/google-ads/answer/6270625) | “dividing your total cost by the number in your” |
| un | T1 | [Unbounce landing page benchmark](https://unbounce.com/average-conversion-rates-landing-pages/) | “41,000 unique landing pages” |
| han | T2 | [Adobe HanesBrands case](https://business.adobe.com/customer-success-stories/hanesbrands-case-study.html) | “Revenue increase from retargeted Hanes.com email campaigns” |
| zu | T2 | [Zuko form benchmark](https://www.zuko.io/blog/25-conversion-rate-statistics-you-need) | “only 45% of people visiting forms go on to successfully complete them” |
| imag | T1 | [Imaginary Landscape form study](https://www.imagescape.com/media/filer_public/06/94/0694c7f4-8914-4598-8871-b857fbc12737/form_case_study.pdf) | “Conversion Rate 5.4% 11.9% 120.4%” |
| nn | T2 | [NNGroup form design guidance](https://www.nngroup.com/articles/web-form-design/) | “Present fields in a single column layout.” |

## Applied changes

Added visible learner FAQs and direct sources. Staged related shared replacements.
