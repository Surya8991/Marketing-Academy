# Marketing Academy

A free, structured marketing education site — from complete beginner to advanced practitioner across every major discipline. No paywalls, no sign-up, no email required.

**Live:** https://academy.suryalokesh.com

## Quick start

```bash
npm install
npm run dev     # http://localhost:3000
```

## What's inside

642 lessons across 21 disciplines. Each lesson links to related lessons in the text and includes a short quiz and learning resources. Practice questions give feedback without changing quiz progress. Hindi, Tamil, and Telugu options include direct picks where available and labeled YouTube channel searches elsewhere.

Disciplines: Fundamentals, SEO, Paid Ads, Growth, Social Media, Content, Email & Lifecycle, Analytics, Tools, Psychology, Copywriting, CRO, Brand Strategy, Product Marketing, AI in Marketing, Mental Models, PR & Communications, Events, Affiliate Marketing, Leadership & Career, and Legal & Compliance.

## Features

- **Marketing blog** — five launch articles with optional [Kokoro narration](docs/BLOG_AUDIO_RESEARCH.md), a searchable archive, topic pages, RSS and links to relevant lessons.
- **Theme** — Light mode is the default. The site remembers your choice when you switch themes.
- **Lessons** — table of contents, reading progress, a quiz you pass to mark complete, and related-lesson suggestions
- **26 learning tracks** — curated paths like Marketing Foundations (for complete beginners), Your First Marketing Job, Solo Founder, B2B Marketer, AI-First Marketer, and Technical SEO
- **807 practice projects** — 803 lesson projects and four Solo Founder milestones. Complete the final capstone for 100 XP. Other projects award 40 XP.
- **Optional guest digest** — readers can sign up on the blog and article pages, confirm by email and unsubscribe from any issue. The weekly guide and challenge are independent of account progress.
- **Interactive labs** — live workbench for testing conversion rates (CAC/ROAS sensitivity), headline NLP scoring, and behavioral dilemma choice architecture
- **Progress** — completion tracking, bookmarks, XP, daily streaks, achievements, and printable track certificates (saved in your browser)
- **Search** — Cmd/Ctrl+K command palette and fuzzy search across lessons, articles, tracks, projects, glossary terms, and tools
- **Reference** — a marketing glossary, a tools directory, printable cheat sheets, and interview Q&A
- **Optional profile sharing** — signed-in learners can preview a display name, selected practice projects and skills, publish a link or make it private. Project completions and skills are self-reported. The existing printable certificates stay separate.
- **Accounts** — lessons, projects and quizzes work as a guest. Sign in to sync progress and run the GEO Auditor.
- Dark mode, installable as a mobile app (PWA), RSS feed, and per-lesson social share

## Tech stack

- **Next.js** (App Router) + **TypeScript**
- **Tailwind CSS v4** with CSS-variable theming
- **MDX** for lesson content
- **Fuse.js** search, responsive SVG lesson illustrations and **Mermaid** diagrams
- Deployed on **Vercel** (auto-deploys on push to `main`)

## Development

```bash
npm run dev          # dev server
npx tsc --noEmit     # type check
npm test             # test suite
npm run build        # production build
```

## Adding a lesson

1. Create `src/content/[category]/[lesson-slug].mdx`
2. Add an entry for it to that category in `src/lib/curriculum.ts`.
3. Add a matching quiz, a concept scenario and practice material per AGENTS.md. Include one `ResourceList` with the three regional channel searches. Use `category/slug` for curated picks in `src/lib/lesson-resources.ts`.

Lessons use `export const lessonMeta` (title, level, summary) and can use global components — `<Callout>`, `<Mermaid>`, `<ResourceList>`, `<Quiz>`, `<DiagramBlock>` — without importing them.

## Adding a blog article

Add `src/content/blog/<slug>.mdx` with the same `export const postMeta = { ... };` header as the [roadmap article](src/content/blog/30-day-marketing-roadmap.mdx). Use a JSON object with double-quoted keys and no trailing comma. Include the title, description, author from `src/lib/author.ts`, publication and update dates in YYYY-MM-DD format and lowercase hyphenated tags. Future-dated articles appear after a rebuild on or after their UTC publication date.

Start with prose, use H2 and H3 headings, cite original sources inline and link to two or three canonical lessons. The reader supplies the title. Blog posts stay outside lesson counts and quizzes. See [the four-phase roadmap](docs/ACADEMY_ROADMAP.md).

## Project structure

```
src/
  app/         Routes (App Router)
  content/     Lesson MDX by category and article MDX in blog/
  components/  UI components
  lib/         Curriculum, tracks, glossary, tools, quizzes, progress
public/        Static assets, PWA manifest, service worker
```

## Key files and routes

- [Sitemap](src/app/sitemap/page.tsx) at `/sitemap` provides a searchable directory with expandable lesson, project and glossary groups. It shares [one inventory](src/app/sitemap/directory.ts) with [`/sitemap.xml`](src/app/sitemap.ts). Update that inventory when adding public routes. The comparison hub and both sitemaps read `src/lib/comparisons.ts`.

- The [SVG authoring guide](docs/LESSON_SVG_PLAN.md) and [checklist](docs/LESSON_SVG_CHECKLIST.md) record the original 517 migrations. The December lesson revisions replaced four diagrams with worked examples. In lesson MDX use `LessonFlow` for ordered blocks, `VerticalFlow` for connected nodes, `MindMap` for grouped concepts and `LessonSequence` for exchanges. The [diagram components](src/components/diagrams/) share an [icon registry](src/components/diagrams/diagram-icons.ts). The [graph layout](src/lib/vertical-flow.ts) tracks branches, joins and loops. Tests check [blocks](tests/lesson-flow.test.ts), [graphs](tests/vertical-flow.test.ts), [icons and participants](tests/lesson-diagrams.test.ts).
- The [lesson reader](docs/LESSON_READER_REVIEW.md) provides [ungraded practice](src/components/PracticeCheck.tsx), one graded quiz per lesson and article-based reading progress. The [lesson MDX overrides](src/components/LessonResources.tsx) apply [responsive tables and code controls](src/components/LessonExamples.tsx). Use `ExampleLink` for copyable URLs and `PracticeCheck` for inline questions. [Reader tests](tests/lesson-reader.test.ts) protect quiz ownership and saved fragments.

- The [lesson revision report](docs/LESSON_DUPLICATE_REVISIONS_2026-12-17.md) maps 32 overlapping pairs to distinct exercises. The [title check](tests/seo-data.test.ts) compares each lesson’s exported title with the curriculum, tracks and project listings.
- [SEO and GEO audit](docs/SEO_GEO_AUDIT_2026-12-16.md) records crawl coverage, resource repairs, seven learner journeys and the remaining checks. `src/components/JsonLd.tsx` shares server-rendered course, quiz, breadcrumb, certificate, list and FAQ data. Run `node --import tsx --test tests/seo-data.test.ts tests/onpage-seo.test.ts` to check metadata and markup.
- [Technical SEO audit](docs/TECHNICAL_SEO_AUDIT_2026-12-17.md) reads the live Search Console coverage drilldowns: canonicals and index tags are already correct, so the fixes are crawlability — track-quiz pages are `noindex` and out of the sitemap, and the `/projects` hub server-renders all project links rather than only the first nine.
- Use Ctrl/Cmd + K for the command palette and Ctrl/Cmd + / for search. On mobile, open the menu and choose **Search the academy**.
- [Content review](docs/fact-check/rechecks/README.md) covers the evidence follow-ups. All 642 lessons have review records and three or four visible FAQ answers. [The fix plan](docs/FIX_PLAN_2026-12-21.md) tracks remaining work.
- `src/lib/lesson-seo.ts` holds search-only titles and meta descriptions for lessons, keyed by canonical `category/slug`; categories use `seoTitle` and `metaDescription` in `src/lib/curriculum.ts`. Visible lesson titles stay unchanged. `tests/lesson-seo.test.ts` checks keys and lengths.
- `docs/fact-check/` holds lesson fact-check reports and fix logs. [PILOT_SUMMARY.md](docs/fact-check/PILOT_SUMMARY.md) has the results, [QUEUE.md](docs/fact-check/QUEUE.md) the completed review batches and [GEMINI_FACTCHECK_PROMPT.md](docs/fact-check/GEMINI_FACTCHECK_PROMPT.md) the prompt for external checks.
- `src/lib/blog.ts` builds the article catalog for `/blog`, `/blog/[slug]` and `/blog/tag/[tag]`. The index and reader live under `src/app/blog/`. `src/components/home/LatestArticles.tsx` shows the latest three. Posts also appear in `/feed.xml`, `/llms.txt`, search and the sitemap.
- `src/components/NarrationPlayer.tsx` plays chaptered Kokoro recordings for articles and lessons. `scripts/narrate-blog.py` and `src/lib/article-audio.ts` handle [blog audio](docs/BLOG_AUDIO_RESEARCH.md#local-workflow). `scripts/prepare-lesson-audio.mjs`, `scripts/narrate-lessons.py` and `src/lib/lesson-audio.ts` handle the [local lesson queue](docs/LESSON_AUDIO.md). Lessons remain readable while narration is pending.
- [Lesson audit](docs/LESSON_AUDIT.md) records the completed 146-lesson source review, the additional AMP correction, quiz changes and difficulty checks.
- `/profile/sharing` is the owner editor. `/u/[username]` shows a published selection using `SharedProfileCard`. `src/server/sharing.ts` validates ownership-scoped updates and filters public reads. `src/lib/sharing.ts` defines the preview fields. Apply migration `0004_shared_profiles.sql` before deploying this feature. See the [sharing review](docs/SHARING_REVIEW.md).
- `src/components/SyncProvider.tsx` supplies guest session state without network requests when neither sign-in provider is configured. The layout checks `src/lib/env.ts` on the server. Sign-in links require email configuration.
- `src/lib/project-catalog.ts` joins lesson projects with track milestones on the server. `src/app/projects/catalog.json/route.ts` builds the public `/projects/catalog.json` that `src/lib/useProjectCatalog.ts` fetches for filtering, pagination and portfolio entries.
- `scripts/lesson-headings.mjs` collects the rendered heading IDs shared by the project audit and tests.
- `src/app/search/index.json/route.ts` builds the public `/search/index.json` from `src/lib/commandIndex.ts`. `src/lib/useSearchIndex.ts` shares it on demand between the palette and search page. `src/components/SearchQuerySync.tsx` reads deep-link queries for search and tools.
- `src/app/digest/` contains the blog signup and `/digest/confirm` flow. `src/server/guest-digest.ts` manages consent and delivery. The guest edition comes from `src/lib/email/templates/guest-digest.ts`. GitHub Actions calls `POST /api/cron/guest-digest`. Signed opt-outs use `/api/email/unsubscribe`.
- `src/components/LessonResources.tsx` connects each MDX list to its canonical lesson. `src/components/RelatedLessons.tsx` selects one row of suggestions.
- `src/server/geo-audit-access.ts` enforces 10 attempts per account per minute across instances for `/api/geo-audit`.
- `src/server/public-fetch.ts` fetches the page for `/api/geo-audit`. It validates the address inside the socket lookup, so the address checked is the one connected to.
- `src/server/mail-limit.ts` limits sign-in links (one per address per minute, plus a daily allowance shared with guest sign-ups) before Auth.js runs, in `src/app/api/auth/[...nextauth]/route.ts`.
- `src/server/email-sends.ts` claims each account email (streak, resume, weekly) before it is sent, so a repeated cron run never mails twice. `GET /api/email/unsubscribe` shows a confirm button and `POST` applies it.
- `src/server/progress-store.ts` refuses a sync push that is based on an older copy (HTTP 409). `src/lib/sync-client.ts` then merges and retries.
- Security headers and the CSP are set only in `next.config.ts`. There is no `vercel.json`.
- `/privacy` describes what the site stores and how to delete it.
- Migration `0006_mail_limits_email_sends` adds the `rateLimits` and `emailSends` tables. Apply it to the production database before deploying: until then the account email jobs return an error and sign-in is not rate limited.
- [App icons and install checks](docs/SEO_TASKS.md) cover the Apple touch icon, favicons and the three PNGs declared in `public/manifest.json`.

## Deploy

The [guest digest](docs/GUEST_DIGEST.md) needs migration `0005_guest_digest.sql` and the existing mail, site origin, auth and cron settings. Keep it disabled until the target database and mail delivery are verified.

| Optional variable | Default | Effect |
| --- | --- | --- |
| `GUEST_DIGEST_ENABLED` | `false` | Set to `true` at build and runtime to show signup and allow guest delivery. Rebuild to update static blog pages. |

Pushes to `main` auto-deploy to Vercel. The core site needs no environment variables. Optional accounts and cross-device sync add a few — see `.env.example`. To serve the site from a custom domain, set `NEXT_PUBLIC_SITE_URL`: canonicals, the sitemap, structured data and email links all read it from `src/lib/site.ts`.

The root sharing image uses the curriculum to count unique lessons and categories. Both sharing-image routes run on Node.js.

Before deploying the GEO Auditor, apply `0003_geo_audit_limits.sql` through `npm run db:migrate` against the intended database. Verify the shell’s `DATABASE_URL` first. Configure `TURSO_AUTH_TOKEN` for remote Turso, plus `AUTH_SECRET`, `EMAIL_SERVER`, `EMAIL_FROM` and server-only `GROQ_API_KEY`. Audits are unavailable without quota storage.

After committing lesson edits, run `node scripts/lesson-dates.mjs` and commit the regenerated `src/lib/lesson-dates.ts`, so each lesson's published/updated dates stay real (Vercel's shallow clone can't compute them at build time).
