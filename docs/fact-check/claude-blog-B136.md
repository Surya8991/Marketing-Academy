# Claude Blog fact-check · Batch 136

Checked baseline MDX at `b2b4cae` on 2026-12-21. Lines describe pre-edit text. Scores measure support in the fetched text.

36 claim groups. Verified (V) 6 · Paraphrase (P) 16 · Weak (W) 0 · Not found or mismatched (N) 2 · Rejected (R) 0 · Unverified (U) 12.

## seo/aeo

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 18,47,55,69,70,75,86 | One universal answer-engine path | U | N/A | - | Kept conceptual diagram with conditional retrieval. |
| 26,29,30,31,123 | Vercel signup figures and trajectory | U | N/A | - | X returned no readable evidence. Removed. |
| 37 | 8% versus 15%, 900 adults in March 2025 | V | 1.0 | pew | Kept sampled visit measures and caveat. |
| 90,91,93,95,139 | Index, snippets and markup | P | 0.8 | google | Added Search Console site inclusion and retained optional schema. |
| 104,110,114,118 | 40–60 words as winning formula | U | N/A | - | Kept the number as writing exercise and removed success labels. |
| 125 | Three domains collectively 15% | V | 1.0 | pew | Kept scope. |
| 141 | HowTo retirement in 2023 | V | 1.0 | how | Kept Google notice. |
| 141 | FAQ retirement in May 2026 | V | 1.0 | faq | Kept Google notice. |
| 152,154,155,156,157,158 | Reddit rankings and causes | U | N/A | - | Removed cross-service claims and retained citation review. |
| 185,187 | Referral scenario | U | N/A | - | Kept hypothetical. 8/200 = 4% and 30/1000 = 3%. |

## seo/duplicate-thin-content

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 4,14,16,20 | Every duplicate creates sitewide penalty | N | 0.0 | canon | Removed and specified canonical signals. |
| 21,39,59,81,101 | Robots blocking and noindex | P | 0.8 | noidx | Corrected recrawl requirement. |
| 23,60,104,121 | Helpful Content and ranking benefit | P | 0.8 | rank | Used March 2024 transition and removed universal merit inference. |
| 24,98,99 | Low traffic and index status equal quality diagnosis | U | N/A | - | Used inspection. |
| 32,33,34,35,36 | Common duplicates and syndication | P | 0.8 | canon | Kept operational examples and removed most-common claim. |
| 44,48,49,50,51,53 | CNET estimated traffic lift and causal story | U | N/A | - | Removed secondary case. |
| 58,65,67,79,82,83 | Canonical, relevant redirects and 40-page example | P | 0.8 | canon | Made hypothetical and removed 2-month results. |
| 109,113,114,115,116 | HouseFresh loss, diagnosis and recovery | U | N/A | - | Removed unsupported diagnosis and outcome story. |

## seo/ecommerce-product-page-seo

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 22,23,29,48,52,53,55 | Variant effects and eligibility | P | 0.8 | variant | Distinguished selector and multipage canonical models. |
| 38,39,40,41 | Auto Body case | P | 0.8 | inflow | Kept agency comparison and rounded figures. |
| 24,29,81,85,86,87,88,90 | Markup effect and field rules | P | 0.8 | sd | Removed automatic eligibility or CTR gain and used official requirements. |
| 59,61,112,117 | One store indexes and length wins | U | N/A | - | Use buyer-specific detail. |
| 64 | Filter crawling and canonical management | P | 0.8 | facet | No blanket rule for all filters. |
| 69,73,74,75,76 | Wine-store case figures and causal impact | U | N/A | - | Removed anecdote. |
| 96,98,99,100,101,103,119 | Stock and redirects | P | 0.8 | stock | Scoped advice to availability and relevant replacements. |
| 107,109,110,120 | Certain intent and weaker rankings | U | N/A | - | Kept role examples without certainty. |

## seo/llms-txt-ai-crawler-management

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 13,33,35,40 | Document purpose | P | 0.8 | proposal | Kept proposal and no guarantee. |
| 14,113 | Search ignores llms.txt | V | 1.0 | google | Kept. |
| 24,25,26,27,28 | Automatic generation and 5,000 sites | P | 0.8 | mint | Kept deploy behavior only. |
| 48,52,53,54 | Share of blocked sites cited and GPTBot 88.2% | N | 0.0 | buzz | Corrected denominator to cited domains and agent to Google-Extended. |
| 15,16,59,64,65,68,71,90,92 | Training, search and user agents | P | 0.8 | oai | Kept distinct controls and no privacy guarantee. |
| 75,78,99 | Claude agents and roles | P | 0.8 | anth | Kept distinction and vendor documentation. |
| 82,90 | Perplexity search bot | P | 0.8 | perp | Kept automated search; separate user fetches. |
| 86,90 | Google-Extended scope | P | 0.8 | gctl | Added separate Search Console control. |
| 100 | Specific user-agent groups | V | 1.0 | robots | Kept precedence guidance. |
| 96,101,103,106,114,116,117 | Time needed and universal cadence | U | N/A | - | Removed arbitrary timing and broad promises. |

## Evidence

Opened 2026-12-21. Evidence tier reflects the type of source.

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| pew | T2 | [www.pewresearch.org](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) | “8% of all visits” … “15% of visits” … “15% of the sources that were listed in the AI summaries” |
| google | T1 | [developers.google.com](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | “a page must be indexed and eligible to be shown in Google Search with a snippet” … “must be included in Search generative AI features” |
| how | T1 | [developers.google.com](https://developers.google.com/search/blog/2023/08/howto-faq-changes) | “As of September 13, Google Search no longer shows How-to rich results on desktop” |
| faq | T1 | [developers.google.com](https://developers.google.com/search/updates) | “This feature will no longer appear in Google Search starting May 7, 2026.” |
| canon | T1 | [developers.google.com](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) | “consolidate the signals they have for the individual URLs” |
| noidx | T1 | [developers.google.com](https://developers.google.com/search/docs/crawling-indexing/block-indexing) | “the page or resource must not be blocked by a robots.txt file” |
| rank | T1 | [developers.google.com](https://developers.google.com/search/docs/ranking/ranking-systems-guide) | “In March 2024, it evolved and became part of our core ranking systems” |
| variant | T1 | [developers.google.com](https://developers.google.com/search/docs/appearance/structured-data/product-variants) | “one distinct canonical URL for the overall ProductGroup” … “preselect each variant directly with a distinct URL” |
| inflow | T2 | [www.goinflow.com](https://www.goinflow.com/blog/case-study-pruning-leads-growth/) | “Revenue went up more than 28%” … “sessions increased by about 31%” |
| sd | T1 | [developers.google.com](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) | “Using structured data enables a feature to be present, it does not guarantee that it will be present.” |
| facet | T1 | [developers.google.com](https://developers.google.com/crawling/docs/faceted-navigation) | “crawling faceted URLs tends to cost sites large amounts of computing resources” |
| stock | T1 | [support.google.com](https://support.google.com/merchants/answer/6324448?hl=en) | “Availability” |
| proposal | T1 | [llmstxt.org](https://llmstxt.org/) | “The /llms.txt file” |
| mint | T1 | [www.mintlify.com](https://www.mintlify.com/blog/what-is-llms-txt) | “If you're on Mintlify, this happens automatically on every deploy.” |
| buzz | T2 | [www.buzzstream.com](https://www.buzzstream.com/blog/news-block-ai-bots-citations/) | “% of cited domains blocking” … “ChatGPT-User” … “70.6%” … “Google-Extended” … “88.2%” |
| oai | T1 | [developers.openai.com](https://developers.openai.com/api/docs/bots) | “Because these actions are initiated by a user, robots.txt rules may not apply.” |
| anth | T1 | [support.claude.com](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) | “Claude-SearchBot navigates the web to improve search result quality for users.” |
| perp | T1 | [docs.perplexity.ai](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) | “Since a user requested the fetch, this fetcher generally ignores robots.txt rules.” |
| gctl | T1 | [developers.google.com](https://developers.google.com/search/docs/fundamentals/gen-ai-controls) | “Stay on Google Search (including AI Overviews and AI Mode), but limit AI model training and grounding on other Google generative AI products” |
| robots | T1 | [developers.google.com](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec) | “the most specific user agent that matches the crawler's user agent” |
