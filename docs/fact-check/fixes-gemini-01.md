# Fix log: first Gemini reports (2026-12-21)

Reports in `docs/fact-check/gemini/` from Antigravity. Each suggested fix that Gemini wrote from
memory was checked against a fetched source before applying (Rule 99). Shared copies in
`quizzes.ts` (text only, no `correct` changes) and `projects/psychology.ts` updated too.

## legal-compliance/email-unsubscribe-mechanics-law
- Gmail: now matches the cited FAQ ("5,000 or more messages a day"; one-click unsubscribe for
  marketing and promotional messages). Dropped the visible-body-link requirement the page does not state.
- GDPR Article 7: linked to gdpr-info.eu.
- **Not changed (false positive):** "$53,088 ... under the 2025 adjustment" is correct. Federal
  Register 2025-01361 (Jan 17, 2025): "Increase from $51,744 to $53,088".
- **Manual check:** CRTC CASL FAQ (403 to automated fetches): 60-day validity and 10 business days.

## legal-compliance/ftc-advertising-law
- Quick Summary: the $100M total was cited to an Instacart-only release. Now each settlement is
  linked: Instacart $60M, Match Group $14M (FTC, Aug 12 2025), MediaAlpha $45M.
- Substantiation: "reasonable basis" (Policy Statement); "competent and reliable scientific
  evidence" now attributed to the FTC health products guidance. Quiz option and explanation updated.
- Match Group: sourced to the FTC release; wording now matches it (guarantees, cancellation, billing).
- EO 14392: linked to govinfo (signed March 13, 2026); April 2026 sweep linked to the FTC's
  April 14, 2026 release (three actions). Holland & Knight link removed.

## psychology/cialdini-6-principles
- Unity: introduced in 2016 and added to the 2021 expanded edition of Influence (influenceatwork.com
  announcement). Pre-Suasion is no longer called an "edition". Quiz question and explanation updated.
- "7 million copies": no source says 7 million (Cialdini's sources say 5 million in 2021 and 12
  million now). Changed to "millions of copies".
- Mint study: the 3% / 14% / 23% figures could not be confirmed from the 2002 paper's abstract
  (full text blocked). Rewritten to what the abstract supports, linked to the Cornell record.
  Quiz question reworded without the figures.
- Duolingo InAction: the Sensor Tower source had none of the figures. Replaced with Duolingo's blog
  (Jan 2022): 7-day streak learners are 3.6 times more likely to complete their course; two
  Streak Freezes raised daily active learners by 0.38%. The 2.4x and 21% figures are removed.
- Spiegel: "a product with five reviews had a 270% higher purchase likelihood than one with no
  reviews" (was "up to 270% on higher-priced products"). Quiz and project note updated.
- Glossier $1.8B (unsourced): figure removed.
- Booking.com: the "2023 HBS profile" and double-digit scarcity lift were unsourced; removed.
  Now: more than a thousand concurrent experiments (Booking.com engineers, arXiv 1710.08217, 2017)
  and some 25,000 tests a year (Thomke, HBR 2020).
- Dark-patterns report: 2022, not 2023 (lesson and project note).

## events-experiential/hybrid-event-production-tech
- No problems found.
