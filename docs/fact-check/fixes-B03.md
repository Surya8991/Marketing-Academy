# Fixes for pilot B03 (2026-12-20)

## content/video-first-content-strategy
| Report # | Status | Change made |
|---|---|---|
| 1 | UNVERIFIED | No change (Wyzowl page returned 403; figure has a cited source) |
| 2 | UNVERIFIED | No change (same 403) |

Needs manual check: Wyzowl "91% of businesses" and "266 respondents" (line 13) in a browser at https://www.wyzowl.com/video-marketing-statistics/.

## paid-ads/programmatic-advertising
| Report # | Status | Change made |
|---|---|---|
| 1 | PARAPHRASE | VIZIO InAction: removed the unsupported Feb-Aug 2024 window from `benefit`; `timeframe` now "Compared with a prior period (dates not published)" |
| 2 | NOT FOUND | Removed "More than 85% ... (SNS Insider, 2024)"; sentence now qualitative |
| 3 | UNSOURCED | Removed "2.3 trillion programmatic impressions in 2024" |
| 4 | UNSOURCED | Replaced invented Economist 2023 competitor-targeting story and 30% figure (paragraph + Callout) with the verified Matterkind/Taboola case: moved from direct to programmatic buying via the Taboola DSP, subscription CPA down 55%, vCTR up 28%. Linked https://realize.com/case-studies/the-economist-matterkind/ (fetched and confirmed; no year given, so none stated) |
| 5 | DEAD LINK | Swiggy InAction: replaced source with https://advertising.inmobi.com/case-study/swiggy-aces-user-acquisition-and-remarketing-with-inmobi-advertising-and-appsflyer (fetched and confirmed) and rewrote concept/where/why/what/benefit/timeframe to its figures (30% lower CPO and 8x first orders on Swiggy Food over two quarters; +373% Instamart first orders via SKAN). Removed the 50% CAC / 12% CPO / 10-15% volume claims and the weather/meal-time DCO framing |
| 6 | WRONG | Step 3 now says most exchanges run first-price auctions (winner pays own bid), with link to Google's 2019 first-price announcement; second-price described as the older model |

Needs manual check: Swiggy InAction `date="2024"` kept; the InMobi page gives no explicit dates (asset paths suggest 2024 Q3).

## paid-ads/google-search-ads
| Report # | Status | Change made |
|---|---|---|
| 1 | UNVERIFIED | No change (WordStream 403). Consider moving to the 2026 benchmarks report |
| 2 | UNVERIFIED | No change (WordStream 403) |
| 4 | UNVERIFIED | Deleted the Lenskart InAction: source is a third-party agency blog that returns HTTP 500 on refetch, with no Google/Lenskart corroboration |
| 6 | DEAD LINK | Deleted the Zapier InAction (source 404, no replacement evidence) |
| 7 | PARAPHRASE | Stride Creative: "(2024-2025)" → "(June-October 2025)", added link to the case study, replaced "The biggest lever was landing page alignment, not bidding." with "compared with the same period a year earlier" (confirmed on the page) |
| 8 | VERIFIED | Added Google RSA help link to "up to 15 headlines and 4 descriptions" |
| 9 | PARAPHRASE | "Three are shown at a time" → "Up to three are shown at a time" with the same link |

Needs manual check: WordStream 2025 benchmarks (CTR 6.66%, CVR 7.52%, CPL $70.11; automotive repair 14.67% / $28.50; legal $131.63).

## tools/hubspot
| Report # | Status | Change made |
|---|---|---|
| 1 | WEAK | "As of 2026 ... over 299,000 paying customers" → "HubSpot reported 278,880 customers at September 30, 2025" with SEC exhibit link |
| 2 | VERIFIED | Quick Summary bullet labelled inline as "HubSpot's own ROI report" with link |
| 4 | PARAPHRASE | 100 Percent Financed InAction `date="2021"` → `date="Date not stated"` (article has no date; screenshots date to 2019) |
| 5 | NOT FOUND | Wayflyer InAction: removed free-CRM framing (concept, where), the $1.6B valuation, 525% staff growth and "2021"; benefit now "Funding provided to merchants grew over 900% in a year as headcount passed 400, on the same HubSpot CRM"; timeframe "One year of growth (year not stated on the page)" (page refetched and confirmed) |
| 6 | PARAPHRASE | Rentokil callout now names Rentokil Initial South Africa, says ROI increased "by a further 671%" the following year, linked the HubSpot case study; split into two paragraphs |
| 7 | WRONG | Consafe: "415% increase in conversions" → "36% increase in customers converted via the website (and 415% more session-to-contact conversions from paid search)" with link |
| 8 | STALE | Starter "$20/month" → "$7/month per seat"; Professional "$890/month" → "$800/month (3 seats included)"; pricing intro links the Marketing Hub pricing page "as of December 2026" |
| 9 | VERIFIED | Pricing link added (same intro sentence covers Enterprise and onboarding fees) |

Needs manual check: Wayflyer InAction `date="2021"` kept (page gives no year; 2021 matches the company's pre-unicorn growth year but is not on the page).

## Shared-file changes needed
| File | Key / location | Old text | New text | Why |
|---|---|---|---|---|
| src/lib/quizzes.ts | "paid-ads/programmatic-advertising", question "In a standard programmatic Real-Time Bidding (RTB) auction, how much does the winning advertiser actually pay?" (~line 11622) | question: "In a standard programmatic Real-Time Bidding (RTB) auction, how much does the winning advertiser actually pay?" | question: "In most programmatic Real-Time Bidding (RTB) auctions today, how much does the winning advertiser actually pay?" | Lesson now teaches first-price auctions (report #6) |
| src/lib/quizzes.ts | same question, options[0] | "Their full maximum bid amount, regardless of what other advertisers bid." | "The second-highest bid plus one cent, because nearly every exchange still runs second-price auctions." | options[1] stays the correct index (Rule 40), so the correct text moves to index 1 and the outdated second-price answer becomes a distractor |
| src/lib/quizzes.ts | same question, options[1] (correct: 1, unchanged) | "The second-highest bid price plus one cent, a second-price auction mechanism designed to keep the market fair." | "Its own bid, because most exchanges now run first-price auctions (Google Ad Manager switched in 2019)." | Correct answer under first-price |
| src/lib/quizzes.ts | same question, explanation | "RTB runs as a second-price auction: the highest bidder wins the impression but only pays the second-highest bid plus one cent, not their full bid, which keeps pricing fair across the exchange." | "Most of the open exchange moved to first-price auctions around 2019, including Google Ad Manager: the highest bidder wins and pays its own bid. The older second-price model charged the runner-up's bid plus one cent." | Matches corrected lesson |
