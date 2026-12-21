# Technical SEO Audit — 2026-12-17

Scope: all 44 page routes under `src/app`, cross-referenced against two Google
Search Console "Coverage drilldown" exports for `academy.suryalokesh.com`
(crawled 2026-12-14 to 2026-12-16).

**Headline:** Canonical tags and index directives are already correct across the
whole site — they are **not** the cause of the pages not being indexed. The real
drivers are (1) a young domain with ~1,735 indexable URLs, (2) ~807 templated
project pages that read as thin to Google, and (3) a handful of lessons that are
too similar to a sibling lesson. None of these are fixed by adding canonical or
index tags; the fixes are content- and crawl-budget-level.

---

## 1. What Search Console is actually reporting

| Export | Issue | Pages | What it means |
|---|---|---|---|
| File 1 | **Duplicate, Google chose different canonical than user** | 8 | Google crawled the page, saw our (correct) self-canonical, but decided the page duplicates *another* page and indexed that one instead. |
| File 2 | **Crawled – currently not indexed** | 338 | Google crawled the page and chose not to index it (yet). A soft quality/priority signal, not an error. |

Combined, ~346 of ~1,735 URLs are being held out of the index. For a domain this
new with this many URLs, that distribution is normal, not a bug.

---

## 2. Canonical coverage — COMPLETE ✅

Every indexable public page emits a correct, self-referencing canonical. Two
mechanisms provide it:

- **`pageShare(path, …)`** in `src/lib/site.ts` returns `alternates: { canonical: SITE_URL + path }` (line 41). Used by 19 pages: about, blog, blog/tag, cheat-sheets (+category), compare (+slug), digital-marketing-cheat-sheet, glossary (+slug), interview-questions (+category), learn, projects, quizzes, resources, sitemap, tracks, tracks/quiz.
- **Explicit `alternates.canonical`** on 13 pages: home, learn/[category], learn/[category]/[lesson], tracks/[slug], projects/[category]/[slug], tools, tools/geo-audit, blog/[slug], interview-prep, certificates (list), search, skill-map, portfolio.

Verified live on the production domain:
```
/learn                         → <link rel="canonical" href="https://academy.suryalokesh.com/learn"/>
/learn/seo                     → …/learn/seo
/learn/social/content-calendar → …/learn/social/content-calendar
```
`NEXT_PUBLIC_SITE_URL` is set correctly in production (canonicals point at the
real domain, not the Vercel fallback in `site.ts:2`). **No action needed.**

The only pages without a canonical are the `noindex` private/utility pages
(account, login, settings, bookmarks, portfolio-data, review, skill-map,
achievements, profile, profile/sharing, admin, admin/users, digest/confirm,
u/[username], certificates/[slug]) — a noindex page should not carry a canonical,
so this is correct.

---

## 3. Indexability / robots matrix — CORRECT ✅

**Indexable (public content):** home, about, learn + categories + 642 lessons,
807 projects, 26 tracks, glossary (158), cheat-sheets (+16), compare (7),
interview-prep + interview-questions (16), quizzes, resources, tools,
tools/geo-audit, blog + posts + tags. All default-indexable, all in the sitemap.

**Correctly `noindex`** (per-user, thin, or utility): account, achievements,
admin, admin/users, bookmarks, certificates/[slug], digest/confirm, login,
portfolio, profile, profile/sharing, review, settings, skill-map, search,
u/[username]. `robots.ts` also `disallow`s most of these from crawling.

No public content page is accidentally `noindex`. **No action needed for the
user's "ensure each page has an index tag" request — it is already satisfied.**

---

## 4. Issue A — "Duplicate, Google chose different canonical" (8 pages)

The 8 pages:
`/learn`, `/learn/seo`, `/learn/social/content-calendar`,
`/learn/content/repurposing`, `/learn/tools/seo-tools`,
`/learn/ai-marketing/ai-crm-automation`,
`/learn/pr-communications/press-release-writing`,
`/projects/seo/duplicate-thin-content-variant-teardown`.

**None of these are cross-listed** (no `sourceCategory`), so this is not the
expected canonical-redirect behaviour. The self-canonical is present and correct
(verified above). Google is overriding it because it judged the page a near-
duplicate of another page and merged the two, picking the other as canonical.

Likely causes, in order:

1. **Content too similar to a sibling lesson.** e.g. a "content calendar" /
   "repurposing" / "SEO tools" lesson whose body overlaps heavily with a related
   lesson. Google collapses them.
2. **`/learn` and `/learn/seo` are thin index pages.** `/learn` is a link list;
   `/learn/seo` is a category list. Google may fold a category list into either
   `/learn` or the first lesson. Adding unique above-the-fold copy to each
   category page (a 2–3 sentence intro that isn't a list) reduces this.

**Fix (content, not code):**
- [Reviewed all five flagged lessons](LESSON_DUPLICATE_AUDIT_2026-12-17.md#recheck-of-the-five-previously-flagged-lessons). Four had been revised in d964a33. Press Release Writing already had its own purpose and linked to Media Relations.
- Give `/learn` and each `/learn/[category]` a short unique prose intro above the lesson list.
- Re-request indexing in GSC after the content diverges. This resolves over crawls; there is no tag that forces it.

---

## 5. Issue B — "Crawled – currently not indexed" (338 pages) — the main event

This is the dominant issue and it is **not a technical defect**. It is Google
rationing indexing of a large, young site. The 338 are dominated by:

- **Project pages** (`/projects/**`) — 807 exist, all templated from the same
  component. Templated pages with similar structure are the #1 "crawled not
  indexed" category.
- **Lesson pages** in less-linked categories (events-experiential,
  affiliate-marketing, mental-models, pr-communications).
- **Interview-questions, glossary, blog/tag** hub pages.

### Why tags won't fix it
Canonical and index tags only tell Google *where* and *whether it may* index.
They do not make Google *want* to. "Crawled – not indexed" is Google saying
"I can index this, I've chosen not to yet." The levers are quality, authority,
internal linking, and crawl-budget focus.

### Recommended levers (highest impact first)

1. **Shrink the thin indexable surface so crawl budget flows to the 642 real
   lessons.**
   - **✅ DONE — `noindex` the 26 track-quiz pages** (`/tracks/[slug]/quiz`) and
     dropped them from the sitemap. Zero search value, pure gate pages.
   - **Decide on the 807 project pages (OPEN):** they are legitimate unique
     content (each a distinct practice project), so `noindex` would forfeit
     real long-tail traffic — not recommended. The better path is the internal-
     linking fix below plus time/authority. Keep them indexable.
2. **✅ DONE — Strengthen internal linking to project pages.** The `/projects`
   hub previously server-rendered only the first **9** project links (the other
   ~798 rendered client-side in `ProjectsClient`, discoverable only via the
   sitemap). Added a server-rendered "Browse all 807 projects" index grouped by
   category, so every project page now has a strong contextual inlink from the
   hub, not just a sitemap entry. Verified: 807 links in the hub's server HTML
   (was 9). Glossary (158), interview-questions (16) and compare (7) hubs were
   checked and already server-render their full link sets — no gap there.
3. **Submit the sitemap in GSC and use "Validate fix"** on both issues after the
   content/linking changes land. Confirm `sitemap.xml` is submitted and read.
4. **Earn a few external links.** The single biggest multiplier for "crawled not
   indexed" on a young domain is domain authority. Even a handful of real
   backlinks moves Google from "crawled" to "indexed" across the board.
5. **Be patient + consistent.** Large new sites commonly index 20–40% first,
   then climb over 2–3 months as authority accrues. Avoid adding thousands more
   URLs in the meantime.

---

## 6. Sitemap — healthy ✅ (one tweak)

`src/app/sitemap/directory.ts` is the single source for both the XML sitemap and
the HTML `/sitemap` page. Coverage is complete and priorities are sensible
(home 1.0, /learn 0.9, lessons 0.7, projects 0.6). Cross-listed lessons are
correctly excluded (`directory.ts:38`).

- **Tweak:** the 26 track-quiz pages are in the sitemap (`directory.ts:54`) with
  no priority. If you `noindex` them (§5.1), also remove them here so the sitemap
  stops advertising thin pages.

---

## 7. On-page technical checklist — PASSING ✅

Spot-checked across lessons, categories, hubs, projects, blog:

- **Titles:** `fitTitle()` keeps them ≤60 chars and avoids the double-suffix bug (Rule 79). Unique per page. ✅
- **Descriptions:** `clip()` trims to 160 chars at a word boundary. ✅
- **One H1 per page:** MDX `# Title` renders null; the page header owns the single H1 (Rule 83). ✅
- **Structured data:** Organization + WebSite (home), Course (category/track), Article + FAQPage (lessons), ItemList (hubs), BreadcrumbList. Present and well-formed. ✅
- **OG / Twitter images:** `shareImage()` + `/api/og` on every page that sets its own `openGraph`; `robots.ts` allows `/api/og`. ✅
- **Lesson dates:** real `datePublished`/`dateModified` from `lesson-dates.ts`. ✅
- **Mobile / Core Web Vitals:** responsive; `next/image` unoptimized (Rule 72) but sized to avoid CLS. ✅

No defects found at the per-page tag level.

---

## 8. Prioritized action list

| # | Action | Type | Status |
|---|---|---|---|
| 1 | `noindex` + de-sitemap the 26 track-quiz pages | Code | ✅ Done |
| 2 | Server-render all 807 project links on the `/projects` hub (was 9) | Code | ✅ Done |
| 3 | Review the five flagged lessons and the introductions on course directories | Content | Lesson review complete. Directory introductions remain a separate follow-up. See the [library-wide revisions](LESSON_DUPLICATE_REVISIONS_2026-12-17.md). |
| 4 | Submit sitemap + "Validate fix" in GSC after this deploys | Off-site | ⬜ Owner action in GSC |
| 5 | Earn a few backlinks to lift domain authority | Off-site | ⬜ Ongoing |

**All code-level technical SEO issues are now fixed.** Canonicals and index
tags were already correct; the two real code defects (thin track-quiz pages in
the index, and 798 project pages with no hub inlink) are resolved. The five flagged lessons have been reviewed. Recheck indexing and canonical selection after Google recrawls the affected routes.
