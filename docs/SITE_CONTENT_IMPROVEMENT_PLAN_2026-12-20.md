# Site content improvement plan (2026-12-20)

**21 December update.** The original scope and estimates below are the audit baseline. Use the [current fix plan](FIX_PLAN_2026-12-21.md) and [review outcomes](fact-check/rechecks/README.md) for progress on local main.

Scope: every URL in the live sitemap, `https://academy.suryalokesh.com/sitemap.xml`
(1,727 URLs, fetched 2026-12-20). This covers the 5 blog posts **and** the 642
lessons, 807 projects and the reference pages.

Built on:
- [BLOG_AUDIT_2026-12-20.md](BLOG_AUDIT_2026-12-20.md): fact-check and analysis of the 5 blog posts
- [SEARCH_CONSOLE_REVIEW_2026-12-20.md](SEARCH_CONSOLE_REVIEW_2026-12-20.md): coverage + performance exports
- A run of the claude-blog analyzer over all 642 lesson files, plus repo-native counts (below)
- Earlier work this plan does **not** repeat: [IMPROVEMENT_PLAN.md](IMPROVEMENT_PLAN.md) (nearly all done),
  [PROJECTS_PLAN.md §12](PROJECTS_PLAN.md) lesson-quality backlog (largely closed),
  [SEO_GEO_AUDIT_2026-12-16.md](SEO_GEO_AUDIT_2026-12-16.md) (internal links and one external anchor per lesson),
  [TECHNICAL_SEO_AUDIT_2026-12-17.md](TECHNICAL_SEO_AUDIT_2026-12-17.md) (canonicals, robots, sitemap: all correct)

---

## 1. What is in the sitemap

| Page type | URLs | Source of content | Search Console (Dec 15–18) |
|---|---:|---|---|
| Practice projects | 807 | `src/lib/projects/*.ts` | 29 with impressions |
| Lessons | 642 | `src/content/<category>/*.mdx` | 190 with impressions, ~70 confirmed not indexed |
| Glossary terms | 158 | `src/lib/glossary.ts` | 12 with impressions |
| Tracks | 26 (+ hub) | `src/lib/tracks.ts` | 2 |
| Category hubs | 21 | `curriculum.ts` | several ranking (e.g. PR, Social) |
| Cheat sheets | 21 (+ hub) | | 1 |
| Interview questions | 16 (+ hub) | `src/lib/interview-questions.ts` | 5 |
| Blog posts / tags | 5 / 7 (+ hub) | `src/content/blog/` | 0 posts, 2 tags |
| Compare, tools, about, resources, home, other hubs | ~20 | | home not indexed yet |

The site went live on this domain around Dec 14, so most "not indexed" is still timing.
The plan therefore aims at the things that decide which pages Google keeps once it
does evaluate them: **title/description match, evidence quality, distinctiveness and
internal links**.

## 2. Baseline: what the lesson audit found

Measured across all 642 lessons (blog excluded; code blocks and `ResourceList` excluded):

| Signal | Result | Read |
|---|---|---|
| Word count | median 1,100; 13 under 700; 20 over 2,000 | Healthy (Rule 16). Not a priority. |
| Contextual internal links | 0 lessons with none; median 2 | Fine after #22 (Dec 16). |
| Lessons with a paragraph citing figures with **no link in that paragraph** | **517** (341 with 3+); ~2,690 paragraphs | **Biggest gap.** Many use bare attributions like "(HockeyStack, 2025…)" or named case studies without a URL. |
| Lessons with **no external link** before the resource list | 180 by raw Markdown count | Dec 16 audit counted `InAction` sources too (every lesson has ≥1). Body claims are still thinly linked. |
| Newest year cited | 87 lessons cite no year; 35 newest ≤2023; 44 newest 2024 | Freshness work for ~165 lessons |
| `## Frequently Asked Questions` (feeds FAQPage JSON-LD, Rule 83) | **50 / 642** | Large, mechanical AEO win |
| Title ≤ 20 characters (e.g. "Keyword Research") | 111 | Weak search titles; title = `lessonMeta.title` today |
| Summary > 160 characters (gets clipped in the meta description) | 99 | Descriptions cut mid-sentence |
| Summary < 70 characters | 62 | Padded automatically with "A free … lesson in …" |
| `InAction` case scenario | 386 / 642 | 256 lessons without one (Rule 38 asks for one) |
| Diagram / table / callout | 414 / 174 / 608 | Good coverage |
| Flesch reading ease | median 51; 286 below 50 | Denser than the blog (63–69). Fine for a professional audience, but the target is ≥ 50. |

**About the analyzer's raw scores (median 45/100):** do not use them as a target.
The analyzer reads YAML frontmatter only and scans the MDX file, so it scores the
title, description, author, schema and OG tags as missing. The page routes supply all
of these (verified live). Its useful signals are readability, engagement elements,
extraction structure and citation counts, which are used above.

## 3. Principles for every change

- **Rule 98:** the visible lesson title, catalog title and project labels stay in sync.
  For search-specific wording, add a separate field (Phase 1) instead of renaming lessons.
- **Rule 11:** a claim with a figure needs a source the reader can open. A fact-check
  verifies that the source says it (claude-blog `blog-factcheck` workflow).
- **Rule 16:** don't pad or trim to hit word counts.
- **Rule 83:** FAQ format is parsed. Use the exact heading, `###` questions, plain-text
  answers that restate only what the lesson says.
- **Rules 33, 56, 73:** for agent batches, use small batches (2–4 lessons per agent), a
  condensed reference pack, a check for leaked planning lines, and mtime checks if an
  agent stalls.
- After MDX edits: run `node scripts/lesson-dates.mjs` once the change is committed
  (Rule 83). Verify in order: `tsc`, eslint, `npm test`, `npm run build` (Rule 23).

---

## 4. The plan

### Phase 0: Search Console owner actions (this week, ~1 hour, no code)

1. URL Inspection → **Request indexing** for `/`, `/learn`, the 21 category hubs and the
   5 blog posts.
2. **Validate fix** on "Duplicate canonical" and "Crawled – not indexed".
3. Re-export coverage and performance in **4–6 weeks**. Gate Phase 5 on that data.

### Phase 1: Titles and descriptions (1–2 sessions, highest return per hour)

**Why:** pages already rank on page one with 0 clicks. `seo/keyword-research` gets 229
impressions at position 4.8 for "keyword research" with a 16-character title and a
vague tagline description.

1. **Code (small):** add optional `seoTitle` and `metaDescription` to `lessonMeta`. Use
   them in `generateMetadata` only (`src/app/learn/[category]/[lesson]/page.tsx:53-57`),
   falling back to today's `title` / `summary`. Visible titles stay unchanged (Rule 98).
   Add a test that each `seoTitle` fits within `fitTitle()` and each `metaDescription`
   is 120–160 characters.
2. **Content, wave A (data-driven, ~25 pages):** every page with impressions and
   position ≤ 15 in the performance export. Start with `seo/keyword-research`,
   `/learn/pr-communications` (category `metaDescription`; "how to learn public
   relations"), `tools/all-in-one-tools`, `/learn/social`, `tools/cro-tools`,
   `product-marketing/messaging-hierarchy`, `legal-compliance/ftc-advertising-law`.
3. **Content, wave B (mechanical, ~210 lessons):** the 111 short titles and the 99
   summaries over 160 characters (overlap removed). Pattern: name the outcome and the
   reader ("Keyword Research for Beginners: Find What Customers Search"); write
   descriptions that answer "what will I be able to do".
4. **Projects (807):** the title and description come from project data. Spot-check 20.
   If descriptions are generic, give them the same treatment in a later batch.

Done when: all wave-A pages have specific titles and descriptions, the tests pass, and
CTR is re-measured after 4 weeks.

### Phase 2: Evidence and fact-checking (largest effort; trust and AI citation): now the top priority

**Why:** 517 lessons present figures without a link in the same paragraph. AI answer
engines and Google's quality systems favour verifiable claims, and so do learners.

> **Pilot result (2026-12-21), see [fact-check/PILOT_SUMMARY.md](fact-check/PILOT_SUMMARY.md).**
> 60 lessons, 589 claims: **241 problems (41%)**: 67 wrong, 38 not in the cited source,
> 119 unsourced, 10 stale, 7 dead links, plus 75 needing a manual check. That's
> **4.0 problems per lesson** (median 4, max 9). Only 3 lessons were clean. These are
> **lower bounds**: each lesson was capped at 12 claims and 28 of 60 hit the cap.
> Lessons Google already shows averaged 3.8 problems, close to the 4.5 for lessons
> picked for the most unlinked figures. So the error rate is library-wide, not limited
> to the worst lessons.
>
> **Changes to this phase because of the pilot:**
> - **Run it across all 642 lessons, not just the 517.** At ~4 problems per lesson that
>   is roughly **2,000–2,600 problem claims**. This phase now comes before Phase 1 wave B
>   and Phase 3: fix wrong facts before polishing titles or adding FAQs that repeat them.
> - **No 12-claim cap.** Check every load-bearing claim. Fix agents found further errors in
>   lines the capped check never reached.
> - **Fix in the same pass as checking** (check → fix → log), then a **consistency
>   re-read** of the whole lesson. Partial fixes left a lesson contradicting itself
>   (e.g. a corrected price in the body and the old price in a callout).
> - **Quizzes, catalog summaries, ResourceList notes and projects** repeat lesson figures.
>   Each fix must sweep `quizzes.ts`, `curriculum.ts`, the lesson's `ResourceList` notes
>   and `src/lib/projects/<category>.ts` for the same number. Edits to shared files are
>   applied centrally, so parallel agents never write to the same file.
> - **InAction blocks get extra scrutiny:** fabricated or reversed case-study outcomes were
>   the most damaging error type.

1. **Tooling (1 session):** turn the measurement in §2 into `scripts/audit-citations.mjs`.
   It lists, per lesson, each paragraph that has a figure (%, $, multiplier, large
   count) and no link or `InAction` source, and skips paragraphs marked fictional or
   illustrative. Output a ranked CSV. Keep it as a report, not a failing test (Rule 57:
   no heuristic invariants).
2. **Priority order:**
   1. The ~190 lessons that already have impressions (they are being judged now).
   2. Lessons in the "not indexed" list (~70).
   3. Highest uncited counts first: `paid-ads/linkedin-ads` (25),
      `tools/mailchimp-klaviyo` (22), `paid-ads/creator-ugc-ads` (19),
      `paid-ads/ctv-ott-ads` (19), `email/list-building`, `email/subject-lines`,
      `tools/optimizely-vwo`, `analytics/server-side-tracking`,
      `fundamentals/pricing-psychology`, `psychology/social-proof-psychology`.
   4. The rest by category. Paid ads, tools and growth have the most uncited figures.
3. **Per lesson, the claude-blog workflow:**
   - Run `/blog factcheck <lesson>.mdx` to extract claims and verify the cited ones.
   - For each bare attribution ("(HockeyStack, 2025)"), find the primary URL and link
     it in the sentence.
   - Where no source exists, label the figure illustrative, replace it with a sourced
     one, or remove it.
   - Tool **pricing** figures go stale fastest. Link the vendor's pricing page and add
     "as of <month year>", or drop exact prices.
   - Record the result in a per-batch log (`docs/fact-check/<batch>.md`), same format
     as the blog audit.
4. **Batch size:** 4 lessons per agent, 3–4 agents in parallel. Fetches follow the
   blog fact-check pattern: a web-fetch agent per source group, exact quotes required.
   Sites that block automated fetches (SparkToro, PubMed: use NCBI E-utilities) are
   marked UNVERIFIED for a manual check.
5. **Freshness pass (folded in):** the 165 lessons whose newest year is ≤ 2024 or that
   cite no year get a current statistic where the topic moves fast (paid, social, AI,
   tools, email deliverability). Evergreen topics (mental models, psychology
   principles) don't need a recent year.

Estimated scale: ~145 agent batches for the remaining ~580 lessons (4 lessons each, fix
included). The 60-lesson pilot is done and fixed. Continue in the step-2 priority order.

### Phase 3: Answer-ready structure (AEO/GEO) (mechanical, parallelisable)

1. **FAQ sections:** add `## Frequently Asked Questions` with 3–4 Q&As to the 592
   lessons without one, in the Rule 83 format. Answers restate only lesson content.
   Source the questions from the performance export's query list where one exists
   (435 real queries, e.g. "how to learn public relations", "retention cohorts",
   "abm funnel"), otherwise from the lesson's own headings. `tests/seo-data.test.ts`
   already parses the format.
2. **"Key takeaways" callout** near the top of lessons that lack an answer-first summary
   (the analyzer's engagement score was 0–1 for 205 lessons). Use `<Callout type="tip">`
   with 3 bullets.
3. **`InAction` scenarios** for the 256 lessons without one (Rule 38/54: real company,
   cited and dated). Do these together with Phase 2, since both need research.

### Phase 4: Distinctiveness and thin pages

1. **Directory intros** for `/learn` and `/learn/seo`: the open item from the Dec 17
   audit and both on the duplicate list. Write 2–3 distinct paragraphs per category hub
   (21) covering who it's for, where to start and what the reader will be able to do.
   Use `metaDescription` in `curriculum.ts`.
2. **Glossary (158):** check each term has a distinct definition, an example and a link
   to a lesson (Rule 83: `lessons` ids exist). Terms near 50 words are the likely
   "crawled – not indexed" cases. Expand them or merge into the lesson.
3. **Projects (807):** keep indexable (Dec 17 decision). Watch the next export. If most
   projects stay "crawled – not indexed" after 6 weeks, consider `noindex` for
   simulation/drill projects with thin text while keeping the lesson links.
4. **Re-run the near-duplicate check** (`docs/LESSON_DUPLICATE_AUDIT_2026-12-17.md`
   method) after Phase 1, since new titles can create new collisions.

### Phase 5: Blog (5 posts) and link equity

1. Apply the [blog audit](BLOG_AUDIT_2026-12-20.md) action list: Key takeaways callout,
   wording fixes, manual SparkToro check.
2. Link each post from 2–3 related lessons (the posts currently get links only from the
   blog index and tags).
3. Add the editorial / sourcing-policy page linked from `/about` and the footer. It
   explains how lessons are sourced and fact-checked, with Phase 2 as evidence. This
   raises trust for all 1,727 URLs at once.
4. Off-site: a handful of real backlinks remains the largest lever for a new domain
   (Dec 17 audit §5.4).

### Phase 6: Measure and loop

| When | Check |
|---|---|
| +2 weeks | Phase 1 wave A live; CTR on those pages vs. the Dec 15–18 baseline |
| +4–6 weeks | Re-export coverage and performance; count of lessons with impressions (baseline 190/642); not-indexed total (baseline 338, stale) |
| Each Phase 2 batch | Fact-check log: verified / paraphrase / unverified / fixed |
| Monthly | Re-run `analyze_blog.py --batch` and `audit-citations.mjs`; track uncited-figure paragraphs (baseline ~2,690) and FAQ coverage (baseline 50) |

---

## 5. Status on local main

| Phase | Current state | Next check |
|---|---|---|
| 0. Search Console | Owner actions pending | Inspect the live URLs after release. |
| 1. Metadata | Search overrides for 264 lessons and two categories | Compare click-through rates after a recrawl. |
| 2. Evidence | Reviewed all 642 lessons. The latest 930 groups include 55 contradictions and 233 unverified groups. | Check original sources before restoring omitted statements. |
| 3. Lesson structure | All 642 FAQs verified locally. 344 lessons lack an InAction block. | Prioritize documented cases and review freshness. |
| 4. Hubs and duplicates | Learning and SEO introductions updated | Use the next export to prioritize any additional changes. |
| 5. Blog | Five posts corrected, linked and narrated. Editorial policy added. | Verify the published versions after release. |
| 6. Measurement | No release or indexing submission in this merge | Target the next export for 25 January 2027. |
