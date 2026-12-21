# Fixes for pilot B08 (2026-12-20)

## affiliate-marketing/affiliate-tax-1099-compliance
No changes. All 10 claims VERIFIED. Rows 3 and 4 suggested optional extra links to https://www.irs.gov/instructions/i1099mec, but the brief says to leave VERIFIED rows alone.

## paid-ads/demand-gen-campaigns
| Report # | Status | Change made |
|---|---|---|
| 1 | PARAPHRASE | "officially replaced Discovery Ads in March 2024" → "auto-upgraded the remaining Discovery campaigns to Demand Gen between January and March 2024", linked to https://support.google.com/google-ads/answer/13859703 |
| 2 | PARAPHRASE | "absorbed Video Action Campaigns in July 2025" → "began absorbing Video Action Campaigns in July 2025, with the final upgrades by April 2026", linked to https://support.google.com/google-ads/answer/15110871?hl=en |
| 3 | PARAPHRASE | "four Google-owned surfaces" → "YouTube, Discover, Gmail and the Google Display Network" (linked to answer/13695777). Added a Google Display Network bullet. "over 3 billion monthly users" → "can reach up to 3 billion monthly active users" (linked) |
| 4 | WRONG | LG InAction: date "2025" → "2023"; timeframe → "Q2 2023 test (LG H&A, DUALCOOL air conditioners)"; `what` no longer says budget shifted out of paid social, now says LG tested Demand Gen alongside its paid social campaigns; `where` names LG H&A / DUALCOOL. Benefit figures unchanged (they were verified) |
| 7 | PARAPHRASE | "rebuilt for Demand Gen in 2023" → "introduced with Demand Gen in 2023", linked to answer/13695777 |
| 8 | WRONG | "26% increase … versus Performance Max alone" → "Demand Gen advertisers saw a 26% year-over-year increase in conversions per dollar (Q4 2023 vs Q4 2024, Google internal data)", linked to https://support.google.com/google-ads/answer/16290177?hl=en |
| 9 | UNSOURCED | Removed "~40% lower CPM than Meta Reels … confirmed by independent agency data". Replaced with the single Google-published test (59% lower CPM, 4.5x higher ROAS vs standard social campaigns), linked to the business.google.com article from the report |
| 10 | UNSOURCED | "Based on 2025–2026 industry data" → "Treat these as rough planning ranges … not published benchmarks". Range values kept. Section heading "Real Benchmarks to Plan Against" left unchanged (not flagged) |

Needs manual check: rows the report did not check because of the cap, including Shorts "up to 60 seconds" (likely outdated), "50+ conversions per month", and the image and video spec sizes. The Inventory row of the PMax comparison table still lists only "YouTube, Gmail, Discover". It was not flagged, so I left it.

## tools/social-media-tools
| Report # | Status | Change made |
|---|---|---|
| 1 | WEAK | Dropped the unconfirmed "Instagram engagement grew 28%" figure, since another source reports a drop. Named the report as Sprout Social's 2025 Content Benchmarks Report and linked it (https://sproutsocial.com/insights/year-in-social/industry-benchmarks/). Kept "more than 3 billion social messages" (confirmed) and split the paragraph |
| 2 | WRONG | "Hootsuite counts 18+ million users" → "Hootsuite says over 25 million users have used its platform", linked to https://www.hootsuite.com/ |
| 3 | PARAPHRASE | "150+ leader badges in G2's 2025 Summer Report" → "164 leader badges in G2's 2025 Summer Reports", linked to the Sprout press release |
| 4 | UNSOURCED | Removed "95%+ Customer Satisfaction score for over five years" |
| 5 | PARAPHRASE | "40+ industry-trained AI models with 10B+ daily predictions per its 2025 reports" → "Sprinklr's FY2023 annual report cites AI models across 60+ industry verticals and 10B+ predictions per day", linked to the SEC 10-K |
| 6 | PARAPHRASE | Buffer "$6/month per channel" → "from $5/month per channel billed annually", linked to https://buffer.com/pricing. Changed at line 21, the line 41 tool entry and the FAQ answer |
| 7 | WRONG | Sprout "$2,400 to $6,000 per year per seat" → "$199–$399 per seat per month (about $2,400–$4,800 a year, as of December 2026), with custom Enterprise pricing", linked to https://sproutsocial.com/pricing/ |
| 10 | UNSOURCED | Brandwatch "starts at $1,000/month for 10,000 mentions" → "uses custom quotes, and third-party estimates put small plans around $800–$1,500 a month". Common Mistakes line "Brandwatch at $1,000/month" → "A Brandwatch contract" |
| 11 | WEAK | Sprinklr "Added TikTok video mention tracking in 2025 (1,000 mentions per brand account)" → "Listens for @mentions of your TikTok Business Account in videos and comments", linked to the Sprinklr help doc. Dropped the year and the cap |

Needs manual check: the Brandwatch $800–$1,500 range comes from unlinked third-party estimates. The Buffer callout's "$30 and $60 per month for five profiles" was not flagged and was left as is. At $5 per channel billed annually, five channels would cost $25 a month, so the coordinator may want to review that line. Other unchecked rows: small-team budgets, Metricool flat fee, tier price bands and the "15–20K followers" figure.

## events-experiential/event-staffing-training
| Report # | Status | Change made |
|---|---|---|
| 1 | PARAPHRASE | Freeman "recommends training for first-time exhibitors" → "suggests event organizers offer first-time exhibitor training so exhibitors know how to staff their booths" |
| 2 | UNSOURCED | "The single most common booth failure" → "A frequent booth failure" (warning callout) |

## Shared-file changes needed
| File | Key / location | Old text | New text | Why |
|---|---|---|---|---|
| src/lib/quizzes.ts | "paid-ads/demand-gen-campaigns", Q1, options[1] | "Discovery Ads were replaced in March 2024; Video Action Campaigns were absorbed in July 2025" | "Discovery campaigns were auto-upgraded by March 2024; Video Action Campaigns began upgrading in July 2025" | Report rows 1–2: the upgrades ran over a period of time, and VAC upgrades ran until April 2026 |
| src/lib/quizzes.ts | "paid-ads/demand-gen-campaigns", Q1, explanation | "Discovery Ads were officially replaced by Demand Gen in March 2024, and Video Action Campaigns were absorbed into Demand Gen in July 2025, existing campaigns were auto-migrated." | "Google auto-upgraded the remaining Discovery campaigns to Demand Gen between January and March 2024, and began upgrading Video Action Campaigns to Demand Gen in July 2025, with the final upgrades by April 2026." | Same |
| src/lib/quizzes.ts | "tools/social-media-tools", Q1, options[1] | "Buffer starts at a much lower cost ($6/month per channel) compared to Sprout's high annual per-user pricing." | "Buffer starts at a much lower cost ($5/month per channel, billed annually) compared to Sprout's high annual per-user pricing." | Report row 6 (Buffer price) |
| src/lib/quizzes.ts | "tools/social-media-tools", Q1, explanation | "starting at $6/month per channel and offering a free tier for 3 channels" | "starting at $5/month per channel (billed annually) and offering a free tier for 3 channels" | Report row 6 |
| src/lib/quizzes.ts | "tools/social-media-tools", Q2, explanation | "Enterprise listening tools like Brandwatch are expensive (often starting at $1,000+/month)." | "Enterprise listening tools like Brandwatch are expensive and sold on custom quotes." | Report row 10: $1,000 figure unsourced |
| src/lib/quizzes.ts | "events-experiential/event-staffing-training", Q2, question | "What does the lesson identify as the single most common booth failure?" | "What does the lesson flag as a frequent booth failure?" | Report row 2: "most common" is unsourced |
| src/lib/quizzes.ts | "events-experiential/event-staffing-training", Q2, explanation | "The single most common booth failure isn't a bad pitch, it's body language," | "A frequent booth failure isn't a bad pitch, it's body language," | Same |

No lessonMeta summary or title was changed, so curriculum.ts needs no change. The demand-gen summary ("replaced Discovery Ads in 2024 and absorbed Video Action Campaigns in 2025") is accurate enough at year level and was left alone.
