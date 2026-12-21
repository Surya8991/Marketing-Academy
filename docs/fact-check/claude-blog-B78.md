# Claude Blog fact-check · Batch 78

Checked lesson wording at `b2b4cae` on 2026-12-21. Line references describe text before editing.

32 claim groups. V 7 · P 8 · W 2 · N 1 · R 2 · U 12.

The shared quiz corrections are in `scratch/verify527/shared78.json`.

## cro/friction-audit

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 14,31 | 70.22% across 50 studies | V | 1.0 | bay | Kept and specified the unweighted mean of study estimates. |
| 32 | 59% of desktop and mobile sites | V | 1.0 | bench | Kept the 2026 benchmark and site denominator. |
| 95 | Relative rate versus number of exits | U | N/A | - | Example arithmetic is internally consistent. Relative priority depends on the business outcome and preventable fraction. |
| 102,104,105,107 | 1.3% to 1.8% with Hotjar, and timeline | P | 0.8 | ccv | The relative rise using rounded rates is 38.46%. The reported result concerns the marketing site, and the outcome timeframe and lesson date were unverified. |
| 132,133,135 | PayU checkout test and 6% lift | P | 0.8 | pay | Vendor case reports 5.8% versus control. Removed unverified date. |
| 147,149,152 | Expedia $12M annual revenue recovery and mechanism | N | 0.0 | exp | Contemporaneous quote describes estimated annual profit and shoppers entering a bank name in the optional field. Removed development-time and revenue assertions. |
| 155,157,160 | Harrods 1,000 monthly conversions and hidden error | P | 0.8 | har | Vendor estimate relates to payment error rendered out of view. Retained as reported missed conversions, without claiming all were recovered. |
| 165 | Venture Harbour 14% decline and mechanism | U | N/A | - | The closest case located was a different attribution and couldn't be fetched. Replaced with a testable field-removal example. |
| 17,56,61,91,95,114,143,171 | Universal audit ROI and intent from replay | U | N/A | - | These observations support hypotheses. Removed automatic priority and payoff claims. |

## cro/speed-and-cro

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,15,16,17,47,48 | 6.3s, consumer survey, retail losses and conversion loss figures | U | N/A | - | Removed figures with mixed or missing populations and dated context. |
| 13,35,39,40,41,42,44,45,55,153 | Load-time versus conversion table and dollar projections | R | 0.0 | queue | The roundup combines source cohorts and does not supply a causal model. Replaced with a labeled hypothetical, 50,000 × 0.002 × $50 × 365 = $1.825M. |
| 46 | Bounce-rate ranges and 32% relative probability | R | 0.0 | bw | Removed roundup comparisons and quiz generalization. |
| 14,154 | Deloitte 0.1s, 8.4% retail and 10.1% travel | V | 1.0 | del | Preserved observed association with period and region, separate from a promise. |
| 27,28,29,108,109,110 | Core Web Vitals thresholds | P | 0.8 | vit | Corrected inclusive boundaries and added device segmentation and 75th percentile. |
| 49,51,68,90,92,94,96,98,100,102 | Guaranteed ranking results, ad cost and technical fix order | U | N/A | - | Changed to diagnosis-driven practice without generic effect sizes or fixed priorities. |
| 118,120 | Vodafone 31% LCP and 8% sales | P | 0.8 | vod | March 2021 case involved a paid-traffic landing-page experiment. Corrected date and page scope. |
| 124 | Swappie 55% lower LCP and 42% mobile revenue gain | V | 1.0 | swap | Reported after three months and multiple changes. No isolated speed effect assumed. |
| 127 | 74.4% desktop and 62.3% mobile LCP | W | 0.4 | cwv | Current reference contains different timing and the original snapshot is unspecified. Removed. |
| 132,155 | 48% or 47% pass and 8–35% conversion loss | W | 0.4 | alm | The Web Almanac is a performance measurement study. Removed rates with mixed denominators and the implied causal losses. |
| 137,140,143,146,149,156 | Synthetic examples, script delay and desktop multiplier | U | N/A | - | Kept illustrative image dimensions and distinguished lab and field observation. |

## email/clv

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 13,15,17 | CLV accounting definitions and features | P | 0.8 | kl | Klaviyo tracks historical and forecast spending. Separated revenue, gross profit and discounted cash flow definitions. |
| 22 | Klaviyo default horizon | V | 1.0 | kl | Default is 1 year, configurable by account. |
| 24,29,69 | Worked CLV and CAC figures | U | N/A | - | Assumptions labeled. $50 × 3 × 4 is $600, 40% gives $240, and $240/$80 is 3. Margin example gives $100 and $180. |
| 58,60 | Top 20%, 60–80%, 60 and 90 days, and second-order predictor | U | N/A | - | Reframed as three working groups with timing set by the audience's purchasing cycle. |
| 67 | Relative CAC target for $280 vs. $95 CLV | U | N/A | - | Illustrative channel values. Consider cost basis and payback before setting targets. |

## email/email-analytics

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 33,34,212,220 | Provider engagement signals and exact revenue via tags | U | N/A | - | Removed blanket provider claims and exact-attribution guarantee. Inspect platform definitions, tags and reporting window. |
| 42,46,64,66 | Open definition, MPP preload and CTOR | P | 0.8 | mpp | Mailchimp documents inflation. Calculation 20/100 = 20% and 20/200 = 10% is hypothetical. |
| 50,52,56 | CTR denominator and automated activity | P | 0.8 | mail | Delivered messages with one or more registered clicks. Kept bot-filtering check. |
| 54,70,74,104,113,119,121 | Interpreting rates, causality, conversion matching and reporting delays | U | N/A | - | Clarified counting and reporting choices. Reframed causes in flowchart as checks. |
| 153 | 2% volume, 37% email-driven sales | V | 1.0 | omni | Vendor platform report on 2024 messages. Kept attributed sales and no causal inference. |
| 174 | Daily spam rate, 0.1% and 0.3% guidance | V | 1.0 | gmail | Gmail Postmaster guidance for the user-reported metric. |
| 173,175,184,185,186,187,196,205,214 | List growth, engagement windows and fixed dormancy outcomes | U | N/A | - | Clarified net-list calculation and marked timeline as an example. Removed universal claims about bounces and re-engagement. |

## Evidence

Fetched 2026-12-21.

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| bay | T2 | [baymard.com](https://baymard.com/blog/cart-abandonment-rate) | “70.22% … Calculated as the unweighted average of 50 studies published 2006–2025.” |
| bench | T2 | [baymard.com](https://baymard.com/research-articles/current-state-of-checkout-ux) | “59% of Desktop and Mobile sites have a “mediocre” or worse Checkout UX performance” |
| ccv | T2 | [www.hotjar.com](https://www.hotjar.com/customers/ccv/) | “they increased the conversion rate on their marketing website by 38%, from 1.3% to 1.8%” |
| pay | T2 | [wingify.com](https://wingify.com/success-stories/payu/) | “dropping the email field showed a statistically significant improvement of 5.8% compared to the control.” |
| exp | T3 | [www.usabilitycounts.com](https://www.usabilitycounts.com/2010/11/29/silicon-com-expedia-on-how-one-extra-data-field-can-cost-12-million/) | “customers who filled out the ‘Company’ field with their bank name … resulting in $12m of profit a year” |
| har | T2 | [contentsquare.com](https://contentsquare.com/customers/harrods/) | “an error message was being shown above the fold where customers couldn’t see it … Approximately 1,000 monthly conversions were lost” |
| queue | T4 | [queue-it.com](https://queue-it.com/blog/ecommerce-website-speed-statistics/) | “93 Powerful Ecommerce Site Speed Statistics for 2026” |
| bw | T4 | [bloggingwizard.com](https://bloggingwizard.com/page-load-time-statistics/) | “13 Website Page Load Time Statistics For 2026 (Data + Trends)” |
| del | T2 | [www.deloitte.com](https://www.deloitte.com/ie/en/services/consulting/research/milliseconds-make-millions.html?icid=top_milliseconds-make-millions) | “0.1s natural mobile site speed improvement … Retail conversions increased by 8.4% … Travel conversions increased by 10.1%” |
| vit | T1 | [web.dev](https://web.dev/articles/vitals) | “within 2.5 seconds … 200 milliseconds or less … 0.1 … or less … at the 75th percentile of page loads” |
| vod | T2 | [web.dev](https://web.dev/case-studies/vodafone) | “Published: March 17, 2021 … By running an A/B test … a 31% improvement in LCP led to 8% more sales” |
| swap | T2 | [web.dev](https://web.dev/case-studies/swappie) | “After only three months of work … mobile revenue had increased 42%! … 55 … Lower LCP” |
| cwv | T3 | [www.corewebvitals.io](https://www.corewebvitals.io/core-web-vitals) | “Updated 20 November 2026” |
| alm | T2 | [almanac.httparchive.org](https://almanac.httparchive.org/en/2025/performance) | “Performance” |
| kl | T1 | [help.klaviyo.com](https://help.klaviyo.com/hc/en-us/articles/360020919731) | “A prediction of how much money a particular customer will spend during your account’s prediction period, which is 1 year by default.” |
| mpp | T1 | [mailchimp.com](https://mailchimp.com/help/apple-privacy-faq/) | “Apple Mail will preload pixels, even if your contact hasn’t opened the email” |
| mail | T1 | [mailchimp.com](https://mailchimp.com/help/about-open-and-click-rates/) | “how many delivered emails registered at least 1 click” |
| omni | T2 | [www.omnisend.com](https://www.omnisend.com/2025-ecommerce-marketing-report/) | “Automated emails drove 37% of sales from just 2% of email volume” |
| gmail | T1 | [support.google.com](https://support.google.com/mail/answer/14229414) | “Spam rate is calculated daily … keep their spam rate below 0.1% … prevent spam rates from ever reaching 0.3% or higher” |
