# Claude Blog fact-check · Batch 116

Checked against local MDX at `b2b4cae` on 2026-12-21. Lines refer to the pre-edit text. Scores measure support in the fetched source.

35 claim groups. Verified (V) 7 · Paraphrase (P) 12 · Weak (W) 0 · Not found or mismatched (N) 2 · Rejected source (R) 1 · Unverified (U) 13.

## seo/image-seo-visual-search

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 10 | Lens searches and shopping share | V | 1.0 | lens | Kept the date and denominators. |
| 16,19,26,30,92,97,98 | Metadata, filenames, discovery and markup | P | 0.8 | image | Removed word limit and ranking claims. |
| 17,32,55 | WebP 25–35% smaller | P | 0.8 | webp | Used 25–34% for comparable lossy exports. |
| 32,56,123 | AVIF 50% smaller and universal default | U | N/A | - | Replaced with tests. |
| 58 | Picture fallback | P | 0.8 | picture | Retained fallback behavior. |
| 38,44 | Pinterest image compression caused lift | U | N/A | - | Removed isolated causal attribution. |
| 62,71 | Forever 21 purchase value | U | N/A | - | Existing source inaccessible. Removed case. |
| 18,74,76,80,84,101,124,125,126 | Pixel-only matching, rankings and adoption | U | N/A | - | Removed weighting and shopper share claims. |
| 106,112,118 | Loafer image weights | U | N/A | - | Labeled hypothetical. 58 KB is 60% below 145 KB. |

## seo/multi-location-franchise-seo

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 18,44,47,79,156 | Near-duplicate pages suppress both URLs | N | 0.0 | doorway | Changed to documented doorway pattern. |
| 19,22 | 847 campaigns, 73%, 68% and 6% to 45% | U | N/A | - | BiziQ fetch unavailable. Removed. |
| 31,33,34,35 | BODYBAR rollout and results | V | 1.0 | body | Retained first-party agency comparison. |
| 98,157 | 150–200 unique words | U | N/A | - | Used branch-specific tasks. |
| 107,110,111 | SIXT rollout and actions | V | 1.0 | sixt | Kept the reported scope. Removed year and ranking claims. |
| 20,116,120,121,122,123,125,158 | Groups and scale thresholds | P | 0.8 | groups | Retained shared access and removed arbitrary staffing thresholds. |
| 136 | Gym case, 60 locations and 34% uplift | U | N/A | - | Recast as hypothetical. |
| 147 | LocalBusiness markup | P | 0.8 | local | Used it to describe the specific branch. |
| 148,149,150 | Canonical guarantees and sitemap thresholds | U | N/A | - | Removed guarantees and thresholds. |

## seo/schema-structured-data

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 12,17,19,20,80,114 | Rich results, types, eligibility and formats | P | 0.8 | intro | Kept eligibility and preferred-format guidance. |
| 29,32,34 | Jobrapido percentages | P | 0.8 | jobs | 182% refers to overall organic traffic. Scoped each outcome. |
| 127,129 | Rotten Tomatoes and Nestlé CTR comparisons | V | 1.0 | intro | Kept the distinction between marked-up pages and result appearance. |
| 132 | CTR exercise | U | N/A | - | Explicit hypothetical. 40/1,000 to 50/1,000 is 4% to 5%, one point and 25% relative. |
| 140 | Visible content requirement | P | 0.8 | policy | Linked official policy. |
| 156 | HowTo retirement | V | 1.0 | howto | Kept 2023. |
| 156 | FAQ retirement | V | 1.0 | faq | Kept May 2026. |
| 19,165 | Required special AI markup | P | 0.8 | ai | Confirmed optional structured data. |
| 175,177,181 | 19.72% AI Overview visibility | P | 0.8 | schema | Scoped to tracked substring and attributed to vendor. |

## seo/seo-site-migrations

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 13,15 | Failure, improvement, and two decline benchmarks | R | 0.0 | roundup | Removed roundup generalizations and loosely scoped cases. |
| 14,97,129 | Normal dips and migration hangover cutoffs | U | N/A | - | Removed calendar cutoffs and outcomes. |
| 17,129 | 523 days to ranking recovery, 17% never recover | N | 0.0 | study | Study used estimated traffic and a 1,000-day cutoff. |
| 16,25,30,85,89,91,115,116,117,126 | Redirect and launch rules | P | 0.8 | move | Allowed relevant consolidation and removed unsupported rankings of failure causes. |
| 38,41,43 | PinkNews results and attribution | U | N/A | - | Removed uncertain metric attribution. |
| 93 | Change of Address | P | 0.8 | address | Scoped to an eligible move after redirects. |
| 95,125 | Six to eight weeks minimum | U | N/A | - | Monitor using baselines while the move progresses. |
| 103,104,106,107,109 | Today's Closeout redirects and clicks | V | 1.0 | close | Kept agency-reported figures and relative time. |

## Evidence

Fetched 2026-12-21.

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| lens | T1 | [blog.google](https://blog.google/products-and-platforms/products/shopping/visual-search-lens-shopping/) | “nearly 20 billion visual searches every month” … “20 percent of all Google Lens searches are shopping-related.” |
| image | T1 | [developers.google.com](https://developers.google.com/search/docs/appearance/google-images) | “the filename can give Google very light clues about the subject matter of the image.” |
| webp | T1 | [developers.google.com](https://developers.google.com/speed/webp) | “lossy images are 25-34% smaller than comparable JPEGs at equivalent quality.” |
| picture | T2 | [developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/picture) | “It provides a fallback in case none of the offered `<source>` elements are able to provide a usable image.” |
| doorway | T1 | [developers.google.com](https://developers.google.com/search/docs/essentials/spam-policies) | “Having multiple domain names or pages targeted at specific regions or cities that funnel users to one page” |
| body | T2 | [www.oneupweb.com](https://www.oneupweb.com/case-studies/franchise-local-homepages/) | “+115.9% sessions YoY” … “+198.1% conversions YoY” |
| sixt | T2 | [www.yext.com](https://www.yext.com/customers/sixt) | “1,312 owned and 400 franchise locations” … “an increase of 29% in Google Customer Actions over the previous year” |
| groups | T1 | [support.google.com](https://support.google.com/business/answer/6085339) | “Business groups provide a more secure way to manage and share access to your Business Profiles with co-workers.” |
| local | T1 | [developers.google.com](https://developers.google.com/search/docs/appearance/structured-data/local-business) | “With Local Business structured data, you can tell Google about business hours, different departments within a business” |
| intro | T1 | [developers.google.com](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data) | “100,000 unique pages” … “25% higher click-through rate” … “82% higher click through rate” |
| jobs | T1 | [developers.google.com](https://developers.google.com/search/case-studies/jobrapido-case-study) | “overall organic traffic grew by 182%” … “395% increase in new user registrations from organic traffic” … “35% drop in user bounce rate” |
| policy | T1 | [developers.google.com](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) | “Don't mark up content that is not visible to readers of the page.” |
| howto | T1 | [developers.google.com](https://developers.google.com/search/blog/2023/08/howto-faq-changes) | “As of September 13, Google Search no longer shows How-to rich results on desktop” |
| faq | T1 | [developers.google.com](https://developers.google.com/search/updates) | “This feature will no longer appear in Google Search starting May 7, 2026.” |
| ai | T1 | [developers.google.com](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | “Structured data isn't required for generative AI search, and there's no special schema.org markup you need to add.” |
| schema | T2 | [www.schemaapp.com](https://www.schemaapp.com/schema-markup/case-study-entity-linking-increases-aio-visibility/) | “we observed a 19.72% increase in AI Overview visibility for keywords containing “entit.”” |
| roundup | T4 | [www.digitalapplied.com](https://www.digitalapplied.com/blog/seo-site-migration-2026-zero-traffic-loss-playbook) | “third-party study, 892 domains” |
| study | T2 | [www.searchenginejournal.com](https://www.searchenginejournal.com/how-long-should-an-seo-migration-take/501859/) | “523 days for Domain B” … “17% of domain migrations in the sample didn’t see organic traffic return to the same levels after 1,000 days.” |
| move | T1 | [developers.google.com](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) | “if you have consolidated content previously hosted on multiple pages to a new single page, you can redirect the older URLs” |
| address | T1 | [support.google.com](https://support.google.com/webmasters/answer/9370220) | “Use this tool after you've moved and redirected your site.” |
| close | T2 | [makdigitaldesign.com](https://makdigitaldesign.com/platforms/bigcommerce-blog/fixing-todays-closeouts-seo-after-a-failed-ecommerce-migration/) | “over 15,000 incorrect redirects” … “Within just two months, their daily organic clicks dropped from 70 to zero” |
| gallery116 | T1 | [Google Search gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery) | “Structured data markup that Google Search supports” |
| tool116 | T1 | [Google Rich Results Test](https://search.google.com/test/rich-results) | “Does your page support rich results?” … “Enter a URL to test” |
