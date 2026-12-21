# Claude Blog fact-check · Batch 98

Checked against `b2b4cae` on 2026-12-21. Lines refer to original MDX. Proposed updates to shared files use baseline lines in `scratch/verify527/shared98.json`.

36 claim groups. Verified (V) 4 · Paraphrase (P) 13 · Weak (W) 0 · Not found or mismatched (N) 2 · Rejected source (R) 6 · Unverified (U) 11.

## email/inbox-placement-science

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,13,15,17,19,21,69,77 | Four diagnostic signals, 5,000 to 50,000 spike, and 15% to 5% decline | U | N/A | - | The checks are a diagnostic approach rather than an ISP scoring formula. Counts and rates are scenarios. |
| 25,27 | BIMI logo display and September 2024 CMC support | P | 0.8 | bimi | Google distinguishes CMC logos from VMC checkmarks. |
| 33,35,37,39 | DMARC monitoring, identifier alignment and enforcement preference | P | 0.8 | dmarc | Added the May 2026 standard and the mail receiver’s role. |
| 45,47,48 | Gmail February 2024 sender rules, primary domain aggregation and unsubscribe | P | 0.8 | gmail | Personal Gmail only. Added official FAQ explaining the approximate 5,000-message threshold and 24-hour window. |
| 47,48 | Bulk authentication and unsubscribe headers | P | 0.8 | sender | Gmail covers both SPF and DKIM, DMARC, alignment, a one-click mechanism and a visible link for marketing and subscribed messages. |
| 49 | Daily spam rate below 0.1% and avoid reaching 0.3% | V | 1.0 | gmail | Both figures are Google’s guidance for user-reported spam. |
| 51 | Dashboard updates typically within 24 hours and missing low-volume data | P | 0.8 | post | Kept the delay and privacy qualification. |
| 57 | Eight of ten test messages is 80% | U | N/A | - | Correct hypothetical arithmetic and limited to the test accounts. |
| 73 | SMTP 4xx temporary and 5xx permanent negative completion | P | 0.8 | smtp | The status applies to the SMTP request. Inspect text before treating the address as invalid. |

## email/push-notifications

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 4,9,24,25,30,55,57 | 46 pushes per day, one-minute window, cross-channel open gap, and app return or engagement lift | R | 0.0 | mobi | Roundup combines differing measures and supplies no comparable population or experimental design. Removed. |
| 13,15,16,18 | Mobile and web mechanics | P | 0.8 | webapi | Web push can work when the app is out of the foreground. Removed unsupported product-specific delivery anecdotes. |
| 15,27 | Android 13 permission and universal opt-in split | P | 0.8 | android | Clarified new installs versus eligible upgrades. Removed undated 40% and 90% rates. |
| 16 | iOS and iPadOS 16.4 Home Screen web push | V | 1.0 | kit | The feature applies to Home Screen web apps. |
| 26,35,38,42,56 | 14.4% vs 4.19%, rich pushes up 56% and Yummly outcomes | N | 0.0 | push | The 2025 benchmark reports CTR by sector and OS. It does not establish the original open comparison or the Yummly result. |
| 26 | Replacement 2025 retail benchmark | V | 1.0 | push | 3.78% Android and 3.05% iOS recipient-weighted CTR, Q4 2024–Q2 2025. |
| 28,34,36,37,39,47,48,49,50,51 | Braze lift, doubled permission, short copy and day benchmarks, fixed cap, hard display limits and receipts | U | N/A | - | Replaced guarantees with practical tests of timing, eligibility, display, opt-outs and outcomes. |

## growth/activation-rate

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,13,15,23,68,137 | Fixed sample calculations and revision | U | N/A | - | Examples are hypothetical. 132/300 is 44% on mismatched units, 100/250 is 40%, and 105/250 is 42%. Relative change is 5%. Segment rates are 50% and about 33.3%. |
| 38,40,41 | Superhuman survey at 22%, 33%, 47%, 56% and 58% and universal 40% threshold | P | 0.8 | super | Founder account explicitly supports 22%, 33%, 58% and three quarters. Kept those survey figures and distinguished the segmented response set from activation. |
| 54,57,145,151,154 | Day-30 correlation mandate, industry time windows and guaranteed deterioration | U | N/A | - | Removed fixed industry windows and used comparison of later activity as a diagnostic. |
| 62 | 37.5% mean, 37% median and 2.3× quartile comparison | R | 0.0 | agile | Roundup links to an older Userpilot article that was inaccessible. It gives no comparable event, window or quartile support. Removed. |
| 80,82,83,84,85 | HelloFresh game design, 2024, and engagement outcomes imply activation | P | 0.8 | reflect | Agency confirms the four-week mechanic and reports results as registration, completion, entry and continuing the game. No common denominator or new-user cohort established. Kept the mechanism. |
| 89,97,115,119,123,127,131 | Diagram and tracking advice | U | N/A | - | Workflow uses stable identity and elapsed time, with one success per signup. It is an instrumentation exercise. |

## growth/growth-loops

| Lines | Claim | Status | Score | Source | Scope and action |
| --- | --- | --- | --- | --- | --- |
| 9,13,14,16,45,86,94,102,126,163,172 | Closed no-spend system, universal company comparisons and each percentage bounded by one | U | N/A | - | Count distinct units at each stage. Next-cycle volume uses actions per starting input, outputs per action and next inputs per output. Added the example 0.5 × 4 × 0.25 = 0.5. |
| 25,26,27,28,29 | Airbnb referral program and 300% lift plus durable share | N | 0.0 | air | Secondary recount mentions a January 2014 relaunch but did not substantiate the claimed cohort, timing or durable effect. Removed. |
| 53,54,55,56,58 | HelloFresh 200–300 influencers, five million views and 30% CAC savings | U | N/A | - | Agency case was inaccessible. Removed and explained paid reinvestment as a hypothetical. |
| 62 | Dropbox Basic referrer and invitee 500 MB each | V | 1.0 | box | Kept the current qualifying referral rules. |
| 17,72,131,176 | Dropbox historical 3,900% lift, 0.35 coefficient and above-one loop | U | N/A | - | GrowSurf URL was inaccessible. The primary help article supports reward mechanics only. Dropped unsupported attribution and conflicting coefficients. |
| 70,140,144,146,148 | Canva active user trend and three specific growth drivers | R | 0.0 | shepherd | Roundup provides no contribution analysis and associates the starting figure with a different year. Removed and kept official public creator mechanics. |
| 71,135 | TikTok 1.59 billion MAU and 92% interaction | R | 0.0 | proxy | Compiled estimates give no verified cohort of users who become creators. Removed. |
| 73,150,152,154 | Notion 100 million users, $400 million ARR and 60% lift attributed to templates | R | 0.0 | electro | Cited article mixes data from other industries. Dropped the financials and kept the template feature. |
| 75 | 40% CAC improvement and 10% vs 3–5% growth | R | 0.0 | social | General agency comparison provides no matched groups. Removed. |
| 135,165 | TikTok exact ranking threshold, staged allocation and three updates | U | N/A | - | Removed inaccessible mechanics and retained examples of signals documented by TikTok. |
| 135 | Replacement TikTok signal example | P | 0.8 | tiktok | Official explanation describes full viewing as one example of a weighted signal. |
| 148 | Replacement Canva creator mechanics | P | 0.8 | canva | Approved creators can publish templates and earn royalties. Next-generation creation is a hypothesis to measure. |
| 152 | Replacement Notion template mechanics | P | 0.8 | notion | Instructions show how to publish a page and enable template duplication. |
| 66,128 | Example 20 users send two invites and a quarter convert | U | N/A | - | 40 invites produce 10 users and if rates hold the next generation has five. The diagram shows the proposed repeating path. |

## Evidence

Fetched 2026-12-21.

| ID | Tier | Source | Passage |
| --- | --- | --- | --- |
| bimi | T1 | [Google Workspace update](https://workspaceupdates.googleblog.com/2024/09/gmail-additional-bimi-protections.html) | “brand avatar will be displayed without the Gmail verified checkmark that's displayed for VMCs” … “starting on September 24, 2024” |
| dmarc | T1 | [RFC 9989](https://www.rfc-editor.org/rfc/rfc9989.html) | “message handling preference regarding failed validation” … “request reports about the use of the domain name” |
| gmail | T1 | [Gmail sender FAQ](https://support.google.com/a/answer/14229414) | “close to 5,000 messages or more to personal Gmail accounts within a 24-hour period” … “keep their spam rate below 0.1%” … “0.3% or higher” |
| sender | T1 | [Gmail sender guidelines](https://support.google.com/a/answer/81126?hl=en) | “Set up SPF and DKIM email authentication” … “Set up DMARC email authentication” … “must support one-click unsubscribe” |
| post | T1 | [Gmail Postmaster Tools dashboards](https://support.google.com/a/answer/14668346) | “the data is updated within 24 hours but can take longer” … “might not include all data on days when outgoing email volume is low” |
| smtp | T1 | [RFC 5321](https://www.rfc-editor.org/info/rfc5321/) | “4yz Transient Negative Completion reply” … “5yz Permanent Negative Completion reply” |
| mobi | T4 | [MobiLoud roundup](https://www.mobiloud.com/blog/push-notification-statistics) | “The average app user receives 46 push notifications per day.” |
| webapi | T1 | [MDN Push API](https://developer.mozilla.org/en-US/docs/Web/API/Push_API) | “whether or not the web app is in the foreground, or even currently loaded” |
| android | T1 | [Android notification permission](https://developer.android.com/develop/ui/compose/notifications/notification-permission) | “your app's notifications are off by default” … “automatically pre-grants the permission to all eligible apps” |
| kit | T1 | [WebKit release article](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/) | “Web Push for Web Apps on iOS and iPadOS” … “Home Screen web apps” |
| push | T2 | [Pushwoosh benchmarks](https://www.pushwoosh.com/blog/push-notification-benchmarks/) | “CTRs calculated based on Q4 2024–Q2 2025 data, weighted by the number of recipients.” … “a CTR of 3.78% compared to iOS’s 3.05%” |
| super | T2 | [Superhuman founder account](https://review.firstround.com/how-superhuman-built-an-engine-to-find-product-market-fit/) | “our product-market fit score was 22%” … “we were at 33%” … “Within just three quarters” … “58%” |
| agile | T4 | [Agile Growth Labs roundup](https://agilegrowthlabs.com/blog/user-activation-rate-benchmarks-2025) | “an average activation rate of 37.5% (with a median of 37%)” |
| reflect | T2 | [Reflect Digital case study](https://www.reflectdigital.co.uk/case-studies/hellofresh) | “players collected weekly plates over four weeks to qualify for a prize draw” … “game registrations” … “game completions” … “prize draw entry rate” |
| air | T3 | [GrowthHackers account](https://growthhackers.com/growth-studies/airbnb/) | “Airbnb’s referrals program relaunched in January of 2014” |
| box | T1 | [Dropbox referral documentation](https://help.dropbox.com/storage-space/earn-space-referring-friends) | “Dropbox Basic accounts get 500 MB per referral” … “Friends who sign up to Dropbox through your referral earn 500 MB” |
| shepherd | T4 | [The Social Shepherd roundup](https://thesocialshepherd.com/blog/canva-statistics) | “reached a massive 220 million active users” … “130 million in 2024” |
| proxy | T4 | [Proxidize roundup](https://proxidize.com/research/tiktok-statistics/) | “estimated at 1.59 billion globally” |
| electro | T4 | [ElectroIQ roundup](https://electroiq.com/stats/notion-statistics/) | “HDD and EMS segments” … “RM 487.90 million in 2024” |
| social | T4 | [SocialChamps overview](https://socialchamps.com/growth-loops-vs-funnels-why-traditional-funnels-are-dying/) | “Scalability Requires Constant Ad Spend Scales Organically Over Time” |
| tiktok | T1 | [TikTok recommendations explanation](https://newsroom.tiktok.com/how-tiktok-recommends-videos-for-you?lang=en) | “whether a user finishes watching a longer video from beginning to end” |
| canva | T1 | [Canva Creators](https://www.canva.com/creators/) | “share their work with hundreds of millions of people and earn royalties” … “You need to submit an application and be approved” |
| notion | T1 | [Notion Marketplace instructions](https://www.notion.com/help/selling-on-marketplace) | “your template has been published as a Notion Site” … “Toggle on Duplicate as template” |
