# Marketing Academy

A free, structured marketing education site — from complete beginner to advanced practitioner across every major discipline. No paywalls, no sign-up, no email required.

**Live:** https://marketing-academy-roan.vercel.app

## Quick start

```bash
npm install
npm run dev     # http://localhost:3000
```

## What's inside

642 lessons across 21 disciplines. Each lesson includes a short quiz and learning resources. Hindi, Tamil, and Telugu options include direct picks where available and labeled YouTube channel searches elsewhere.

Disciplines: Fundamentals, SEO, Paid Ads, Growth, Social Media, Content, Email & Lifecycle, Analytics, Tools, Psychology, Copywriting, CRO, Brand Strategy, Product Marketing, AI in Marketing, Mental Models, PR & Communications, Events, Affiliate Marketing, Leadership & Career, and Legal & Compliance.

## Features

- **Theme** — Light mode is the default. The site remembers your choice when you switch themes.
- **Lessons** — table of contents, reading progress, a quiz you pass to mark complete, and related-lesson suggestions
- **26 learning tracks** — curated paths like Marketing Foundations (for complete beginners), Your First Marketing Job, Solo Founder, B2B Marketer, AI-First Marketer, and Technical SEO
- **807 practice projects** — 803 lesson projects and four Solo Founder milestones. Complete the final capstone for 100 XP. Other projects award 40 XP.
- **Optional guest digest** — readers can sign up on the blog and article pages, confirm by email and unsubscribe from any issue. The weekly guide and challenge are independent of account progress.
- **Interactive labs** — live workbench for testing conversion rates (CAC/ROAS sensitivity), headline NLP scoring, and behavioral dilemma choice architecture
- **Progress** — completion tracking, bookmarks, XP, daily streaks, achievements, and printable track certificates (saved in your browser)
- **Search** — Cmd/Ctrl+K command palette and fuzzy search across lessons, tracks, projects, glossary terms, and tools
- **Reference** — a marketing glossary, a tools directory, printable cheat sheets, and interview Q&A
- **Accounts** — lessons, projects and quizzes work as a guest. Sign in to sync progress and run the GEO Auditor.
- Dark mode, installable as a mobile app (PWA), RSS feed, and per-lesson social share

## Tech stack

- **Next.js** (App Router) + **TypeScript**
- **Tailwind CSS v4** with CSS-variable theming
- **MDX** for lesson content
- **Fuse.js** search, **Mermaid** diagrams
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

## Project structure

```
src/
  app/         Routes (App Router)
  content/     Lesson MDX files, grouped by category
  components/  UI components
  lib/         Curriculum, tracks, glossary, tools, quizzes, progress
public/        Static assets, PWA manifest, service worker
```

## Key files and routes

- [Lesson audit](docs/LESSON_AUDIT.md) records the completed 146-lesson source review, the additional AMP correction, quiz changes and difficulty checks.
- `src/components/SyncProvider.tsx` supplies guest session state without network requests when neither sign-in provider is configured. The layout checks `src/lib/env.ts` on the server. Sign-in links require email configuration.
- `src/lib/project-catalog.ts` joins lesson projects with track milestones on the server. `src/app/projects/catalog.json/route.ts` builds the public `/projects/catalog.json` that `src/lib/useProjectCatalog.ts` fetches for filtering, pagination and portfolio entries.
- `scripts/lesson-headings.mjs` collects the rendered heading IDs shared by the project audit and tests.
- `src/app/search/index.json/route.ts` builds the public `/search/index.json` from `src/lib/commandIndex.ts`. `src/lib/useSearchIndex.ts` shares it on demand between the palette and search page. `src/components/SearchQuerySync.tsx` reads deep-link queries for search and tools.
- `src/app/digest/` contains the blog signup and `/digest/confirm` flow. `src/server/guest-digest.ts` manages consent and delivery. The guest edition comes from `src/lib/email/templates/guest-digest.ts`. GitHub Actions calls `POST /api/cron/guest-digest`. Signed opt-outs use `/api/email/unsubscribe`.
- `src/components/LessonResources.tsx` connects each MDX list to its canonical lesson. `src/components/RelatedLessons.tsx` selects one row of suggestions.
- `src/server/geo-audit-access.ts` enforces 10 attempts per account per minute across instances for `/api/geo-audit`.

## Deploy

The [guest digest](docs/GUEST_DIGEST.md) needs migration `0005_guest_digest.sql` and the existing mail, site origin, auth and cron settings. Keep it disabled until the target database and mail delivery are verified.

| Optional variable | Default | Effect |
| --- | --- | --- |
| `GUEST_DIGEST_ENABLED` | `false` | Set to `true` at build and runtime to show signup and allow guest delivery. Rebuild to update static blog pages. |

Pushes to `main` auto-deploy to Vercel. The core site needs no environment variables. Optional accounts and cross-device sync add a few — see `.env.example`. To serve the site from a custom domain, set `NEXT_PUBLIC_SITE_URL`: canonicals, the sitemap, structured data and email links all read it from `src/lib/site.ts`.

The root sharing image uses the curriculum to count unique lessons and categories. Both sharing-image routes run on Node.js.

Before deploying the GEO Auditor, apply `0003_geo_audit_limits.sql` through `npm run db:migrate` against the intended database. Verify the shell’s `DATABASE_URL` first. Configure `TURSO_AUTH_TOKEN` for remote Turso, plus `AUTH_SECRET`, `EMAIL_SERVER`, `EMAIL_FROM` and server-only `GROQ_API_KEY`. Audits are unavailable without quota storage.

After committing lesson edits, run `node scripts/lesson-dates.mjs` and commit the regenerated `src/lib/lesson-dates.ts`, so each lesson's published/updated dates stay real (Vercel's shallow clone can't compute them at build time).
