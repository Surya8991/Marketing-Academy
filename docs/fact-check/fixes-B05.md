# Fixes for pilot B05 (2026-12-20)

## product-marketing/messaging-hierarchy
| Report # | Status | Change made |
|---|---|---|
| 1 | UNSOURCED | Removed the NielsenIQ "3.1x market share" clause from the Quick Summary |
| 2 | PARAPHRASE | Reworded to "firms that align brand and customer experience can see up to 3.5x revenue growth", year 2024 → 2025, linked Forrester 2025 press release |
| 3 | UNSOURCED | Removed Edelman "71%" figure; callout now qualitative (consistency and honesty shape trust) |
| 4 | PARAPHRASE | "5 to 7 exposures" → "6 to 7 brand impressions", labelled a practitioner rule of thumb, linked Pam Moore post |
| 5 | WRONG | "87% will pay a premium for consistent messaging" → "82% of U.S. consumers will pay more for a brand they trust"; kept 79% loyalty (consistent communication); linked Capital One Shopping |
| 6 | UNSOURCED | Removed Slack "32% fewer emails"; proof point relabelled illustrative |
| 7 | UNSOURCED | Removed Notion "4.7 tools to 1"; proof point relabelled illustrative |
| 8 | NOT FOUND | Loom intro now "Atlassian agreed to acquire Loom for about $975M in October 2023" with TechCrunch link; deleted the analyst/valuation-premium clause |
| 9 | UNSOURCED | Removed "97% watch rate vs 20-30% email open rates" from the body (relabelled illustrative) and from the InAction `what` |
| 10 | NOT FOUND | Loom InAction: benefit → "Grew to 25M+ customers before Atlassian agreed to acquire it for about $975M in 2023"; source → TechCrunch URL; `why`/`what` rewritten without the invented churn story and stats. Dropped the report's "200,000+ customers" because it comes from the Atlassian page, not the TechCrunch source now cited |
| 11 | WEAK | Deleted the Zendesk InAction block (no source supports the 3 value pillars story, the >115% expansion rate, or any causal link; cited URL loops) |
| 12 | WRONG | "95% have guidelines but only 25 to 30% use them" → "Only around 30% of companies have brand guidelines that are widely used across the organization" with Capital One Shopping link |

Needs manual check: the ResourceList (not edited per brief) still has notes "Source for the 3.1x market share leadership stat" (NielsenIQ), "Source for the 71% buy-or-boycott consistency finding" (Edelman) and a "Forrester: Total Experience Rankings 2024" entry citing the 3.5x stat. These now refer to removed or changed claims; the coordinator should decide whether to drop or re-note them. "Say it with video" tagline in the Loom InAction was not checked by the report.

## tools/design-tools
| Report # | Status | Change made |
|---|---|---|
| 1 | UNVERIFIED | Left unchanged (Expedia Canva case study, HTTP 403) |
| 2 | UNVERIFIED | Left unchanged (PeakMade Canva case study, HTTP 403) |
| 4 | PARAPHRASE | Added Figma's own Buzz launch post link (https://www.figma.com/blog/introducing-figma-buzz/) alongside Attention Insight |
| 5 | NOT FOUND | HubSpot callout rewritten as an illustrative "Imagine a marketing team..." example; dropped the HubSpot attribution, the "Series A to Series C" claim and the XChange link |
| 6 | WRONG | "Eyeline filler-word removal" → "Filler-word removal and Eye Contact (AI gaze correction) are marketer favorites" |
| 7 | UNSOURCED | "a larger type library than Canva" → labelled "by Adobe's own comparison" |
| 8 | UNSOURCED | "Canva is still 3x faster" → "Canva is usually faster" |
| (note) | Opinion | "cover 80 percent of weekly output" → "cover most weekly output, in our estimate" (report flagged it as an unlabelled estimate) |

Needs manual check: Expedia InAction (400 hours, 10 hours/week, up to 30% more content) and PeakMade InAction (1.5h → 30 min, 66%, ~130 hours/year); both Canva case-study pages returned 403. Note: 1.5h → 30 min is a 67% decrease, so verify whether the page says 66%.

## affiliate-marketing/affiliate-commission-structures
| Report # | Status | Change made |
|---|---|---|
| 2 | PARAPHRASE | "ecommerce typically pays 8 to 15 percent" → "apparel and many DTC categories pay 8 to 15 percent" (Quick Summary, Industry Benchmarks with Tapfiliate link, and Key Takeaways copy) |
| 3 | VERIFIED | Added Tapfiliate link to the $50-$200 CPA figure in benchmarks |
| 4 | VERIFIED | Added Tapfiliate link to the 42.4% figure |
| 5 | UNSOURCED | Removed the "5% and 30% of the sale" clause |
| 6 | VERIFIED | Added Tapfiliate link to "15% to 40% monthly" |
| 7/8 | VERIFIED | Added Tapfiliate link to the SaaS benchmark line (20-30%, 24.5%, 10-20%) |
| 9 | PARAPHRASE | "apparel can reach 20% for top affiliates" → "top apparel creators can reach 20%" |
| 10 | VERIFIED | Added Tapfiliate link to the health/wellness/beauty 10-30% figure |

## analytics/data-storytelling
| Report # | Status | Change made |
|---|---|---|
| 2 | PARAPHRASE | Billie Eilish line reframed as an example: "A ranking line, for example 'You were in the top 1% of Billie Eilish listeners', is a story, not a stat." |

## Shared-file changes needed
| File | Key / location | Old text | New text | Why |
|---|---|---|---|---|
| src/lib/quizzes.ts | "product-marketing/messaging-hierarchy", question "What is the primary role of 'Level 3 - Proof Points'...", `explanation` | (e.g., 'Users send 32% fewer emails after adopting Slack') | (e.g., 'Teams reclaim 6 hours per week on manual reporting') | Slack 32% figure is unsourced and was removed from the lesson; replacement is the lesson's own labelled example proof point |
| src/lib/quizzes.ts | "product-marketing/messaging-hierarchy", question "According to Capital One Shopping's 2024 brand consistency report, what is a key business outcome of consistent messaging?", `question` | According to Capital One Shopping's 2024 brand consistency report, what is a key business outcome of consistent messaging? | According to Capital One Shopping's branding statistics, what is a key business outcome of brand trust and consistency? | Source is not a 2024 consistency report; 82% figure is about trust |
| src/lib/quizzes.ts | same question, option index 2 (correct; keep index) | High customer loyalty and a willingness from 87 percent of consumers to pay a premium for consistent brands. | High customer loyalty and a willingness from 82 percent of U.S. consumers to pay more for brands they trust. | 87% is wrong; source says 82%, about trust |
| src/lib/quizzes.ts | same question, `explanation` | The report found that 87% of consumers are willing to pay a premium for brands with consistent messaging, and 79% report higher brand loyalty. | The research found that 82% of U.S. consumers will pay more for a brand they trust, and 79% are more loyal to brands with consistent communication. | Matches corrected lesson text |
