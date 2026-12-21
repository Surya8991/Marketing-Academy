# Claude Blog fact-check · Batch 57

Checked against local MDX at `b2b4cae` on 2026-12-21. The four assigned MDX files matched the baseline before editing. Line numbers refer to that baseline. Scores describe support from the opened source.

37 claim groups. Verified (V) 2 · Paraphrase (P) 14 · Weak (W) 0 · Not found or mismatched (N) 0 · Rejected source (R) 4 · Unverified (U) 17.

## social/substack-notes

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,45,49,50,51 | 50 million active subscriptions, 32 million in app, 139% growth, 70% from Notes | R | 0.0 | world | Commercial roundup does not establish a Notes attribution denominator. Removed platform and algorithm forecasts. |
| 46 | 5 million paid, 2.5 times over two years | R | 0.0 | back | Roundup describes 5 million paid subscriptions and an inconsistent historical period. Removed dates and arithmetic claim from lesson. |
| 47 | $600 million paid to creators and $450 million writer revenue | R | 0.0 | key | Rundown does not establish comparable flow measures. Removed. |
| 48 | 50 publications above $1 million | U | N/A | - | Could not establish the date, population and revenue measure from a primary source. |
| 13,21,23,29 | Notes shares always capture an email and Notes is the only discovery channel | P | 0.8 | notes | Official documentation defines restacks as sharing. View stats separates free and paid subscribers from follows. |
| 26 | 45% versus 20% opens | U | N/A | - | No comparable primary cohorts. Removed. |
| 35,37,38,39 | Orel 1,200 and 150/month, March 2025 to 2026, zero audience and budget | P | 0.8 | orel | Kept total in December 2025 self-report. No zero-budget, fixed cadence or causal inference. |
| 53,148 | Daily growth, 15,000, 70%, $100K and rapid subscriber spikes | P | 0.8 | wes | First-person account puts total at 15,000 and attributes roughly 70% of new subscriptions to native features together. No reliable $100K figure or separate Notes effect. |
| 55,95,96,97,121,131,160,162 | Ranking objective, activity weights, propagation, external link penalties | U | N/A | - | No opened primary confirmation of the rules in the lesson. Removed from body, diagram and quiz. |
| 107,108,109 | 514 subscribers and interaction counts on one Note | P | 0.8 | carrie | Creator self-report. Kept attributed, no popularity-to-conversion prediction. |
| 113,123,125,127,164,166,170 | Fixed rules for cadence, restacks and recommendation lift | U | N/A | - | Recast as testable choices with compatible measurement windows. |
| 140,151,156 | Lenny revenue and growth, causal reach and paid conversion benchmarks | U | N/A | - | Removed unsupported results and replaced with exercises. |

## tools/google-analytics

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 11,15,18,25,37 | 15 million sites, 43% share, 55% of sites and 360 pricing threshold | U | N/A | - | Removed conflicting adoption denominators and unsupported thresholds. |
| 37 | Standard and 360 have different limits | P | 0.8 | limits | Linked official comparison and removed Universal Analytics-era hit cap. |
| 16,72,74,75,76,80 | Events, automatic collection, first 90% scroll and outbound click | P | 0.8 | enh | Distinguished enhanced measurement from baseline collection and recommended ecommerce events. |
| 87,90 | Session inactivity timeout | P | 0.8 | sess | Google sets a default of 30 minutes and supports adjustment. |
| 118,120,122,171,177 | Key events and conversion reporting | P | 0.8 | ev | Use Key events in Analytics. Google Ads conversions serve separate reporting and optimization. |
| 131,247,249,253 | 40% acquisition growth, 18% revenue, 40% mobile revenue, 68% abandon and $47,000 per month | U | N/A | - | No matching real cases. Replaced with clearly hypothetical calculations and tagged measurements. |
| 153,156,159,185 | 3x overcount and promise that duplicate tags double every metric | P | 0.8 | gaexpert | Vendor case reports a threefold count and login/signup miscount. Removed universal doubling rule. |
| 212,215 | 17 custom Printique funnel explorations | V | 1.0 | gaexpert | Vendor project inventory identifies 17 live funnels. No commercial lift claimed. |
| 220,226,265,280,294 | Step-3 diagnosis, navigation certainty, 30% UA drop, universal comparison and direct fallback | U | N/A | - | Replaced overprecise and universal advice with test and reporting guidance. |

## ai-marketing/ai-seo

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 14,25,42 | 4 hours to 30 minutes and 20-minute turnaround | U | N/A | - | Measure own time, revisions and throughput. Removed promised savings. |
| 29,31,32,33,159 | 3,000%, 30%/74%, 61%/73%, 26% typical gains | R | 0.0 | round | Roundup does not establish an AI-specific baseline or typical effect. Removed the comparison. |
| 35,140,142,145,146,147,148 | RVshare attribution, timing, 47% traffic, 237% crawl, 23% active, 90% time | P | 0.8 | sim | Vendor case describes 6,400 pages July to October 2022 at one unnamed site. Kept three tabulated changes and dropped client, AI mechanism and time-saving claims. |
| 37,154,156,174 | Schema App visibility up 19.72% and universal causal claim | P | 0.8 | schema | Before-and-after observation on queries with the stem entit. Removed guarantee and before-and-after causal language. |
| 39 | $1.2B, $4.5B, 15.2% CAGR, 86% adoption and 82% investment | U | N/A | - | No matching study with those market definitions. Also, the 2024 to 2033 growth rate implied by the endpoints is roughly 15.8%. Removed bundle. |
| 57,83,86 | Databox 118%, Kiteworks 79%/300% and 53,000 links | U | N/A | - | Original linked case pages could not be fetched. Removed claims and replaced with examples. |
| 97,174,184 | Structured data as required or proven AI Overview lever | P | 0.8 | guide | Google documents no special schema requirement. Reframed as general SEO and accurate visible content. |
| 98 | Monitoring in Search Console | P | 0.8 | search | Google documents a Generative AI report. Visibility depends on sufficient property impressions. |
| 150,171,183 | Embeddings as highest ROI, link equity and mechanism claims | U | N/A | - | The published experiment used revenue-per-session and doubled links. Kept embeddings as a tool for candidate discovery. |

## analytics/kpis-for-marketers

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 63,82 | 21% open rate, 2.2% and 1.8% conversion benchmarks | U | N/A | - | Removed unsupported figures and made denominator explicit. |
| 74 | Policybazaar 21% conversion, 3.4% click-through and 100% YoY APE via push | P | 0.8 | mo | Vendor's case attributes figures to specific flows and push. Denominator absent, no general benchmark inferred. |
| 96 | Duolingo daily active users grew 4.5 times in four years | V | 1.0 | duo | Former CPO describes combined Product and Marketing initiatives. Clarified attribution. |
| 106 | 1% monthly churn implies 11.4% annual loss | U | N/A | - | Worked arithmetic checks out as one minus 0.99 to the twelfth power. Specified fixed rate, remaining customer base and no additions. |
| 111,113 | HubSpot 77% email engagement and the cause of improvements | U | N/A | - | Replaced with a worked comparison using 50 and 20 clickers per 1,000 deliveries. |
| 117 | Google OKRs, employee adoption date, specific targets and 11.5% lift | U | N/A | - | Removed mixing of historical example and unsupported outcome. Replaced with a hypothetical objective. |
| 185,213 | 3–5 fixed primary KPIs and revenue-only imperative | U | N/A | - | Reframed as one outcome with leading measures and a guardrail. Changed quiz accordingly. |

## Evidence

Fetched 2026-12-21. T1 denotes official guidance or a primary disclosure. T2 denotes original reporting by a case participant or study authors. T3 denotes secondary reporting and T4 denotes a rejected commercial roundup. Ellipses separate excerpts.

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| world | T4 | [theworlddata.com](https://theworlddata.com/substack-statistics-and-facts/) | “Facts, Users, Revenue & Key Data” |
| back | T4 | [backlinko.com](https://backlinko.com/substack-users) | “over 5 million paid subscriptions (out of 35 million active subscriptions on the platform)” |
| key | T4 | [key-g.com](https://key-g.com/blog/substack-user-and-revenue-statistics-2025-trends-growth-and-global-insights) | “Substack User and Revenue Statistics 2026 - Trends, Growth, and Global Insights” |
| notes | T1 | [support.substack.com](https://support.substack.com/hc/en-us/articles/14564821756308-Getting-started-on-Substack-Notes) | “Restacking means sharing content with your audience … New paid and free subscribers … New followers” |
| orel | T2 | [writebuildscale.substack.com](https://writebuildscale.substack.com/p/the-2026-substack-notes-playbook) | “started writing Notes in March 2025, but has already grown his publication by 1200 new subscribers because of Notes” |
| wes | T2 | [escapethecubicle.substack.com](https://escapethecubicle.substack.com/p/ive-been-growing-10-subscribers-a) | “about 70% of all my new subscribers were coming directly from Substack’s native features … I’m at 15,000 subscribers” |
| carrie | T2 | [thrivewithcarrie.substack.com](https://thrivewithcarrie.substack.com/p/substack-notes-growth-strategy-514-subscribers) | “one Note brought in 514 subscribers … 1,400 likes … 1,000 comments … 230 restacks” |
| limits | T1 | [support.google.com](https://support.google.com/analytics/answer/11202874) | “you can upgrade your Google Analytics 4 properties to 360” |
| enh | T1 | [support.google.com](https://support.google.com/analytics/answer/9216061) | “When you enable these options for a web data stream, your Google Analytics tag starts sending events right away.” |
| sess | T1 | [support.google.com](https://support.google.com/analytics/answer/9191807) | “By default, a session ends or times out after 30 minutes of user inactivity.” |
| ev | T1 | [support.google.com](https://support.google.com/analytics/answer/13965727) | “Events that measure actions that are important to the success of your business are now called 'key events.'” |
| gaexpert | T2 | [ga4experts.com](https://ga4experts.com/case-studies/) | “3x Conversion overcounting removed … Login & signup miscount fixed … 17 Custom funnels live in GA4 Explorations” |
| round | T4 | [aimultiple.com](https://aimultiple.com/seo-ai) | “The Search Initiative grew organic traffic for a U.S. B2B marketing firm by more than 3,000%.” |
| sim | T2 | [similar.ai](https://similar.ai/case-studies/high-value-page-boosting-results/) | “Measurement period: July to October 2022 (14 weeks) … Googlebot crawls +237% … Traffic +47% … Active pages +23%” |
| schema | T2 | [www.schemaapp.com](https://www.schemaapp.com/schema-markup/case-study-entity-linking-increases-aio-visibility/) | “we observed a 19.72% increase in AI Overview visibility for keywords containing “entit.”” |
| guide | T1 | [developers.google.com](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | “Structured data isn't required for generative AI search, and there's no special schema.org markup you need to add.” |
| search | T1 | [support.google.com](https://support.google.com/webmasters/answer/16984139) | “See what pages are getting the highest (or lowest) clicks and impressions in generative AI features” |
| mo | T2 | [www.moengage.com](https://www.moengage.com/casestudy/policybazaar-adopted-a-proactive-approach-to-engagement-via-moengage/) | “Clocked 100% yoy increase in APE via push … 3.4% Clickthrough rates … 21% Conversion rates” |
| duo | T2 | [www.lennysnewsletter.com](https://www.lennysnewsletter.com/p/how-duolingo-reignited-user-growth) | “together with several other efforts across Product and Marketing, helped us grow DAU by 4.5x over four years.” |
| events57 | T1 | [Google Analytics events](https://support.google.com/analytics/answer/9322688) | “An event allows you to measure a specific interaction or occurrence on your website or app.” |
| builder57 | T1 | [Google URL builders](https://support.google.com/analytics/answer/10917952) | “URL builders: Collect campaign data with custom URLs” |
