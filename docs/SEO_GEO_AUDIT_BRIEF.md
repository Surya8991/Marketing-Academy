# Full SEO / GEO audit brief — for Codex

**Task:** Run a complete SEO + GEO/AEO audit of the live site (`https://academy.suryalokesh.com`) **and** the codebase, then produce a prioritized findings report and implement the fixes. Confirmed quick-wins already live in `docs/SEO_GEO_TASKS_2026-12-16.md` — fold those in, don't re-derive them.

**How to report:** one findings doc, grouped P0 / P1 / P2. Each finding = what's wrong, the file(s), the fix, and how to verify. Implement P0/P1; leave P2 as a checklist unless quick.

**Already strong — confirm, don't rebuild:** unique titles/descriptions, correct self-canonicals (Rule 79), OG + `summary_large_image`, one H1/page, `robots.txt`, rich `llms.txt`, full lesson `Article`+`FAQPage`+`BreadcrumbList` with author/E-E-A-T, `Course` on categories, sitemap (1,726 URLs).

---

## 1. Technical SEO
- **Crawlability/indexation** — `robots.txt`, `meta robots`/`X-Robots-Tag`, accidental `noindex`; **AI-crawler directives** (decide + set Allow/Disallow for `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `CCBot` — allow = AI-citation visibility, this is a strategy call, flag for owner)
- **Sitemap** — completeness vs. real routes, `lastmod` accuracy, excludes auth/noindex, cross-listed-lesson dedup (Rule 31), ISR project pages present (Rule 60)
- **Canonicalization** — self-canonical on every route, no root-level canonical (Rule 79), duplicate-host, trailing-slash consistency, **faceted/filter URLs** (tools/projects filters → indexable param duplicates?)
- **Pagination** — blog and ~90 pages of `/projects`: crawlable or orphaned? ensure crawlable links or sitemap coverage
- **Redirects/status** — 404 returns real 404 (no soft-404s), 308 domain redirect, no redirect chains
- **Rendering** — key content in server HTML (not JS-only); `ProjectList` server-render (Rule 83); interactive labs degrade for crawlers
- **Service worker** — `sw.js` must not serve stale HTML to crawlers (Rules 50/59/66)
- **Performance / CWV** — LCP/CLS/INP signals, image `unoptimized` tradeoff (Rule 72), client-imported data-module bundle bloat (Rule 41), render-blocking, set image dimensions (CLS)
- **Mobile** — responsive, viewport, tap targets, mobile-first parity

## 2. On-page SEO
- Titles unique ≤60 (template not doubled, Rule 79); descriptions unique ≤160 on **every** route incl. hubs; one H1 + logical H2–H6; image alt text + dimensions; internal linking / anchor text / orphan pages; OG+Twitter complete, image 1200×630, correct per-page titles.

## 3. Structured data (schema.org) — validate each in Rich Results Test
- **Add (missing):** `DefinedTermSet`+`DefinedTerm` (glossary — biggest AEO win), `ItemList`+`SoftwareApplication` (tools), `Blog`+`ItemList` (blog index), `BreadcrumbList` on all hubs, `Person`+`Organization` (About), `ItemList` on tracks/projects/cheat-sheets.
- **Site-specific types to add:** `VideoObject` (YouTube `ResourceList` entries), `Quiz`/`Assessment` (per-lesson quizzes), `EducationalOccupationalCredential` (`/certificates`), `QAPage` (interview questions, vs current `FAQPage`), confirm `WebSite`+`SearchAction` (sitelinks search box) on homepage.

## 4. Content & E-E-A-T
- Author bylines + About, credentials, complete `sameAs` (**LinkedIn missing** in `src/lib/author.ts`); citations/named stats+dates (Rule 11); freshness (`dateModified`); thin/duplicate content; **keyword cannibalization** (cross-listed/near-duplicate lessons competing).
- **Broken-link audit** — internal links **and** the hundreds of external `ResourceList` URLs (link rot).

## 5. GEO / AEO (AI search)
- `llms.txt` quality/coverage; consider **`llms-full.txt`**.
- **Citability** — quotable claims, named entities (people/tools/brands/stats).
- **Direct answers** — question-format headings, FAQ/QA schema, definitive answer-first statements, **featured-snippet/PAA formatting** (definition boxes, comparison tables, lists).
- **Structured content** — lists/tables/steps/definitions as retrieval-friendly chunks.
- **Brand/author entity consistency** across schema, `llms.txt`, About; knowledge-graph presence (Wikidata/LinkedIn).

## 6. Accessibility (overlaps SEO/UX)
- Alt text, heading order, ARIA, keyboard nav, color contrast (Rule 82 — status colors). Report WCAG-AA gaps.

## 7. Persona audit (SEO/GEO through each user's eyes)
Audit the site from the perspective of each of the **7 main personas** defined in `docs/PERSONAS_AND_CHANGES.md` — P1 Career-Switcher, P2 Solo Founder, P3 Upskilling Marketer, P4 Multilingual Indian Learner, P5 AI-Curious Marketer, P6 Drive-By Searcher (biggest traffic segment), P7 Evaluator. For **each** persona assess:
- **Discovery** — do the queries this persona searches map to a page that can rank *and* be AI-cited? (intent-matched titles/H1s, entity/answer coverage for their questions)
- **Landing & value prop** — the page they'd actually arrive on (homepage role-track, a deep lesson, the blog) — is their goal obvious above the fold within seconds?
- **Journey & friction** — a clear path from entry → their goal → next step; dead ends, unnecessary sign-in walls, missing "resume/next" nudges
- **Content coverage** — is what they need present? (P4: multilingual resources surfaced; P5: AI-marketing depth + GEO; P6: fast, snippet-ready answers; P7: proof/credibility signals)
- **Conversion** — the CTA that fits *this* persona (start lesson, pick a track, subscribe), not a generic one
Report per-persona: top 1–2 gaps and the concrete fix. Cross-check against the already-identified changes in `PERSONAS_AND_CHANGES.md` so you extend rather than repeat them.

## 8. Internal linking / interlinking plan
Internal links spread ranking signal, cut click-depth, and give AI crawlers the entity graph. First **map the current link graph** (crawl internal `href`s, build node→node), then act on these — in this order:

1. **Orphan / weak-node remediation (P0)** — find pages with few/no inbound internal links. Known risks: the ~800 **project pages** depend almost entirely on `ProjectList` (keep it rendering while collapsed, Rule 83 — don't orphan them), **glossary terms**, **tools**, **cheat-sheets**. Every indexable page needs ≥1 crawlable in-content link from a relevant page, not just nav/footer.
2. **Hub-and-spoke / topic clusters (P0)** — make category (pillar) ↔ lesson (spoke) links bidirectional; tracks ↔ their lessons; **blog ↔ lessons** (articles should deep-link the lessons they reference, and relevant lessons link the article). This is also what `ItemList`/`Course` schema (§3) formalizes.
3. **Glossary auto-linking (P1, high-value, systematic)** — first mention of a glossary term in lesson/blog body → link to its glossary entry. One shared helper over the MDX render, driven by `GLOSSARY_TERMS`; cap at first-occurrence-per-page to avoid over-linking. Big AEO win (entity anchoring) and fully automatable.
4. **Related-lesson coverage (P1)** — audit `lessonMeta.relatedConcepts` (Rule 53, `RelatedLessons.tsx`): which lessons have none / too few, and does the fallback produce *relevant* picks? Raise coverage so every lesson surfaces 3–5 genuinely related lessons.
5. **Anchor text (P1)** — descriptive, keyword-bearing anchors; no "click here"/bare-URL anchors; vary anchor text to the same target.
6. **Depth & crawl efficiency (P2)** — reduce max click-depth from the homepage to any lesson/project; ensure paginated hubs (blog, ~90 project pages) expose crawlable links.

**Boundary with the owner's work:** the **manual, editorial per-lesson interlink map (IMPROVEMENT_PLAN #22)** is owner-reserved and paused for the owner to resume personally — Codex should build the **systematic layer** (1–5 above: orphan fixing, hub-spoke, glossary auto-link, related-lesson coverage) that *complements* it, and must **not** hand-edit per-lesson body links across the 642 lessons without owner sign-off. Coordinate so the two don't collide.

**Verify:** re-crawl the link graph after changes — zero orphans among indexable pages, reduced average click-depth, every new link resolves (no 404s), `npm test` + build green.

---

## Out of scope (owner + external tools, not code)
Real-world **Core Web Vitals field data**, **backlink/authority profile**, **live ranking positions**, GSC coverage/enhancements monitoring, analytics setup.

## Constraints (non-negotiable)
- Follow the lesson page's JSON-LD pattern (`src/app/learn/[category]/[lesson]/page.tsx`): server component rendering `<script type="application/ld+json">`. No client-side JSON-LD.
- Derive all counts/items from data modules — never hardcode counts (Rule 74). Use `SITE_URL` from `src/lib/site.ts` for every absolute URL (Rule 83).
- Extend `tests/seo-data.test.ts` so each new schema can't silently regress.
- Verify every change: Google Rich Results Test (no errors) + `npm test` + production build, before shipping. Respect all `AGENTS.md` rules.
- Ship in reviewable batches (one concern per PR), not one mega-PR.
