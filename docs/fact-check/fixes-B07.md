# Fixes for pilot B07 (2026-12-20)

## brand-strategy/brand-vs-marketing
| Report # | Status | Change made |
|---|---|---|
| 1 | UNVERIFIED | Fetched the Airbnb FY2020 10-K myself: "Total brand and performance marketing decreased $661.8 million" ($540.5M performance, $121.2M brand). Intro (L9) and Airbnb callout now say Airbnb "cut brand and performance marketing by $661.8 million in 2020", linked to the 10-K. Dropped the "58%" figure because the 10-K text I read gives only the dollar drop. Kept "mostly from performance marketing", which the 10-K supports. |
| 2 | UNVERIFIED | Removed "retained 95% of its (organic) traffic" from the intro and the callout. The figure is now qualitative ("leaned on its brand to carry the load" / "the brand kept bringing travelers back"). |
| 3 | NOT FOUND | Deleted the Digital Journal callout (68.3% / 29.1% / 52% / $6M). Quick Summary bullet rewritten without the $6M+ figure. |
| 4 | UNSOURCED | Removed the 36% CAC figure from the lessonMeta summary, the Quick Summary, the "Rising CAC" body and the FAQ answer. All are now qualitative. |
| 5 | WEAK | Removed "$29.4B (Interbrand, 2024)". The sentence now reads "Nike's brand carries enormous value". |
| 6 | VERIFIED | Added an inline link to the Nike FY24 Q4 release (SEC exhibit 99.1) on "$4.3B on demand creation on $51.4B of revenue". |
| 9 | PARAPHRASE | Dollar Shave Club InAction: "nearly 12,000 subscribers within 48 hours" → "12,000 new subscribers the day after the video went live". |
| 10 | NOT FOUND | Dollar Shave Club InAction: cut the 800,000 subscribers, $200M revenue and ~50% share claims. Kept only "a billion-dollar cash acquisition by Unilever", which the source supports. The date (2016-07) is unchanged. |
| 11 | NOT FOUND | Deleted the whole Aldi InAction block. I fetched the IPA page: it lists only Gold, McCann Manchester and 2012, with no results and nothing about a 60/40 split. |
| 12 | VERIFIED | Added an inline link on "Binet and Field's IPA research" to the IPA blog post. |

Needs manual check: the Nike brand value, if you want a sourced figure back. The Interbrand 2024 PDF returned unreadable binary.

The lessonMeta summary changed, but the catalog copy in `curriculum.ts` ("Three words people use interchangeably...") has no figure, so no curriculum change is needed.

**Not fixed (the brief bars ResourceList edits):** two ResourceList notes still repeat the removed figures:
- Interbrand entry: "Nike brand valuation at $29.4B…"
- Digital Journal entry: "Source for 52% of companies losing $6M/year…"

The coordinator should edit these notes or drop the Digital Journal entry.

## seo/content-clusters
| Report # | Status | Change made |
|---|---|---|
| 1 | UNSOURCED | Removed the "2025 study of 50 B2B SaaS websites" callout (63% / 8 DA points / 23%). |
| 2 | WEAK | "popularized by HubSpot around 2017" → "grew out of HubSpot's 2015 'Topics Over Keywords' research", linked to blog.hubspot.com/marketing/topic-clusters-seo (the report quoted this page). Dropped "starting in 2017" and changed the heading "HubSpot (2017-onward)" to "HubSpot". |
| 3 | UNVERIFIED | Table cell "Holds roughly 2.5x longer" → "Tends to hold its rankings longer". |
| 4 | UNSOURCED | Removed the "AI citation odds 12% → 41%" table row. |
| 5 | UNSOURCED | Removed the "Instagram marketing" 20+ article cluster sentence and the Backlinko attribution sentence. |
| 6 | VERIFIED | Added an inline Ahrefs link. The figure is now an estimate "when that older article was written". Split the paragraph to meet Rule 16. |
| 7 | VERIFIED | Changed the Planable InAction `source` to https://surfer.ai/blog/social-media-saas-seo-case-study. |
| 9 | PARAPHRASE | "30+" → "30". |
| 10 | PARAPHRASE | "keyword cannibalization … dropped sharply" → "clearer keyword separation reduced cannibalization". |
| 12 | PARAPHRASE | Dropped "monthly" from the "158,000 visitors" claim. |

Needs manual check: the 2.5x durability figure (Search Engine Land / HireGrowth) could be restored if someone verifies it.

## psychology/mere-exposure-effect
| Report # | Status | Change made |
|---|---|---|
| 1 | UNVERIFIED | Left as is. The Zajonc DOI redirects to psycnet, which I could not fetch, so no link was added. |
| 3 | PARAPHRASE | Added "for visual stimuli" to the inverted-U finding. |
| 4 | WEAK | Left as is (spacing / neutral / unaware conditions). |
| 5 | UNSOURCED | Callout rewritten and limited to lab findings ("In lab studies, fluency did not always require memory…"). Removed "measurable effects". No link added because I could not fetch Bornstein (1989). |
| 6 | UNSOURCED | "have measurable effects on brand recall and preference" → "can contribute to brand recall over time". |
| 7 | UNSOURCED | "That is the optimal condition…" → "the kind of repetition the effect relies on". |
| 8 | UNSOURCED | Removed the "Hubspot, Notion, and Slack" claim. The callout now reads "This is how familiarity compounds. Familiarity can precede preference, which can precede purchase." |

Needs manual check:
- Row 1: add a Zajonc (1968) citation (DOI 10.1037/h0025848) once it is verified.
- Row 4: add Bornstein (1989) for the "unaware/brief" condition. The "spaced out" condition is still unsourced, and the quiz question at `psychology/mere-exposure-effect` ("Under what conditions…") depends on it.

## legal-compliance/marketing-law-101
| Report # | Status | Change made |
|---|---|---|
| 1 | PARAPHRASE | "By early 2026, 19 US states will have…" → "About 20 US states (19 by some counts) now have comprehensive privacy laws in effect" (same link). |
| 3 | PARAPHRASE | "late-2025 enforcement wave" → "The FTC's 2025 cases". Added separate FTC links and amounts: Instacart $60M refunds, Match Group $14M, MediaAlpha $45M judgment. "in consumer refunds" → total only. Key Takeaways: "in refunds" → "in payments". |
| 4 | UNSOURCED | Replaced "None of those companies set out to break the law…" with "Each case turned on practices the FTC alleged were deceptive." |
| 5 | WEAK | Left as is. The FTC Deception Policy Statement PDF was unreadable when fetched. |

Needs manual check: row 5. Consider linking the 1983 Deception Policy Statement and rewording to the "likely to mislead a reasonable consumer" test.

## Shared-file changes needed
| File | Key / location | Old text | New text | Why |
|---|---|---|---|---|
| src/lib/quizzes.ts | "brand-strategy/brand-vs-marketing", Q1, options[1] (correct index unchanged) | `Airbnb cut paid marketing spend by 58% but retained 95% of its organic traffic due to a decade of built-up word-of-mouth brand equity.` | `Airbnb cut brand and performance marketing by $661.8 million, yet a decade of word-of-mouth brand equity kept bringing travelers back.` | 58% and 95% removed from lesson (B07 rows 1-2) |
| src/lib/quizzes.ts | "brand-strategy/brand-vs-marketing", Q1, explanation | `Airbnb's ability to maintain 95% of its traffic after cutting paid ads by 58% proved that brand equity is a durable, channel-independent asset.` | `Airbnb could cut $661.8 million of brand and performance marketing in 2020 because its brand kept bringing travelers back, showing that brand equity is a durable, channel-independent asset.` | same (rest of explanation unchanged) |
| src/lib/quizzes.ts | "brand-strategy/brand-vs-marketing", Dollar Shave Club question, explanation | `to generate 12,000 signups in 48 hours.` | `to generate 12,000 signups the day after launch.` | B07 row 9 |
| src/lib/quizzes.ts | "legal-compliance/marketing-law-101", question | `What did the FTC's late-2025 enforcement wave against companies like Instacart, Match Group, and MediaAlpha total in consumer refunds?` | `What did the FTC's 2025 cases against Instacart, Match Group, and MediaAlpha total?` | B07 row 3 (two cases were August 2025; not all refunds) |
| src/lib/quizzes.ts | "legal-compliance/marketing-law-101", same question, explanation | `The lesson cites the late-2025 enforcement wave as totaling well over $100 million in consumer refunds, none of which stemmed from practices the companies deliberately set out to violate the law with.` | `The lesson cites the FTC's 2025 cases against Instacart ($60 million), Match Group ($14 million) and MediaAlpha ($45 million) as totaling well over $100 million, each turning on practices the FTC alleged were deceptive.` | B07 rows 3-4 |
| src/content/brand-strategy/brand-vs-marketing.mdx | ResourceList, Interbrand note | `Nike brand valuation at $29.4B and cross-brand comparison data.` | `Annual ranking of the most valuable global brands.` | B07 row 5 (the brief bars ResourceList edits by fix agents) |
| src/content/brand-strategy/brand-vs-marketing.mdx | ResourceList, Digital Journal entry | `Source for 52% of companies losing $6M/year to brand inconsistency.` | remove the entry, or note `Opinion piece on brand consistency.` | B07 row 3 |
