# SEO / GEO audit → Codex task list (2026-12-16)

Live-site audit of `https://academy.suryalokesh.com` after the launch + rebrand. **For Codex to implement.** Items are prioritized; each names the file, the fix, and how to verify.

## Implementation update · 16 December 2026

The [full audit and fixes](SEO_GEO_AUDIT_2026-12-16.md) include the subsequent resource repairs, updated source counts, course validation and remaining release checks. The figures below record the initial pass.

Tasks 1–9 are implemented. See the [release checks](SEO_GEO_AUDIT_2026-12-16.md#release-verification) for the final sitemap and lesson counts. The original audit below describes the site before these changes. Validation used the JSON-LD scripts from the production build in code mode, without deploying the site.

| Page | Built markup and verification |
|---|---|
| [Glossary](https://search.google.com/test/rich-results/result?id=CFhaIy67TkKrmTVwO3QYxw) | Google recognized the breadcrumb. Schema.org validated the term set with 158 definitions. |
| [Tools](https://search.google.com/test/rich-results/result?id=Zj3pJ_7Vlf8595o9zSgIjg) | Google recognized the breadcrumb and 160 software entries. Optional warnings remain for unavailable ratings, operating systems and pricing details. The catalog supplies tiers. Only free and freemium offers have a zero price. |
| [Tracks](https://search.google.com/test/rich-results/result?id=gep0m1WglITDWJ94eY0t4A) | Google recognized the breadcrumb, carousel and all 26 courses. |
| [Blog](https://search.google.com/test/rich-results/result?id=EXM9zEehsUeftlv4d5Jccw) | Google recognized five articles and the breadcrumb. The second test showed no warnings after the share images and UTC dates were added. |
| [Projects](https://search.google.com/test/rich-results/result?id=jo9axAkmgTMOz2O8fGeHxQ) | The list describes the first nine rendered cards and reports 807 projects in total, following [Schema.org pagination guidance](https://schema.org/numberOfItems). |
| [Cheat sheets](https://search.google.com/test/rich-results/result?id=JFzDGw03zUU8hT5DJrD14w) and [comparisons](https://search.google.com/test/rich-results/result?id=7GyvS52Bq6NXwS65-3eMJA) | The lists cover the featured sheet plus 21 categories and all seven curated comparisons. Google recognized the breadcrumbs on these pages and Projects. |
| [About](https://search.google.com/test/rich-results/result?id=k4JsUjCMCaRTW-BYI_xtZw) | Schema.org validated the linked page, organization and founder. Google detected no rich-result feature here. The founder’s [GitHub profile](https://github.com/Surya8991) links to the LinkedIn profile used in the bylines and About page. |

The [Google test covers supported rich results](https://developers.google.com/search/docs/appearance/structured-data). The [Schema.org validator](https://validator.schema.org/) reported zero errors and zero warnings for all eight snippets. Code tests do not establish indexing, rankings or AI citations.

All 21 category descriptions fit within 160 characters. Fifteen use shorter search copy, including 141 characters for SEO. Blog dates use the RSS feed’s UTC start-of-day convention. None of the five current posts contains the required FAQ section. A test exercises both qualifying and incomplete sections.

**Task 10** was already addressed for link presence. A fresh comparison of canonical MDX against rendered article anchors confirmed the [lesson audit](LESSON_AUDIT.md) totals. Of 642 lessons, 450 had a matching external Markdown link and 192 others had a linked case study. Code samples and resource lists were excluded. This check does not assess individual claims or destination availability.

## Original audit

The foundation is already strong — do **not** redo these:

**Already good (leave alone):**
- Unique `<title>` + meta description on every page type, correct self-canonicals (Rule 79/83), OG + `summary_large_image` Twitter cards with a working image, exactly one `<h1>` per page.
- `robots.txt` (200, sensible disallows) and a rich `llms.txt` (6.6 KB) — strong GEO base.
- Lesson pages: full `Article`/`LearningResource` + `FAQPage` + `BreadcrumbList` JSON-LD, with complete E-E-A-T (`author` Person + `sameAs`, `publisher`, `datePublished`/`dateModified`, `teaches`, `about`, `educationalLevel`, `image`, `isAccessibleForFree`). This is the **reference pattern** — copy its shape for the hubs below.
- Category pages: `Course` + `BreadcrumbList`. Blog articles: `Article` + `BreadcrumbList`. Interview-questions: `FAQPage`.
- Sitemap: `/sitemap.xml`, 1,726 URLs, all on the custom domain.

---

## The gap: hub / list pages have NO structured data

Measured JSON-LD by page:

| Page | Current JSON-LD | Should add |
|---|---|---|
| `/glossary` | **none** | `DefinedTermSet` + `DefinedTerm[]` |
| `/tools` | **none** | `ItemList` of `SoftwareApplication` |
| `/blog` | **none** | `Blog` + `ItemList` of `BlogPosting` |
| `/tracks` | **none** | `ItemList` of `Course` |
| `/projects` | **none** | `ItemList` |
| `/cheat-sheets` | **none** | `ItemList` |
| `/compare` | **none** | `ItemList` / comparison pages |

All of the above are also **missing `BreadcrumbList`** (they have no JSON-LD at all).

---

## P0 — highest AEO/SEO impact

### 1. Glossary → `DefinedTermSet` (biggest win)
`src/app/glossary/page.tsx`, data in `src/lib/glossary.ts` (`GLOSSARY_TERMS`, 158 terms).
A glossary is prime real estate for AI citation and featured snippets. Emit one `DefinedTermSet` whose `hasDefinedTerm` is an array of `DefinedTerm` (`name`, `description`, `url`). Server component, so render a `<script type="application/ld+json">` the same way the lesson page does.
- **Verify:** term appears in the rendered HTML JSON-LD; validate in Google Rich Results Test.

### 2. Tools directory → `ItemList` of `SoftwareApplication`
`src/app/tools/page.tsx`, data in `src/lib/tools-directory.ts` (`TOOLS`, 160 tools).
Each item: `SoftwareApplication` (`name`, `applicationCategory`, `offers` for pricing, `url`). Wrap in an `ItemList`.

### 3. Breadcrumbs on every hub
Add `BreadcrumbList` to `/tools`, `/glossary`, `/tracks`, `/blog`, `/cheat-sheets`, `/compare`, `/projects`. Copy the breadcrumb shape already used on lesson/category pages.

### 4. Blog index → `Blog` + `ItemList`
`src/app/blog/page.tsx`, data in `src/lib/blog.ts`. Emit a `Blog` node and an `ItemList` of `BlogPosting` (headline, url, datePublished, author).

---

## P1 — list schema + author entity

### 5. Remaining hubs → `ItemList`
`/tracks` (list of `Course`), `/projects`, `/cheat-sheets`, `/compare`. Same `ItemList` pattern.

### 6. About page → `Person` + `Organization`
`src/app/about/page.tsx` currently emits only `AboutPage`. Add a `Person` node for Surya Lokesh (same `sameAs` as the lesson author) and an `Organization` node for Marketing Academy. Strengthens the brand/author entity graph for GEO.

### 7. Add LinkedIn to `sameAs` (Rule 83 backlog)
`src/lib/author.ts` — `AUTHOR.sameAs` currently has GitHub, Twitter, Notion but **no LinkedIn**. Add the LinkedIn URL; it flows into every lesson Article author + the About Person node automatically.

---

## P2 — polish

### 8. Trim over-long meta descriptions to ≤160 chars
`/learn/seo` description is 170 chars (SERP truncates). Audit category descriptions for any over 160 and tighten via `clip()` (`src/lib/site.ts`).

### 9. Blog articles → `FAQPage` where applicable
Blog articles currently emit `Article` only. If an article has a Q&A section, add `FAQPage` the way lessons do (`src/lib/faq.ts` parses `## Frequently Asked Questions`).

### 10. (Known content backlog) source links for ~369 lessons
The initial estimate is superseded by the [source review](SEO_GEO_AUDIT_2026-12-16.md). All 642 lessons have at least one external source link before the resource list. This checks attribution, not the accuracy of every claim.

---

## Implementation notes for Codex
- Follow the **lesson page's JSON-LD pattern** (`src/app/learn/[category]/[lesson]/page.tsx`) — a server component rendering `<script type="application/ld+json">{JSON.stringify(ld)}</script>`. Do not add client-side JSON-LD.
- Derive all counts/items from the data modules (`GLOSSARY_TERMS`, `TOOLS`, blog loader) — never hardcode counts (Rule 74).
- Use `SITE_URL` from `src/lib/site.ts` for every absolute URL (Rule 83), never a hardcoded domain.
- Extend `tests/seo-data.test.ts` with an assertion that each hub page's `ld+json` parses and has the expected top-level `@type`, so this doesn't silently regress.
- **Verify each** against Google's Rich Results Test and re-run `npm test` + a production build before shipping.
