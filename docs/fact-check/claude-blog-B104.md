# Claude Blog fact-check · Batch 104

Checked against `b2b4cae` on 2026-12-21. Line ranges refer to original MDX. Shared proposals use `scratch/verify527/shared104.json`.

15 claim groups. V 0 · P 6 · W 0 · N 0 · R 3 · U 6.

## seo/log-file-analysis

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 4,14,24,43,53,68,72 | Logs see every request and establish exactly who visited | P | 0.8 | crawl, verify | Google recommends logs to see requested URLs. Coverage depends on which layer captured the request and on verification and sampling. |
| 31,39,72 | Cloudflare claims and 4% AI crawler share | U | N/A | - | Removed site-wide benchmark and relative incident claims. Replaced with a documented hosting incident. |
| 58,66 | Read the Docs bandwidth case | P | 0.8 | rtd | Confirmed 73 TB in May and over $5,000 in charges for one crawler. Removed other estimates and the asserted result period. |
| 76,98,100,114,124,126 | Diagram, identity method, sitemap and indexing implications | R | 0.0 | verify, budget | Crawler identity can use published ranges or forward-verified reverse DNS. Cross-check internal links independently. Marked the 503 scenario hypothetical and distinguished crawl from indexing. |

## seo/saas-seo-strategy

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 7,21,25,49,127,133 | Highest conversion, purchase readiness, guaranteed ranks and defensive SEO | U | N/A | - | Reframed as buyer intent hypotheses, a navigational diagram, and measurable outcomes. |
| 54,62 | Penfriend numbers and highest conversion | U | N/A | - | Supplied equivalent instructional trade-offs after original Medium source was inaccessible. |
| 78,92 | ClickUp and monday.com cohort profitability, TripleDart 7.5% and 15x | U | N/A | - | Removed causal and numerical outcomes. Added verifiable comparison design and a hypothetical 30 divided by 600 example. |
| 97,115,123,124 | AI citation case, forecast, conversion multipliers, citation overlap, click effects, markup and crawler guarantees | P | 0.8 | gen | Retained Google’s official special-markup guidance. Removed reported metrics and guaranteed outcomes and distinguished crawler purposes. |

## tools/analytics-tools

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 14,22 | Kast retention case | P | 0.8 | kast | Kept vendor outcome, retention windows and churn metric concept. Removed unverified date and attributed outcome. |
| 29,72 | GA4 session model, retention default and market projections | R | 0.0 | ga | GA4 is event-based. Removed market figures and retention blanket claims. |
| 34,56,66,82 | Scripbox and Postman outcomes, free tier and enterprise pricing, CDP guarantee | U | N/A | - | Scripbox landing page supplied no readable lines. Removed figures and retained the ten tool roles, plus a synthetic example and verification of current plans. |

## tools/content-marketing-tools

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 18,31 | Ahrefs ARR and channel causality, adoption, ROI and distribution benchmarks | U | N/A | - | Removed benchmarks and financial attribution where comparable primary scope was missing. |
| 35,54 | Tool functions, plan access and optimization | P | 0.8 | hub | Retained tool roles and removed the implied link between an optimization score and guaranteed outcomes. |
| 57,65 | iCONN case campaign outcomes | P | 0.8 | kuno | Agency reports organic sessions, top-ten keyword counts and period. Kept observed counts and avoided attributing lift to a single tool. |
| 69,83 | HubSpot traffic and format or tool-count prescriptions | R | 0.0 | hub | HubSpot describes architecture. Replaced unverified traffic and blanket prescriptions with workflow decisions. |

## Evidence

Fetched 2026-12-21.

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| crawl | T1 | [Google crawling and logs](https://developers.google.com/search/blog/2024/12/crawling-december-resources) | “The best source to analyze what resources Google is crawling is the site's raw access logs” |
| verify | T1 | [Google crawler verification](https://developers.google.com/crawling/docs/crawlers-fetchers/verify-google-requests) | “Run a reverse DNS lookup on the accessing IP address from your logs” … “Verify that it's the same as the original accessing IP address” |
| budget | T1 | [Google crawl budget](https://developers.google.com/crawling/docs/crawl-budget?hl=en) | “the limit goes down and Google crawls less” |
| rtd | T1 | [Read the Docs crawler incident](https://about.readthedocs.com/blog/2024/07/ai-crawlers-abuse/) | “One crawler downloaded 73 TB of zipped HTML files in May 2024” … “over $5,000 in bandwidth charges” |
| gen | T1 | [Google generative search guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | “there's no special schema.org markup you need to add” |
| kast | T2 | [Mixpanel’s Kast case](https://mixpanel.com/customers/kast-improved-user-retention-by-50-with-mixpanel/) | “Kast improved user retention by 50% with Mixpanel” … “Week 1, Week 4, and Week 12 retention queries” |
| ga | T1 | [GA4 data model](https://support.google.com/analytics/answer/10089681) | “Uses event-based data instead of session-based” |
| hub | T2 | [HubSpot topic clusters](https://blog.hubspot.com/marketing/topic-clusters-seo) | “Internal links connect every cluster page back to the pillar” |
| kuno | T2 | [Kuno’s iCONN case](https://www.kunocreative.com/hubspot-seo-case-study) | “Twenty-four months into the campaign” … “In the Top 10 improved 482% (27 vs. 157)” … “Increased 327% (802 vs. 3,428)” |
