# Claude Blog fact-check · Batch 65

Checked against local MDX at `b2b4cae` on 2026-12-21. The four assigned MDX files matched the baseline before editing. Line numbers refer to that baseline. Scores describe support from the opened source.

31 claim groups. Verified (V) 4 · Paraphrase (P) 17 · Weak (W) 0 · Not found or mismatched (N) 2 · Rejected source (R) 0 · Unverified (U) 8.

## seo/video-seo

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 14,18 | Consumer survey and platform size | P | 0.8 | ad | Kept 2024 and 2026 sample findings, removed unsupported market rank. |
| 22,32 | Exact ranking hierarchy, subscriber weights and session watch time | N | 0.0 | yt | Used published Search factors and query-specific viewing example. |
| 26,76,78 | CTR thresholds and duplicate-upload A/B advice | P | 0.8 | ab | Used eligible built-in experiment and interpreted metric by source. |
| 40 | Chapters and retention uplift | P | 0.8 | ch | Kept navigation guidance and removed unsupported lift. |
| 42,52 | Arc'teryx organic results | P | 0.8 | elk | Kept attributed headline metrics, removed unverified granularity. |
| 60,68,94,98 | TikTok search rankings and duration prescription | P | 0.8 | tt | Used Creator Search Insights and dropped unconfirmed ranking weights. |
| 103,119 | Structured data and guaranteed results | P | 0.8 | vd | Clarified crawlability and eligibility. |
| 107,116 | VideoObject JSON sample | P | 0.8 | sc | Kept illustrative documented fields. |
| 125,130 | Vidio search performance | V | 1.0 | vid | Kept qualified rates and timeline. |
| 26 | CTR metric definition | V | 1.0 | yctr | Defined registered impressions. |

## social/employee-advocacy-programs

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 13,19 | Athletico 40% reach result | P | 0.8 | hoo | Kept vendor result, removed spending and production claims. |
| 22,24,26,32 | Unsupported multiples and trust or growth causality | U | N/A | - | Replaced with scoped sample and pilot guidance. |
| 26,81 | LinkedIn sample and relative uplift | P | 0.8 | mc | Corrected researcher and engagement values. |
| 43,47 | Employee endorsement disclosures | V | 1.0 | ft | Used FTC guidance for US endorsements. |
| 50,70 | Leadership and AI statistics | P | 0.8 | dsm | Kept leadership finding and removed unnecessary benchmarks. |
| 57,63 | Dropbox CPC comparison | P | 0.8 | drop | Kept publicly discussed program and removed unverified cross-channel comparison. |

## social/social-listening

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,14,29,40,218,219 | Market sizing, unsupported adoption, satisfaction and causal ROI | U | N/A | - | Removed unverified industry figures and scoped effects. |
| 60,69,180 | Samsung markets and trend story | P | 0.8 | bw | Used partner's reported cross-market rollout without jingle causality. |
| 96,205,221 | Universal sentiment precision and sample size | U | N/A | - | Recommended checking audience-specific sample. |
| 101,107,186 | Crayola processing and trend detection | P | 0.8 | cr | Used Emplifi vendor experience, removed sell-through attribution. |
| 189,195 | McDonald's and Grammarly internal workflow claims | U | N/A | - | Removed unsupported attributions. |
| 197,199 | Patiswiss complaint and response | P | 0.8 | pat | Kept public complaint and response, removed first-hour tool claim. |
| 116,173,211 | Escalation and tool coverage rules | U | N/A | - | Reframed as local measurements and data-access decisions. |

## tools/marketing-data-stack-2026

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 13,20,26,40 | Source events and refund trace | U | N/A | - | Kept synthetic example and corrected system boundaries. |
| 42,68 | Vendor acquisition, connector counts and comparative costs | U | N/A | - | Removed unsupported corporate ownership, pricing and preference. |
| 60 | Separate BigQuery billing components | V | 1.0 | bg | Linked official pricing. |
| 74,78 | dbt models and data freshness | P | 0.8 | db | Used model guidance, removed automatic freshness guarantee. |
| 84,94 | Ramp activation case | P | 0.8 | ra | Attributed 25% pipeline figure to provider's personalization case. |
| 98,112 | Reverse ETL destinations and scheduling | P | 0.8 | ra | Reframed as delivery with eligibility and reconciliation. |
| 118,126 | Bundled Looker pricing | N | 0.0 | lo | Corrected separate pricing and removed generic cost assumptions. |
| 130,156 | Universal warehouse, refresh and drift claims | U | N/A | - | Replaced with testable data contracts and handoffs. |

## Evidence

Fetched 2026-12-21. T1 denotes official guidance or a primary disclosure. T2 denotes original reporting by a case participant or study authors. T3 denotes secondary reporting and T4 denotes a rejected commercial roundup. Ellipses separate excerpts.

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| ad | T1 | [www.adobe.com](https://www.adobe.com/express/learn/blog/using-tiktok-as-a-search-engine) | “Nearly half of consumers surveyed (49%) used TikTok as a search engine in 2026. This is up from 41% of consumers in our 2024 survey” |
| yt | T1 | [support.google.com](https://support.google.com/youtube/answer/16090438) | “how well the title, tags, description, and video content match your search query” |
| ch | T1 | [support.google.com](https://support.google.com/youtube/answer/9884579) | “Video Chapters” |
| ab | T1 | [support.google.com](https://support.google.com/youtube/answer/16391400) | “A/B test titles & thumbnails” |
| elk | T2 | [elkhq.com](https://elkhq.com/case-studies/seo/arcteryx-youtube/) | “+386% Google Search Views and +204% YouTube Traffic” |
| tt | T1 | [newsroom.tiktok.com](https://newsroom.tiktok.com/creator-search-insights?lang=en) | “Get inspired with Creator Search Insights” |
| vd | T1 | [developers.google.com](https://developers.google.com/search/docs/appearance/video) | “Video SEO Best Practices” |
| sc | T1 | [developers.google.com](https://developers.google.com/search/docs/appearance/structured-data/video) | “Video (VideoObject, Clip, BroadcastEvent) Schema Markup” |
| vid | T1 | [developers.google.com](https://developers.google.com/search/case-studies/vidio-case-study) | “an increase of ~3x video impressions and close to 2x video clicks on Google Search” |
| hoo | T2 | [blog.hootsuite.com](https://blog.hootsuite.com/employee-advocacy/) | “boosting engagement and growing reach by 40%” |
| mc | T1 | [metricool.com](https://metricool.com/linkedin-trends/) | “2.60% vs. 1.60% for company pages” |
| ft | T1 | [www.ftc.gov](https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking) | “employees endorsing the post should disclose their relationship to the company” |
| dsm | T1 | [dsmn8.com](https://dsmn8.com/blog/employee-advocacy-benchmarks-for-2026/) | “79.5% of programs now involve senior executives” |
| bw | T2 | [www.brandwatch.com](https://www.brandwatch.com/case-studies/samsung/) | “track consumer conversations, emerging trends, campaign performance, and potential crises across 43 European markets” |
| cr | T2 | [emplifi.io](https://emplifi.io/customers/how-crayola-turned-social-buzz-into-real-time-insights/) | “Faster detection and response to emerging trends” |
| pat | T2 | [rsisinternational.org](https://rsisinternational.org/journals/ijriss/articles/corporate-reputation-and-crisis-management-in-social-media-the-patiswiss-case-study/) | “a user on LinkedIn posted a picture of moldy chocolate bought from Patiswiss” |
| bg | T1 | [cloud.google.com](https://cloud.google.com/bigquery/pricing) | “BigQuery pricing” |
| db | T1 | [docs.getdbt.com](https://docs.getdbt.com/docs/build/sql-models) | “SQL models” |
| ra | T2 | [hightouch.com](https://hightouch.com/customers/ramp) | “Created a personalization engine that generates 25% of all sales pipeline” |
| lo | T1 | [cloud.google.com](https://cloud.google.com/looker/pricing) | “Looker pricing” |
| drop | T2 | [dsmn8.com](https://dsmn8.com/blog/employee-advocacy-masterclass-with-dropbox-podcast/) | “Have a rolling onboarding process.” |
| yctr | T1 | [support.google.com](https://support.google.com/youtube/answer/7628154) | “Impressions click-through rate measures how often viewers watched a video after seeing a registered impression on YouTube.” |
| yt65 | T1 | [YouTube CTR guidance](https://support.google.com/youtube/answer/7628154) | “Differences in click-through-rate might be due to traffic sources, rather than the title or thumbnail.” |
| drop65 | T2 | [Dropbox interview](https://dsmn8.com/blog/employee-advocacy-masterclass-with-dropbox-podcast/) | “we positioned the use of this tool as THE way that we would be promoting the announcement” |
