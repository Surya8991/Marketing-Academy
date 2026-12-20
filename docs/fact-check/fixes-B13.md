# Fixes for pilot B13 (2026-12-20)

## copywriting/cta-copy
| Report # | Status | Change made |
|---|---|---|
| 1 | UNVERIFIED | Source still returns HTTP 403. Kept 111.55% but labelled it "reported on Indie Hackers" (body, Real Company Examples) with an inline link. Dropped "2024" everywhere (InAction date now "Date not stated"). lessonMeta.summary "backed by 2024 split-test data" changed to "backed by published split-test data" (the curriculum.ts summary is different text, so no change is needed there). |
| 2 | WRONG | Removed every "vs. Order Now" comparison and replaced it with "added an 'Instant Online Quote' button to a page that had no CTA, conversions rose 62%". This covers the intro, the S section, Real Company Examples and Key Takeaway 3. InAction: what/benefit rewritten, date 2019 → 2011, source → https://wingify.com/success-stories/consolidated-label/ |
| 3 | WRONG | "90% CTR, 2019 ContentVerve/Unbounce, replicated across thousands of tests / 2024 replications" → "ContentVerve test by Michael Aagaard (c. 2012), 'Start your free 30-day trial' → 'Start my free 30-day trial' lifted sign-ups 90%" with a link to https://www.leadpages.com/blog/landing-page-button-text-fix. Fixed in the Quick Summary, the P section, Real Company Examples and Key Takeaway 2. |
| 4 | UNSOURCED | Removed the 1,617% / 29,000-recipient figure from the Quick Summary, Real Company Examples and the "End of email" placement rule. Deleted the "94%" claim in Key Takeaway 4. The one-CTA advice is now qualitative ("most email practitioners recommend one primary CTA"). |
| 5 | UNSOURCED | Removed the 46% countdown-timer figure. The text now says the evidence is mixed, that some controlled studies found no significant lift, and that you should test before relying on timers. |

Needs manual check: row 1 (PartnerStack 111.55%, Indie Hackers post blocked with 403; no PartnerStack primary found). Also, the ResourceList note "90% CTR lift from one word change" (ContentVerve entry) still says CTR. It was not edited because the brief forbids touching ResourceList.

## cro/landing-page-anatomy
| Report # | Status | Change made |
|---|---|---|
| 1 | WRONG | Highrise InAction rewritten. Concept is now "Test Structure; Don't Assume Short Wins". what = long-form sales letter vs the original shorter page. benefit = "The long-form page produced 37.5% more net signups than the original". Also fixed "the same team that later built Basecamp" → "the same team behind Basecamp" (Basecamp predates Highrise). |
| 2 | PARAPHRASE | 202% figure is now cited to HubSpot's primary post, https://blog.hubspot.com/marketing/personalized-calls-to-action-convert-better-data (fetched and confirmed: "personalized CTAs convert 202% better than basic CTAs", 330,000+ CTAs). Updated in the Quick Summary, Section 6 and Key Takeaways. Removed "match CTA language to the ad" as the implied mechanism. |
| 4 | PARAPHRASE | "Industry average of 11 fields" → "11 fields in one Unbounce comparison". Fixed in the Quick Summary, Mistake 3 and the FAQ answer. |
| 6 | VERIFIED (note) | Line 81 "read the headline first" → "read the headline". |
| 9 | VERIFIED (note) | Added "(Google, 2017 mobile page study)" to the 400→6,000 elements stat. |
| 10 | VERIFIED (note) | Overtoom source URL → https://wingify.com/resources/case-studies/dutch-seller-overtoom-increased-conversions/ |
| 11 | UNSOURCED | Deleted the Basecamp (2022) +40% section and its callout. Highrise is already covered in the InAction above. |
| 12 | PARAPHRASE | HubSpot paragraph now links https://blog.hubspot.com/marketing/create-more-landing-pages. Deleted the "fewer than 5 pages" baseline and "each page followed the same seven-section structure". Added a note that the data is correlational and from c. 2012. The message-match callout was left as is. |

Needs manual check: Overtoom InAction `date="2019"`, because the report says the year is not stated on the source page.

## email/ab-testing-email
| Report # | Status | Change made |
|---|---|---|
| 1 | WRONG | "Mailchimp's 2024 internal data… 37% higher click rates" → "Mailchimp's analysis of 1,700 campaigns found A/B-tested campaigns got 17% higher click rates", with a link to https://mailchimp.com/resources/does-the-perfect-email-template-exist-we-used-data-to-find-out |
| 2 | PARAPHRASE | Quick Summary: "At AppSumo, only 1 in 8 tests drove significant change (Noah Kagan, 2011)", with a link to https://wingify.com/blog/appsumo-ab-testing-secret |
| 3 | UNSOURCED | Removed the 93% / Marketing Land 2024 stat. The callout is now a qualitative "Testing is a habit" note. |
| 4 | WRONG | Obama callout: 4 buttons × 6 images on the sign-up splash page, winner "Learn More" + family photo, 2.88M sign-ups and $60M donations (link to the Optimizely post). Notes that it was a sign-up page test, not an email test. |
| 5 | WRONG | Emerson: 2024 → 2015. The losing line is now described as a free trial/installation offer, and the text notes that the body and CTAs also changed. Linked https://www.litmus.com/blog/use-testing-to-continuously-learn-more-about-your-audience |
| 6 | PARAPHRASE | MailerLite InAction: removed the "vs company name" framing. benefit = "Personal sender names produced 3.81% more opens in a MailerLite A/B test". |
| 7 | UNSOURCED | Removed the Campaign Monitor 0.53%/0.23% claim and the "530 opens" arithmetic. The sentence is now qualitative. |
| 8 | PARAPHRASE | Sony VAIO InAction date 2024 → "Pre-2014". |
| 9 | UNSOURCED | Removed the Indeed "activate" +12% example. |
| 10 | VERIFIED (note) | Added a MailerLite benchmark link. Open and click averages are now labelled as MailerLite-customer data, not industry-wide. |

## growth/referral-programs
| Report # | Status | Change made |
|---|---|---|
| 1 | STALE | "(Nielsen, 2024)" → "(Nielsen, 2012)" with a link to the Global Trust in Advertising 2012 PDF. The wording now follows the source ("trust word-of-mouth or recommendations from friends and family"). |
| 2 | UNSOURCED | Removed the Deloitte 37%/24-month stat from the Quick Summary and Why It Matters. The Quick Summary bullet now gives qualitative advice to measure referred-user retention. |
| 3 | UNSOURCED | Removed the "CAC rose 29% (Gartner)" stat. The sentence is now qualitative. |
| 4 | UNSOURCED | Removed the AppsFlyer 72%/65% figures from Why It Matters and Mistake 4 ("Many shares happen in messaging apps"). |
| 5 | PARAPHRASE | Airbnb InAction benefit "more than 300%" → "increased by 300% after Referrals 2.0 launched". |
| 6 | UNSOURCED | Removed "doubling of daily signups within 30 days", "16% higher LTV" and "$75 for first completed stay". The Airbnb section now uses the 300% figure (GrowSurf link) and the $25 credit. |
| 8 | PARAPHRASE | Dropbox: "paid search cost $233-$388 per customer for a $99 product", with signups +60%, linked to Drew Houston's slides. Dropped "effectively near zero". |
| 9 | UNVERIFIED | "$75 million acquisition by Business Insider" → "Insider Inc. bought a majority stake at a reported ~$75 million valuation in 2020". No link was added because the Axios page could not be confirmed. |
| 10 | PARAPHRASE | "1 million to 5 million users in 12 months" → "1 million users in March 2000 to 5 million by summer 2000", with a link to https://www.referralcandy.com/blog/paypal |

Needs manual check: row 9 (Morning Brew / Insider deal terms, Axios 403).

## Shared-file changes needed
| File | Key / location | Old text | New text | Why |
|---|---|---|---|---|
| src/lib/quizzes.ts | "copywriting/cta-copy", my/your question | `question: "In ContentVerve and Unbounce A/B testing, what was the conversion impact of swapping a single word from 'Start your free trial' to 'Start my free trial'?"` | `question: "In a ContentVerve A/B test, what was the impact of swapping a single word from 'Start your free 30-day trial' to 'Start my free 30-day trial'?"` | Row 3: single ContentVerve test, not Unbounce |
| src/lib/quizzes.ts | same question, options[0] | `"A 90% lift in click-through rate."` | `"A 90% lift in sign-ups."` | Row 3: metric was sign-ups |
| src/lib/quizzes.ts | same question, explanation | `produced a 90% increase in CTR.` | `produced a 90% increase in sign-ups.` | Row 3 |
| src/lib/quizzes.ts | "copywriting/cta-copy", 29,000-recipient question (correct stays 1) | question: `"In a study of email campaigns sent to over 29,000 recipients, what was the impact of using a single focused CTA compared to emails with multiple competing links?"`; options[0] `"Multiple CTAs generated 127% more clicks because they allowed users to choose their path."`; options[1] `"A single focused CTA generated 1,617% more sales."`; options[2] `"A single CTA reduced conversions by 62% due to lack of choices."`; explanation `"The study showed that emails with a single focused CTA produced 1,617% more sales. Extraneous links or multiple calls-to-action dilute reader focus, leading to decision paralysis and drop-offs."` | question: `"Why does the lesson recommend one primary CTA per email?"`; options[0] `"Multiple CTAs always generate more clicks because they let readers choose their path."`; options[1] `"A single focused CTA keeps the reader's attention on one next step instead of splitting it across competing links."`; options[2] `"A single CTA always reduces conversions because readers want more choices."`; options[3] unchanged; explanation `"Every additional CTA splits attention and weakens each individual one. Keeping one primary CTA tells the reader exactly what to do next."` | Row 4: 1,617% unsourced and removed from the lesson |
| src/lib/quizzes.ts | "copywriting/cta-copy", urgency question explanation | `While urgency and scarcity are powerful triggers that can increase CTR by 46% or more, they must be genuine.` | `Urgency and scarcity only help when they are genuine, and evidence on countdown timers is mixed.` | Row 5: 46% unsourced |
| src/lib/quizzes.ts | "copywriting/cta-copy", PartnerStack question | `PartnerStack ran a 2024 A/B test on its homepage hero CTA and found` | `PartnerStack reportedly ran an A/B test on its homepage hero CTA and found` | Row 1: 2024 date unsupported |
| src/lib/quizzes.ts | "cro/landing-page-anatomy", personalized CTA question explanation | `"Data from SEO Sherpa's landing page benchmarks reveals that personalized CTAs (which match the user's specific referring context, channel, or demographics) convert 202% higher than standard, generic button text. Alignment between referring ads or emails and the landing page copy increases trust and relevance."` | `"HubSpot's analysis of more than 330,000 CTAs found that personalized CTAs, tailored to the visitor by factors such as location, device, referral source or language, converted 202% better than basic CTAs."` | Row 2: cite the primary source; drop the ad-match mechanism |
| src/lib/quizzes.ts | "cro/landing-page-anatomy", HubSpot question | `"According to HubSpot's internal research cited in the lesson, what is the key insight behind why companies with 40+ dedicated landing pages saw 500% more conversions than those with fewer than 5?"` | `"HubSpot found that sites with 40+ landing pages saw over 500% more conversions. According to the lesson, what key insight should guide each dedicated landing page?"` | Row 12: the "fewer than 5" baseline is not in the source, and the data is correlational |
| src/lib/quizzes.ts | "email/ab-testing-email", Obama question | `"In the Obama for America 2008 campaign's landmark A/B test, what specific element was tested that produced roughly 4 million additional email sign-ups?"` | `"In the Obama for America 2008 campaign's landmark A/B test, what was tested that produced an estimated 2.88 million additional email sign-ups?"` | Row 4 |
| src/lib/quizzes.ts | same question, options[1] (correct) | `"The button text on the email sign-up page (e.g., 'Learn More' vs. 'Sign Up Now')"` | `"The button text and images on the sign-up splash page (e.g., 'Learn More' with a family photo)"` | Row 4: four buttons × six media were tested, not button text alone |
| src/lib/quizzes.ts | same question, explanation | `"The Obama campaign tested button text alone on their sign-up pages, and that single copy change produced an estimated 4 million additional email sign-ups and contributed to $75 million in additional fundraising. It remains the gold-standard example of how a small, isolated copy test can produce outsized results at scale."` | `"The campaign tested four buttons and six images on its sign-up splash page. The winning combination ('Learn More' with a family photo) was estimated to add 2.88 million email sign-ups and $60 million in donations, showing how small changes at scale produce outsized results."` | Row 4 |
| src/lib/projects/copywriting.ts | line ~2099, teardown item whyItMatters (Order Now specimen) | `"VWO's Consolidated Label test showed a specific price-quote CTA beat 'Order Now' by 62%; genericness reads as a trap and creates hesitation."` | `"In VWO's Consolidated Label test, adding a specific 'Instant Online Quote' CTA to a page with no CTA lifted conversions 62%; genericness reads as a trap and creates hesitation."` | cta-copy row 2: there was no 'Order Now' control |
