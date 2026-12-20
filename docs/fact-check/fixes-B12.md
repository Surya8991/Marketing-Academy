# Fixes for pilot B12 (2026-12-20)

## email/subject-lines
| Report # | Status | Change made |
|---|---|---|
| 1 | UNSOURCED | Removed the Omnisend "69% mark as spam" sentence; intro now says the subject line decides whether an email is opened, ignored or reported as spam (no figure) |
| 2 | UNSOURCED | Quick Summary "64% decide to open or delete" bullet rewritten qualitatively |
| 3 | VERIFIED (fix suggested) | Linked https://belkins.io/blog/b2b-cold-email-subject-line-statistics on the 5.5M-email sentence; removed the "Lines with numbers: 44%" bullet; Number Formula paragraph now says the Belkins numbers data is mixed (removed 44% claim and the unsourced Campaign Monitor number-led claim) |
| 4 | VERIFIED | Covered by the Belkins link added for #3; Quick Summary personalization bullet now uses the Belkins 46% vs 35% (was "lift 26 to 46%", which mixed a relative lift with an absolute rate) |
| 5 | WRONG | Removed the Belkins "ALL CAPS lowest at 30%" claim; kept sentence-case advice as general guidance with no figure or "consistently beats" claim |
| 6 | UNSOURCED | Removed Larsson & Jennings case study |
| 7 | UNSOURCED | Removed Ministry of Supply case study (whole example Callout deleted, it held only #6 and #7) |
| 10 | PARAPHRASE | Now "Campaign Monitor reports readers are 26% more likely to open emails with personalized subject lines" with link; dropped "2024 benchmark report" and the behavior-based sentence |
| 11 | NOT FOUND | Removed the Mailchimp 24-billion-email length sentence |
| 12 | NOT FOUND | Emoji "39% (GetResponse, 2024)" replaced with "Evidence on emoji is mixed: some tests show small lifts, others show none" |

Needs manual check: none from the report. Not-checked items left as is (80% body time, MarketingProfs, Attentive, HubSpot preheader 15-30%, HubSpot 47%). Note: the HubSpot preheader 15-30% figure is repeated in quiz Q5's explanation.

## tools/optimizely-vwo
| Report # | Status | Change made |
|---|---|---|
| 1 | WEAK | Removed "$198/month" (Quick Summary, table, VWO Pricing); VWO Pricing now says it doesn't publish prices, with link to https://wingify.com/plans; removed the free-starter-plan claim |
| 2 | WEAK | Removed "$36,000/year", "$120,000 to $400,000+" and "four to eight weeks"; Optimizely Pricing now quote-only with Convert's buyer-reported range (~$26,000 to over $260,000/yr) linked to https://www.convert.com/optimizely-pricing/ and labelled as a competitor's data; table cell now "Quote only (often five to six figures a year)" |
| 3 | UNSOURCED | Removed the market-size Callout ($0.76B / $2.03B / 26%+) and the Quick Summary bullet |
| 4 | WRONG | Grene InAction benefit now "Conversion rate rose from 1.83% to 1.96% and total purchased quantity doubled versus the control"; source URL updated to https://wingify.com/blog/ab-testing-examples/ |
| 6 | WRONG | Now "In January 2026, VWO and AB Tasty announced a combination backed by Everstone Capital, forming a platform with more than $100 million in annual recurring revenue" with link to https://wingify.com/news/vwo-and-ab-tasty-combine |
| 7 | VERIFIED | Dropped "2024 case study" from Ubisoft heading; link added via intro sentence of the section |
| 8, 9, 10, 12 | VERIFIED | "Real Company Results" intro sentence now links VWO's case-study page (https://wingify.com/blog/ab-testing-examples/), covering WorkZone, Zalora, ShopClues, Ubisoft and Ben |
| 11 | UNVERIFIED | "topped the Forrester Wave" changed to "named a Leader in The Forrester Wave: Experience Optimization Solutions, Q4 2024"; Gartner line now notes the six-year count includes Episerver years |

Needs manual check: #11 Gartner year count (2025 vs 2026 release says sixth/seventh) and the Forrester Leader status, since optimizely.com press pages 404'd. The flowchart edge label "36k+ per year" (Choosing the Right Tool) was left as a budget bracket; review whether it should change now that the $36k figure is gone from the text. Grene "36 days" and date="2025" not checked.

## analytics/server-side-tracking
| Report # | Status | Change made |
|---|---|---|
| 1 | VERIFIED (optional) | Farmasave InAction date "2025" → "2023" (publication date) |
| 3 | PARAPHRASE | ITP item rewritten per source with link to https://webkit.org/tracking-prevention/: 7 days without interaction for JS cookies, 24 hours after link decoration; first-party server cookies not subject to the script cap unless a cloaked third party (also 7 days); removed "400 days" |
| 4 | WRONG | "around 20%... losing a fifth of your audience" → "about 16% of global browser share (StatCounter, Nov 2026)" with link to https://gs.statcounter.com/browser-market-share |
| 5 | UNSOURCED | Removed "Ad blocker adoption grew roughly 22% in 2025"; replaced with qualitative lead-in |
| 6 | VERIFIED | Added https://brave.com/blog/100m-mau/ link |
| 7 | UNVERIFIED | Removed "opt-out rates above 70%"; now "many users who see it decline tracking" (no figure) |
| 8 | PARAPHRASE | Added Stape ROI Assist link; now "closed a 40% Facebook gap and a 30% Google Ads/GA4 gap" |
| 9 | UNSOURCED | Removed the skincare brand example |
| 10 | PARAPHRASE | Square now "improved its ability to track conversions by 46%... according to a Google Marketing Platform case study" with link |
| 11 | WRONG | MecShopping now "doubled tracking-consent acceptance from 24% to 50% by redesigning its cookie banner", alongside a Stape server-side setup, with link; removed the ITP explanation |
| 12 | PARAPHRASE | Cloud Run cost now "about $50 per server instance per month, per Google, so typically $100-150+ for a multi-instance production setup" with link to the Google tag-platform page |

Needs manual check: #7 ATT opt-in rate (Adjust Q2 2025 ~35% opt-in) if a figure is wanted back. Pre-existing defect, not touched (outside report scope): lines just after `<TrackingDiagram />` contain leftover Mermaid sequence text (`S->>G: Forward to GA4...`, `` `} /> ``) that likely renders as stray text on the page.

## fundamentals/pricing-psychology
| Report # | Status | Change made |
|---|---|---|
| 1 | WEAK | "MIT/Chicago... 35%" → "A 2003 field experiment by Anderson and Simester (MIT/University of Chicago) found $9 price endings raised demand, in some cases by more than 50%" with link to https://www.chicagobooth.edu/review/yours-only-1999; Quick Summary "up to 60%" bullet changed to match |
| 2 | UNSOURCED | Removed the "2021 university joint study... 60%" bullet |
| 3 | UNSOURCED | "About 60.7% of all retail prices today end in 9" → "A large share of retail prices end in 9" (no figure) |
| 4 | UNSOURCED | Removed "up to 32%" anchoring figure; bullet now qualitative |
| 5 | PARAPHRASE | "shifted 84% of buyers" → "shifted 84% of MIT students in his classroom test" with link to The Conversation |
| 6 | UNVERIFIED | MVMT InAction: removed unverified $60M/$71M revenue; benefit now "Movado Group agreed to acquire MVMT in 2018 for an initial $100M payment plus up to $100M more in earnouts"; source switched to the Movado 8-K (https://www.sec.gov/Archives/edgar/data/0000072573/000095014218001968/eh1801108_8k.htm); timeframe "2018" |
| 7 | WRONG | Casper InAction benefit now "Net revenue was $357.9M in 2018, and nine-month 2019 net revenue rose 20.3% year over year"; removed the causal tiered-lineup claim |
| 8 | UNSOURCED | Removed Ahrefs "Agency plan... 23%" example |
| 9 | UNSOURCED | Removed Buffer "31%" example; Quick Summary "31-60%" bullet made qualitative |
| 10 | UNSOURCED | Removed Webflow "49%" example |
| 11 | WRONG | ConvertKit callout now: crossed $1M MRR by early 2019 (~$1.19M from 20,812 customers), crediting annual-plan promotions and the $29 base plan, with link to https://nathanbarry.com/metrics/; removed the $98k/under-two-years and loss-aversion claims |
| 12 | WRONG | HubSpot now "grew from about $271 million in 2016 to $1.3 billion in annual revenue in 2021" with link to the SEC exhibit; removed "gross revenue retention above 100%" |

Needs manual check: #12 the $271M 2016 figure came from search results for the FY2016 10-K, not a fetched page. #6 MVMT revenue ($60M/$71M) could go back if the Forbes article confirms it. #7 the Casper InAction `where`/`what` props still name the Original/Nova Hybrid/Wave Hybrid lineup, which the S-1 does not mention. Not-checked items left as is (98% SaaS, HubSpot 34%, Capital One 73%/80%, Monday.com 35%, "2024 study... 23%").

## Shared-file changes needed
| File | Key / location | Old text | New text | Why |
|---|---|---|---|---|
| src/lib/quizzes.ts | "tools/optimizely-vwo", question 1, options[1] (correct index unchanged) | "VWO targets mid-market teams with plans starting around $198/month, while Optimizely targets large enterprises with custom contracts starting around $36,000/year." | "VWO targets mid-market teams with lower-cost, quote-based plans, while Optimizely targets large enterprises with custom contracts that often run five to six figures a year." | $198/month and $36,000/year were removed from the lesson (report #1, #2: no official source) |
| src/lib/quizzes.ts | "tools/optimizely-vwo", question 1, options[0] (wrong answer) | "VWO is built for enterprise teams with a $36K/year starting fee, while Optimizely is free." | "VWO is built for enterprise teams with six-figure contracts, while Optimizely is free." | Removes the unsupported $36K figure from the distractor |
