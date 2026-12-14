# Page audit — important pages (2026-12-14)

Read-only browser audit of the key user-facing pages (home, lesson, /about, /learn,
/projects, mobile). The design is genuinely strong — intentional editorial type, good
light/dark, clean mobile (no overflow on home or lesson at 375px). This is a punch-list of
what's left to change/improve, for Codex to action. Prioritized; file hints where known.

> Context: the author byline + `Person` schema + `/about` "Surya Lokesh" pass is in the
> tree (uncommitted). Codex's Session 94 already closed global search (#10), loading
> states (#13), recommendation consolidation (#29), and geo-audit auth (#21).

## Local follow-up · Sessions 95–96

- **1–3** The projects introduction now works with the dynamic count. The catalog has 803 category projects across 18 modules and four track milestones, totaling 807 projects. The 21 disciplines count lesson categories. The guest page shell now supplies a signed-out context without mounting the Auth.js provider. The login route skips its server lookup when authentication is unavailable.
- **5, 7 and 10** The interview and cheat-sheet pages have separate purposes and canonical URLs. The Solo Founder capstone awards 100 XP. Project previews and an on-demand catalog reduce the initial page data. See [the project log](PROJECT_LOG.md) for verification.
- **9** All 655 generated lesson pages contain a nonempty summary paragraph immediately below the H1. This verifies placement and format. The [lesson audit](LESSON_AUDIT.md) covers the separate evidence review.
- **4, 6 and 8** The master index and blog are separate roadmap work. A LinkedIn URL needs a verified public profile.

Headless Chrome checked the local production build without configured authentication on `/projects`, `/login`, `/tools/geo-audit`, `/learn/email/amp-for-email`, `/profile` and `/settings`. All six pages started in light mode. The loopback server recorded no Auth.js or sync requests and no 5xx responses. The project count and unavailable sign-in messages were visible. Live account and paid API flows remain unverified.

## Original findings · P1

1. **Projects hub hero: subject-verb bug.** Reads "**807 hands-on projects makes you use
   it**" — plural subject, singular verb. The sentence was written for a singular subject
   ("A project makes you use it") and broke when the dynamic count was injected. Fix the
   copy so it agrees (e.g. "807 hands-on projects **make** you use it" or reword:
   "Reading tells you the answer. Doing — on a real dashboard, under a clock, with
   something at stake — is what makes it stick."). File: `src/app/projects/page.tsx` /
   `src/components/ProjectsClient.tsx` hero.
2. **Count drift (Rule 74).** Live site shows **807 projects**; `CODEX_HANDOVER.md` /
   `PROJECT_OVERVIEW.md` still say 803. The projects hub stat also shows "**18** categories
   covered" while the site has 21 disciplines (projects span 18 category modules — confirm
   that's intended, not a missed category). Re-derive every count from source and reconcile
   the docs.
3. **Auth.js client error on every page load.** Every page logs a 500 + `ClientFetchError`
   from `getSession` (`https://errors.authjs.dev/#autherror`). It's harmless locally (no
   `AUTH_SECRET`), but it fires a failed network request + console error on *every* page
   for *every* visitor whenever auth isn't fully configured — including a production
   deploy that hasn't set email/Google creds yet. Gate the client session fetch
   (SessionProvider / `useSession` in the layout/Nav/SyncProvider) behind
   `authConfigured()` so the app makes zero auth calls when auth is off. Verify in prod.

## Original findings · P2 — UX / SEO

4. **No flat master lesson index (#6e).** `/learn` previews 3 lessons per topic + "view
   all N" — good, but all 642 lessons still sit 3 clicks deep with no single crawlable
   A–Z/all-lessons index. Consider one (helps crawl depth + power users).
5. **IA de-duplication (#14).** `/interview-prep` vs `/interview-questions`; `/cheat-sheets`
   vs `/digital-marketing-cheat-sheet`. Pick a canonical for each pair + cross-link.
6. **Blog / articles hub (#6d).** Still the biggest organic/AEO lever; approved, not built.
   Own PR, 3–5 Rule-11-sourced posts. Lands fresh author/date signals on new content.
7. **`bigProject` XP tier (#16).** Defined in `engagement.ts`, awarded by nothing — wire it
   to capstone projects or drop it.

## P3 — Polish / nice-to-have

8. **Author `sameAs` has no LinkedIn.** `src/lib/author.ts` lists GitHub/X/portfolio only.
   Add a LinkedIn URL when available (flows into lesson `Person` schema + `/about`).
9. **AEO answer block.** Lessons have a "Quick Summary" ToC entry — make sure it renders as
   a short, extractable direct-answer block near the top (good for AI citation, #9's
   direct_answers signal). Confirm it's prose, not just a heading.
10. **Client-bundle trims (#12).** `CASE_COMPANIES`/`TOOLS`/`PROJECTS_INDEX` reaching client
    components as full imports — pass minimal props (Rule 41) for better CWV.

## Confirmed healthy (leave alone)
- Homepage hero, role-tracks, "worlds", and problems sections — strong, intentional design.
- Lesson header (new byline + ToC + meta line), `/about`, `/learn` index — all clean.
- Mobile home + lesson — scale correctly, no horizontal scroll.
- Global search scope now covers lessons/tracks/projects/glossary/tools (Codex #10).
