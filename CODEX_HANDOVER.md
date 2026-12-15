# Marketing Academy — Codex Handover

> Handover snapshot updated 2026-12-15 (Session 104, four releases merged into local `main`).
> Canonical, always-current references live elsewhere; this file points at them and
> captures the loose ends and open work as of today. When in doubt, trust the source
> files and `docs/PROJECT_LOG.md`, not this snapshot.

---

## 1. What this is

A Next.js 16 marketing academy with free guest access to lessons, quizzes and projects. The GEO Auditor requires sign-in. The app uses static and dynamic rendering,
deployed to Vercel, production is `main` (every push to `main` auto-deploys — there is
no staging). Optional accounts (Google + Gmail-SMTP magic link) back cross-device
progress sync, a `/profile` hub and an admin dashboard. Public lessons work without credentials. Sign-in, sync, paid audit requests and email need their deployment settings.

**Reference counts from the original combined local build** (Session 101). The isolated branches have different feature and test counts.

| Thing | Count | Source of truth |
|---|---|---|
| Lessons (unique MDX) | **642** | `flatLessons()` returns 655 references, including 13 cross-listings (Rules 31 and 43) |
| Blog articles (blog branch) | **5** | `src/content/blog/` and 7 topic archives |
| Disciplines (categories) | **21** | `CATEGORIES.length` in `src/lib/curriculum.ts` |
| Tracks | **26** | `TRACKS.length` in `src/lib/tracks.ts` |
| Practice projects | **807** | 803 from 18 category modules plus four track milestones in `src/lib/track-projects.ts` |
| Tools directory | **160 records, 157 distinct names** | `TOOLS.length` in `src/lib/tools-directory.ts` |
| Glossary terms | **158** | `GLOSSARY_TERMS.length` in `src/lib/glossary.ts` |
| Tests | **116** | `npm test` |

To re-derive any count (Rule 74 — doc copies drift independently, never trust one):
```bash
node --import tsx -e "import {TOOLS} from './src/lib/tools-directory.ts'; console.log(TOOLS.length)"
```

---

## 2. Release status · 2026-12-15

**Session 104 · local merge**

The owner requested a local merge of the four branches below. All four remain available separately on the [origin/main base at e831edc](https://github.com/Surya8991/Marketing-Academy/commit/e831edc4869006af81d9a161ac714cd0a863ed3c). **Keep the combined main local.** No push, PR, remote merge, deployment or production migration was authorized. The first three releases have a planned order. The icon update is independent.

| Order | Release branch | Merged tip | Before remote release |
| --- | --- | --- | --- |
| 1 | `codex/ship-blog` | `498ff40` | Check the five article dates and byline. No database changes. |
| 2 | `codex/ship-profiles` | `2f40f35` | Refresh from `origin/main` after the blog merges remotely. Check private preview and revocation. Apply `0004_shared_profiles.sql` to the intended target before deployment. |
| 3 | `codex/ship-digest` | `5491b87` | Refresh from `origin/main` after profiles merge remotely. Reconcile the migration history as described in section 3. Apply `0005_guest_digest.sql` before deployment. Leave signup and delivery disabled pending approval and sender checks. |
| Independent | `codex/ship-seo-icons` | `8c55dd1` | Follow [the icon and installation checks](docs/SEO_TASKS.md). No database changes. |

The merged checkout passed TypeScript, ESLint, 118 tests and a 999-page production build. Local browser and HTTP checks covered the five articles, signed-out profile access, disabled guest signup and delivery, light mode and app installation metadata. The SQLite migration rehearsal preserved both sample rows on a repeat run. No live email, production database or remote deployment was used.

The feature summaries below document the original stacked development sessions. Their test counts and files describe those snapshots. Release notes, project history and agent rules are shared. Each branch carries its own feature code. The blog and digest both include the article metadata reader. The digest needs the blog to display signup and supply articles. Verified certificates remain deferred and the owner retains lesson interlinking.

**Session 101 · guest weekly digest**

- The owner approved local commits only. **Wait for the owner to request a push.** The three local branches build on one another. The blog is `a3a5bcd`, profiles are `5fa41b2`, and the digest is on `codex/guest-weekly-digest`. Production remains separate.
- The blog index and article pages offer optional signup with double opt-in. The guest list is independent of accounts and weekly progress mail. See `docs/GUEST_DIGEST.md` on the digest branch. The five editorial packs rotate weekly. Review them before week six.
- The feature is off by default. Keep the two migrations in their respective releases. Check the mail sender and site URL before enabling `GUEST_DIGEST_ENABLED=true` and rebuilding. The scheduled guest job uses GitHub Actions on Monday at 09:15 UTC.
- Local checks covered TypeScript, ESLint, 116 tests, a production build, an isolated SQLite database, Chrome and loopback SMTP. Replayed requests, duplicate jobs, missing confirmation and old unsubscribe links were checked. No live email delivery, remote database, GitHub workflow or Vercel preview was used.
- The existing account digest now skips unusable progress and counts the seven complete calendar dates before the run. All engagement templates preserve unsubscribe links in plain text.

**Session 100 · local profile sharing**

- The owner requested local work only. Wait for a fresh push instruction. The branch `codex/opt-in-profiles` builds on local blog commit `a3a5bcd`. The blog branch remains available for independent review. Neither feature has been pushed.
- The owner approved a private default, preview and explicit sharing of a display name, selected projects and skills. Signed-in learners use `/profile/sharing`. Public links use `/u/[username]`. Verified certificates are deferred. Lesson interlinking stays with the owner.
- Apply migration `0004_shared_profiles.sql` to the target database before deploying the profiles branch. Only synthetic local SQLite databases have been used for this migration. See `docs/SHARING_REVIEW.md` on the profiles branch.
- TypeScript, ESLint, 107 tests and the production build passed. Isolated Chrome sessions exercised preview, publication, a second account, a signed-out mobile visitor, updating and revoking a link, and offline access. No real account, email or social post was used.

**Session 99 · blog ready for draft review**

- The [four-phase roadmap](docs/ACADEMY_ROADMAP.md) is saved. Phase 1 is on `codex/blog-articles-hub`. The five articles are separate from the 642 canonical lessons. The launch date in the drafts is 2026-12-14. Confirm the actual publication date before release.
- The index, article readers and topic archives integrate with the homepage, Resources menu, footer, global search, command palette, sitemap, RSS and `llms.txt`. The blog branch includes article authoring instructions in its README.
- Local checks passed for TypeScript, ESLint, 106 tests and a production build with 995 pages. Chrome checks covered the five readers, mobile layouts, dark mode, search, 404s, structured data and feeds. RSS lists 642 canonical lessons and five articles.
- The npm 10 lockfile dry run passed. The blog alone needs no new environment variables or database migration. The push was stopped at the owner's request before the branch reached GitHub. No draft PR or preview exists yet.

**Session 98 · production release**

- [PR #41](https://github.com/Surya8991/Marketing-Academy/pull/41) merged into `main` on 14 December 2026 at 18:05 IST as [`c280e7f`](https://github.com/Surya8991/Marketing-Academy/commit/c280e7f0e34c1c469525279ae69490a65b2753ff). The merge tree matched the reviewed branch head `250843c`. All five PR checks passed.
- Before merge, production Turso matched migrations 0000–0002 by timestamp and SQL checksum. Applied `0003_geo_audit_limits.sql`. A fresh connection verified all four records and the new table’s columns, primary key and cascading reference to `users.id`. No synthetic production users or paid requests were needed.
- [Post-merge CI](https://github.com/Surya8991/Marketing-Academy/actions/runs/49287566495) and the identity check passed. [Vercel production](https://vercel.com/surya8991s-projects/marketing-academy/52WhcLqjEa257PAuMQY8nKrt1hF1) completed at 18:08 IST for the same merge commit. GitHub deployment 8535229616 recorded success.
- All ten checks passed on the [live site](https://marketing-academy-roan.vercel.app). Home, Projects, AMP for Email, Solo Founder and GEO Auditor returned 200 with light mode as the default. The AMP lesson showed a Person author and the 14 December update. The public catalogs returned 807 projects and 1,799 search entries. Both share images returned 1200 × 630 PNGs. A signed-out POST to `/api/geo-audit` returned 401 before any paid request.

**Pre-release checks**

- The npm 10 lockfile dry run, TypeScript, ESLint, 102 tests and the production build passed. The build generated 982 pages. All 655 lesson routes and 1,155 project step links passed local checks.
- Session 96 browser checks on the local production build covered projects, login, GEO Auditor, AMP for Email, profile and settings without configured authentication. All six started light and made zero Auth.js or sync requests. The server returned no 5xx responses. The two sharing images moved to the default Node.js runtime in Session 97.
- Earlier browser checks in Sessions 94–95 covered search, Ctrl+K, a tool deep link, the mobile lesson resource tabs and signed-out GEO access. Guest audit requests returned 401. Verified capstone search, completion, 100 XP on the profile, repeat-click deduplication and portfolio persistence on loopback. First visits start light. Browser checks covered both theme controls, saved choices after reload and mobile layouts at 375px. The earlier guest-session error is addressed in Session 96. Live sign-in and paid audit calls remain unverified.
- See [the page audit](docs/PAGE_AUDIT_2026-12-14.md) and [the project log](docs/PROJECT_LOG.md) for the earlier work and local checks. This release includes Sessions 94–97 and the lesson author byline.

## 3. Git and maintenance

- The merged release includes the shared hooks under `.githooks`. The local hooks path is configured. Fresh clones need `git config core.hooksPath .githooks`. Keep the executable bit on `pre-push`.
- PROJECT_OVERVIEW.md and PRE_PUSH_CHECKLIST.md have been corrected. Derive test counts from the suite.
- Check branch ancestry and patch equivalence before any cleanup. The local and remote-tracking development branches differ. No branches were deleted.

### Shipping plan · 15 December 2026

- The first parent of the local merge is `7008df1`, also preserved on `codex/guest-weekly-digest`. Local `main` includes the four release tips and the full migration history through 0005. This says nothing about the deployed database. Use `origin/main` as the release base.
- Always fetch and compare with the latest `origin/main` before preparing each PR. Refresh the next release branch only after the preceding PR has merged. Run the full [pre-push checklist](PRE_PUSH_CHECKLIST.md) on the refreshed tree. Check CI and the Vercel preview for each PR separately.
- The remote base includes [PR #43](https://github.com/Surya8991/Marketing-Academy/pull/43). Preserve `public/google305c91125e5a8d37.html` byte for byte on all branches. The [live verification file](https://academy.suryalokesh.com/google305c91125e5a8d37.html) returned the expected content.
- The fetched base ends at migration 0003. Profiles use 0004 and the digest uses 0005. These numbers are distinct. The standalone digest branch skips 0004 because it excludes profiles. **Never run the isolated digest migration chain on production.** After the profiles merge, preserve the complete 0000–0004 history and append 0005. Check the journal order and ensure the 0005 snapshot follows 0004 and contains both tables. The original combined migration metadata at `d0baba3` is a reference only if the earlier migrations are unchanged. Verify on scratch SQLite before any authorized target migration.
- Check the actual target database before applying each migration. The local journal alone does not prove remote migration state. Use a separately migrated preview database for preview verification. The guest form requires the blog and `GUEST_DIGEST_ENABLED=true` at build and runtime. Keep it off until explicitly approved.

### Domain status

On 15 December 2026 the [homepage](https://academy.suryalokesh.com/) and [sample lesson](https://academy.suryalokesh.com/learn/seo/keyword-research) served self-referencing .com canonicals. All 1,713 [sitemap](https://academy.suryalokesh.com/sitemap.xml) URLs used this host. Both [robots.txt](https://academy.suryalokesh.com/robots.txt) and [llms.txt](https://academy.suryalokesh.com/llms.txt) referenced it. No canonical fix or redeploy is indicated by these checks. The private Search Console property and sitemap submission status remain unverified.

---

## 4. Decisions, released changes and outstanding work

Source: `docs/IMPROVEMENT_PLAN.md` (Session 88 audit) + `docs/BACKLOG.md`. Verified still
open against code this session where noted.

**Owner-decision / product calls (do NOT auto-execute):**
- **Monetization** remains an open owner decision. Optional guest signup was approved for local implementation in Session 101.

**Session 96 in production**

- Fixed the projects introduction and guest session handling. `authConfigured()` allows sessions for either configured provider. `emailAuthConfigured()` controls the magic-link UI. Guest deployments skip Auth.js entirely in the page shell, and `/login` skips the server session lookup when providers are unavailable.
- Completed the [146-lesson review](docs/LESSON_AUDIT.md) across 15 categories. All 268 inline links rendered on the built pages. We revised 130 quiz sets and checked the structure of all 730 questions.
- Also corrected [AMP for Email](src/content/email/amp-for-email.mdx), its catalog summary and quiz. The earlier scan had counted URLs inside a code sample. All six inline links in the revised lesson rendered.
- Across 642 canonical lessons, 450 have a rendered external Markdown link in the body and 192 others have a linked case-study source. The November audit used a different measure. This check establishes link presence only. Verify the underlying evidence when revising a claim.
- All 1,155 project step links resolved to headings on the built pages. Author details, dates, a summary paragraph and one H1 were verified on all 655 lesson routes.

**Session 95 in production**

- Light is the default. The root layout honors saved theme choices before first paint. Settings and navigation follow the same document attribute.
- **#16** Solo Founder shows four projects. Completing the final capstone awards 100 XP. Other projects award 40 XP. The track quiz and certificate rules are unchanged.
- **#12** Project pages send smaller previews. The portfolio and project filters use `/projects/catalog.json` on demand. Tool and company lookups happen on the server.
- **#14 and #6c** Interview prep now links to the question bank from a practice plan. Both interview hubs and both cheat-sheet pages retain distinct canonicals. Interior pages have specific share cards.
- [Lesson audit](docs/LESSON_AUDIT.md) covers 642 lessons, including 39 additional content revisions in Session 95.

**Session 94 in production**

- **#10** Both search interfaces share an on-demand index of lessons, tracks, projects, glossary terms and tools.
- **#13 and #29** Added four loading states and consolidated lesson recommendations without removing sequential navigation.
- **#21** GEO Auditor requires an active account. The database limits each account to 10 attempts per minute across instances.
- Lesson resources now use the canonical lesson and the MDX list. Channel searches are labeled separately from direct videos. Five lessons and matching quizzes were revised.

**#9 Author and publication details in production**

- `src/lib/author.ts` supplies the name, initials, role, profile link and public profiles for the lesson byline and About page. Byline links point to `/about`. All 655 rendered lesson routes include a named Person author with profile links, publication date and modification date in structured data.
- Session 97 regenerated `src/lib/lesson-dates.ts` from Git history. Rerun `node scripts/lesson-dates.mjs` after future lesson commits. The script treats commits touching more than 100 lessons as formatting sweeps.

**The big one, deliberately last (owner is doing it personally):**
- **#22 Per-lesson interlink map (642 lessons)** — weave 2–3 inline internal + 2–3
  external links into each lesson body by linkifying *existing phrases only* (never
  rewrite prose). 9 SEO lessons done; rest paused. Full safety rules in IMPROVEMENT_PLAN
  #22. Owner said they'd resume this themselves.

**Content backlog:** `docs/BACKLOG.md` lists ~60 proposed new lessons/tracks (zero-click
search, programmatic SEO, SMS, ABM, etc.). Every new lesson must ship with its projects +
a concept scenario in the same commit (Rule 38), and must pass the Rule 11 real-research
bar.

---

## 5. Remaining integration checks

Confirm the target environment and existing settings before any further changes. Only migration 0003 was verified in production during Session 98. Check for subsequent migrations before rollout.

- **Email** — verify Gmail SMTP credentials in `EMAIL_SERVER`, the sender in `EMAIL_FROM` and the deployment’s `AUTH_SECRET` before testing magic links or transactional mail.
- **Superadmin dashboard** — needs `SUPERADMIN_EMAILS` on the deployment to reach
  `/admin/users`. `/admin` + `/admin/users` are built and gated.
- **Engagement cron emails** — driven by `.github/workflows/engagement-emails.yml`
  (GitHub Actions cron, **not** `vercel.json` — Hobby caps crons at 2; do not add a
  `crons` key, Rule 81). Needs `CRON_SECRET` set identically as a **Vercel env var AND a
  GitHub Actions repo secret**.
- **GEO Auditor** — production already has migration 0003. A signed-in paid audit still needs end-to-end verification. The quota was exercised on local SQLite with a rolled-back test. It allowed ten attempts, denied the eleventh and reset after expiry. Keep `GROQ_API_KEY` server-only.
- **Custom domain** — `academy.suryalokesh.com` is live. See section 3 and [domain notes](docs/DOMAIN_SETUP.md) before changing the origin.

---

## 6. How to work in this repo (read before touching code)

**This is NOT stock Next.js.** `AGENTS.md` at the repo root is the law — **repository-specific rules**, every one from a real shipped bug. Read the relevant guide in
`node_modules/next/dist/docs/` before writing framework code. Highlights that bite hardest:

- **Push policy:** commit/push/merge **only when explicitly asked, every time**. No
  standing go-ahead. Branch before committing on `main`. Default git/gh identity is
  `Surya8991` (not `edstellarmarketing` — CI blocks the wrong identity).
- **Verify chain, in this exact order, every push** (`PRE_PUSH_CHECKLIST.md` is the full
  gate): `npx tsc --noEmit` → `npx eslint .` → `npm test` → `npm run build`. Different
  bugs are caught by different gates — never skip to `npm test`/`build` alone (Rules
  57, 67–71). Scan the build output for prerender errors.
- **`npm ci` lock-file sanity** (Rule 23 / checklist §1a): CI runs Node 20 / npm ~10. If
  you touch `package.json`, regenerate the lock with `npx npm@10 install` or CI's
  `npm ci` fails while local passes.
- **Design system (Rules 5, 19, 49, 82):** CSS variables only, never Tailwind `dark:` or
  hardcoded color classes; status text uses `--success`/`--warning`/`--danger`.
- **Integrity gate (Rules 36, 40):** anything calling `markComplete()` must check
  `getQuizPassed()` first; never shuffle `Quiz.options[]` without recomputing `correct`.
- **Sync (Rule 77):** every localStorage progress-writer must dispatch
  `PROGRESS_CHANGED_EVENT`, or it silently never syncs.
- **Access control (Rules 44, 78, 80, 81):** API routes need authentication or a documented exemption.
  `tests/api-auth-coverage.test.ts` enforces it mechanically.
- **Projects data (Rules 45, 57, 67–71):** `archetype` and `mode` are independent unions;
  `tests/projects-data.test.ts` is the real gate, not `tsc`.
- **Docs are part of the change (Rule 23):** update `docs/PROJECT_LOG.md`, `README.md`,
  `AGENTS.md` when affected; the commit message must say which docs changed or why none did.

---

## 7. Key file map

| Area | Files |
|---|---|
| Curriculum / content | `src/lib/curriculum.ts`, `src/content/<category>/<slug>.mdx`, `mdx-components.tsx` (root) |
| Quizzes | `src/lib/quizzes.ts` (~2.4MB, server-only — keep it off the client), `src/lib/quiz-keys.ts`, `src/components/Quiz.tsx` |
| Projects | `src/lib/projects/*.ts`, `src/lib/projects/types.ts`, `src/lib/projects-index.ts` (generated), `src/lib/track-projects.ts`, `src/lib/project-catalog.ts`, `scripts/merge-projects-batch.mjs`, `scripts/audit-projects.mjs` |
| Progress / sync | `src/components/SyncProvider.tsx`, `src/lib/progress.ts`, `progress-snapshot.ts`, `engagement.ts`, `sync-client.ts`, `events.ts` |
| Auth / DB / admin | `src/auth.ts`, `src/server/db/` (schema + migrations), `src/app/api/admin/*`, `src/app/admin/*` |
| Email | `src/lib/email/`, `src/lib/cron-auth.ts`, `src/app/api/cron/*`, `.github/workflows/engagement-emails.yml` |
| SEO | `src/lib/site.ts` (`SITE_URL`, `fitTitle`, `shareImage`), `src/lib/lesson-dates.ts` (generated by `scripts/lesson-dates.mjs`), `src/lib/faq.ts`, `src/app/sitemap.ts`, `src/app/llms.txt/route.ts` |
| Design | `src/app/globals.css`, `src/lib/ui-icons.tsx`, `docs/DESIGN_GUIDE.md` |

---

## 8. Canonical docs (trust these over this snapshot)

- [Academy roadmap](docs/ACADEMY_ROADMAP.md) — phases, dependencies and acceptance criteria.

- `AGENTS.md` — the coding and release rules for the checked-out branch.
- `PRE_PUSH_CHECKLIST.md` — the full release gate.
- `docs/PROJECT_LOG.md` — session-by-session history; the top "Last audited" block is the
  freshest ground truth.
- `docs/IMPROVEMENT_PLAN.md` — the open-work tracker (§4 above summarizes it).
- [Lesson audit](docs/LESSON_AUDIT.md) — editorial changes, source coverage and limitations.
- [Persona rehearsal](docs/PERSONAS_AND_CHANGES.md) records simulated feedback and proposed priorities.
- [Page audit](docs/PAGE_AUDIT_2026-12-14.md) — original findings and local verification of the projects copy, counts and guest session fix.
- `docs/BACKLOG.md` — proposed new content.
- `docs/PROJECTS_PLAN.md` / `docs/PROJECTS_AUTHORING_GUIDE.md` — the projects layer.
- `README.md` + `PROJECT_OVERVIEW.md` — product/architecture overview (see §3).

---

## 9. Feature ideas & future roadmap (owner brainstorm 2026-12-14)

**Framing (read first).** The site is already feature-rich — 642 lessons, 807 projects,
quizzes/XP/streaks/achievements/certificates, spaced review, accounts + sync, admin +
superadmin dashboards, engagement emails, a `/profile` hub, glossary, tools directory,
interview prep, cheat sheets, and the GEO-audit tool. **The real bottleneck is
distribution and an audience loop, not more widgets.** Weight new work toward reach and
retention. Don't build a full forum/community (moderation sink), a native mobile app (the
PWA covers it), or deeper gamification (near the useful ceiling) without a specific reason.

> Already closed by Session 94 — do NOT re-propose these: global search scope (#10, now
> covers lessons/tracks/projects/glossary/tools), route loading states (#13), lesson-
> recommendation consolidation (#29), and `/api/geo-audit` auth + rate limit (#21).

### Tier 1 — Growth / reach (highest leverage)
- **Review and release the blog** in its own PR. The five researched articles and hub are on the Phase 1 branch.
- **Google Search Console** — check property verification and sitemap submission for `academy.suryalokesh.com`. The public verification file is live. See section 3.
- **In-body interlinking (#22)** — owner's own task; compounds crawl depth + dwell time.

### Tier 2 — Optional subscriptions and sharing
- **Guest weekly digest** is implemented locally with its own subscriber table, confirmation flow, template and signed unsubscribe links. Reading stays open. See Session 101 above.
- **Shareable public profile** is implemented locally within the scope approved in Session 100. The research below is historical context. Verified certificates and passed assessments are excluded from this release.
  - **Decisive design finding (local swarm-sim rehearsal, 2026-12-14; artifacts under the
    gitignored `swarm-sim/`, not committed).** A persona simulation of the 7 learner types
    reacting to blog + public profiles found the whole outcome hinges on **one lever: the
    profile default.** Ship profiles **opt-in / private by default, one-tap (not auto-prompt)
    sharing, showing real completed projects + passed quizzes** (not a bare badge) →
    strong adoption, and the privacy-wary segment converts to advocates. Ship them
    **public-by-default** → a privacy backlash that drags the launch down and (if not
    reversed fast) becomes the worst outcome. The blog lands well in essentially every path;
    only the *profiles* half is sensitive to this choice. Forecast across 3 runs + 2 cited
    cases: strong adoption ~54% / blog-wins-profiles-quiet ~36% / modest 5% / backlash 5%.
- **Monetization stance decision** — donations / "buy me a coffee", or stay purely free.
  Do NOT build a paywall; it contradicts the brand. Owner call (`IMPROVEMENT_PLAN.md #20`).

### Tier 3 — Engagement / retention
- **Opt-in XP leaderboard** — cheap, drives return visits. (`DailyChallenge` already
  exists in `src/components/gamification/` — don't rebuild it.)
- **Personalized "resume + recommended next"** on the homepage for returning learners —
  the data already exists (`profile-stats.ts`, `spaced-review.ts`).
- **Per-lesson comments/reactions** — only if wanted; it's a moderation burden. A forum is
  explicitly out.

### Tier 4 — UX / technical polish
- **PWA "install app" prompt** — the service worker already ships; an install affordance
  is nearly free and gives a home-screen icon.

### Content
`docs/BACKLOG.md` lists ~60 proposed topics (zero-click search, programmatic SEO, SMS,
ABM, CTV ads…). Every new lesson ships with its projects + a concept scenario in the same
commit (Rule 38) and must clear the Rule 11 real-research bar.

Blog release and custom-domain deployment remain separate operations.
