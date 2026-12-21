# Claude Blog fact-check · Batch 31

Checked against `b2b4cae` on 2026-12-21. Related pre-edit claims share rows. Scores describe evidence support.

16 claim groups. Verified (V) 1 · Paraphrase (P) 5 · Weak (W) 0 · Not found or mismatched (N) 1 · Rejected (R) 0 · Unverified (U) 9.

## ai-marketing/ai-measurement-attribution

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,27,81 | Last-click, 40/20/40 allocation and holdout impact | U | N/A | - | Reframed last click and holdout as model and method. U-shape is an illustration. |
| 39 | 76.7% to 34.5% proves 55% more accuracy | N | 0.0 | aca | 42.2 percentage points fewer unattributed visits, about 55% relative. Accuracy requires another benchmark. |
| 47,49 | Google Ads 200/2,000 recommendation and GA4 removed models November 2023 | V | 1.0 | ads | Kept recommendation rather than eligibility threshold. GA4 documentation supports deprecations. |
| 69,70,71,95 | Walmart 53% engagement and 29% ROI, universal MMM history | U | N/A | - | Removed unsupported lifts and history threshold. |
| 113 | April 2025 Chrome retained user choice | P | 0.8 | chrome | Kept dated platform decision. |

## ai-marketing/automating-content-pipelines

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 26,28,29,41,45,46,47,48,51,54 | 96%, 94%, 34/14%, 79%, 171%, 50–60%, costs and payback | U | N/A | - | Removed untraceable composites. PwC’s 79% refers to respondents saying adoption was underway, not verified production deployments. |
| 62 | 70+ AI nodes, 80% of flows, 8,000+ apps | U | N/A | - | Removed unverified or time-sensitive tool counts and recommendations. |
| 116,117,118 | Zscaler 10x content production and 60% attendance proves quality | P | 0.8 | gold | Kept vendor-reported observations, separated attendance from post-event quality. |
| 146,150,152,164,165,166,174,175,177,178,198 | HubSpot/Buffer performance, editing reductions, voice and detection figures | U | N/A | - | Removed unsupported figures and replaced with review workflow and example. |

## ai-marketing/choosing-marketing-automation-stack

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 14,15,16,116,124,132 | $83,200 annual estimate, 64%, 32%, 3x and $5.44 ROI | U | N/A | - | Removed figures without primary support for the stated populations. |
| 25,26,27 | Triage case 80 weekly hours | P | 0.8 | triage | Kept as overall compliance-team implementation result. |
| 49,50,51 | Booxi 20–30 hours, 90 workflows and $100k per year | P | 0.8 | booxi | Kept customer estimates of weekly workflow savings and annual savings from the broader implementation. Removed the asserted chronological sequence. |
| 57,59 | 78 and 2.6 candidate ratios | U | N/A | - | Examples checked: 3×52/2=78 and 1×52/20=2.6. |

## ai-marketing/mcp-marketing

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 13,14,15,29,31,33,35,38,152,173 | 97M, 970x, server totals, universal adoption, savings and 15.1% causal lift | U | N/A | - | Removed time-sensitive adoption and uncontrolled outcome claims. Retained official protocol definition. |
| 48,49,50,115,121 | Exact case timings, early quality issue, case timeline | U | N/A | - | Replaced with a hypothetical read-only check and official HubSpot example. |
| 129,131,132,133 | HubSpot first major CRM, January beta, April GA and 38% share | P | 0.8 | hubmcp | Kept April 13, 2026 GA, object-specific read/write and existing permissions. Removed unverified first and share claims. |

## Evidence

Fetched 2026-12-21.

| ID | Tier | Source | Short passage |
| --- | --- | --- | --- |
| aca | T1 | [Trust Insights case](https://www.trustinsights.ai/expertise/case-studies/google-analytics-audit-and-attribution/) | “Unattributed traffic dropped from 76.7% to just 34.5%” |
| ads | T1 | [Google Ads help](https://support.google.com/google-ads/answer/6394265) | “we recommend having at least 200 conversions and 2,000 ad interactions in supported networks within a 30-day period” |
| ga | T1 | [Google Analytics help](https://support.google.com/analytics/answer/10596866) | “The first click, linear, time decay, and position-based attribution models are no longer available as of November 2023.” |
| chrome | T1 | [Privacy Sandbox announcement](https://privacysandbox.google.com/blog/privacy-sandbox-next-steps) | “maintain our current approach to offering users third-party cookie choice in Chrome” |
| gold | T1 | [Goldcast customer stories](https://www.goldcast.io/customer-stories) | “they made post-event content creation 10x faster while driving nearly 60% webinar attendance” |
| triage | T1 | [HubSpot Triage case](https://www.hubspot.com/case-studies/triage-staffing) | “saving the compliance team an average of 80 hours a week” |
| booxi | T1 | [HubSpot Booxi case](https://www.hubspot.com/case-studies/booxi) | “Bertrand estimates savings of around 20-30 hours a week” |
| spec | T1 | [MCP documentation](https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro) | “MCP (Model Context Protocol) is an open-source standard for connecting AI applications to external systems.” |
| hubmcp | T1 | [HubSpot developer changelog](https://developers.hubspot.com/changelog/remote-hubspot-mcp-server-is-now-generally-available) | “The remote HubSpot MCP server is graduating from beta and is now generally available to all HubSpot accounts.” |
