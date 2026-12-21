# Fixes for pilot B04 (2026-12-20)

## tools/cro-tools
| Report # | Status | Change made |
|---|---|---|
| 1 | PARAPHRASE | Flos InAction `source` → https://wingify.com/success-stories/flos-usa/; `what` now lists the page's tests (homepage navigation, product-tile CTAs, colour swatches, simplified cart) instead of the invented "fewer form fields" and "cross-sell layout" |
| 2 | WRONG | "free plan up to 50,000 users, from $228/month" → "30-day free trial, and Wisepops lists paid testing plans from $339/month" (Wisepops link kept inline) |
| 3 | NOT FOUND | Removed "aimed at sites doing 1M+ monthly visitors"; now "Optimizely sits in the enterprise bracket" |
| 4 | NOT FOUND | Dropped the Hotjar $49 price; now says Hotjar is part of Contentsquare, with a link to https://contentsquare.com/pricing/ |
| 5 | PARAPHRASE | Crazy Egg $29/month now links https://www.crazyegg.com/pricing and says "billed annually" (line 29 and tool list item 5) |
| 6 | PARAPHRASE | Added "(recordings may be sampled above about 100k a day)" to the Clarity sentence |
| 7 | UNSOURCED | Removed the Capterra 9.6/10, 98% and 8.8/10 sentence |
| 8 | DEAD LINK | Swiss Gear InAction `source` → https://thegood.com/results/swissgear/ (fetched: 132.7%, 20.1% and 14.1% holiday YoY all confirmed). Removed the Hotjar attribution. `what` now describes the mobile-menu heatmap finding. Timeframe is now "Holiday season, year over year" and `date` is now "Year not stated", because `date` is a required prop and the page gives no year |
| 9 | DEAD LINK | HubSpot callout turned into an illustrative example ("For example, imagine a SaaS growth team…"), with no HubSpot name, no 200-tests or 11% figure, and no dead link |
| 10 | UNSOURCED | Removed "Used by IBM, Microsoft, and StubHub" |
| 11, 12 | VERIFIED | No change |

Also: split the rewritten pricing paragraph into two paragraphs to stay within Rule 16.

Needs manual check: "Roughly 60% of e-commerce traffic is mobile" (not checked by the report; probably low).

## paid-ads/ctv-ott-ads
| Report # | Status | Change made |
|---|---|---|
| 1 | PARAPHRASE | Nielsen figures now say "In May 2025" and link the Nielsen release (body line 37). Also changed the intro ("In May 2025… for the first time") and the Quick Summary |
| 2 | PARAPHRASE | YouTube 12.5% now says "in May 2025", with the Nielsen link in the body. Quick Summary and the Lane 1 YouTube bullet updated to match |
| 3 | UNVERIFIED | Removed the $33.35B and $46.89B figures; now "Industry forecasters, eMarketer among them, expect US CTV ad spend to keep growing through the end of the decade" |
| 4 | WRONG | Removed the "$25 billion in 2024, a 16% year-over-year increase" arithmetic error |
| 5 | PARAPHRASE | "nearly 70% of US marketers" → "68% of US ad buyers" in IAB's 2025 video survey, linked to the VideoWeek article |
| 6 | NOT FOUND | Deleted the Peloton InAction block (no source supports it) |
| 7 | UNVERIFIED | Removed the 95%, 92% and 94.5% figures; now "typically above 90%, though published figures vary". Updated the Quick Summary and the VerticalFlow node K label ("90%+ Completion Rate") |
| 8 | STALE | Roku "80+ million active accounts" → "more than 100 million streaming households worldwide (2026)" with the 9to5google link (Lane 1 bullet and FAST bullet) |
| 9 | VERIFIED | Netflix InAction `source` moved from the paywalled Hollywood Reporter page to TheWrap (fetched: 190M confirmed, published Nov 5 2025); `date` set to 2025-11-05; dropped the unconfirmed "94 million in May 2024" comparison |
| 10 | UNVERIFIED | Removed "55% of new sign-ups" in all 3 places (Lane 1, InAction, Netflix milestone) |
| 11 | UNSOURCED | Warby Parker/Tatari "Real Case" callout relabelled as an illustrative example with no brand name or figures. The duplicate Warby Parker entry in "Real Company Examples" was deleted |
| 12 | WRONG | Fubo now reads "In May 2025, Fubo became the first CTV platform to offer pause ads in a programmatic biddable environment", linked to TV Technology |

Also corrected an arithmetic error: "190 million… larger than the total US population" → "larger than half the US population". The US has about 340M people.

Needs manual check: eMarketer CTV spend forecast (403 on fetch); CTV completion-rate benchmark with a year; the newer Netflix 250M+ ad-tier figure; the uncapped claims (90% penetration, 56% globally, 20/15/10% brand lift, 3-5x interactive).

## tools/drift-intercom
| Report # | Status | Change made |
|---|---|---|
| 1 | VERIFIED | No change |
| 2 | WRONG | RB2B `benefit` → "Fin resolves 65% of inquiries automatically, saving the team 132+ hours a month"; timeframe → "Monthly, reported March 2025" |
| 3 | UNSOURCED | Removed the $3.6M Quick Summary bullet; the callout is now an illustrative example ("For example, picture an IT software company…") with no figures |
| 4 | PARAPHRASE | Unity now says "80% of Unity's inbound inside-sales revenue was attributed to Intercom chat within three months" (Quick Summary and callout, with the casestudies.com link in the callout) |
| 5 | UNSOURCED | Removed the "150% ROI" Quick Summary bullet |
| 6 | UNSOURCED | Market figures replaced with the current IMARC page (fetched: $1,227.6M in 2025, $2,185.5M by 2034), linked; removed the 305% ROI claim |
| 7 | UNSOURCED | Removed the 63%, 87% and 60% stats; the sentence is now qualitative |
| 8, 9 | VERIFIED | No change |
| 10 | WRONG | Intercom Essential → "$19/seat/month billed annually ($29 billed monthly), plus $0.99 per Fin outcome, as of December 2026", linked to intercom.com/pricing |
| 11 | UNSOURCED | Removed "$2,500/month"; now "Drift does not publish its pricing, so you need a sales quote." |
| 12 | PARAPHRASE | "Forrester TEI… 670% over three years" → "A 2021 Drift-commissioned Forrester TEI study reported a 670% ROI for a composite customer", with the PR Newswire link |

Needs manual check: the Salesforce/Fin deal's closing status (row 9); the uncapped bullets in "Real Results" (20% Drift internal data, 36%, 267%, 76%/79%, 28,905 domains).

## tools/clay-for-marketers
| Report # | Status | Change made |
|---|---|---|
| 1, 2, 6, 7 | VERIFIED | No change |
| 3 | PARAPHRASE | Intercom `benefit` → "140% growth in outbound-sourced pipeline; in one month alone, 4,000+ accounts sourced and 21,000 contacts enriched"; timeframe adjusted to match |
| 4 | PARAPHRASE | Oyster → "about 40 hours" and "4x account reach on certain channels"; `date` → "2023-2024" |
| 5 | UNSOURCED | Removed the 85–95% and 40–60% ranges; now "often lifts email coverage substantially over any single provider" |
| 8 | STALE | Starter $134/2,000 → "Launch plan at about $167/month (billed annually) gives 2,500 data credits a month" (fetched clay.com/pricing: $167/mo with 10% annual saving; FAQ shows $185 monthly). Warning callout "Starter" → "Launch" |
| 9 | STALE | Pro $800+ → "Growth at about $446/month for 6,000 credits, with custom Enterprise plans above it", linked to clay.com/pricing, as of December 2026 |
| 10 | PARAPHRASE | "Credits do roll over month-to-month" → "Paid plans roll over a limited amount of unused credits; the free plan does not." |
| 11 | UNSOURCED | 3× job-change callout relabelled as illustrative ("For example, a team… might find… far more replies"), with no figure |

## Shared-file changes needed
| File | Key / location | Old text | New text | Why |
|---|---|---|---|---|
| src/lib/quizzes.ts | "paid-ads/ctv-ott-ads", Q2 `question` | Why do Connected TV (CTV) ads have exceptionally high completion rates (averaging around 95%) compared to social media video ads? | Why do Connected TV (CTV) ads have exceptionally high completion rates (typically above 90%) compared to social media video ads? | The 95% average was unverified and was removed from the lesson (row 7) |
| src/lib/quizzes.ts | "paid-ads/ctv-ott-ads", Q2 `explanation` | ...where users are in control of the scroll and skip buttons, leading to 95% completion rates on CTV. | ...where users are in control of the scroll and skip buttons, leading to completion rates typically above 90% on CTV. | Same |
