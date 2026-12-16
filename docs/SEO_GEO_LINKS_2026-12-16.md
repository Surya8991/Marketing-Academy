# External lesson resources and editorial evidence · 16 December 2026

This appendix records the resource and lesson-content checks for the Academy audit. Counts describe the local production build and the public destinations linked from it. They do not establish what is deployed.

## P1 · Repair stale learning resources

The original 642 canonical lessons resolved to **10,853 resource placements and 8,955 unique URLs**. Of those, 330 distinct web links failed twice, affecting 339 placements across 206 lessons. We removed a placeholder video ID from both the curated list and the authored fallback in `fundamentals/flywheel`. The resolved-list test now rejects invalid YouTube IDs.

| Original resource type | Unique URLs | Evidence |
|---|---:|---|
| Articles, courses, docs and tools | 3,587 | Contacted 3,444 original URLs, including redirects and failed connections. See breakdown below. |
| YouTube video destinations | 5,052 | Checked URL structure across all 6,092 placements. Of 75 frequently reused videos sampled through YouTube oEmbed, 72 returned HTTP 200 and three returned 401. Playback and language were not verified. |
| YouTube channel searches | 316 | These 841 fallback placements were checked for search parameters and language coverage only. A channel search can yield zero results. |

### Web responses

| Last observed result | Unique URLs | Interpretation |
|---|---:|---|
| Direct HTTP 2xx | 2,429 | Includes three 202s. A successful response does not prove content quality or availability without login. |
| Redirect to HTTP 2xx | 392 | The next endpoint answered. A redirected landing page may have changed topic. |
| Direct HTTP 404 or 410 twice | 275 | 261 returned 404, 14 returned 410. |
| First redirect destination returned 404 or 410 twice | 55 | 54 returned 404, one returned 410. |
| Single HTTP 404 | 3 | No second confirmation, retained for review. |
| Other redirects | 106 | Destination unavailable, blocked or another redirect. |
| Other unresolved responses | 184 | Includes 117 HTTP 403s, six 429s, 14 DNS failures, 19 timeouts and 28 other responses or connection errors. |
| No request sent | 143 | Requests stopped for hosts that refused access or rate-limited checks. |

**Local fix.** Corrections span `src/lib/lesson-resources.ts` and `src/content/<category>/<slug>.mdx`. Of 285 affected curated entries, 20 were replaced and 265 retired. Of 110 affected authored entries, 56 overlapped the curated set. The two catalogs deduplicate at render time. Replacements include [Mailchimp’s A/B guide](https://mailchimp.com/help/create-ab-tests/), [Google Ads’ Search campaign instructions](https://support.google.com/google-ads/answer/9510373), [GoAccess](https://goaccess.io/) and [HubSpot’s event press release template](https://www.hubspot.com/resources/templates/event-press-release). No live blocklist was added.

**Verification.** Re-running the resolver after edits yielded **10,537 placements and 8,638 distinct URLs**. None of the 330 repeatedly failing URLs or the malformed video remained. All 1,194 existing lesson tabs stayed populated, comprising 395 Watch, 641 Read and 158 Tools tabs. Counting language search links as Watch would incorrectly add 247 lessons with no direct video. These counts include inactive tabs without visible anchors in the initial HTML.

## P1 · Repair evidence in lesson bodies

Eight inline links in six lessons also pointed to failing URLs. The following corrections replace unsupported comparisons and preserve the distinction between observed data and practice scenarios.

| File under `src/content` | Correction and source |
|---|---|
| `content/ebooks-whitepapers.mdx` | Scoped the registration comparison to NetLine’s own platform. [2025 report, pp. 4 and 24](https://s3.amazonaws.com/media.mediapost.com/uploads/NETLINE_2025_b2B.pdf) |
| `content/content-moats.mdx` | Replaced generic multipliers with [Ahrefs’ example from its own blog](https://ahrefs.com/blog/linkable-assets/) and a hypothetical local study. |
| `email/whatsapp-marketing.mdx` | Replaced a promised conversion lift with a control-group exercise and [Meta’s April 2025 messaging guidance](https://about.fb.com/news/2025/04/ways-to-manage-your-businesses-chats-on-whatsapp/). |
| `analytics/data-warehouses.mdx` | Replaced market estimates and an unverified attribution with [Google’s export limits](https://support.google.com/analytics/answer/9358801) and [Hightouch’s JAKALA example](https://hightouch.com/customers/jakala). |
| `psychology/trust-and-credibility-signals.mdx` | Removed two unsupported trust percentages. [Stanford credibility guidelines](https://credibility.stanford.edu/guidelines/index.html) and [FTC dark patterns report](https://www.ftc.gov/reports/bringing-dark-patterns-light) |
| `cro/friction-audit.mdx` | Separated [cart abandonment across studies](https://baymard.com/blog/cart-abandonment-rate) from [checkout usability ratings](https://baymard.com/blog/current-state-of-checkout-ux). Replaced unsourced percentages with checks a reader can perform. |

A separate spot check of `seo/keyword-research.mdx` identified a 90.63% figure attributed to a 2023 study. [Ahrefs’ 2023 report](https://ahrefs.com/blog/search-traffic-study/) gives 96.55% for a sample of roughly 14 billion pages in its own index. Scope any use of that figure to that sample. Source presence is not a claim-by-claim fact check.

## P2 · Editorial and access follow-up

- **Titles and overlap.** No identical canonical lesson headlines, descriptions or normalized article bodies. The closest pair by five-word Jaccard similarity was [Automation and Drip Flows](../src/content/email/automation-drips.mdx) and [Email Automation Flows](../src/content/email/automation-flows.mdx) at 8.17%. Both introduce trigger-based sequences. Give the first a worked drip schedule and the second a branching customer journey with exit conditions. Link the two and review actual query overlap before merging. The two analyst-relations lessons have distinct headlines and canonicals. All 13 cross-listed routes pointed to the expected source categories.
- **Depth and answers.** Approximate article word counts ranged from 621 to 2,449, with a median of 1,242. Thirty were below 700. Review short lessons for missing examples before expanding. Of 642 articles, 145 contained a table, 275 an ordered list, 52 a question in an H2 and 50 a dedicated FAQ with four questions. All 50 emitted FAQ markup. Add questions only where the learner needs a specific answer.
- **Attribution and freshness.** Each canonical lesson had a byline, an About link, matching author profiles in structured data and publication/revision dates matching the Git-derived file. Pre-change modification dates ranged from 13 June to 14 December 2026. Of 86 lessons without an explicit four-digit year in rendered prose, 51 contained at least one percentage. Review those claims first. A percentage may be example arithmetic. The pre-change [lesson source audit](LESSON_AUDIT.md) matched 450 lessons to inline links and the remaining 192 to case-study citations. Rebuild lesson dates after committing editorial changes, following Rule 83.
- **Language and access.** The same video URL appeared under more than one language across lessons in 75 cases. Review the audio and available captions before changing labels. An example is [this metrics video](https://www.youtube.com/watch?v=Xsz1QuYExSI), classified English in `fundamentals/marketing-math` and Hindi in `analytics/marketing-kpis-okrs`. Check the remaining 4,977 video URLs in a paced follow-up. Keep blocked destinations distinct from removals.
- **Three single failures.** Manually check [Hotjar recording help](https://help.hotjar.com/hc/en-us/categories/115001323087-Recordings), [Investopedia key person insurance](https://www.investopedia.com/terms/k/key-person-insurance.asp) and [Segment8’s PMM report](https://blog.segment8.com/posts/state-of-product-marketing-2025-pmm-not-going-anywhere/). A single failure is insufficient grounds for deletion.

## Reproduce the checks

1. Run `node --import tsx --test tests/lesson-resources.test.ts tests/seo-data.test.ts`. Use `flatLessons()` from `src/lib/curriculum.ts`, skipping `sourceCategory`. Parse each MDX resource array with the TypeScript literal parser in the resource test. Call `resolveResources(authored(id), categorySlug, slug)` and flatten articles, docs, tools, each language’s videos and channel searches. Keep the canonical ID for every URL.
2. Group by exact URL. Strip only the fragment before an HTTP check. Issue HTTPS GETs to public destinations without credentials, one active request per host and a one-second pause between requests to a host. This run used a seven-second timeout, up to 19 concurrent hosts, and deferred additional requests to hosts returning 403, 429 or 451. Check redirects separately. Recheck missing responses, distinguish challenge pages, and never classify a timeout as a 404. For YouTube, rank by reuse and sample the first 75 through oEmbed. These are point-in-time results.
3. After `npm run build`, inspect `.next/server/app/learn/<category>/<slug>.html`. Exclude trailing resources, preformatted blocks, SVG, scripts and styles from article text. Compare normalized lowercase word sequences using intersection over union of distinct five-word sequences. Check the author and dates against `src/lib/author.ts`, `src/lib/lesson-dates.ts` and the Git history rules in `scripts/lesson-dates.mjs`.
4. Rerun the inventory after changes. Compare old and new lesson/tab pairs and check for residual URLs from the table below. Check resource replacements in the rendered tabs. Code tests do not prove future destination availability.

## Evidence register · 330 original URLs

Each status below was observed twice at the failing endpoint. The source column identifies the pre-edit recommendation. A redirect row records the original URL and the endpoint tested. These are historical failure records, not recommended links.

| Canonical lesson ID | Source | Status | Original destination and redirect if applicable |
|---|---|---|---|
| `fundamentals/what-is-marketing` | Curated | 404 | `https://seths.blog/2018/10/marketing-is-not-advertising/` |
| `fundamentals/mission-vision-values` | Curated | 404 | `https://builtin.com/articles/patagonia-mission-statement` |
| `fundamentals/positioning` | Curated | 404 | `https://blog.hubspot.com/marketing/positioning-statement` |
| `fundamentals/branding` | Curated | 404 | `https://blog.hubspot.com/marketing/what-is-a-brand` |
| `fundamentals/jtbd` | Curated | 404 | `https://blog.hubspot.com/marketing/jobs-to-be-done` |
| `seo/on-page-seo` | Curated | 404 | `https://www.semrush.com/academy/courses/semrush-seo-fundamentals-course-with-greg-gifford/` |
| `seo/technical-seo` | Curated | 404 | `https://backlinko.com/technical-seo` |
| `seo/core-web-vitals` | Curated | 404 | `https://backlinko.com/core-web-vitals` |
| `seo/https-security-seo` | MDX | 404 | `https://web.dev/articles/hsts` |
| `seo/log-file-analysis` | MDX | 301 → 404 | `https://www.seolyzer.io/en/` → `https://seolyzer.io/en/` |
| `seo/content-clusters` | Curated | 404 | `https://backlinko.com/hub/seo/topic-clusters` |
| `seo/eeat` | Curated | 404 | `https://moz.com/blog/eeat` |
| `seo/eeat` | Curated | 404 | `https://developers.google.com/search/docs/appearance/quality-raters-guidelines` |
| `seo/llmo` | Curated | 404 | `https://ahrefs.com/academy/how-to-use-ahrefs/brand-radar/cited-domains` |
| `seo/reddit-forum-seo` | MDX + Curated | 410 | `https://linkeddit.com/blog/reddit-seo-strategy-google-ranking` |
| `seo/brand-serp-control` | Curated | 404 | `https://www.brightlocal.com/learning/google-business-profile-guide/` |
| `seo/brand-serp-control` | Curated | 404 | `https://www.semrush.com/blog/brand-serp/` |
| `seo/brand-serp-control` | Curated | 404 | `https://www.searchenginejournal.com/suppress-negative-search-results/` |
| `seo/brand-serp-control` | MDX | 308 → 410 | `https://ossisto.com/blog/brand-serp-optimization/` → `https://ossisto.com/blog/brand-serp-optimization` |
| `seo/llms-txt-ai-crawler-management` | MDX | 404 | `https://ai.aeo.press/the-state-of-llms-txt-in-2026` |
| `seo/agentic-commerce-seo` | MDX | 404 | `https://ap2-protocol.org/specification/` |
| `seo/content-decay-refresh` | MDX | 404 | `https://trydecoding.com/blog/content-decay-how-to-identify-fix/` |
| `seo/ecommerce-product-page-seo` | MDX | 410 | `https://almcorp.com/blog/ecommerce-schema-markup-rich-results-guide/` |
| `seo/ecommerce-product-page-seo` | MDX | 404 | `https://ultracommerce.co/blog/discontinued-product-and-seo-to-remove-or-not-to-remove` |
| `seo/image-seo-visual-search` | MDX | 404 | `https://developers.google.com/lens` |
| `paid-ads/paid-ads-101` | Curated | 404 | `https://www.wordstream.com/ppc-university` |
| `paid-ads/google-search-ads` | Curated | 404 | `https://ahrefs.com/blog/google-ads/` |
| `paid-ads/google-search-ads`, `paid-ads/quality-score`, `paid-ads/ad-copy-frameworks`, `paid-ads/landing-page-message-match` | MDX + Curated | 301 → 404 | `https://skillshop.withgoogle.com/googleads` → `https://skillshop.withgoogle.com/googleads/` |
| `paid-ads/google-search-ads` | Curated | 404 | `https://support.google.com/google-ads/answer/6325053` |
| `paid-ads/bidding-strategies` | Curated | 301 → 404 | `https://skillshop.withgoogle.com/google-ads` → `https://skillshop.withgoogle.com/google-ads/` |
| `paid-ads/bidding-strategies`, `paid-ads/youtube-ads` | MDX | 404 | `https://skillshop.withgoogle.com/googleads/` |
| `paid-ads/ad-copy-frameworks` | Curated | 404 | `https://www.wordstream.com/blog/ws/2020/03/25/ad-copy-examples` |
| `paid-ads/ad-copy-frameworks` | Curated | 301 → 404 | `https://www.ppchero.com/writing-ppc-ad-copy` → `https://ppchero.com/writing-ppc-ad-copy` |
| `paid-ads/ad-copy-frameworks` | Curated | 404 | `https://blog.hubspot.com/marketing/copywriting-formulas` |
| `paid-ads/programmatic-advertising` | MDX + Curated | 302 → 404 | `https://www.thetradedesk.com/us/resource-center/what-is-programmatic-advertising` → `https://www.thetradedesk.com/resource-center/what-is-programmatic-advertising` |
| `paid-ads/programmatic-advertising` | Curated | 404 | `https://digiday.com/media/wtf-is-programmatic-advertising/` |
| `paid-ads/programmatic-advertising` | Curated | 404 | `https://www.iab.com/guidelines/iab-programmatic-advertising-glossary/` |
| `paid-ads/native-advertising` | Curated | 404 | `https://www.iab.com/guidelines/native-advertising/` |
| `paid-ads/google-shopping-pmax` | Curated | 301 → 404 | `https://skillshop.withgoogle.com/performancemax` → `https://skillshop.withgoogle.com/performancemax/` |
| `paid-ads/youtube-ads` | Curated | 404 | `https://www.wordstream.com/blog/ws/2020/03/02/youtube-advertising` |
| `paid-ads/youtube-ads` | Curated | 301 → 404 | `https://skillshop.withgoogle.com/youtube` → `https://skillshop.withgoogle.com/youtube/` |
| `paid-ads/tiktok-ads` | Curated | 404 | `https://www.wordstream.com/blog/ws/2021/09/28/tiktok-ads` |
| `paid-ads/mmm-vs-mta` | Curated | 404 | `https://support.google.com/google-ads/answer/13835531` |
| `paid-ads/ctv-ott-ads` | Curated | 404 | `https://mountain.com/blog/connected-tv-statistics/` |
| `paid-ads/ctv-ott-ads` | Curated | 404 | `https://mountain.com/blog/netflix-advertising/` |
| `paid-ads/retail-media` | Curated | 404 | `https://advertising.amazon.com/learn` |
| `paid-ads/retail-media` | Curated | 404 | `https://www.instacart.com/ads` |
| `paid-ads/audio-ads` | Curated | 404 | `https://www.iab.com/insights/iab-u-s-podcast-advertising-revenue-study/` |
| `paid-ads/audio-ads` | Curated | 404 | `https://neilpatel.com/blog/podcast-advertising/` |
| `paid-ads/audio-ads` | Curated | 404 | `https://ads.spotify.com/en-US/ad-studio/` |
| `paid-ads/creator-ugc-ads` | MDX + Curated | 404 | `https://support.google.com/google-ads/answer/186012` |
| `paid-ads/snapchat-pinterest-ads` | MDX + Curated | 301 → 404 | `https://www.influencermarketinghub.com/social-media-advertising-costs/` → `https://influencermarketinghub.com/social-media-advertising-costs/` |
| `paid-ads/ai-max-broad-match` | MDX + Curated | 404 | `https://support.google.com/google-ads/answer/10919857` |
| `paid-ads/ai-max-broad-match` | MDX + Curated | 404 | `https://support.google.com/google-ads/answer/3437043` |
| `paid-ads/ai-creative-testing-at-scale` | MDX | 410 | `https://www.digitalapplied.com/blog/ai-ad-creative-benchmark-2026-ctr-roas-data` |
| `growth/what-is-growth` | MDX + Curated | 301 → 404 | `https://reforge.com/blog/growth-marketing` → `https://www.reforge.com/blog/growth-marketing` |
| `growth/aarrr` | MDX + Curated | 404 | `https://userpilot.com/blog/user-activation-rate-benchmark-report-2024/` |
| `growth/aarrr` | Curated | 404 | `https://cxl.com/institute/online-course/growth-marketing/` |
| `growth/north-star-metric`, `marketing-leadership/marketing-kpi-north-star` | MDX + Curated | 404 | `https://www.reforge.com/blog/north-star-metrics` |
| `growth/retention-cohorts` | MDX + Curated | 404 | `https://www.reforge.com/blog/retention-engagement-addiction` |
| `growth/retention-cohorts` | Curated | 301 → 404 | `https://wudpecker.io/blog/saas-benchmarks` → `https://www.wudpecker.io/blog/saas-benchmarks` |
| `growth/retention-cohorts` | Curated | 404 | `https://www.pendo.io/resources/product-benchmarks/` |
| `growth/growth-loops` | MDX + Curated | 404 | `https://www.reforge.com/blog/growth-loops` |
| `growth/viral-coefficient` | Curated | 404 | `https://www.redpoint.com/blog/saas-metrics-benchmarks/` |
| `growth/viral-coefficient` | Curated | 301 → 404 | `https://prefinery.com/blog/referral-program-conversion-rates/` → `https://www.prefinery.com/blog/referral-program-conversion-rates/` |
| `growth/viral-coefficient` | Curated | 404 | `https://monetizely.com/blog/dropbox-referral-program/` |
| `growth/viral-coefficient` | MDX + Curated | 404 | `https://innerview.co/blog/word-of-mouth-statistics/` |
| `growth/viral-coefficient` | Curated | 404 | `https://www.lennysnewsletter.com/p/viral-loops` |
| `growth/ice-rice-prioritization`, `growth/growth-team-operating-cadence` | MDX + Curated | 404 | `https://www.reforge.com/blog/growth-experiment-management-system` |
| `growth/engagement-loops` | MDX + Curated | 404 | `https://thegrowthterminal.com/blog/retention-loops-the-hidden-growth-hack-you-re-missing/` |
| `growth/plg` | Curated | 404 | `https://www.lennysnewsletter.com/p/how-the-best-product-led-growth-companies` |
| `growth/referral-programs` | Curated | 404 | `https://www.referralcandy.com/blog/referral-marketing-guide/` |
| `growth/referral-programs` | Curated | 404 | `https://andrewchen.com/referral-programs/` |
| `growth/referral-programs` | Curated | 404 | `https://growthhackers.com/topic/referral` |
| `growth/referral-programs` | Curated | 404 | `https://viral-loops.com/docs` |
| `growth/experimentation-program` | Curated | 301 → 404 | `https://www.optimizely.com/insights/blog/test-and-learn-2025-key-takeaways/` → `https://www.optimizely.com/field-notes/articles/test-and-learn-2025-key-takeaways` |
| `growth/experimentation-program` | Curated | 308 → 404 | `https://www.optimizely.com/insights/blog/measuring-pillars-for-building-a-culture-of-experimentation/` → `https://www.optimizely.com/insights/blog/measuring-pillars-for-building-a-culture-of-experimentation` |
| `growth/reverse-trials` | Curated | 404 | `https://www.lennysnewsletter.com/p/the-ultimate-guide-to-freemium` |
| `growth/two-sided-marketplaces` | Curated | 404 | `https://a16z.com/all-about-network-effects/` |
| `growth/two-sided-marketplaces` | Curated | 404 | `https://andrewchen.com/the-cold-start-problem/` |
| `growth/two-sided-marketplaces` | Curated | 404 | `https://www.lennysnewsletter.com/p/how-the-best-marketplace-startups` |
| `growth/product-led-sales` | MDX + Curated | 404 | `https://optif.ai/guides/product-led-growth/` |
| `growth/b2b-growth-loops` | MDX + Curated | 410 | `https://www.jotform.com/blog/best-notion-integrations/` |
| `growth/net-revenue-retention` | MDX | 404 | `https://optif.ai/learn/questions/b2b-saas-net-revenue-retention-benchmark/` |
| `social/social-commerce` | Curated | 404 | `https://support.google.com/youtube/answer/13547512` |
| `social/tiktok` | MDX + Curated | 404 | `https://world-media-group.com/case-study/brands-that-won-big-on-tiktok-2025-case-study/` |
| `social/linkedin` | Curated | 404 | `https://www.linkedin.com/learning/paths/market-your-business-on-linkedin` |
| `social/linkedin` | Curated | 308 → 404 | `https://www.justinwelsh.me/linkedin-os` → `https://justinwelsh.me/linkedin-os` |
| `social/linkedin-post-anatomy` | MDX | 404 | `https://backlinko.com/hub/content/hooks` |
| `social/pinterest` | Curated | 404 | `https://help.pinterest.com/en/business` |
| `social/threads` | MDX + Curated | 410 | `https://www.notta.ai/en/blog/threads-statistics` |
| `social/influencer-marketing` | Curated | 404 | `https://www.aspire.io/guides/state-of-influencer-marketing-2024` |
| `social/community-building` | Curated | 301 → 404 | `https://www.bevy.com/resources/benchmark-report` → `https://bevy.com/resources/benchmark-report` |
| `social/community-building` | Curated | 404 | `https://hbr.org/sephora-community-case-study` |
| `social/community-building` | Curated | 404 | `https://circle.so/playbook` |
| `social/community-building` | Curated | 404 | `https://www.wiley.com/the-business-of-belonging` |
| `social/community-building` | MDX + Curated | 404 | `https://www.marketingweek.com/gymshark-community-strategy` |
| `social/bluesky` | Curated | 410 | `https://recurpost.com/blog/bluesky-marketing-strategies/` |
| `social/discord-for-brand-communities` | MDX | 308 → 404 | `https://www.girardmedia.com/blog/discord-community-growth` → `https://girardmedia.com/blog/discord-community-growth` |
| `social/ai-influencers-virtual-creators` | MDX | 410 | `https://stormy.ai/blog/2026-virtual-influencer-playbook-loreal-hyundai` |
| `content/topic-clusters` | Curated | 404 | `https://ahrefs.com/blog/pillar-pages/` |
| `content/topic-clusters` | Curated | 404 | `https://backlinko.com/hub/content/topic-clusters` |
| `content/topic-clusters` | Curated | 404 | `https://moz.com/beginners-guide-to-seo/site-architecture` |
| `content/lead-magnets` | Curated | 404 | `https://blog.hubspot.com/marketing/lead-magnets` |
| `content/lead-magnets` | Curated | 404 | `https://copyhackers.com/lead-magnet-copy/` |
| `content/gated-content` | MDX + Curated | 301 → 404 | `https://www.chittlesoft.com/blog/gated-content-in-digital-marketing-keep-or-avoid-in-2025/` → `https://chittlesoft.com/blog/gated-content-in-digital-marketing-keep-or-avoid-in-2025/` |
| `content/case-studies` | Curated | 404 | `https://beomniscient.com/blog/case-study-statistics/` |
| `content/case-studies` | MDX + Curated | 301 → 404 | `https://upliftcontent.com/case-study-examples/` → `https://www.upliftcontent.com/case-study-examples/` |
| `content/webinars` | Curated | 404 | `https://easywebinar.com/how-to-create-b2b-webinars-that-actually-drive-sales-2025-framework/` |
| `content/ebooks-whitepapers` | MDX + Curated | 301 → 404 | `https://www.netline.com/content-consumption-report/` → `https://www.netline.com/content-consumption-report` |
| `content/ebooks-whitepapers` | Curated | 404 | `https://blog.hubspot.com/marketing/how-to-create-an-ebook` |
| `content/repurposing` | Curated | 404 | `https://blog.hubspot.com/marketing/content-repurposing` |
| `content/repurposing` | Curated | 404 | `https://www.descript.com/blog/repurposing` |
| `content/repurposing` | MDX + Curated | 308 → 404 | `https://www.garyvaynerchuk.com/the-garyvee-content-strategy/` → `https://garyvaynerchuk.com/the-garyvee-content-strategy/` |
| `content/content-moats` | MDX + Curated | 308 → 404 | `https://contentstudio.io/blog/backlinks-through-content-marketing` → `https://contentstudio.io/blog/content-marketing-for-seo` |
| `content/ai-contentops-workflows` | Curated | 404 | `https://www.euaiact.com/compliance` |
| `content/content-velocity-with-ai` | Curated | 410 | `https://quickcreator.io/blog/best-practices-content-workflows-humans-ai-2025/` |
| `content/community-driven-content` | MDX + Curated | 301 → 404 | `https://www.andrewchen.com/community-building/` → `https://andrewchen.com/community-building/` |
| `content/community-driven-content` | MDX + Curated | 404 | `https://blog.hubspot.com/marketing/user-generated-content` |
| `content/community-driven-content` | MDX + Curated | 404 | `https://spectrum.ieee.org/stack-overflow` |
| `content/community-driven-content` | MDX + Curated | 404 | `https://www.qualtrics.com/blog/survey-design/` |
| `content/video-first-content-strategy` | MDX + Curated | 404 | `https://blog.hootsuite.com/short-form-video-content/` |
| `content/video-first-content-strategy` | MDX + Curated | 404 | `https://sproutsocial.com/insights/repurpose-video-content/` |
| `content/content-localization` | Curated | 404 | `https://www.smartling.com/blog/transcreation-vs-translation/` |
| `content/content-partnerships-co-creation` | MDX | 404 | `https://blog.hubspot.com/marketing/co-marketing-campaigns` |
| `email/email-copywriting` | Curated | 404 | `https://copyhackers.com/2020/10/email-copywriting/` |
| `email/email-copywriting` | Curated | 404 | `https://mailchimp.com/resources/subject-line-comparison/` |
| `email/subject-lines`, `email/ab-testing-email` | Curated | 404 | `https://mailchimp.com/resources/ab-testing-emails/` |
| `email/transactional-emails` | Curated | 404 | `https://postmarkapp.com/guides/email-deliverability-guide` |
| `email/whatsapp-marketing` | MDX + Curated | 404 | `https://www.wapikit.com/blog/global-whatsapp-business-statistics-2025` |
| `email/behavioral-triggers` | Curated | 404 | `https://www.klaviyo.com/blog/email-flows` |
| `email/behavioral-triggers` | Curated | 404 | `https://www.activecampaign.com/email-marketing/trigger-email` |
| `email/amp-for-email` | Curated | 404 | `https://playground.amp.dev/email` |
| `email/ai-email-personalization-scale` | Curated | 301 → 404 | `https://iterable.com/features/ai-suite/` → `https://iterable.com/product/features/ai-suite/` |
| `email/zero-party-data` | MDX | 404 | `https://www.octaneai.com/customers/polysleep-quiz-drives-600-percent-conversion-rate` |
| `email/abm-email-sequences` | Curated | 404 | `https://belkins.io/blog/cold-email-benchmarks` |
| `email/abm-email-sequences` | Curated | 301 → 404 | `https://www.snowflake.com/abm-playbook` → `https://www.snowflake.com/abm-playbook/` |
| `email/abm-email-sequences` | Curated | 404 | `https://calendly.com/blog/b2b-activation-growth` |
| `email/abm-email-sequences` | Curated | 404 | `https://www.spamhaus.org/deliverability` |
| `email/inbox-placement-science` | Curated | 404 | `https://www.sailpoint.com/blog/dmarc-enforcement-levels` |
| `email/inbox-placement-science` | Curated | 301 → 404 | `https://www.mailgun.com/blog/email/spf-dkim-dmarc` → `https://www.mailgun.com/blog/email/spf-dkim-dmarc/` |
| `email/email-plus-sms-orchestration` | MDX + Curated | 404 | `https://www.adobe.com/content/dam/campaign/pdfs/frequency-capping-whitepaper.pdf` |
| `email/email-plus-sms-orchestration` | Curated | 404 | `https://www.littledata.io/guides/sms-email-orchestration` |
| `email/email-plus-sms-orchestration` | Curated | 404 | `https://www.ftc.gov/business-guidance/privacy-security/telephone-consumer-protection-act` |
| `analytics/analytics-101`, `tools/google-analytics` | Curated | 301 → 404 | `https://skillshop.withgoogle.com/googleanalytics` → `https://skillshop.withgoogle.com/googleanalytics/` |
| `analytics/funnel-analysis` | Curated | 404 | `https://support.google.com/analytics/answer/10982974` |
| `analytics/heatmaps` | Curated | 404 | `https://neilpatel.com/blog/website-heatmaps/` |
| `analytics/heatmaps` | Curated | 404 | `https://cxl.com/institute/program/conversion-optimization/` |
| `analytics/heatmaps` | Curated | 404 | `https://learn.microsoft.com/en-us/clarity/setup-and-installation/google-analytics` |
| `analytics/session-recording` | Curated | 404 | `https://cxl.com/blog/session-recording/` |
| `analytics/data-warehouses` | MDX + Curated | 410 | `https://www.mexc.co/news/897474` |
| `analytics/product-vs-marketing-analytics` | Curated | 308 → 404 | `https://mixpanel.com/blog/guide-to-plg` → `https://mixpanel.com/blog/guide-to-plg/` |
| `analytics/product-vs-marketing-analytics` | Curated | 404 | `https://www.gorgias.com/blog/marketing-analytics-warehouse` |
| `analytics/marketing-data-governance` | Curated | 301 → 404 | `https://www.atlan.com/blog/data-dictionary/` → `https://atlan.com/blog/data-dictionary/` |
| `tools/zapier-automation` | MDX + Curated | 404 | `https://hastewire.com/blog/zapier-lead-generation-automations-step-by-step-guide` |
| `tools/all-in-one-tools` | Curated | 404 | `https://knowledge.hubspot.com/marketing-hub` |
| `tools/marketing-data-stack` | Curated | 404 | `https://hightouch.com/playbook` |
| `psychology/cognitive-biases` | Curated | 404 | `https://cxl.com/blog/cialdians-principles-persuasion/` |
| `psychology/loss-aversion`, `psychology/endowment-effect` | MDX + Curated | 404 | `https://www.edx.org/learn/behavioral-economics/university-of-toronto-behavioural-economics-in-action` |
| `psychology/mere-exposure-effect` | Curated | 404 | `https://psychclassics.yorku.ca/Zajonc/` |
| `psychology/mere-exposure-effect` | Curated | 301 → 404 | `https://www.cambridge.org/core/journals/behavioral-and-brain-sciences/article/processing-fluency-and-aesthetic-pleasure-is-beauty-in-the-perceiver-s-processing-experience/` → `https://www.cambridge.org/core/journals/behavioral-and-brain-sciences/article/processing-fluency-and-aesthetic-pleasure-is-beauty-in-the-perceiver-s-processing-experience` |
| `psychology/mere-exposure-effect` | Curated | 404 | `https://www.nielsen.com/insights/2024/brand-familiarity-trust/` |
| `psychology/mere-exposure-effect` | Curated | 404 | `https://blog.hubspot.com/marketing/frequency-vs-reach` |
| `psychology/mere-exposure-effect` | Curated | 404 | `https://cxl.com/blog/ad-frequency/` |
| `psychology/default-bias` | Curated | 404 | `https://www.behavioraleconomics.com/resources/mini-encyclopedia-of-be/default-effect/` |
| `psychology/default-bias` | Curated | 404 | `https://cxl.com/blog/default-effect/` |
| `psychology/default-bias` | Curated | 404 | `https://www.coursera.org/learn/behavioral-finance` |
| `psychology/why-psychology-matters` | Curated | 404 | `https://fs.blog/thinking-fast-and-slow/` |
| `psychology/digital-dopamine-design` | MDX + Curated | 404 | `https://www.pewresearch.org/internet/2024/01/31/teens-social-media-and-technology-2024/` |
| `psychology/digital-dopamine-design` | MDX + Curated | 301 → 404 | `https://www.accenture.com/us-en/insights/consumer-goods-services/consumer-loyalty-programs` → `https://www.accenture.com/en/insights/consumer-goods-services/consumer-loyalty-programs` |
| `psychology/trust-and-credibility-signals` | MDX + Curated | 404 | `https://www.brandwatch.com/blog/social-listening-for-trust/` |
| `psychology/trust-and-credibility-signals` | MDX + Curated | 301 → 404 | `https://foundation.mozilla.org/en/trust-report-2024/` → `https://www.mozillafoundation.org/en/trust-report-2024/` |
| `copywriting/aida-pas-frameworks` | MDX + Curated | 404 | `https://www.appearonline.co.uk/blog/aida-marketing-strategies` |
| `copywriting/headlines` | Curated | 404 | `https://copyhackers.com/2016/01/how-to-write-a-headline/` |
| `copywriting/voice-and-tone` | Curated | 404 | `https://www.nngroup.com/articles/brand-voice-vs-tone/` |
| `copywriting/voice-and-tone` | Curated | 404 | `https://www.coursera.org/learn/writing-for-humans` |
| `copywriting/features-vs-benefits` | Curated | 404 | `https://copyhackers.com/2016/07/features-vs-benefits/` |
| `copywriting/features-vs-benefits` | Curated | 404 | `https://cxl.com/blog/benefit-driven-copy/` |
| `copywriting/landing-page-copy` | Curated | 404 | `https://copyhackers.com/2016/06/how-to-write-a-landing-page/` |
| `copywriting/landing-page-copy` | Curated | 404 | `https://www.demandcurve.com/playbooks/landing-page` |
| `copywriting/sales-letter-anatomy` | Curated | 404 | `https://copyhackers.com/2016/10/long-form-sales-page/` |
| `copywriting/email-copy` | Curated | 404 | `https://www.mailerlite.com/resources/email-marketing-benchmarks` |
| `copywriting/email-copy` | Curated | 404 | `https://belkins.io/blog/cold-email-statistics` |
| `copywriting/email-copy` | Curated | 404 | `https://copyhackers.com/category/email-copy/` |
| `copywriting/ad-copy` | Curated | 404 | `https://cxl.com/blog/ppc-ad-copy/` |
| `copywriting/microcopy` | Curated | 404 | `https://www.nngroup.com/articles/microcopy/` |
| `copywriting/microcopy` | Curated | 404 | `https://cxl.com/blog/call-to-action-buttons/` |
| `copywriting/microcopy` | Curated | 404 | `https://styleguide.mailchimp.com/writing-for-ux/` |
| `copywriting/value-prop-copy` | Curated | 404 | `https://copyhackers.com/2016/10/value-proposition/` |
| `copywriting/cta-copy` | Curated | 404 | `https://partnerstack.com/blog/ab-testing-cta-copy` |
| `copywriting/cta-copy` | Curated | 301 → 404 | `https://www.campaignmonitor.com/blog/email-marketing/2019/08/single-vs-multiple-calls-to-action/` → `https://www.campaignmonitor.com/blog/email-marketing/single-vs-multiple-calls-to-action/` |
| `copywriting/cta-copy` | Curated | 404 | `https://copyhackers.com/10x-freelance-copywriter/` |
| `copywriting/power-words` | Curated | 404 | `https://cxl.com/blog/power-words/` |
| `copywriting/ab-testing-copy` | Curated | 404 | `https://copyhackers.com/2016/05/ab-test-copy/` |
| `copywriting/b2b-copy` | Curated | 404 | `https://copyhackers.com/b2b-copywriting/` |
| `copywriting/b2b-copy` | Curated | 404 | `https://cxl.com/blog/b2b-copywriting/` |
| `copywriting/storybrand` | Curated | 404 | `https://www.ama.org/2024/12/18/cut-through-marketing-noise-with-donald-millers-storybrand-2-0/` |
| `copywriting/storybrand` | Curated | 410 | `https://www.webpronews.com/storybrand-2025-ai-driven-marketing-for-solopreneur-success/` |
| `copywriting/direct-vs-brand-copy` | Curated | 404 | `https://hbr.org/2024/03/why-brand-and-performance-marketing-need-each-other` |
| `copywriting/ai-human-copy-collaboration` | MDX + Curated | 404 | `https://www.pressmaster.ai/article/ai-writing-prompts-consistent-recognizable-brand-voice` |
| `copywriting/conversational-copy` | Curated | 404 | `https://www.crazyegg.com/blog/passive-voice-copywriting/` |
| `copywriting/conversational-copy` | Curated | 404 | `https://www.brandfolios.com/voice-and-tone-guidelines/` |
| `copywriting/copy-for-ai-search` | MDX + Curated | 404 | `https://blog.google/products/search/google-ai-overviews/` |
| `cro/cro-101` | Curated | 307 → 404 | `https://cropink.com/cro-statistics` → `https://cropink.com/404` |
| `cro/cro-101` | Curated | 404 | `https://cxl.com/blog/google-optimize-alternatives/` |
| `cro/cro-101` | Curated | 404 | `https://www.convert.com/blog/ab-testing/ab-testing-statistics/` |
| `cro/form-optimization` | Curated | 404 | `https://blog.hubspot.com/marketing/optimize-forms-for-conversions` |
| `cro/friction-audit` | MDX + Curated | 404 | `https://germainux.com/2026/01/19/checkout-friction-audit-the-10-issues-behind-70-cart-abandonment` |
| `cro/friction-audit` | Curated | 404 | `https://cxl.com/blog/conversion-audit/` |
| `cro/urgency-design` | Curated | 301 → 404 | `https://vwo.com/success-stories/cracku/` → `https://wingify.com/success-stories/cracku/` |
| `cro/urgency-design` | Curated | 404 | `https://cxl.com/blog/urgency-scarcity/` |
| `cro/urgency-design` | Curated | 404 | `https://cxl.com/blog/booking-com-ux/` |
| `cro/urgency-design` | Curated | 404 | `https://cxl.com/blog/countdown-timers/` |
| `cro/urgency-design` | Curated | 404 | `https://www.ftc.gov/reports/dark-patterns` |
| `cro/mobile-cro` | Curated | 404 | `https://baymard.com/research/mobile-commerce-usability` |
| `cro/sample-size-math` | Curated | 404 | `https://www.alexmolas.com/2025/10/03/ab-testing-peeking.html` |
| `cro/sample-size-math` | MDX + Curated | 301 → 404 | `https://vwo.com/tools/ab-test-duration/` → `https://wingify.com/tools/ab-test-duration/` |
| `cro/trust-signals` | Curated | 404 | `https://www.ftc.gov/news-events/news/press-releases/2024/08/ftc-announces-final-rule-banning-fake-reviews-testimonials` |
| `cro/trust-signals` | Curated | 404 | `https://cxl.com/blog/trust-signals/` |
| `cro/trust-signals` | Curated | 404 | `https://www.shopify.com/blog/build-trust-online-shoppers` |
| `cro/trust-signals` | Curated | 404 | `https://www.nngroup.com/articles/web-credibility/` |
| `cro/trust-signals` | Curated | 404 | `https://hubstaff.com/blog/social-proof-statistics/` |
| `cro/trust-signals` | Curated | 301 → 404 | `https://vwo.com/blog/ab-testing-trust-signals/` → `https://wingify.com/blog/ab-testing-trust-signals/` |
| `cro/speed-and-cro` | Curated | 404 | `https://ahrefs.com/blog/page-speed/` |
| `cro/multivariate-vs-ab` | Curated | 404 | `https://www.convert.com/blog/a-b-testing/ab-testing-statistics-benchmark/` |
| `cro/multivariate-vs-ab` | Curated | 301 → 404 | `https://vwo.com/blog/google-optimize-sunset/` → `https://wingify.com/blog/google-optimize-sunset/` |
| `cro/multivariate-vs-ab` | Curated | 404 | `https://www.amazon.science/publications/a-b-testing-at-scale` |
| `cro/multivariate-vs-ab` | Curated | 404 | `https://cxl.com/institute/online-course/multivariate-testing/` |
| `cro/cro-vs-growth-experiments` | Curated | 404 | `https://www.kameleoon.com/en/resources/experimentation-benchmark` |
| `cro/cro-vs-growth-experiments` | Curated | 404 | `https://www.lennysnewsletter.com/p/how-the-best-product-teams-experiment` |
| `cro/cro-vs-growth-experiments` | Curated | 404 | `https://cxl.com/institute/online-course/ab-testing/` |
| `cro/personalization-cro` | Curated | 404 | `https://cxl.com/blog/website-personalization/` |
| `cro/cro-research` | Curated | 404 | `https://cxl.com/blog/customer-research/` |
| `cro/checkout-optimization` | Curated | 404 | `https://www.klaviyo.com/resources/benchmark-report` |
| `cro/checkout-optimization` | Curated | 404 | `https://www.nngroup.com/articles/checkout-ux/` |
| `cro/checkout-optimization` | Curated | 404 | `https://cxl.com/institute/online-course/checkout-optimization/` |
| `cro/post-purchase-cro` | Curated | 404 | `https://www.optimizely.com/optimization-guide` |
| `cro/behavioral-design-patterns` | Curated | 308 → 404 | `https://www.optimizely.com/resources/research/case-studies/` → `https://www.optimizely.com/resources/research/case-studies` |
| `cro/behavioral-design-patterns` | Curated | 308 → 404 | `https://www.intercom.com/blog/progressive-profiling/` → `https://www.intercom.com/blog/progressive-profiling` |
| `cro/behavioral-design-patterns` | MDX + Curated | 404 | `https://uxmag.com/articles/dark-patterns` |
| `cro/social-proof-engineering` | Curated | 301 → 404 | `https://convertkit.com/blog/social-proof` → `https://kit.com/blog/social-proof` |
| `cro/social-proof-engineering` | Curated | 404 | `https://www.brightedge.com/blog/social-proof` |
| `cro/social-proof-engineering` | Curated | 404 | `https://buffer.com/blog/influencer-marketing` |
| `cro/app-store-in-app-cro` | MDX | 404 | `https://support.google.com/googleplay/android-developer/answer/9138168` |
| `cro/cro-cancellation-retention-flows` | MDX | 404 | `https://blog.funnelfox.com/cancellation-flow-examples/` |
| `brand-strategy/brand-vs-marketing` | Curated | 404 | `https://investors.nike.com/investors/financial-information/annual-reports/default.aspx` |
| `brand-strategy/naming` | MDX + Curated | 404 | `https://howbrandsarebuilt.com/blog/2021/2/26/brand-naming` |
| `brand-strategy/naming` | Curated | 404 | `https://shapo.io/blog/brand-naming-statistics` |
| `brand-strategy/brand-voice-system` | Curated | 404 | `https://www.nngroup.com/articles/brand-voice/` |
| `brand-strategy/brand-book` | Curated | 410 | `https://www.webfx.com/blog/web-design/brand-style-guide-examples/` |
| `brand-strategy/rebrands` | Curated | 404 | `https://blog.hubspot.com/marketing/brand-audit` |
| `brand-strategy/rebrands` | Curated | 404 | `https://www.siegelgale.com/simplicity-index/` |
| `brand-strategy/brand-vs-demand` | Curated | 404 | `https://business.linkedin.com/marketing-solutions/b2b-institute/the-b2b-institute-research` |
| `brand-strategy/co-branding` | Curated | 301 → 404 | `https://partnerstack.com/resources/guides/partnership-marketing/` → `https://partnerstack.com/resources/guides/partnership-marketing` |
| `brand-strategy/co-branding` | Curated | 404 | `https://offers.hubspot.com/co-marketing-agreement-template` |
| `brand-strategy/brand-in-ai-era` | Curated | 404 | `https://www.amazon.com/dp/B0CXYZ1234` |
| `brand-strategy/global-vs-local-brand` | MDX + Curated | 404 | `https://www.brandingmag.com/2024/global-brand-consistency/` |
| `product-marketing/pmm-101` | Curated | 404 | `https://www.clozd.com/blog/win-loss-analysis` |
| `product-marketing/icp` | Curated | 404 | `https://www.sybill.ai/blog/ideal-customer-profile` |
| `product-marketing/icp` | Curated | 301 → 404 | `https://landbase.com/blog/ideal-customer-profile` → `https://www.landbase.com/blog/ideal-customer-profile` |
| `product-marketing/icp` | MDX + Curated | 404 | `https://growleads.io/blog/icp-refresh-frequency` |
| `product-marketing/icp` | Curated | 404 | `https://blog.hubspot.com/marketing/ideal-customer-profile` |
| `product-marketing/icp` | Curated | 404 | `https://www.lennysnewsletter.com/p/how-to-define-your-target-customer` |
| `product-marketing/icp` | Curated | 301 → 404 | `https://review.firstround.com/the-hardest-part-of-b2b-sales-finding-your-ideal-customer` → `https://review.firstround.com/the-hardest-part-of-b2b-sales-finding-your-ideal-customer/` |
| `product-marketing/customer-interviews` | Curated | 301 → 404 | `https://productmarketingalliance.com/customer-research/` → `https://www.productmarketingalliance.com/customer-research/` |
| `product-marketing/customer-interviews` | Curated | 404 | `https://www.lennysnewsletter.com/p/how-to-run-customer-interviews` |
| `product-marketing/customer-interviews` | Curated | 404 | `https://www.clozd.com/win-loss-report` |
| `product-marketing/sales-enablement` | Curated | 308 → 404 | `https://seismic.com/sales-enablement/` → `https://www.seismic.com/sales-enablement/` |
| `product-marketing/sales-enablement` | Curated | 404 | `https://blog.hubspot.com/sales/sales-enablement` |
| `product-marketing/win-loss-analysis` | Curated | 404 | `https://www.clozd.com/blog/2025-state-of-win-loss` |
| `product-marketing/win-loss-analysis` | Curated | 404 | `https://corporatevisions.com/research/` |
| `product-marketing/win-loss-analysis` | Curated | 404 | `https://a16z.com/competitive-intelligence/` |
| `product-marketing/pricing-packaging` | Curated | 404 | `https://www.surveymonkey.com/curiosity/van-westendorp-price-sensitivity/` |
| `product-marketing/customer-advisory-board` | Curated | 404 | `https://www.gainsight.com/guides/customer-success-benchmarks/` |
| `product-marketing/customer-advisory-board` | Curated | 404 | `https://www.activecampaign.com/customer-advisory-board` |
| `product-marketing/customer-advisory-board` | Curated | 404 | `https://www.producttalk.org/customer-advisory-boards/` |
| `product-marketing/customer-advisory-board` | Curated | 404 | `https://a16z.com/getting-customer-feedback/` |
| `product-marketing/developer-marketing` | MDX + Curated | 410 | `https://www.strategicnerds.com/blog/developer-marketing-best-practices-2026` |
| `product-marketing/partner-ecosystem-marketing` | MDX + Curated | 301 → 404 | `https://www.openviewpartners.com/partner-ecosystems/` → `https://openviewpartners.com/partner-ecosystems/` |
| `product-marketing/partner-ecosystem-marketing` | MDX | 301 → 404 | `https://www.partnerstack.com/case-studies` → `https://partnerstack.com/case-studies` |
| `product-marketing/partner-ecosystem-marketing` | MDX | 301 → 404 | `https://www.impartner.com/resources` → `https://www.impartner.com/resources/read/account_titles/5192104` |
| `product-marketing/ai-product-positioning` | MDX + Curated | 404 | `https://www.pragmaticengineer.com/ai-product-strategy/` |
| `product-marketing/product-led-sales-pmm` | MDX + Curated | 404 | `https://www.netyeti.com/blog/product-led-growth-thesis` |
| `product-marketing/expansion-cross-sell-messaging` | MDX | 404 | `https://runway.com/resources/glossary/expansion-revenue` |
| `ai-marketing/ai-content-writing` | Curated | 404 | `https://www.allaboutai.com/resources/ai-statistics/ai-writing/` |
| `ai-marketing/ai-paid-ads` | Curated | 404 | `https://www.wordstream.com/blog/ws/2024/10/01/ai-advertising-benchmarks` |
| `ai-marketing/ai-paid-ads` | Curated | 404 | `https://neilpatel.com/blog/ai-google-ads/` |
| `ai-marketing/ai-paid-ads` | Curated | 404 | `https://www.copy.ai/tools/facebook-ad-copy` |
| `ai-marketing/ai-email-marketing` | Curated | 404 | `https://mailchimp.com/features/ai-email-marketing/` |
| `ai-marketing/ai-social-media` | Curated | 404 | `https://blog.hubspot.com/marketing/ai-social-media` |
| `ai-marketing/ai-social-media` | Curated | 404 | `https://www.hootsuite.com/platform/owlywriter-ai` |
| `ai-marketing/ai-analytics` | Curated | 301 → 404 | `https://cloud.google.com/looker/docs/gemini-in-looker-overview` → `https://docs.cloud.google.com/looker/docs/gemini-in-looker-overview` |
| `ai-marketing/ai-image-video` | MDX + Curated | 404 | `https://artificialanalysis.ai/media/survey-2025` |
| `ai-marketing/no-code-marketing-automation` | MDX | 404 | `https://zapier.com/blog/zapier-ai-actions/` |
| `ai-marketing/ai-chatbots-marketing-strategy` | MDX | 404 | `https://www.mindflight.be/blog/best-practices-designing-lead-qualification-chatbot/` |
| `ai-marketing/ai-search-ranking` | Curated | 404 | `https://blog.adobe.com/en/publish/2025/02/05/ai-traffic-surge` |
| `ai-marketing/ai-search-ranking` | Curated | 404 | `https://moz.com/blog/geo-vs-seo` |
| `ai-marketing/ai-search-ranking` | Curated | 404 | `https://www.searchenginejournal.com/ai-answer-optimization/` |
| `ai-marketing/ai-search-ranking` | Curated | 404 | `https://www.semrush.com/features/ai-overviews/` |
| `ai-marketing/multimodal-ai` | MDX | 404 | `https://lushbinary.com/blog/ai-video-generation-sora-veo-kling-seedance-comparison/` |
| `ai-marketing/rag-for-marketers` | Curated | 410 | `https://quickcreator.io/blog/rag-for-marketing-explained/` |
| `ai-marketing/synthetic-audience-testing` | Curated | 404 | `https://www.synthesia.io/blog/synthetic-audiences` |
| `ai-marketing/synthetic-audience-testing` | Curated | 404 | `https://www.nngroup.com/articles/ai-user-research/` |
| `ai-marketing/synthetic-audience-testing` | Curated | 301 → 404 | `https://www.persona.ai/blog` → `https://persona.ai/blog` |
| `ai-marketing/synthetic-audience-testing` | Curated | 404 | `https://www.forrester.com/blogs/synthetic-research/` |
| `ai-marketing/synthetic-audience-testing` | Curated | 308 → 404 | `https://www.copysmith.ai/blog/synthetic-personas/` → `https://www.copysmith.ai/blog/synthetic-personas` |
| `mental-models/occams-razor-marketing` | MDX | 404 | `https://blog.hubspot.com/sales/cognitive-bias` |
| `mental-models/survivorship-bias-marketing` | MDX | 404 | `https://priceonomics.com/the-shockingly-simple-math-behind-the-most-influential/` |
| `pr-communications/press-kit-media-kit` | MDX | 404 | `https://www.hubspot.com/press-release-template` |
| `pr-communications/award-submissions` | MDX | 404 | `https://jmgpublicrelations.com/blog/four-key-reasons-awards-matter-how-to-leverage-industry-recognition-for-maximum-pr-impact` |
| `pr-communications/pr-measurement-attribution-mmm` | MDX | 404 | `https://www.britopian.com/wp-content/uploads/2025/03/PR-and-Earned-Media-Measurement-2024-2025.pdf` |
| `events-experiential/event-swag-branded-merch` | MDX | 404 | `https://corporateswagjournal.com/the-future-of-corporate-swag-2025-trends-in-sustainable-branded-merchandise/` |
| `events-experiential/crisis-planning-live-events` | MDX | 308 → 404 | `https://www.hubinternational.com/blog/2025/10/severe-weather-planning-for-live-events/` → `https://www.hubinternational.com/en-us/insights/articles/severe-weather-planning-for-live-events/` |
| `events-experiential/webinar-strategy-conversion` | MDX | 404 | `https://www.goto.com/webinar/resources` |
| `affiliate-marketing/amazon-associates-marketplace` | MDX | 404 | `https://www.vidau.ai/newblog/2026/05/25/walmart-affiliate-program/` |
| `affiliate-marketing/affiliate-content-sites-seo` | MDX | 410 | `https://almcorp.com/blog/google-december-2025-core-update-complete-analysis-recovery-guide/` |
| `affiliate-marketing/affiliate-attribution-multi-touch` | MDX | 404 | `https://www.postaffiliatepro.com/faq/attribution-models-changes/` |
| `affiliate-marketing/de-influencing-affiliate-trust` | MDX | 404 | `https://grin.co/blog/7-affiliate-marketing-trends-and-2025-predictions/` |
| `affiliate-marketing/affiliate-content-briefs` | MDX | 404 | `https://ahrefs.com/blog/content-brief/` |
| `marketing-leadership/hiring-marketing-generalists-specialists` | MDX | 301 → 404 | `https://www.nobelrecruitment.com/should-i-hire-a-generalist-or-specialist-marketer-for-saas/` → `https://nobelrecruitment.com/should-i-hire-a-generalist-or-specialist-marketer-for-saas/` |
| `marketing-leadership/marketing-leadership-layoffs-restructuring` | MDX | 404 | `https://hbr.org/2020/04/how-to-lead-when-your-team-is-exhausted-and-you-are-too` |
| `marketing-leadership/marketing-mentorship-coaching` | MDX | 404 | `https://hbr.org/2019/01/why-you-need-a-mentor-in-2019` |
| `legal-compliance/marketing-law-101` | MDX | 301 → 404 | `https://practiceguides.chambers.com/practice-guides/advertising-marketing-2025/usa` → `https://chambers.com/practice-guides/guides/advertising-marketing-2025/usa/law-and-practice` |
| `legal-compliance/marketing-contracts-basics` | MDX | 404 | `https://marketermatch.com/blog/marketing-agency-contracts-guide-key-clauses-to-negotiate-and-terms-to-avoid` |
| `legal-compliance/can-spam-email-compliance` | MDX | 404 | `https://mailchimp.com/resources/can-spam/` |
| `legal-compliance/dark-patterns-ftc-enforcement` | MDX | 404 | `https://www.nngroup.com/articles/dark-patterns/` |
| `legal-compliance/dark-patterns-ftc-enforcement` | MDX | 404 | `https://www.ftc.gov/legal-library/browse/cases-proceedings/2023090-amazoncom-inc` |
| `legal-compliance/sms-tcpa-compliance` | MDX | 404 | `https://www.twilio.com/en-us/blog/insights/compliance/sms-compliance-guide` |
| `legal-compliance/health-wellness-marketing-claims` | MDX | 404 | `https://www.ftc.gov/legal-library/browse/rules/guides-concerning-use-endorsements-testimonials-advertising` |
| `legal-compliance/email-unsubscribe-mechanics-law` | MDX | 404 | `https://www.ftc.gov/business-guidance/blog/2023/08/when-sending-commercial-email-businesses-cant-unsubscribe-can-spam-compliance` |
