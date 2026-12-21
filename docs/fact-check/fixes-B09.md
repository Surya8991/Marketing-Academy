# Fixes for pilot B09 (2026-12-20)

## seo/core-web-vitals
| Report # | Status | Change made |
|---|---|---|
| 9 | WRONG | Quick Summary and "Competitive window": "Only 39% ... pass" → "about 48% of mobile sites and 56% of desktop sites" with link to https://almanac.httparchive.org/en/2025/performance; "failing 61%" → "roughly half that fail" |
| 10 | UNSOURCED | Removed "20-40% lower conversions ... 2024 industry research"; replaced with Vodafone's 31% better LCP → 8% more sales, linked https://web.dev/case-studies/vodafone |
| 11 | WEAK | Rewrote paid-ads paragraph: landing page experience is one of three Quality Score components (link https://support.google.com/google-ads/answer/6167118); dropped the CWV-to-higher-CPC causal claim |
| 6 | PARAPHRASE | Economic Times: "43% increase in pageviews" → "on topic pages"; added link https://web.dev/case-studies/economic-times-inp |
| 7 | PARAPHRASE | Nykaa: "Organic traffic grew by 28%" → "28% more organic traffic from tier-2 and tier-3 cities" with link https://web.dev/vitals-business-impact/ |

Needs manual check: #12 poor thresholds (LCP > 4 s, INP > 500 ms, CLS > 0.25) left unchanged; confirm on https://web.dev/articles/lcp, /inp, /cls and optionally link them.

## psychology/system-1-system-2
| Report # | Status | Change made |
|---|---|---|
| 1 | UNSOURCED | "cited more than 90,000 times" → "one of the most cited papers in economics" with link to RePEc listing |
| 3 | NOT FOUND | Removed "roughly 95% of human cognition"; now "System 1 drives most everyday judgments" |
| 4 | DEAD LINK | Amazon InAction: source → https://glinden.blogspot.com/2006/11/marissa-mayer-at-web-20.html; `what` reworded to the 100 ms delay increments; `benefit` → "Even very small delays caused substantial and costly drops in revenue" (dropped "1%") |
| 5 | PARAPHRASE | "decides you trust a brand within 50 ms" → "judges how visually appealing a homepage is within 50 milliseconds (Lindgaard et al., 2006)" with Nature link |
| 6 | WRONG | Slack InAction: 2023 → 2021 (`what`, `timeframe`, `date`); benefit → "closed 13% more deals and added $2.6M in revenue from faster sales velocity" (removed 5%, $904K, $514M) |
| 7 | NOT FOUND | Ipsos sentence → "Ipsos argues the popular 'System 1 decides everything' view is oversimplified, so test it rather than assume it" |
| 9 | PARAPHRASE | Baymard: dropped "2024"; "most of it happens ... surprise shipping cost" → "unexpected extra costs (shipping, tax, fees) are the top reason among shoppers who meant to buy"; linked https://baymard.com/lists/cart-abandonment-rate |
| 10 | PARAPHRASE | Klarna callout: "In 2024 ... 41% ... 20–30%" → "Klarna says ... around a 40% increase in AOV and a 20% lift in conversion (vendor-reported)" with link |
| 11 | WRONG | FTC Click-to-Cancel: now "finalized 2024, vacated by a federal appeals court in July 2025 (link to gtlaw.com), but the FTC still polices these tactics under existing law"; DSA sentence kept separate |
| 12 | NOT FOUND | Decision Lab "calls this 'cognitive ease'" → "frames this as reducing cognitive load" |

Needs manual check: DSA "fines in 2024 reached tens of millions of euros" and Spotify Wrapped "billions of social impressions" were not checked by the report and were left as is.

## seo/zero-click-search
| Report # | Status | Change made |
|---|---|---|
| 2 | PARAPHRASE | 68.01% linked to https://www.techwyse.com/news/reports-data/google-zero-click-searches-68-percent-2026; "up 7.56 points in two years" → "up from 60.45% in 2024 on the same Similarweb panel"; removed "with mobile running even higher" and the "320 clicks" sentence |
| 3 | UNVERIFIED | Removed 77% vs 46.5% figures (presented as current but from 2020 data): Quick Summary bullet dropped "as high as 77%"; body now says "Earlier clickstream studies found mobile zero-click rates well above desktop" |
| 4 | UNSOURCED | Removed the per-feature "Similarweb 2025" table and its "real figures ... not estimates" lead-in; replaced with a qualitative sentence |
| 5 | PARAPHRASE | "48% of Google queries" → "about 48% of the keywords BrightEdge tracks in February 2026, up from about 31% a year earlier" with BrightEdge link |
| 6 | PARAPHRASE | "CTR drops roughly 60%" → "Seer Interactive measured a 61% drop ... on informational queries with AI Overviews (June 2024 to September 2025)" with Seer link (rebound not added; 2026 update URL not supplied by the report) |
| 8 | UNSOURCED | Removed the Semrush "impressions doubled / CTR 1.5% → <0.5%" case; replaced with Seer's 1.76% → 0.61% CTR finding, linked |
| 9 | PARAPHRASE | HubSpot InAction `where` → industry-specific comparison articles such as '5 best CRMs for construction businesses'; `timeframe` → "2025" |
| 10 | VERIFIED | Zapier benefit: "an estimated $7.2M in traffic value" → "a $7.2M increase in traffic value" (per report's suggestion) |
| 12 | UNSOURCED | HubSpot callout: removed the Ahrefs "1.2 million keywords" and earnings "double digits" claims and the conclusion resting on them |
| note | inconsistency | "If 75-80% of searches end on the SERP" → "If around two-thirds of searches end on the SERP" to match the 68% figure |

Needs manual check: #1 SparkToro/Datos 58.5% US / 59.7% EU (sources returned 403; text left; ResourceList already links the study). Not checked: "2 billion users across 200 countries" (line ~65). `lessonMeta.summary` "Half of Google searches end without a click" was not flagged and is left as is, though the lesson's figures are 58-68%.

## events-experiential/pop-up-retail-experiences
| Report # | Status | Change made |
|---|---|---|
| 1 | NOT FOUND | Removed "$132 billion in 2024" from Quick Summary and Key Takeaways |
| 2 | NOT FOUND | Removed "more than 15% annually" (both places) |
| 3 | NOT FOUND | Removed "$128 billion" experiential spend (both places) |
| 4 | WEAK | "lift visits and sales by roughly 30% in the surrounding area/footprint" → "one vendor estimate says experiential retail can lift visits and sales" (number and "surrounding area" dropped), Quick Summary and body |
| 5 | WRONG | "85% lift in purchase likelihood" → "85% said they were likely to buy after taking part" (EventTrack 2018, linked); body line about "proves the 85% purchase-likelihood lift" rewritten |
| 6 | STALE | "91% ... feel more positively" → "In EventTrack's 2018 survey, over 90% of consumers said they felt more positively about brands after attending events", linked to the 2018 exec summary PDF |
| 7 | UNSOURCED | Removed "4.5x ROMI" and "ROI around 135%" (Quick Summary and Key Takeaways; takeaway now ends "since the register alone undercounts a pop-up's value") |
| 8 | WEAK | "84% of marketers" → "Vendor surveys suggest many marketers now treat experiential marketing as a core part of their strategy" |
| 9 | UNSOURCED | Removed "51% plan to increase that spend through 2026" |

Needs manual check: #8 (find the original survey behind T-ROC's 84% if a figure is wanted); #4 (Retail Dive original not found). EventTrack 2026 figures (https://www.eventmarketer.com/wp-content/uploads/2025/11/eventtrack-2026.pdf) could replace the 2018 data after checking.

## Shared-file changes needed
| File | Key / location | Old text | New text | Why |
|---|---|---|---|---|
| src/lib/quizzes.ts | "events-experiential/pop-up-retail-experiences", Q1 | `{ question: "What was the approximate size of the global pop-up retail market in 2024?", options: ["$12 billion", "$48 billion", "$132 billion", "$500 billion"], correct: 2, explanation: "The global pop-up retail market reached roughly $132 billion in 2024, growing more than 15% annually." }` | `{ question: "In EventTrack's 2018 survey cited in the lesson, what share of consumers said they were likely to buy after participating in events and experiences?", options: ["15%", "40%", "85%", "100%"], correct: 2, explanation: "EventTrack 2018 found 85% of consumers said they were likely to purchase after participating in events and experiences. That is a share of consumers, not a lift in purchase likelihood." }` | $132B figure removed (not in cited source) |
| src/lib/quizzes.ts | "events-experiential/pop-up-retail-experiences", Q3 | `{ question: "How much higher is fashion pop-ups' return on marketing investment (ROMI) compared to online-only ads?", options: ["1.5x", "2x", "4.5x", "10x"], correct: 2, explanation: "Fashion pop-ups generate roughly 4.5 times higher ROMI than online-only advertising, with average ROI around 135%." }` | `{ question: "Per the lesson, what is a pop-up judged on, unlike a permanent store?", options: ["Revenue per square foot", "Lease cost per unit sold", "Brand lift and content generation", "Number of products stocked"], correct: 2, explanation: "A permanent store is judged on revenue per square foot; a pop-up is judged on brand lift and the content and word-of-mouth it generates." }` | 4.5x / 135% figures removed (unsourced) |
| src/lib/quizzes.ts | "events-experiential/pop-up-retail-experiences", Q5 | question `"Per the lesson, what percentage of consumers say experiential marketing makes them feel more positively about a brand?"`; option `"91%"`; explanation `"The lesson cites that 91% of consumers say experiential marketing makes them feel more positively about a brand, distinct from the separate 85% figure for increased purchase likelihood after attending."` | question `"Per EventTrack's 2018 survey cited in the lesson, what share of consumers said they felt more positively about brands after attending events?"`; option `"Over 90%"` (same index 2); explanation `"EventTrack's 2018 survey found over 90% of consumers felt more positively about brands after attending events, separate from the 85% who said they were likely to buy after taking part."` | 91% → "over 90%", dated to 2018 |
| src/lib/quizzes.ts | "psychology/system-1-system-2", Q5 | question `"Under the EU Digital Services Act and the FTC's 'Click-to-Cancel' rule, what specifically distinguishes legitimate System 1 marketing from an illegal dark pattern?"`; explanation ends `"...is what regulators now target directly."` | question `"According to the lesson's ethical test, what distinguishes legitimate System 1 marketing from a dark pattern?"`; explanation ends `"...is what regulators such as the EU (under the Digital Services Act) and the US FTC target."` | Click-to-Cancel rule vacated July 2025; options and correct index unchanged |
| src/lib/quizzes.ts | "seo/zero-click-search", Q1 | question `"What is a 'zero-click search' on Google, and what trend was documented by 2025?"`; explanation `"...By 2025, this became the dominant search behavior."` | question `"What is a 'zero-click search' on Google, and what trend was documented by 2026?"`; explanation `"...By early 2026, this had become the dominant search behavior."` | Optional: the ~68% figure in option index 1 is from Jan-Apr 2026 |
