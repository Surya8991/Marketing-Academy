# Claude Blog fact-check · Batch 105

Checked against `b2b4cae` on 2026-12-21. Line ranges refer to original MDX. Shared proposals use `scratch/verify527/shared105.json`.

15 claim groups. V 3 · P 3 · W 0 · N 0 · R 3 · U 6.

## affiliate-marketing/affiliate-marketing-101

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 4,15,17,65,72,79,83 | Market projections, universal adoption and guaranteed tracking | U | N/A | - | Removed predictions and guarantees. Explained attribution as the application of program rules to measured referrals. |
| 20,55 | Universal 7–90 day window, only three roles and no possible loss | R | 0.0 | amazon | Amazon uses a session that can end after 24 hours or earlier on specified actions. Retained sale-based mechanics as a scoped example. Included commission and other costs. |
| 41,55 | Example order economics | U | N/A | - | $25 contribution before partner costs less $15 commission leaves $10 before other costs. |
| 65,83 | Replacement U.S. disclosure guidance | V | 1.0 | ftc | Paid connections should be clear and conspicuous. |

## affiliate-marketing/affiliate-program-launch-checklist

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 13 | Worked order economics | U | N/A | - | 15% of $100 is $15. Subtract from $35 before partner costs to get $20. |
| 30,38 | Shopify payout hold, cancellation and refunds | V | 1.0 | collabs | 30 days by default, configurable 1–90 days. Automatic cancellation for cancelled and fully refunded orders within holding period. |
| 40,71 | Recruitment efficacy, tool selection and prerequisites | U | N/A | - | Removed comparative conversion claim. Kept pilot quantities as planning suggestions. |
| 44,50 | Disclosure instructions | V | 1.0 | ftc | Added the FTC’s U.S. guidance next to onboarding instructions. |

## ai-marketing/measuring-ai-marketing-roi

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,30,61,82,92,97 | Industry AI adoption, ROI, earnings, measurement accuracy, multiples and project success rates | U | N/A | - | Removed mixed or unverified figures. Substituted measurable outcomes, cost and quality criteria, and a labeled example. |
| 34,44 | HubSpot’s 1,850% and 3x | P | 0.8 | hub | HubSpot reported AEO outcomes. Removed date range and distinguished source conversion from incremental workflow ROI. |
| 65,75 | foodora 26% and 41% | P | 0.8 | braze | Vendor reports 26% lower unsubscribes and a 41% conversion rate. Kept first pilot context and avoided inferred experimental design. |
| 47,62 | Original ROI multiplier and replacement example | U | N/A | - | ($1,200 − $600) / $600 = 100% after the stated hypothetical incremental costs. |

## analytics/conversion-tracking

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 17,27 | World4You reported tracking increase | P | 0.8 | jentis | Vendor describes recorded revenue and customer journeys. Removed unsupported deployment superlative. |
| 29,47,55,59,70,72 | iOS loss ranges, match targets, universal server-side setup and vendor campaign causality | R | 0.0 | mp, eminence | Google describes Measurement Protocol as a supplement. Agency reports campaign changes without isolating deduplication effects. Removed broad loss and lift claims. |
| 49,54,62,72 | Key events, bidding, consent and deduplication | R | 0.0 | ga, trans | GA4 key events and advertising conversions serve different roles. GA4 web purchase deduplication uses a unique transaction ID. Replaced cross-platform rule and added a labeled QA purchase. |

## Evidence

Fetched 2026-12-21.

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| amazon | T1 | [Amazon.com Associates policies](https://affiliate-program.amazon.com/help/operating/policies) | “24 hours elapse from that click” … “the customer clicks through a Special Link to an Amazon Site that is not your Special Link” |
| ftc | T1 | [FTC Endorsement Guides FAQ](https://consumer.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking) | “disclose your relationship to the retailer clearly and conspicuously” |
| collabs | T1 | [Shopify Collabs payouts](https://help.shopify.com/en/manual/promoting-marketing/collabs/merchants/payments) | “The default holding period is 30 days” … “enter a holding period between 1-90 days” … “the commission of canceled and fully refunded orders are automatically canceled” |
| hub | T1 | [HubSpot AEO case](https://blog.hubspot.com/marketing/hubspot-aeo-case-study) | “We saw an 1,850% increase in qualified leads from AI” … “Leads from AEO converted at 3x the rate of other sources” |
| braze | T2 | [Braze’s foodora example](https://www.braze.com/resources/articles/ai-marketing-software) | “new customers in Austria during their onboarding flow” … “41% conversion rate from messages sent” … “26% reduction in unsubscribe rate with Intelligent Timing” |
| jentis | T2 | [JENTIS’s World4You case](https://www.jentis.com/case-studies/pure-server-side-tracking-for-ga4) | “50% longer customer journeys” … “25% more revenue tracked” |
| mp | T1 | [Google Measurement Protocol](https://developers.google.com/analytics/devguides/collection/protocol/ga4) | “intended to supplement, not replace, automatic data collection methods” |
| eminence | T2 | [Eminence’s Bodyline case](https://eminence.ch/en/portfolio-item/bodyline-facebook-conversions-api/) | “How Facebook CAPI Slashed Bodyline’s CPM by 15% and Boosted Leads +50%” |
| ga | T1 | [GA4 key events and conversions](https://support.google.com/analytics/answer/13965727) | “Events that measure actions that are important to the success of your business are now called 'key events.'” |
| trans | T1 | [GA4 deduplication](https://support.google.com/analytics/answer/12313109) | “Google Analytics deduplicates purchase events with the same transaction ID.” |
