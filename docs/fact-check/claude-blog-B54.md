# Claude Blog fact-check · Batch 54

Checked against local MDX at `b2b4cae` on 2026-12-21. Lines describe the pre-edit text.

17 claim groups. Verified (V) 2 · Paraphrase (P) 9 · Weak (W) 0 · Not found or mismatched (N) 0 · Rejected source (R) 2 · Unverified (U) 4.

## copywriting/power-words

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 16,17,18,38,40,41,42,262,308 | Headline click lift, emotional engagement and neurological guarantees, urgency sales, personalization, and popup and CTA lifts | R | 0.0 | wizard | Opened commercial summaries lacked comparable denominators or a test isolating those claims. Removed. |
| 37,69,70,73,252,256,309 | Teespring improved transactions 12.7% through checkout wording in 2024 | P | 0.8 | tee | Primary vendor report is from 2015 and describes copy below a product-page CTA. Retained the documented increase in conversion and the billing clarification. |
| 219,220,223 | Trial CTA first-person phrasing increased clicks to a payment page by 90% | P | 0.8 | bounce | Unbounce recounts a ContentVerve trial CTA example with click lift. Removed the unverified payment page and kept attribution. |
| 288,292 | Word lists trigger spam filters, 73% notice false urgency and 49% lose trust | P | 0.8 | ftc | FTC documents false countdowns as misleading. Removed unsupported prevalence and filtering claims. |

## cro/cro-101

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- |
| 11,12,13,99,101,179,198 | Website conversion 2.3%, top decile 11%, ROI 223%, 1.8x revenue, testing and video lift | U | N/A | - | No consistent conversion action, site population, or intervention baseline. Removed universal benchmarks. |
| 22,25,26,29,138 | School of Rock case, 250% increase equals 5x, CPA down 82% | P | 0.8 | sci | Opened source identifies an unnamed B2B e-commerce company and 250% more leads, which implies 3.5x. Corrected identity and removed mismatched statistics. |
| 49,52,53,56,132 | Booking.com runs 1,000 concurrent tests and every decision and leadership position comes from testing | P | 0.8 | book | Used the 2017 researchers’ account of shared records, guardrails, and safeguards, without translating a historical statement into a current count. |
| 117,202 | Two-week minimum and universal 95% significance rule | P | 0.8 | r | Plan power and significance for the design. Corrected fixed time and mandatory threshold language. |
| 135 | GetResponse gained 158% from pricing copy | U | N/A | - | No opened primary evidence. Removed. |

## cro/sample-size-math

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- |
| 24,25,27,67,77,79,80,81,85,172 | Power and significance definitions, per-arm sample and enrollment calculations | V | 1.0 | r | Recomputed 13,914, 53,211, 207,938 and 5,100,197 for the stated two-sided settings. At 2,000 eligible visitors per day, 106,422 calls for 54 days of enrollment. |
| 38,42,151 | Booking.com shared successes and failures | V | 1.0 | book | The experimental methods paper describes the repository and monitoring. |
| 157 | Netflix simulation had 70% false positives | P | 0.8 | nf | Prose rounds to about 70%. Chart caption gives 66 of 100, now specified as chart result. |
| 185,186,187,189 | Airbnb interleaving needed 4% of traffic and 0.5% of time | P | 0.8 | air | The numbers match the reported comparison. Removed unsupported adoption date framing. |
| 192,194 | Universal 10,000 minimum and 20% MDE threshold | U | N/A | - | Replaced with sizing the minimum meaningful effect for the page and design. |

## email/email-copywriting

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- |
| 26,28,33,73,74,79,144,173,204 | Best-channel ROI, universal open/click rates, subject length and personalization, list and format fixed effects | R | 0.0 | snov | Removed conflated cohorts and rigid length prescriptions. Added first-party guidance on testing subject lines within one audience. |
| 118,129,132 | HubSpot plain-text 37% and Adorama personalization 18.25% and 25.33% | U | N/A | - | HubSpot numbers lack primary evidence and cited agency page was inaccessible. Replaced with a hypothetical controlled test. |
| 164,165,168 | Huda Beauty doubled Klaviyo-attributed revenue after engagement segmentation | P | 0.8 | klav | Vendor reports the change alongside category-level post-purchase flows. Retained the attributed outcome as a case. |

## Evidence

| ID | Tier | Opened source | Short excerpt |
| --- | --- | --- | --- |
| wizard | T4 | [Blogging Wizard roundup](https://bloggingwizard.com/copywriting-statistics/) | “19 Copywriting Statistics For 2026” |
| tee | T1 | [Optimizely Teespring account](https://www.optimizely.com/insights/blog/online-surveys/) | “Changing the language below the CTA on the product page to resulted in a whopping 12.7% conversion increase.” |
| bounce | T2 | [Unbounce recounting ContentVerve’s test](https://unbounce.com/conversion-rate-optimization/cta-buttons-that-convert/) | “saw a 90% boost in their click-through rate” |
| ftc | T1 | [FTC dark-patterns release](https://www.ftc.gov/news-events/news/press-releases/2022/09/ftc-report-shows-rise-sophisticated-dark-patterns-designed-trick-trap-consumers) | “when the offer is not actually time-limited” |
| sci | T1 | [Conversion Sciences case](https://conversionsciences.com/this-website-redesign-got-250-more-leads-before-it-was-finished/) | “How a B2B eCommerce company used a stepwise strategy for their website redesign and got 250% more leads before they were done.” |
| book | T1 | [Booking.com researchers](https://arxiv.org/abs/1710.08217) | “building a central repository of successes and failures to allow for knowledge sharing” |
| r | T1 | [R documentation for proportions](https://www.stat.ethz.ch/R-manual/R-devel/library/stats/html/power.prop.test.html) | “number of observations (per group)” |
| nf | T1 | [Netflix experiments](https://netflixtechblog.com/sequential-a-b-testing-keeps-the-world-streaming-netflix-part-1-continuous-data-cba6c7ed49df) | “A total of 66 out of 100 A/A simulations falsely rejected the null hypothesis.” |
| air | T1 | [Airbnb interleaving](https://airbnb.tech/data/beyond-a-b-test-speeding-up-airbnb-search-ranking-experimentation-through-interleaving/) | “0.5% of the A/B running time and 4% of A/B traffic” |
| snov | T4 | [Snov email roundup](https://snov.io/blog/email-marketing-statistics/) | “Top e-mail marketing statistics for 2026” |
| mail | T1 | [Mailchimp subject lines](https://mailchimp.com/help/best-practices-for-email-subject-lines/) | “A/B and Multivariate tests can tell you what your specific contacts like best.” |
| klav | T1 | [Klaviyo email segmentation cases](https://www.klaviyo.com/blog/email-segmentation-examples) | “Huda Beauty doubles Klaviyo-attributed revenue YoY” |
