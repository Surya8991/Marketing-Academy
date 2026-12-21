# Claude Blog fact-check · Batch 119

Checked against local MDX at `b2b4cae` on 2026-12-21. Lines refer to the pre-edit text. Scores measure support in the fetched source.

26 claim groups. Verified (V) 3 · Paraphrase (P) 10 · Weak (W) 2 · Not found or mismatched (N) 1 · Rejected source (R) 0 · Unverified (U) 10.

## ai-marketing/ai-marketing-tech-stack

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 13,46,85,113 | Most teams blend tools and decide within five minutes | U | N/A | - | Removed adoption and speed claims. |
| 15,116 | Gartner agentic AI cancellation forecast | P | 0.8 | gartner | Kept prediction, date and cited cost, value and risk issues. |
| 16 | AI ROI share 49% to 41% | W | 0.4 | survey | Recap reports confidence change without establishing stack decisions caused it. |
| 17,46 | Custom connections most widespread | U | N/A | - | Removed generalized market ranking. |
| 24,26,27,28 | Duolingo contractor cuts and in-house workflow | U | N/A | - | Removed mixed timeline and attribution. Replaced with hypothetical comparison. |
| 92,93,94,95,96 | Marq cost reductions | P | 0.8 | marq | Case estimates 50% and $77,000 annual license savings. Dropped publication year. |
| 103,104,105 | $50 tool, 80/20 and 44% data prep | U | N/A | - | Removed unsupported fixed thresholds and workflow claims. |

## analytics/cdp

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 13,25,26,27,28 | Collection, profile and activation mechanisms | P | 0.8 | unify | Described actions as configurable and kept testing for incorrect merges. |
| 17 | CDP market estimate and projections | V | 1.0 | sns | Release reports the market forecast. Removed unrelated forecast from lesson. |
| 17,38 | 15–25% CLV and 10–12% efficiency | N | 0.0 | sns | Release does not report the claimed migration cohort. Recast example as hypothetical. |
| 19 | Rokt and mParticle deal | P | 0.8 | rokt | Described $300 million as Rokt’s announced investment. |
| 19,32,33,34,35,47,52 | Staff growth, share, destinations and comparative rankings | U | N/A | - | Removed vendor rankings and unsupported limits. |
| 44,45,46,53 | Warehouse ownership, retention and legal universals | U | N/A | - | Used explicit ownership, retention and opt-out tests. |

## analytics/composable-cdp

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 15,18,21,25,27,33 | Warehouse-centered model and duplication | P | 0.8 | hightouch | Specified model location and destination copies. Removed assumed real-time routing. |
| 37,67 | Audience sync capabilities and latency | P | 0.8 | stream | Preserved streaming option and end-to-end measurement. |
| 39 | Census became Fivetran Activations | V | 1.0 | fivetran | Kept acquisition and current naming. |
| 41 | Wyze and Braze | P | 0.8 | wyze | Retained vendor implementation account. |
| 47,48,49,50,53 | Examples and 80-point threshold | U | N/A | - | Used hypothetical workflow and measurable timing checks. |
| 56,61,62,64,72,74,80,81,82 | Guaranteed cost, lock-in and 2–5M event breakpoint | U | N/A | - | Removed the universal breakpoint and data-portability assumptions. |

## analytics/data-warehouses

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9 | GA4 retention and sampling scope | W | 0.4 | retention | Replaced blanket 14-month limit with the value of joins. |
| 13,19,23,24 | Daily export, schema and event limit | P | 0.8 | ga | Maintained one million daily export limit for standard properties and clarified streaming caveats. |
| 17 | 200 orders and 30 refunds | U | N/A | - | Retained hypothetical inputs. |
| 25,26,27,36,39,40 | Tool rankings and modeling or activation mandates | U | N/A | - | Reframed around need, completeness, modeling and outcome tests. |
| 28,37 | BigQuery pricing and four-figure query example | P | 0.8 | bq | Scoped to on-demand bytes processed. Removed unsupported bill size. |
| 28 | Snowflake per-second compute | P | 0.8 | snow | Added minimum charge on startup. |
| 31 | JAKALA 20% lower CPA | V | 1.0 | jakala | Kept vendor attribution and scope. |

## Evidence

Fetched 2026-12-21.

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| gartner | T1 | [www.gartner.com](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) | “Over 40% of agentic AI projects will be canceled by the end of 2027, due to escalating costs, unclear business value or inadequate risk controls” |
| survey | T3 | [martech.org](https://martech.org/the-truth-about-martech-in-2026/) | “dropped from 49% to 41% in a single year” |
| marq | T2 | [www.hubspot.com](https://www.hubspot.com/case-studies/marq) | “reduced its technology costs by 50%” … “$77,000 on annual license fees alone” |
| sns | T2 | [www.globenewswire.com](https://www.globenewswire.com/fr/news-release/2025/11/21/3192858/0/en/Customer-Data-Platform-Market-Set-for-Exponential-Growth-to-USD-57-81-Billion-by-2032-Owing-to-First-Party-Data-Adoption-and-AI-Powered-Personalization-Research-by-SNS-Insider.html) | “was USD 4.36 billion in 2023 and is projected to grow to USD 57.81 billion by 2032” |
| rokt | T1 | [www.rokt.com](https://www.rokt.com/blog/redefining-real-time-relevance-with-mparticle-merger) | “our US$300 million investment in mParticle” |
| unify | T1 | [www.twilio.com](https://www.twilio.com/docs/segment/unify) | “Use Profiles Sync to connect identity-resolved customer profiles to a data warehouse of your choice.” |
| hightouch | T1 | [hightouch.com](https://hightouch.com/blog/composable-cdp) | “What is a Composable CDP and How Does it Work?” |
| stream | T1 | [hightouch.com](https://hightouch.com/blog/announcing-streaming-reverse-etl) | “Streaming Is Here” |
| fivetran | T1 | [www.fivetran.com](https://www.fivetran.com/blog/census-joins-fivetrans-consumption-based-pricing) | “Fivetran’s acquisition of Census (now Fivetran Activations)” |
| wyze | T2 | [www.rudderstack.com](https://www.rudderstack.com/customers/wyze-complete-profiles-rudderstack-snowflake/) | “These metrics are then routed to the Braze personalization engine” |
| retention | T1 | [support.google.com](https://support.google.com/analytics/answer/7029846) | “Data retention” |
| ga | T1 | [support.google.com](https://support.google.com/analytics/answer/9358801) | “Standard properties have a daily BigQuery Export limit of 1 million events.” … “The full daily export of events.” |
| bq | T1 | [cloud.google.com](https://cloud.google.com/bigquery/pricing) | “you are charged for the number of bytes processed by each query” |
| snow | T1 | [docs.snowflake.com](https://docs.snowflake.com/en/user-guide/cost-understanding-compute) | “credits are billed per-second, with a 60-second (1-minute) minimum” |
| jakala | T2 | [hightouch.com](https://hightouch.com/customers/jakala) | “20% reduction in cost per action (CPA) during peak campaigns” |
