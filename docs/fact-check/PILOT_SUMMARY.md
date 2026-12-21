# Lesson fact-check pilot: results (2026-12-21)

60 lessons, fact-checked 2026-12-20 with the claude-blog `blog-factcheck` method:
every cited source fetched, exact passage quoted, one search for each unlinked claim.
Per-batch evidence: `pilot-B01.md` … `pilot-B15.md`. Fixes: `fixes-B01.md` … `fixes-B15.md`.
Plan: [SITE_CONTENT_IMPROVEMENT_PLAN_2026-12-20.md](../SITE_CONTENT_IMPROVEMENT_PLAN_2026-12-20.md) Phase 2.

**Selection:** 40 lessons Google already shows (impressions in the Dec 15–18 export) that
contain unlinked figures, plus the 20 lessons with the most unlinked figures overall.

## Headline numbers

| | Count | Share of claims |
|---|---:|---:|
| Claims checked | 589 | |
| Verified (exact) | 159 | 27% |
| Paraphrase (supported, reworded) | 114 | 19% |
| **Wrong** (source contradicts it or gives a different number) | **67** | 11% |
| **Not found** (cited page doesn't contain it) | **38** | 6% |
| **Unsourced** (no source found anywhere) | **119** | 20% |
| **Stale** (mostly tool prices and plans) | **10** | 2% |
| **Dead link** | **7** | 1% |
| Weak / couldn't fetch (manual check) | 75 | 13% |
| **Problems needing a fix** | **241** | **41%** |

- **Problems per lesson:** mean **4.0**, median 4, max 9. Only **3 of 60** lessons were clean.
  21 lessons had 5 or more problems.
- **These are lower bounds.** Each lesson was capped at its 12 most load-bearing claims, and
  **28 of 60 lessons hit the cap**. Fix agents also reported further errors in lines the
  check never reached (e.g. Morning Brew "over 4 million" vs. 2.5M in the source).
- **Not just the worst lessons:** lessons chosen because Google shows them averaged
  **3.8** problems; lessons chosen for the most unlinked figures averaged **4.5**. The
  error rate barely depends on how the lessons were picked, so expect it library-wide.

## What kinds of errors

1. **Fabricated or distorted case studies.** InAction and "real example" blocks with
   outcomes their own source doesn't contain, or reverses (Highrise long page vs. short
   page; Obama 2008 4M / $75M vs. 2.88M / $60M; Duolingo revenue ~$200M vs. $369.5M).
2. **Statistics credited to sources that never published them** ("760% revenue (DMA)",
   "36% higher CAC (Demand Metric)", "Mailchimp 2024: 37%", "Kantar 72% vs 20%").
3. **Real figures with wrong scope, year or framing** (an "up to" dropped, a 2013 survey
   presented as 2024, a per-test result presented as an average).
4. **Out-of-date tool facts** (HubSpot, Mailchimp, MailerLite, Clay, VWO, Intercom,
   Sprout pricing and free-plan limits).
5. **Legal and platform changes** (FTC Click-to-Cancel rule vacated July 2025 but taught as
   in force; Google Ad Manager's 2019 first-price switch).
6. **Arithmetic errors in worked examples** (Pareto funnel, the "$25B → $33.35B = 16%" line).

Quizzes repeat many of these figures. The fix logs list every quiz question that tested a
wrong number.

## Per-lesson results

| Lesson | Batch | Claims | Verified | Paraphrase | **Problems** | Wrong | Not found | Unsourced | Stale | Dead | Manual check |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `fundamentals/pricing-psychology` | B12 | 12 | 0 | 1 | **9** | 3 | 0 | 6 | 0 | 0 | 2 |
| `paid-ads/creator-ugc-ads` | B11 | 12 | 0 | 0 | **9** | 4 | 0 | 5 | 0 | 0 | 3 |
| `product-marketing/messaging-hierarchy` | B05 | 12 | 0 | 2 | **9** | 2 | 2 | 5 | 0 | 0 | 1 |
| `events-experiential/virtual-hybrid-events` | B01 | 11 | 1 | 0 | **8** | 1 | 2 | 5 | 0 | 0 | 2 |
| `email/list-building` | B11 | 12 | 1 | 2 | **7** | 2 | 1 | 4 | 0 | 0 | 2 |
| `email/subject-lines` | B12 | 12 | 4 | 1 | **7** | 1 | 2 | 4 | 0 | 0 | 0 |
| `events-experiential/pop-up-retail-experiences` | B09 | 9 | 0 | 0 | **7** | 1 | 3 | 2 | 1 | 0 | 2 |
| `psychology/system-1-system-2` | B09 | 12 | 2 | 3 | **7** | 2 | 3 | 1 | 0 | 1 | 0 |
| `tools/crm-basics` | B10 | 12 | 2 | 1 | **7** | 2 | 1 | 3 | 1 | 0 | 2 |
| `tools/cro-tools` | B04 | 12 | 2 | 3 | **7** | 1 | 2 | 2 | 0 | 2 | 0 |
| `tools/drift-intercom` | B04 | 12 | 3 | 2 | **7** | 2 | 0 | 5 | 0 | 0 | 0 |
| `copywriting/headlines` | B14 | 11 | 1 | 1 | **6** | 1 | 0 | 5 | 0 | 0 | 3 |
| `email/ab-testing-email` | B13 | 10 | 1 | 3 | **6** | 3 | 0 | 3 | 0 | 0 | 0 |
| `tools/mailchimp-klaviyo` | B11 | 12 | 1 | 4 | **6** | 3 | 1 | 2 | 0 | 0 | 1 |
| `content/newsletter-strategy` | B14 | 12 | 3 | 3 | **5** | 3 | 1 | 0 | 1 | 0 | 1 |
| `email/segmentation` | B02 | 7 | 0 | 2 | **5** | 2 | 0 | 2 | 1 | 0 | 0 |
| `fundamentals/brand-vs-performance` | B15 | 12 | 3 | 3 | **5** | 1 | 1 | 3 | 0 | 0 | 1 |
| `growth/referral-programs` | B13 | 10 | 1 | 3 | **5** | 0 | 0 | 4 | 1 | 0 | 1 |
| `growth/retention-cohorts` | B02 | 10 | 3 | 1 | **5** | 2 | 0 | 3 | 0 | 0 | 1 |
| `paid-ads/ctv-ott-ads` | B04 | 12 | 1 | 3 | **5** | 2 | 1 | 1 | 1 | 0 | 3 |
| `paid-ads/programmatic-advertising` | B03 | 7 | 1 | 1 | **5** | 1 | 1 | 2 | 0 | 1 | 0 |
| `analytics/server-side-tracking` | B12 | 12 | 3 | 4 | **4** | 2 | 0 | 2 | 0 | 0 | 1 |
| `brand-strategy/brand-vs-marketing` | B07 | 12 | 4 | 1 | **4** | 0 | 3 | 1 | 0 | 0 | 3 |
| `content/ai-contentops-workflows` | B06 | 5 | 0 | 1 | **4** | 0 | 3 | 1 | 0 | 0 | 0 |
| `copywriting/cta-copy` | B13 | 5 | 0 | 0 | **4** | 2 | 0 | 2 | 0 | 0 | 1 |
| `events-experiential/event-budgeting-roi` | B10 | 12 | 6 | 1 | **4** | 1 | 1 | 2 | 0 | 0 | 1 |
| `fundamentals/abm-fundamentals` | B06 | 6 | 0 | 1 | **4** | 0 | 0 | 4 | 0 | 0 | 1 |
| `paid-ads/demand-gen-campaigns` | B08 | 10 | 2 | 4 | **4** | 2 | 0 | 2 | 0 | 0 | 0 |
| `psychology/mere-exposure-effect` | B07 | 8 | 1 | 1 | **4** | 0 | 0 | 4 | 0 | 0 | 2 |
| `tools/all-in-one-tools` | B02 | 10 | 4 | 1 | **4** | 1 | 2 | 1 | 0 | 0 | 1 |
| `tools/clay-for-marketers` | B04 | 11 | 4 | 3 | **4** | 0 | 0 | 2 | 2 | 0 | 0 |
| `tools/design-tools` | B05 | 8 | 1 | 1 | **4** | 1 | 1 | 2 | 0 | 0 | 2 |
| `tools/email-marketing-tools` | B01 | 12 | 4 | 2 | **4** | 2 | 1 | 0 | 0 | 1 | 2 |
| `tools/social-media-tools` | B08 | 11 | 2 | 3 | **4** | 2 | 0 | 2 | 0 | 0 | 2 |
| `brand-strategy/brand-vs-demand` | B14 | 12 | 1 | 3 | **3** | 1 | 0 | 2 | 0 | 0 | 5 |
| `fundamentals/5cs-framework` | B06 | 7 | 1 | 1 | **3** | 1 | 1 | 1 | 0 | 0 | 2 |
| `fundamentals/marketing-budgeting-101` | B15 | 12 | 5 | 2 | **3** | 2 | 0 | 1 | 0 | 0 | 2 |
| `marketing-leadership/freelance-consulting-marketer` | B06 | 9 | 3 | 1 | **3** | 0 | 1 | 2 | 0 | 0 | 2 |
| `paid-ads/ad-fraud-invalid-traffic` | B10 | 8 | 4 | 1 | **3** | 0 | 2 | 0 | 0 | 1 | 0 |
| `paid-ads/retail-media` | B02 | 12 | 5 | 2 | **3** | 1 | 0 | 2 | 0 | 0 | 2 |
| `seo/content-clusters` | B07 | 12 | 4 | 3 | **3** | 0 | 0 | 3 | 0 | 0 | 2 |
| `seo/on-page-seo` | B10 | 12 | 4 | 4 | **3** | 0 | 0 | 2 | 1 | 0 | 1 |
| `seo/zero-click-search` | B09 | 12 | 3 | 4 | **3** | 0 | 0 | 3 | 0 | 0 | 2 |
| `tools/hubspot` | B03 | 9 | 3 | 2 | **3** | 1 | 1 | 0 | 1 | 0 | 1 |
| `tools/optimizely-vwo` | B12 | 12 | 6 | 0 | **3** | 2 | 0 | 1 | 0 | 0 | 3 |
| `cro/landing-page-anatomy` | B13 | 12 | 7 | 3 | **2** | 1 | 0 | 1 | 0 | 0 | 0 |
| `growth/aarrr` | B15 | 12 | 4 | 5 | **2** | 0 | 1 | 1 | 0 | 0 | 1 |
| `mental-models/pareto-and-constraints` | B15 | 7 | 3 | 2 | **2** | 1 | 0 | 1 | 0 | 0 | 0 |
| `paid-ads/linkedin-ads` | B11 | 12 | 5 | 5 | **2** | 1 | 0 | 1 | 0 | 0 | 0 |
| `psychology/social-proof-psychology` | B01 | 10 | 3 | 3 | **2** | 2 | 0 | 0 | 0 | 0 | 2 |
| `seo/core-web-vitals` | B09 | 12 | 6 | 2 | **2** | 1 | 0 | 1 | 0 | 0 | 2 |
| `seo/keyword-research` | B01 | 5 | 2 | 0 | **2** | 1 | 0 | 1 | 0 | 0 | 1 |
| `affiliate-marketing/affiliate-commission-structures` | B05 | 10 | 7 | 2 | **1** | 0 | 0 | 1 | 0 | 0 | 0 |
| `analytics/ltv-cac` | B14 | 5 | 3 | 1 | **1** | 0 | 0 | 1 | 0 | 0 | 0 |
| `events-experiential/event-staffing-training` | B08 | 2 | 0 | 1 | **1** | 0 | 0 | 1 | 0 | 0 | 0 |
| `legal-compliance/marketing-law-101` | B07 | 5 | 1 | 2 | **1** | 0 | 0 | 1 | 0 | 0 | 1 |
| `paid-ads/google-search-ads` | B03 | 9 | 3 | 2 | **1** | 0 | 0 | 0 | 0 | 1 | 3 |
| `affiliate-marketing/affiliate-tax-1099-compliance` | B08 | 10 | 10 | 0 | **0** | 0 | 0 | 0 | 0 | 0 | 0 |
| `analytics/data-storytelling` | B05 | 2 | 1 | 1 | **0** | 0 | 0 | 0 | 0 | 0 | 0 |
| `content/video-first-content-strategy` | B03 | 6 | 4 | 0 | **0** | 0 | 0 | 0 | 0 | 0 | 2 |

"Manual check" = weak or unfetchable claims (403, paywall, cookie wall) that need a person
with a browser.
