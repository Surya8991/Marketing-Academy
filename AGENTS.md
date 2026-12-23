<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

# Marketing Academy, Agent Rules

These are the live rules. Follow all of them: most come from a real build failure or bug.
The story, examples and history behind any rule are in `docs/AGENT_RULES_FULL.md` under the same rule number.

## MDX lessons and Next.js basics
### Rule 1: No unescaped double quotes in lessonMeta
Inside a double-quoted `lessonMeta` string, use single quotes or `\"`. A bare `"` ends the string and breaks the build with `SyntaxError: Unexpected token`.
### Rule 2: Export lessonMeta, never YAML frontmatter
`level` must be exactly `"Beginner"`, `"Intermediate"` or `"Advanced"`.
```mdx
export const lessonMeta = { title: "Lesson Title", level: "Beginner", summary: "One sentence." };
```
### Rule 3: Do not import global MDX components
`Callout` (`type`: info, warning, success, tip, example), `Mermaid` (`chart`) and `ResourceList` (`resources`) work in every MDX file without imports, as does everything else in the root `mdx-components.tsx`. `ResourceList` items take `title`, `url`, `type` (article, video, course, docs, tool), `free`, and optional `lang` and `note`.
### Rule 4: Await params
In Next.js 16 `params` is a Promise. Type it `Promise<{...}>` and write `const { category, lesson } = await params;`.
### Rule 5: No Tailwind dark: classes
They do nothing here. Use CSS variables: `--background`, `--foreground`, `--muted`, `--muted-foreground`, `--border`, `--accent`, `--accent-foreground`, `--card`.
### Rule 6: @/ maps to ./src only
`mdx-components.tsx` sits at the project root and Next.js loads it automatically. Never import it.
### Rule 7: Definite assignment, not JSX !
Declare `let LessonContent!: React.ComponentType;`, assign it inside the `try`, then render `<LessonContent />`. `<LessonContent! />` is a syntax error.
### Rule 8: Mermaid is client-side only
Use `"use client"` and import `mermaid` dynamically inside `useEffect`, never at module level.
### Rule 9: lucide-react has no Youtube or Github icon
Use `Play` and `ExternalLink` instead.
### Rule 10: MDX plugins are strings or tuples
In `next.config.ts` write `remarkPlugins: [["remark-gfm", {}]]`. Passing the function breaks `@next/mdx`.
### Rule 11: Every lesson needs real research
Before writing, run 2 to 3 web searches (at least one with a recent year), fetch the best source, and cite real stats and dates in the body. When auditing source coverage, count rendered Markdown links and `InAction` sources only. Exclude code examples and the trailing `ResourceList`, and check claim support separately.
### Rule 12: Lesson file location
`src/content/[category-slug]/[lesson-slug].mdx`. Category slugs come from `CATEGORIES` in `src/lib/curriculum.ts`.
### Rule 13: Use PracticeCheck for inline questions
`PracticeCheck` is ungraded. The legacy MDX name `Quiz` also resolves to ungraded practice. Only the lesson page mounts the graded quiz (Rule 96).
### Rule 14: ResourceList lang values
`lang` is `"en"`, `"hi"`, `"ta"` or `"te"`. It renders a language badge.
### Rule 15: One ResourceList per lesson, ending with three multilingual entries
Every object needs a trailing comma, including the last. Link to the channel's search, never its homepage. Build queries with `URLSearchParams`.
Hindi searches the lesson title, minus parentheticals and anything after `:`. Tamil and Telugu search the category title.
```mdx
{ title: "WsCube Tech, [Lesson Topic] (Hindi)", url: "https://www.youtube.com/@WsCubeTech/search?query=[Lesson+Topic]", type: "video", lang: "hi", free: true, note: "Top Hindi digital marketing channel" },
{ title: "Mr Digital Marketing Tamil, [Category Title]", url: "https://www.youtube.com/channel/UCQpgJad_YaHAW_CVFTBNyiw/search?query=[Category+Title]", type: "video", lang: "ta", free: true, note: "Tamil digital marketing tutorials" },
{ title: "ODMT Telugu, [Category Title]", url: "https://www.youtube.com/@ODMTtelugu/search?query=[Category+Title]", type: "video", lang: "te", free: true, note: "Telugu digital marketing training" },
```
Curated picks live in `src/lib/lesson-resources.ts`, keyed `category/slug`. Its `hi`, `ta` and `te` lists must never repeat a URL from that lesson's `en` list. Channel searches show only for languages without direct picks and do not count as videos.
### Rule 16: Lesson tone and length
Write like a smart friend: at most 2 sentences per paragraph, 3 to 6 bullets per list, one idea per section, jargon defined on first use, and a closing line that leads on. Aim for 800 to 1200 words, or 1300 to 2000 when the depth is real. Do not pad or trim to hit a number. Under about 700 words with no depth is a stub; past 2000 must not repeat itself.
### Rule 17: No "use client" with generateStaticParams
They cannot share a file. Keep `generateStaticParams` and `generateMetadata` in the server `page.tsx`, and put interactivity in a separate client component.
### Rule 18: Shared storage logic lives in src/lib
When two components use the same localStorage key, export the key and its read/write functions from one `src/lib/` module.
### Rule 19: rgba overlays for badge backgrounds
Use `rgba(...)` backgrounds and borders with CSS-variable text. Tailwind classes such as `bg-green-100` break dark mode.
### Rule 20: No event handlers in server components
A page that exports `metadata` cannot use `onClick` or `onMouseEnter`. Do hover styles with CSS via `<style dangerouslySetInnerHTML={{ __html: css }} />`.
### Rule 21: Interview answers use a literal \n\n
In `src/lib/interview-questions.ts`, separate paragraphs in `a:` with the 4-character escape `\n\n`, never real newlines. For bulk splitting use a Python script that joins with `r'\n\n'`, not an LLM edit.

## Progress, docs and quiz gates
### Rule 22: XP award pattern
Import from `src/lib/engagement.ts`; never hardcode the `ma_engagement` key. Call `checkAchievements()` outside `addXP()`. Event names live only in `src/lib/events.ts`; listeners subscribe, they do not poll.
```ts
const state = addXP("complete", lessonId);
const unlocked = checkAchievements(state);
window.dispatchEvent(new CustomEvent(ENGAGEMENT_EVENT, { detail: { state, unlocked } }));
```
XP: complete 30, quiz 20, bookmark 5, project 40, bigProject 100. Completion dedupes permanently, the rest per 24 hours. The top level has `nextAt: Infinity`, so guard before drawing a progress bar.
### Rule 23: Run the pre-push checklist and update docs
Before any push, work through `PRE_PUSH_CHECKLIST.md`: `tsc`, `eslint`, `npm test`, `npm run build` in that order, then the `npm ci` lock check. Regenerate the lock with `npx npm@10 install`, since CI uses npm 10.
Update what the change affects in `docs/PROJECT_LOG.md` (session row, counts, file inventory), `README.md` (features, routes, key files, counts) and `AGENTS.md` (new gotchas). Name the updated docs in the commit message, or say why none changed.
Bare mentions of `PROJECT_LOG.md`, `PROJECTS_PLAN.md`, `PROJECTS_AUTHORING_GUIDE.md`, `IMPROVEMENT_PLAN.md` and `BACKLOG.md` mean the files in `docs/`. Keep `AGENTS.md`, `CLAUDE.md`, `README.md` and `mdx-components.tsx` at the root.
### Rule 24: Track quiz gate is a full page
"Mark all complete" goes through `/tracks/[slug]/quiz` (`src/components/TrackQuizPageClient.tsx`, 80% to pass). Checkboxes in `src/components/TrackLessonList.tsx` use the Rule 36 gate and link to `/learn/{category}/{slug}#quiz-section` when locked. Do not create `TrackQuizGate.tsx`.
### Rule 25: Lesson quiz gate scrolls, no modal
`MarkComplete.tsx` stays locked until `Quiz.tsx` dispatches `QUIZ_PASSED_EVENT` (4 of 5 correct). A pass only unlocks the button; the learner still clicks it. Do not create `LessonQuizGate.tsx` or add a `hasQuiz` prop.
Keep retake available on every finished screen, never clear the pass flag on retry, and show the full answer review after both a pass and a fail but never mid-quiz. Every canonical lesson needs a `QUIZZES` entry in `src/lib/quizzes.ts`.
### Rule 26: SYNC_SECRET
Resolved: `/api/sync-proxy` and its shared secret were replaced by `/api/sync` with per-user sessions (Rule 77). Do not bring them back.
### Rule 27: Share image counts come from the curriculum
In `src/app/opengraph-image.tsx` use `uniqueLessonCount()` and `CATEGORIES.length`, and a local SVG icon. Keep `opengraph-image` and `/api/og` on the Node.js runtime. Each text `div` in an `ImageResponse` must hold one string, or prerender fails.

## Diagrams and cross-listed lessons
### Rule 28: Never strip style in the Mermaid sanitizer
In `src/components/Mermaid.tsx` keep `ADD_TAGS: ["foreignObject", "style"]` and forbid only `script` and event-handler attributes. Without `<style>`, nodes render as black boxes.
### Rule 29: Mermaid theme follows data-theme
Light is the default. `ThemeToggle` and `Mermaid` observe `data-theme` on `<html>`. Only a saved legacy `system` preference reads the OS setting, at startup.
### Rule 30: Mermaid labels use \n in MDX
Write `A[Line one\nLine two]`. `insertLabelBreaks()` in `Mermaid.tsx` turns the newline into a space. Do not remove it or switch to `<br/>`: DOMPurify strips it and words glue together.
### Rule 31: Cross-listed lessons use sourceCategory
A `LessonRef` with `sourceCategory` points to `src/content/{sourceCategory}/{slug}.mdx`. Use `sourceCategory ?? category` for the import, quiz key, canonical URL, JSON-LD and social metadata, and storage keys. Only the visible breadcrumb uses the current category.
Do not duplicate the MDX, quiz or project entries. The sitemap emits only the canonical URL.
### Rule 32: Track synthesis quizzes
Optional cross-lesson questions live in `TRACK_QUIZZES` in `src/lib/quizzes.ts`, keyed by track slug, and join the 80% pool. Add them only where they test combining lessons.
### Rule 33: No leaked planning text
Line 1 of a lesson must be blank or `export const lessonMeta = {`. Search `src/content` for lines starting "Now I have", "Let me write" or "Here's the" after agent-written batches.
### Rule 34: Audit existing lessons before a new track
A track in `src/lib/tracks.ts` is a list of existing lessons. Search titles in all plausible categories first, and write a new lesson only for a topic with zero matches.
### Rule 35: De-identify private source documents
Before turning a private document into a public lesson, get the user's explicit yes. Remove names, employers, targets and internal data, make examples generic, and keep the third-party citations.
### Rule 36: Check the quiz pass before completing a lesson
Any component that marks a lesson complete must first compute `const locked = !getQuizPassed(category, slug) && !done;` using the canonical category. `tests/integrity-regression.test.ts` limits the call sites.
Keep these protections: certificates need 100% and a passed track quiz, a track pass also needs 50% on each lesson's own questions (`PER_LESSON_MIN`), and completion XP dedupes via `completedXpIds`. `markProjectComplete()` is ungated on purpose.

## Projects and shared data
### Rule 37: Read docs/PROJECTS_PLAN.md before touching projects
Projects are per-category modules loaded by dynamic import, never one file. `src/lib/projects-index.ts` is generated by `scripts/build-projects-index.mjs`; never hand-edit it. Every project needs a complete free-tool path. Case companies need a confirmed, cited exit (Glossier, Away, CRED, Zerodha and Zoho are barred).
### Rule 38: New lessons ship complete
The same commit must include at least one project (or a justified `no-project` mark) and one `InAction` concept scenario.
### Rule 39: Known lesson backlog
Read `docs/PROJECTS_PLAN.md` section 12 before lesson cleanup. Its two recorded false positives are not bugs; one is the `\n` Mermaid label pattern (Rule 30).
### Rule 40: Shuffling options must recompute correct
`correct` is an index into `options[]`. Use Fisher-Yates, only after mount in `useEffect`. Question order may change only on retry. Never write "all/none of the above" options. Check with `tests/quiz-shuffle.test.ts`.
```ts
const paired = fisherYates(q.options.map((text, i) => ({ text, wasCorrect: i === q.correct })));
return { ...q, options: paired.map(p => p.text), correct: paired.findIndex(p => p.wasCorrect) };
```
### Rule 41: No large data modules in client files
Never import `curriculum.ts`, `quizzes.ts` or `lesson-resources.ts` data into a `"use client"` file. Pass props from a server component, use `import type`, or export a slim index.
### Rule 42: All localStorage access goes through src/lib
Guard every access with try/catch; a throw in the layout crashes every page. On a parse failure, save the raw value under a `__corrupt_<ts>` key before writing defaults.
### Rule 43: IDs use sourceCategory ?? category
Applies to achievements, skill map, category progress and any other lesson ID. `flatLessons()` has 655 entries but only 642 are unique; show and compare against the deduped count.
### Rule 44: API routes need auth and a shared-store rate limit
In-memory `Map` limiters do nothing on Vercel. Store limits in the database and fail closed on storage errors. `tests/api-auth-coverage.test.ts` checks auth; do not exempt a route just to pass it.
Sign-in links are limited before Auth.js runs, in `src/app/api/auth/[...nextauth]/route.ts` via `allowSignInMail()` (`src/server/mail-limit.ts`, table `rateLimits`): one per address per minute plus a shared daily cap. `/api/geo-audit` has its own account limit in `src/server/geo-audit-access.ts` (10 per minute, migration `0003_geo_audit_limits`).
The `/api/sync-proxy` part is resolved: `/api/sync` replaced it.
### Rule 45: Archetype and ProjectMode are separate
In `src/lib/projects/types.ts`, `archetype` is the shape of the project and `mode` is how it is practiced and graded. Set both. For a lesson with no honest exercise use an explicit empty array: `"lesson-slug": []`.
### Rule 46: conceptsCovered comes from steps
Write `steps[]` first, then list the deduped `step.concept` values (shortening is fine). Without steps, use real MDX heading text. Never write sentences.
### Rule 47: The markComplete test matches plain text
`tests/integrity-regression.test.ts` flags `markComplete(` even inside comments. Describe the function in prose instead.
### Rule 48: Every project field must reach the page
A type field with no renderer is silently lost. `TeardownItemCard.tsx` renders `specimen`, `answerKey` (hidden until revealed) and `distractors`. When adding a data shape, open a project page and confirm each field appears. 
## UI, dev server and authoring workflow
### Rule 49: Tailwind font keys must self-reference
In `globals.css` `@theme inline`, write `--font-data: var(--font-data)`, and give the next/font `variable` option in `layout.tsx` the identical name. A different name resolves to nothing without an error.
### Rule 50: Restart fully after CSS variable or font changes
If styles look stale in dev: stop the server, delete `.next`, restart, and open a new tab. A reload is not enough.
### Rule 51: New lesson-page sections start collapsed
Follow `ProjectList.tsx`: a one-line summary button, with the section `id` on the outer wrapper. Do not add another "next lesson" link; `MarkComplete` and the bottom `<nav>` already have one.
Superseded in part: the quiz is now a native `<details>` that starts open (Rule 52).
### Rule 52: Open the container before scrolling to it
`scrollIntoView` does nothing inside a closed `<details>`. Set `open = true` on the container first, as `MarkComplete.tsx` does with `#quiz-accordion`.
### Rule 53: relatedConcepts drives related lessons
`RelatedLessons.tsx` resolves `lessonMeta.relatedConcepts` slugs in the canonical category first, then others, and drops the current lesson, its neighbors and duplicates. Keep authored links in the prose, and do not add a second suggestion row.
### Rule 54: InAction scenarios go directly in MDX
Place `<InAction concept companyName where why what benefit timeframe date source />` after the heading it illustrates. `source` is required and the outcome must be dated and quantified. Do not build a rehype plugin for this. `companyId` is optional, and its company need not be on the `case-companies.ts` roster.
### Rule 55: toolName must exist in TOOLS
Search `src/lib/tools-directory.ts` for the exact `name` before using it. Add a real tool there first; never invent a description as a name.
### Rule 56: Keep authoring batches small
Follow `docs/PROJECTS_AUTHORING_GUIDE.md`. Give each agent about 2 lessons, an inlined reference pack and a research budget, and run `tsc` once at merge. Use `scripts/get-track-batch-info.mjs`, `scripts/merge-projects-batch.mjs` and `scripts/audit-projects.mjs`.
### Rule 57: tests/projects-data.test.ts is the project data gate
`tsc` cannot check these strings. Put new invariants in that test, only objective ones, never style heuristics. Scripts should import the module; if one must parse text, slice from one key to the next, because `"slug": [],` breaks closing-bracket patterns.
### Rule 58: Quote every lesson key in projects files
Write `"aeo": [`, not `aeo: [`. The scripts miss unquoted keys. Check with `grep -nE '^\s{2}[a-z][a-z0-9-]*:\s*\[' src/lib/projects/*.ts`, and check the file itself when a script's count looks odd.
### Rule 59: Suspect the service worker for stale-tab bugs
If a reported bug does not appear in a fresh tab, check `navigator.serviceWorker.getRegistrations()` and `caches.keys()` in the reporting tab before changing code. Unregister and clear the cache, or open a new tab.
### Rule 60: Project pages are static, and projects open in a new tab
`src/app/projects/[category]/[slug]/page.tsx` is build-time SSG: `dynamicParams = false`, no `revalidate`, and `generateStaticParams` returns all 807 params from `projectCatalog`. Do not flip back to ISR to save Deployment Storage without first checking live ISR Reads usage; that trade put ISR Reads at 96% of the cap in December 2026.
Every link to a project goes to `/projects/{category}/{id}` with `target="_blank" rel="noopener noreferrer"`. No drawer, modal or inline expand. `ProjectCard` uses `variant="full"` only on that page.
Lesson links from listing pages and from other lessons also open a new tab. Primary navigation and category-only links stay in the same tab.
### Rule 61: Mermaid viewBox sizing
In `tightenViewBox`, try `g.root`, then direct child `<g>` elements of the `<svg>`, and only then any `<g>` (those in `<defs>` are tiny). Keep the `useEffect` that re-measures the live DOM, inline and fullscreen, because `getBBox()` can return 0 offscreen.
### Rule 62: SVG text does not wrap
For long or dynamic labels, use an HTML `<div>` inside `<foreignObject>` with explicit `x`, `y`, `width` and `height`, centered with flexbox, with `word-break: break-word`.
### Rule 63: Optional "Learn vs Do" project fields
`skills`, `prerequisites`, `terminology`, `keyQuestion`, `whatToLookFor`, `decision`, `professionalRecommendation`, `commonMistakes` and `keyTakeaway` are optional. Fill them only with lesson-grounded content, using `core-web-vitals-field-vs-lab-audit` in `src/lib/projects/seo.ts` as the template. `decision` hides the answer until the learner picks one.
### Rule 64: Project page section order
Header, before you start (including `ToolStack`), the process, what to look for, decision, professional recommendation, common mistakes, final deliverable (`deliverable` and `sampleOutput`), success criteria, key takeaway. Do not move tools to the bottom.
### Rule 65: Project page styling
In `ProjectCard.tsx`, sections use a hairline top border and a sentence-case mono eyebrow, not boxes. Only `DecisionBox`, `ProjectStep`, `TeardownItemCard` and `SimulationRunner` are boxed. Only professional recommendation and key takeaway are italic pull-quotes. See `docs/DESIGN_GUIDE.md` section 3.
### Rule 66: Service worker registers in production only
The script in `layout.tsx` registers `public/sw.js` only when `NODE_ENV` is `production` and unregisters it everywhere else. Keep both halves.
### Rule 67: Terminal simulation options use "end"
Set `nextStageId: "end"`, never `""`. Only `npm test` catches this (`tests/projects-data.test.ts`).
### Rule 68: Do not put a mode value in archetype
Valid archetypes: teardown, rebuild, audit, head-to-head, forecast, simulation, reverse-engineer, build-the-asset, ai-critique. `calibration` and `build` are modes. After each merge run `tsc`, lint, test and build in order; the audit script does not check this.
### Rule 69: The mode's array must have entries
`steps`, `stages` or `teardownItems` must hold real entries for the declared `mode`. An empty array passes `tsc` and the audit script; `npm test` fails it.
### Rule 70: paidUpgradeNote belongs on ToolStack
It is a sibling of `free` and `paid`, never a field inside a tool entry.
### Rule 71: lessonAnchor uses rendered heading IDs
Get IDs from `scripts/lesson-headings.mjs`, not a regex ("How It Works / The Playbook" becomes `how-it-works--the-playbook`). Recheck project references after renaming a heading.
### Rule 72: Keep images.unoptimized true
Set in `next.config.ts` because Vercel caps image transformations at 5,000 a month. Check dashboard usage before turning optimization back on.
### Rule 73: Background agents can stall silently
If a batch runs far past its peers, check file times and `grep -c "<InAction"` in its lessons. If the MDX edits landed, relaunch for the missing data file only and tell the agent not to touch the MDX.
### Rule 74: Take counts from the data, not from docs
Before writing a count in any `.md`, print it: `node --import tsx -e "import { TOOLS } from './src/lib/tools-directory.ts'; console.log(TOOLS.length);"`. Then search the file for the old number, since copies drift separately.
### Rule 75: Anchor wide menus to a wide container
A panel wider than about 400px must be positioned against the header, not its trigger, with a width like `min(1040px, calc(100vw - 2rem))`. Check in a browser that no edge is clipped.
### Rule 76: Category batch script overcounts cross-listed lessons
`scripts/get-category-batch-info.mjs` ignores `sourceCategory`. Compare its "remaining" list with `grep -n sourceCategory src/lib/curriculum.ts` and the source category's projects file. Never author a second set for a cross-listed lesson.

## Accounts, email and security
### Rule 77: Dispatch PROGRESS_CHANGED_EVENT after every progress write
Auto-sync in `src/lib/sync-client.ts` depends on it: `window.dispatchEvent(new CustomEvent(PROGRESS_CHANGED_EVENT))`. A missing dispatch fails silently. Check with `tests/progress-changed-event.test.ts`.
Register any new synced key in `src/lib/progress-snapshot.ts` (`EXPORT_KEYS` or `ALLOWED_KEY_PREFIXES`), which sync, export, import and reset share.
Admin status is `users.role` plus the `ADMIN_EMAILS` failsafe. Use only `isAdminUser()` and `requireAdmin()` from `src/auth.ts`.
### Rule 78: Accounts and sync invariants
(1) `ma_sync_local_updated_at` stores `{ userId, at }`. If it is missing or belongs to another user, a server row wins; with no server row, do nothing. Never use a bare timestamp: it leaks data between users on a shared browser. (2) Both `db` in `src/server/db/client.ts` and the `DrizzleAdapter` in `src/auth.ts` stay behind `lazyProxy`, so the app runs with no env vars.
(3) Read the session cookie through `src/lib/session-cookie.ts`, which checks both names. Never guess from `NODE_ENV`. (4) The `session()` callback returns an explicit allow-list and never carries `role` or `sessionToken`. Check `session.user.isAdmin` or `isSuperAdmin`. `/api/account/delete` checks `isAdmin` and `isSuspended`. (5) Import quiz key prefixes from `src/lib/quiz-keys.ts`, not `quizzes.ts`, in anything the client can reach.
(6) Without auth configured (`authConfigured()`), `SyncProvider` supplies a guest `SessionContext` and makes no session request. Gate the sign-in UI with `emailAuthConfigured()`. (7) `restoreAllKeys()` never deletes keys, so a second user on a shared browser may see leftovers. Changing this needs a product decision.
### Rule 79: Page metadata
Never set `alternates.canonical` in the root layout; every page inherits it. Each indexable route sets its own.
Never write `| Marketing Academy` in a page's document `title`; the template adds it. Keep the full brand in `openGraph.title` and `twitter.title`. Use `title: { absolute: "..." }` to bypass the template.
### Rule 80: Superadmin is env-only
`SUPERADMIN_EMAILS` is read fresh by `isSuperAdminEmail()`. Never store the tier in the database. A superadmin is always also `isAdmin` on the session, which never carries `role` (Rule 78).
`/api/admin/users/[id]` must refuse changes to a superadmin or to yourself. Every admin mutation calls `logAdminAction()` (`src/lib/admin-audit.ts`), and the log is append-only.
Suspension is checked in the `signIn` callback, on the session (`isSuspended`) and in `requireUser()`. A route that calls `auth()` directly must check `isSuspended` itself. Add any new `require*` helper to `AUTH_MARKERS` in `tests/api-auth-coverage.test.ts`.
### Rule 81: Engagement emails
Preferences are columns on `users`, not localStorage. Streak and resume emails trigger on exact day equality with `daysAgoKey(n)` (`src/lib/cron-dates.ts`), never a range. Dates are UTC on the server and local in the browser; that gap is accepted.
GitHub Actions (`.github/workflows/engagement-emails.yml`) calls the cron routes on `https://academy.suryalokesh.com`. Never add Vercel Cron or a `crons` key. `CRON_SECRET` must have the same value in Vercel and in GitHub secrets; `isCronAuthorized()` rejects everything without it.
Each account email claims a row with `claimSend()` (`src/server/email-sends.ts`, table `emailSends`) before sending, so a re-run never mails twice, and passes `unsubscribeUrl` to `sendMail`. `/api/email/unsubscribe` is public and checks an HMAC token. `GET` only shows a confirm page and `POST` applies the change, because mail scanners open links.
### Rule 82: Status text colors use variables
Use `var(--success)`, `var(--warning)` and `var(--danger)` for text, never a hex or Tailwind palette class. Backgrounds follow Rule 19. Canvas drawing may use literal colors.

## SEO, content data and releases
### Rule 83: SEO plumbing
Import `SITE_URL` from `src/lib/site.ts`; never hard-code the domain. Use its `fitTitle()`, `clip()` and `shareImage()`, the last on any page that sets its own `openGraph`. After committing lesson edits, run `node scripts/lesson-dates.mjs` and commit the output. Never hard-code a lesson date.
MDX `# Title` renders nothing, because the page header owns the only H1. Do not hide an H1 with CSS instead. `## Frequently Asked Questions` is parsed by `src/lib/faq.ts`: use `###` questions and plain-text answers that restate only what the lesson says.
`ProjectList.tsx` keeps its cards in the HTML with `hidden={!open}`, never `{open && ...}`. Glossary `lessons` IDs must exist, and `example` text uses illustrative arithmetic only. Check with `tests/seo-data.test.ts`.
### Rule 84: SecurityFatalError means upgrade Next
Move `next` and `eslint-config-next` together to a version outside the advisory range, regenerate the lock with npm 10, then confirm with `npm audit` and a fresh build. Do not retry past it, silence it, or run the upgrade command printed in the build output.
### Rule 85: Join resources and search by category plus slug
Two lessons share one slug, so a slug-only join shows wrong data. Resolve `sourceCategory`. Run `tests/lesson-resources.test.ts` and `tests/search.test.ts`.
### Rule 86: Track capstones
Only a final milestone with `capstone: true` in `src/lib/track-projects.ts` earns 100 XP, via `projectXPAction`; all other projects earn 40. Each step names its `lessonSlug` and rendered `lessonAnchor`. Keep track projects out of the generated lesson index. Join them on the server in `project-catalog.ts` and send the client only preview fields.
### Rule 87: Blog articles are not lessons
Exclude `src/content/blog/` from lesson scans, counts, quizzes and XP. `postMeta` must be strict JSON, and client code imports only types from `src/lib/blog.ts`. Future-dated posts need a rebuild on or after their UTC date. Check with `tests/blog.test.ts`.
### Rule 88: Shared profiles stay revocable
Public reads use only the published selection in `sharedProfiles` and need an unsuspended owner. Check the session inside the mutation, and never treat sync as consent. Keep the profile editor and `/u/` out of the service worker cache. Synced projects are self-reported and cannot prove a certificate. Check with `tests/sharing.test.ts` and a signed-out browser.
### Rule 89: Weekly mail consent
Guest subscriptions and account emails have separate consent. Guests confirm with a single-use token on a form submit, and only a signed guest unsubscribe deletes a guest row. Claim each issue before sending, and keep the job behind the cron secret and feature flag.
Never log addresses or links. Put the unsubscribe URL in the plain text too. Validate each synced record so one bad row cannot stop the job. Run `tests/email-layout.test.ts` and `tests/guest-digest.test.ts`.
### Rule 90: Regenerate route types after switching branches
Run `npx next typegen` before `tsc` when routes differ between branches. Keep the verification file from PR #43 in `public/`.
### Rule 91: Structured data and share images
Use `categoryCourse` in the category page and in the lesson's `Article.isPartOf`; a nested course needs a description. Keep the `/api/og$` and `/api/og?` exceptions in `robots.ts`.
### Rule 92: Public assets and sitemap
Cache-first applies only to hashed Next static assets. Change `BRAND_ICON` in `src/lib/site.ts` when the logo changes (`tests/brand-cache.test.ts`). Add new public indexable routes to `src/app/sitemap/directory.ts`, which feeds both sitemaps (`tests/seo-data.test.ts`).
### Rule 93: LessonFlow data
In a steps block use `heading` for text, `loopTo` as a one-based number of an earlier step, and one symbol per step if `symbols` is set. Run `node --import tsx --test tests/lesson-flow.test.ts` and a build.
### Rule 94: VerticalFlow loops
In a closed loop, declare the starting step first with a nonnumeric ID, and keep parallel answers as separate edges. Run `node --import tsx --test tests/vertical-flow.test.ts`.
### Rule 95: Diagram icons come from the registry
Use `MindMap` for grouped concepts and `LessonSequence` for exchanges. Icons must exist in `src/components/diagrams/diagram-icons.ts`. See `docs/LESSON_SVG_PLAN.md` and run `node --import tsx --test tests/lesson-diagrams.test.ts`.
### Rule 96: Only the lesson route owns the graded quiz
In MDX use `<PracticeCheck questions={[...]} />` with no category or slug. Never add `<Quiz>` or `id="quiz-section"`, and keep practice away from quiz storage, review, XP and completion. Run `node --import tsx --test tests/lesson-reader.test.ts`.
### Rule 97: Crawlable hubs and distinct titles
A hub that filters on the client must still render every link in server HTML, as `src/app/projects/page.tsx` does (`tests/seo-data.test.ts`). Give near-synonym lessons distinct titles and cross-link them. Mark thin pages such as `/tracks/[slug]/quiz` `noindex, follow` and leave them out of the sitemap.
### Rule 98: Keep lesson titles in sync
The page shows `lessonMeta.title`. When renaming, update the export, any H1, curriculum, tracks and project labels. Then run `node --import tsx --test tests/seo-data.test.ts tests/projects-data.test.ts`, and refresh lesson dates after committing. If a section moves, check that the new anchor still teaches the task that links to it.

## Fact-checking
### Rule 99: Verify claims against the fetched source
A claim is verified only after you fetch the page in the same run and quote the matching passage. Snippets, memory and stat roundups do not count.
Fix every copy of a figure: the lesson, `quizzes.ts`, `curriculum.ts`, `ResourceList` notes and `src/lib/projects/<category>.ts`. Change quiz text only, never option order or `correct`. Parallel agents edit only their own lessons; apply shared-file edits centrally.
Put search-result wording in `src/lib/lesson-seo.ts`, not `lessonMeta`. Reports live in `docs/fact-check/`.
### Rule 100: Preserve population, unit and date
Follow `.agents/skills/lesson-fact-check/SKILL.md`. Check who was counted, what was measured, the period, the denominator and the comparison group. An unreachable source does not make a claim false. Label hypothetical numbers and assumed rates.
Check callouts, diagrams, FAQs, narration, quiz explanations and sample answers for the same error. Revenue forecasts use paid orders per eligible visitor, minus the control rate for added revenue, never clicks or signups.
Keep the `<ResourceList` tag, at least one visible supporting source, and 3 or 4 distinct FAQs. Write FAQs last. `VerticalFlow` data must be strict JSON with no trailing commas; test it before narration. Save the evidence report before ticking a lesson. Include all six status counts, even zeros, and comma-separated evidence IDs and original line numbers. A lone dash is only for a U row with no source. Run `node --import tsx --test tests/fact-check.test.ts`; it cannot judge support, so read the passage.
### Rule 101: Keep evidence reviews traceable
When revisiting a U row, keep the original report and use the row's ordinal among all U rows in it. Record lesson, claim label, verdict, search, passage, decision and correction separately, using the verdicts in `docs/fact-check/rechecks/README.md`. A different survey year or sample is not a contradiction. Look for the old conclusion in projects, quizzes, glossary and catalog. Anchors must come from `scripts/lesson-headings.mjs`.
After changing any recorded lesson, even its resources, verify the player, script and source hash (`tests/lesson-audio.test.ts`).

## Platform and server
### Rule 102: Security headers live only in next.config.ts
This includes the CSP. Never add a `headers` block to `vercel.json`: on Vercel it overrides `next.config.ts`, which is why GA4 needed two CSP fixes (PRs #49 and #50).
### Rule 103: Never fire-and-forget mail
Vercel can freeze the function once the response is sent, so `void sendMail(...)` may never finish. Use `after(() => sendMail(...))` from `next/server`, or `await` it. `sendVerificationRequest` must throw when `sendMail` returns `false`.
### Rule 104: Sync pushes detect conflicts
A push carries the header `x-sync-base`, the server timestamp the tab last saw. `saveProgress()` (`src/server/progress-store.ts`) rejects a stale push with 409, and the client merges with `mergeOnConflict()` (`src/lib/sync-client.ts`). Do not go back to an unconditional overwrite.
### Rule 105: Fetch user-supplied URLs with fetchPublicText()
It lives in `src/server/public-fetch.ts` and validates the address inside the socket `lookup`, so the checked address is the one connected to. Do not replace it with a check followed by `fetch`.
### Rule 106: GA4 is the only analytics
PostHog was removed in December 2026. Send events with `trackEvent()` from `src/lib/ga.ts`; the tag is in `src/components/GoogleAnalytics.tsx`.
