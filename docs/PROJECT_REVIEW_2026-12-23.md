# Marketing Academy: project review, 2026-12-23

This was a read-only review. Reviewed at `main` = `37a140b` (after the GA4 PRs #49 and #50).

**Status, same day:** findings 1 to 14 were fixed on branch `fix/review-findings`. Finding 13 is partly done: the new limiter, claim, sync and unsubscribe logic have tests, but account delete and the admin actions still have none because they call Auth.js directly. Finding 15 is not done (audio and reports stay in git). Finding 16 is not done (accepted risk). While fixing, one more problem turned up and was fixed: every scheduled engagement-email run was failing with HTTP 308 because the workflow called the old `vercel.app` host.

**What this repo does:** A free marketing course site built with Next.js. It has 647 lesson files, 807 practice projects, quizzes, tracks, a blog and a GEO audit tool. Progress lives in the browser; signed-in users (email magic link) get it synced to a Turso database, plus optional reminder and digest emails.

**Load assumed:** many anonymous readers and crawlers on static pages, and a small number of signed-in users (tens to low hundreds).

## Must fix

1. **Anyone can make the site send unlimited sign-in emails** (`src/auth.ts:55-66`, `src/lib/rate-limit.ts:2-6`)
   - **What this is:** The login form asks Auth.js to email a sign-in link from your Gmail account.
   - **Problem:** Nothing limits how often this runs or for which address. A small script can request links for thousands of addresses. Gmail has a daily sending cap, so real learners can no longer sign in, strangers get mail from your address, and Gmail may flag the account. The rate limiter's own comment names login as the high-value target, but it is not applied there.
   - **Fix:** In `sendVerificationRequest`, reserve an attempt in the database first (same pattern as `src/server/geo-audit-access.ts`): one mail per address per minute and a global daily cap. Throw when over the limit.
   - **If we skip it:** One person can shut down sign-in for a day and hurt your sender reputation.

2. **A failed sign-in email is shown as "Check your inbox"** (`src/auth.ts:61-64`, `src/lib/email/transport.ts:35-52`)
   - **What this is:** `sendMail()` returns `false` on failure and never throws.
   - **Problem:** `sendVerificationRequest` ignores that result. When SMTP is down or the Gmail cap is hit, the user is told a link was sent and waits for a mail that never comes.
   - **Fix:** `if (!(await sendMail(...))) throw new Error("mail_failed");`. Auth.js then returns an error and the button already has an error state.
   - **If we skip it:** Sign-in outages are invisible to you and confusing to users.

3. **No privacy policy or terms page** (`src/app/`, `src/components/GoogleAnalytics.tsx:23`)
   - **What this is:** The site stores email addresses and synced notes, sends marketing mail, and now runs GA4 with analytics cookies on by default outside the EEA, UK and Switzerland.
   - **Problem:** No page tells visitors what is collected or how to get it deleted. Google Analytics' terms require a privacy notice that discloses its use. This is not a code bug, but it is real exposure for a public site, and odd for a site that teaches cookie-consent law.
   - **Fix:** One static `/privacy` page, linked from the footer, the login form and the digest form.
   - **If we skip it:** Legal and platform-policy risk, and less trust at the moment you ask for an email.

## Should fix

4. **Unsubscribe happens when the link is merely opened** (`src/app/api/email/unsubscribe/route.ts:35-52`)
   - **What this is:** The unsubscribe link changes the database on a plain GET request.
   - **Problem:** Mail security scanners and link previewers open links automatically. A user on a corporate mailbox can be unsubscribed (or a guest row deleted) without clicking anything. Also, the account emails do not pass `unsubscribeUrl` to `sendMail` (`cron/weekly-digest/route.ts:38`), so the one-click header is missing on them.
   - **Fix:** GET shows a page with a confirm button; POST does the change. Pass `unsubscribeUrl` in the three account cron routes.
   - **If we skip it:** The list shrinks silently and nobody knows why.

5. **Welcome and "account deleted" emails can be dropped** (`src/auth.ts:133`, `src/app/api/account/delete/route.ts:32`, `src/app/api/admin/users/[id]/route.ts:90`)
   - **What this is:** These three sends use `void sendMail(...)`, so the code does not wait for them.
   - **Problem:** On Vercel a function can be frozen as soon as the response is sent. Work that was not awaited may never finish.
   - **Fix:** `await` it in the auth event. In the two routes use `after(() => sendMail(...))` from `next/server`.
   - **If we skip it:** Some users never get these mails, at random.

6. **Two open devices overwrite each other's progress** (`src/lib/sync-client.ts:147-155`, `src/app/api/sync/route.ts:57-61`)
   - **What this is:** Each push sends the whole snapshot and the server stores it without checking. Pulls happen only on page load or sign-in.
   - **Problem:** Laptop adds a bookmark and pushes. A phone tab open since morning then completes a lesson and pushes its older snapshot. The server now has no bookmark, and on its next load the laptop loses it too. Bookmarks, XP and streak are single values, so they are replaced whole.
   - **Fix:** The client sends the server timestamp it last saw. The server answers 409 if its row is newer. The client then runs `pullAndMerge` and retries. About 15 lines, no new table.
   - **If we skip it:** Occasional lost bookmarks and XP for multi-device users, very hard to reproduce.

7. **The "admins can't delete themselves" check does nothing** (`src/app/api/account/delete/route.ts:14-19`)
   - **What this is:** The route blocks self-delete when `user.role` is admin.
   - **Problem:** The session never carries `role` (`src/auth.ts:87-111` removes it), so the value is always empty. An admin promoted from the dashboard (`admin/users/[id]/route.ts:46`) can delete their own account. AGENTS.md Rule 78 parked this "until an admin UI exists"; it exists now. The route also lacks the suspended check that Rule 80 says it has.
   - **Fix:** Check `session.user.isAdmin` and `isSuspended`. Two lines.
   - **If we skip it:** A guard everyone believes in is not there.

8. **Account email jobs will break as users grow** (`src/app/api/cron/weekly-digest/route.ts:22-40`, `streak-reminder`, `resume-learning`)
   - **What this is:** One request loads every opted-in user with their full progress and sends mail one at a time. Nothing records who was already sent.
   - **Problem:** With enough users the loop passes the function time limit and dies midway. A re-run mails the first users twice and the rest never. Fine at today's size.
   - **Fix:** Reuse what the guest digest already does (`src/server/guest-digest.ts:49-62`): mark the row before sending, work in batches, return `more`.
   - **If we skip it:** It works until one day it quietly does not.

9. **The security header policy (CSP) is defined twice and the copies disagree** (`vercel.json`, `next.config.ts:67-102`)
   - **What this is:** A CSP is the list of sites the browser may load scripts from. Both files set one.
   - **Problem:** On the live site the `vercel.json` copy wins (checked the live header). GA4 needed two PRs because of this. PostHog hosts are allowed only in the copy that loses.
   - **Fix:** Delete the CSP and the repeated security headers from one of the two files.
   - **If we skip it:** The next third-party script will be blocked in production while working locally.

10. **PostHog leftovers and unused packages** (`src/app/layout.tsx:126-134`, `src/components/PostHogProvider.tsx`, `package.json`)
    - **What this is:** GA4 is now the analytics. PostHog is not active on the live site (no `posthog.init` in the live HTML).
    - **Problem:** The PostHog snippet, provider and setup page are dead code. `gray-matter`, `gsap`, `posthog-js` and `@mdx-js/react` have zero imports. `@types/dompurify` is not needed because DOMPurify ships its own types.
    - **Fix:** Remove the PostHog code and run `npm uninstall` for the five packages, then build.
    - **If we skip it:** More to install, audit and patch for nothing.

11. **AGENTS.md is 143 KB and loads into every AI session** (`AGENTS.md`, `CLAUDE.md`)
    - **What this is:** 101 rules in 1,116 lines, imported by `CLAUDE.md`.
    - **Problem:** Roughly 35,000 tokens are spent before any work starts, every session. Most of it is history ("Session 85 found..."), fixed bugs and superseded notes. The live rules are hard to find, and some are already wrong (Rule 80 on the delete route; `cron-auth.ts` and `streak-reminder` still describe Vercel Cron).
    - **Fix:** Keep each rule to one to three lines: the rule and how to check it. Move the stories to `docs/PROJECT_LOG.md`. Aim for under 300 lines.
    - **If we skip it:** Higher cost per session and agents that follow stale rules.

12. **The pre-push hook fails on local scratch files** (ESLint config)
    - **What this is:** `scratch/` is ignored by git but not by ESLint.
    - **Problem:** Every push this week needed the folder moved aside first.
    - **Fix:** Add `scratch/**` to the ESLint ignores. One line.
    - **If we skip it:** People learn to bypass the hook.

13. **No tests on the routes that change data** (`tests/`)
    - **What this is:** 301 tests, almost all about content data. The API check (`tests/api-auth-coverage.test.ts`) only searches route files for a function name.
    - **Problem:** Finding 7 passes every test. Sync, unsubscribe, account delete and admin actions have no test of their refusal path.
    - **Fix:** One test per route for "wrong user gets refused", in the injected-database style of `tests/guest-digest.test.ts`.
    - **If we skip it:** Access-control regressions ship silently.

## Nice to have

14. **GEO audit: host is checked, then looked up again** (`src/app/api/geo-audit/route.ts:135-141`). A hostile DNS server can answer with a public address for the check and a private one for the fetch. Sign-in and the 10-per-minute limit reduce the risk. Fix: resolve once and connect to that address. Also return generic errors instead of upstream text (lines 208, 230, 244).

15. **Repo weight** (`public/audio/`, `reports/`). 22 MB of MP3 and 3.8 MB of generated reports are in git, and every new narration adds more for good. Ignore `reports/`; move audio to object storage before it passes about 100 MB.

16. **`/api/og` draws any text under your brand** (`src/app/api/og/route.tsx:6`). Anyone can craft a share card that says anything with "Marketing Academy" on it, and each new title costs a function run. Fix: build the card from a catalog lookup, or accept the risk.

## Overall feedback

**What is good.** The server code is more careful than most solo projects: the session payload is an allow-list, the paid GEO audit has an atomic database limit that fails closed, the guest digest claims a row before sending, profile sharing checks a revision, and suspension is enforced in several places. CI, a pre-push hook and 301 data tests exist. The SEO plumbing is thorough. The ISR fix is live: project pages now return `X-Vercel-Cache: PRERENDER`.

**What worries me.**

- **Content trust is the real risk, not code.** Your own pilot found problems in 41% of claims. 647 lessons, 807 projects and 3,210 quiz questions are more than one person can keep true. The fact-check queue is nearly done, but it was run by AI, and Rule 100 itself says the tests cannot tell whether a source supports a claim. Fewer lessons you would stake your name on would be a stronger product than the current breadth.
- **Process is heavier than the product code.** There are 281 doc files, a 2,851-line log and 101 rules around fewer than 1,000 lines of API code. Docs have started to drift from the code.
- **Progress and certificates live in the browser.** Anyone can edit them. That is fine for a free site, but certificates should not be presented as proof of anything.
- **No usage evidence yet.** GA4 only just landed. Use it to decide what to cut before building more.

**Verdict:** The core is healthy. Fix 1 and 2 first (sign-in email), then 3.

**Lean:** about -100 lines of code, -5 dependencies, and roughly -800 lines of AGENTS.md possible.

**Not checked:** the UI components and pages (about 250 files), accessibility, browser performance, lesson and quiz accuracy, the admin dashboard UI, the `resume-learning` route, the service worker, production env values and whether production migrations are applied. I did not run the app. Three smaller findings were left out.
