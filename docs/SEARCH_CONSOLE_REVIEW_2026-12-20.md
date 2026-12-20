# Search Console review (2026-12-20)

Inputs: four Search Console exports for `academy.suryalokesh.com`, downloaded
2026-12-20.

| File | Report | Pages |
|---|---|---|
| Coverage-Drilldown (2) | Crawled – currently not indexed | 338 |
| Coverage-Drilldown | Duplicate, Google chose different canonical than user | 8 |
| Coverage-Drilldown (1) | Excluded by 'noindex' tag | 3 |
| Performance-on-Search | Web search, last 3 months (data from Dec 15–18) | 250 pages, 435 queries |

Follow-up to [TECHNICAL_SEO_AUDIT_2026-12-17.md](TECHNICAL_SEO_AUDIT_2026-12-17.md),
which analysed the **same** coverage snapshot (counts 338 and 8 match). See also
[BLOG_AUDIT_2026-12-20.md](BLOG_AUDIT_2026-12-20.md).

## Key finding: the coverage snapshot is already out of date

- Every URL in the coverage exports was last crawled on **Dec 15–16**. The
  crawlability and duplicate-lesson fixes shipped on **Dec 17** (commits `69fe2ef`,
  `d964a33`, `4b9ce61`). Google has not re-evaluated those pages since.
- **198 of the 338 "not indexed" URLs already have search impressions** in the
  performance export. They have been indexed since the crawl, so the real
  not-indexed count is well below 338.
- Totals for Dec 15–18: **5 clicks, 1,686 impressions**, 250 pages with
  impressions (198 lessons, 29 projects, 12 glossary terms). For a domain a few
  days old, this is normal early indexing.

## Live checks (2026-12-20)

| Check | Result |
|---|---|
| Old domain `marketing-academy-roan.vercel.app` | ✅ 308 redirect to `academy.suryalokesh.com` (no cross-domain duplicates) |
| Homepage, `/learn`, `/learn/seo`, lesson, blog post | ✅ Indexable (no `noindex`), self-canonical on the new domain |
| `sitemap.xml` | ✅ 1,727 URLs, includes all 5 blog posts and the blog tag pages |
| Blog posts in this project | ✅ 5 total (`src/content/blog/`), no others anywhere in `src/` |

## 1. Excluded by 'noindex' (3): intended, no action

`/certificates/ai-search-optimization`, `/certificates/ai-first-marketer`,
`/certificates/psychology-of-marketing` are per-user certificate pages. They are
`noindex` by design (Dec 17 audit §3). Google probably found them through shared
links. This report is expected to grow as more learners share certificates.

## 2. Duplicate canonical (8): fixed after the crawl; awaiting recrawl

`/learn`, `/learn/seo`, `/learn/social/content-calendar`, `/learn/content/repurposing`,
`/learn/tools/seo-tools`, `/learn/ai-marketing/ai-crm-automation`,
`/learn/pr-communications/press-release-writing`,
`/projects/seo/duplicate-thin-content-variant-teardown`.

- None of the 8 has an impression yet, which is consistent with Google
  consolidating them into another page.
- The lesson rewrites landed on Dec 17 (`docs/LESSON_DUPLICATE_REVISIONS_2026-12-17.md`).
- **Still open:** `/learn` and `/learn/seo` are directory pages. The Dec 17 audit
  left "directory introductions" as a follow-up. Without distinct intro copy they may
  keep folding into each other or into the homepage.

## 3. Crawled – not indexed (338): mostly resolving on its own

Of the 338 (as of Dec 15–16):

| Type | In report | Now with impressions |
|---|---|---|
| Lessons | 223 | most of the 198 |
| Projects | 59 | some |
| Glossary | 23 | some |
| Interview questions | 11 | some |
| Category hubs (`/learn/<category>`) | 8 | e.g. `/learn/pr-communications`, `/learn/content`, `/learn/social` |
| Blog posts | 3 | **0** |
| Blog tag pages | 4 | 2 (`/blog/tag/projects`, `/blog/tag/seo`) |
| Homepage `/` | 1 | **0** |
| `/about`, `/tracks`, `/interview-prep`, `/feed.xml`, 1 cheat sheet, 1 track quiz | 6 | `/about` only |

Notes:
- **Homepage `/` was crawled but not indexed** and has no impressions. Live
  tags are correct, so this is likely timing on a new domain. Use **URL Inspection →
  Request indexing** for `/` first. It is the hub every other page links from.
- `/tracks/paid-ads-mastery/quiz` is now `noindex` (fixed Dec 17); it will move to the
  noindex report after recrawl.
- `/feed.xml` is an RSS feed; "not indexed" is expected and harmless.

## 4. Blog posts: none indexed yet

| Post | Coverage status | Impressions |
|---|---|---|
| measure-ai-search-visibility | Crawled – not indexed | 0 |
| 30-day-marketing-roadmap | Crawled – not indexed | 0 |
| zero-click-content-strategy | Crawled – not indexed | 0 |
| run-a-geo-audit | not in any export (probably not crawled yet, or indexed without impressions) | 0 |
| marketing-portfolio-without-experience | not in any export | 0 |

The posts were published Dec 14 and crawled a day later. Nothing technical is
blocking them (indexable, canonical, in sitemap). The levers are the content fixes
in the blog audit, and above all **links into the posts**. Each post currently
receives links only from the blog index and tag pages. Add a "Further reading" link
to each post from its two or three most related lessons (e.g. `seo/search-intent`,
`seo/ai-search-visibility-metrics` and `seo/content-decay-refresh` → the AI-search
and zero-click posts).

## 5. Early performance opportunities

Pages already ranking on page one with impressions but **0 clicks**:

| Page | Impressions | Avg. position | Main query | Observation |
|---|---|---|---|---|
| `/learn/seo/keyword-research` | 249 | 8.0 | "keyword research" (229 impr, pos 4.8) | Title is just "Keyword Research", description is a vague tagline. Rewrite both to promise the outcome (e.g. "Keyword Research for Beginners: Free Step-by-Step Guide"). The biggest single CTR opportunity. |
| `/learn/pr-communications` (category) | 166 | 9.1 | "how to learn public relations" (163 impr) | A category hub ranks for a learning query. A title like "Learn Public Relations: Free PR Course" would match the intent. |
| `/learn/tools/all-in-one-tools` | 26 | 8.3 | "all in one marketing platforms" | Check title/description match the query. |
| `/learn/social` | 19 | 6.6 | | Category hub |
| `/learn/tools/cro-tools` | 16 | 9.9 | | |
| `/learn/product-marketing/messaging-hierarchy` | 13 | 6.2 | "message precedence" | |

Other signals:
- Pages with clicks: `tools/clay-for-marketers`, `fundamentals/5cs-framework`,
  `paid-ads/ad-fraud-invalid-traffic`, `legal-compliance/ai-generated-content-ftc`,
  `ai-marketing/synthetic-audience-testing` (position 2.0).
- Events lessons (`hybrid-event-production-tech`, `virtual-hybrid-events`) get
  impressions at positions 34–47: real demand, weak ranking.
- Traffic: India and the US lead impressions (504 / 532); desktop is 81% of impressions.
- The data covers only 4 days. Re-export after 4–6 weeks before acting on anything except
  the keyword-research title.

## Action list

| # | Action | Where | Type |
|---|---|---|---|
| 1 | Request indexing for `/`, then the 5 blog posts | GSC → URL Inspection | Owner action |
| 2 | "Validate fix" on the Duplicate and Not-indexed reports (Dec 17 fixes are live) | GSC | Owner action |
| 3 | Rewrite title + meta for `seo/keyword-research` and the `pr-communications` category | `lessonMeta` / category data | Code (small) |
| 4 | Link each blog post from 2–3 related lessons | Lesson MDX | Code (small) |
| 5 | Distinct intro copy for `/learn` and `/learn/seo` (open item from Dec 17) | `src/app/learn/` | Code |
| 6 | Update README "Live:" URL to `https://academy.suryalokesh.com` | `README.md` | Docs |
| 7 | Re-export coverage and performance in ~4–6 weeks and compare | GSC | Owner action |
