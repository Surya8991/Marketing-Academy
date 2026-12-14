# Marketing Academy — Personas & Changes Needed

> **What this is.** A condensed swarm-sim rehearsal (one pass, not a 12-round ensemble):
> the site's main user personas, grounded in the real product (homepage role tracks,
> onboarding goals, tracks, the About page's mission), each played in character against the
> *current* site to surface what works and what each one needs changed. It is a
> language-model rehearsal to prioritize work, **not a calibrated prediction**. Confidence:
> medium — the cast is grounded in the site's own stated audience; the "reactions" are
> plausible role-play, not real user research.
>
> Generated 2026-12-14. Changes map to `docs/IMPROVEMENT_PLAN.md` item numbers and
> `docs/PAGE_AUDIT_2026-12-14.md` where relevant.

---

## The cast — 7 main personas

| # | Persona | Who | Primary goal | Share (est.) |
|---|---|---|---|---|
| P1 | **The Career-Switcher** | Student / early-career, "get my first marketing job" | A credential + proof they can do the work | High |
| P2 | **The Solo Founder** | Indie hacker / small-business owner doing their own marketing | Practical, fast, "what do I do Monday" | High |
| P3 | **The Upskilling Marketer** | 1–3 yrs in, wants depth (growth / SEO / paid / CRO) | Advanced technique + hands-on reps | Medium |
| P4 | **The Multilingual Indian Learner** | Hindi / Tamil / Telugu-first learner | Quality marketing education in an accessible language | Medium-High |
| P5 | **The AI-Curious Marketer** | Wants to use AI / rank in AI search (GEO) | Modern, AI-era tactics that still work | Medium |
| P6 | **The Drive-By Searcher** | Lands on ONE lesson from Google, no intent to "enroll" | A fast, clear answer to the thing they searched | Very High (traffic) |
| P7 | **The Evaluator** (secondary) | Recruiter / peer who opens a shared certificate or profile | Verify the person actually did the work | Low (but high-value) |

> Assumptions (no real user data exists): shares are priors derived from the homepage role
> tracks and onboarding goals, not analytics. PostHog is unconfigured locally, so no
> observed behavior was used (`world.json` → assumptions).

---

## Simulated reactions & the change each persona demands

### P1 — The Career-Switcher *(simulated)*
> "The lessons are solid and the quizzes make it stick. I finished a track — now what do I
> *show* a recruiter? The certificate is nice but it lives in my browser. If I can't share
> proof, this doesn't help me get hired."

- **Works today:** certificates, interview prep, the portfolio page, quiz-gated completion.
- **Needs:** a **shareable public profile / certificate** (a link a recruiter can open) and
  a clearer "you are job-ready" signal. → *Change C2 (Tier 2 audience capture).*

### P2 — The Solo Founder *(simulated)*
> "The homepage unit-economics calculator sold me instantly — that's my actual problem.
> I want the Solo Founder track to be a straight line I can finish between customer calls."

- **Works today:** role tracks, the interactive lab, no-login friction, 3–5 min lessons.
- **Needs:** little — this persona is well served. A **"resume where you left off"** nudge
  on return keeps them moving. → *Change C5 (Tier 3).*

### P3 — The Upskilling Marketer *(simulated)*
> "The projects are the reason I stay — reading is cheap, doing is rare. I just want to find
> the right project fast and not re-navigate three clicks every time."

- **Works today:** 807 practice projects, the projects hub with filters, capstone XP.
- **Needs:** better discovery — projects surfaced from search (now done, #10) and a
  **leaderboard** for competitive upskillers. → *Change C4 (Tier 3).*

### P4 — The Multilingual Indian Learner *(simulated)*
> "The Hindi/Tamil/Telugu video tabs are genuinely rare and I appreciate them. But the whole
> interface and every lesson is still in English — so I'm reading in my second language and
> only the *videos* are in my first."

- **Works today:** per-lesson regional video resources (Rule 15), the explicit multilingual commitment.
- **Needs (owner decision):** the big one is **UI/lesson localization**, which is a large,
  separate program — flag, don't auto-build. Short term: make the regional tabs more
  prominent. → *Change C8 (owner decision, large).*

### P5 — The AI-Curious Marketer *(simulated)*
> "The GEO audit tool is exactly my jam and the AI-search lessons are current. I'd follow a
> steady stream of 'what changed in AI search this month' if it existed."

- **Works today:** GEO-audit tool, AI-marketing category, AI-search optimization track.
- **Needs:** a **fresh-content surface (blog)** for timely AI-era posts. → *Change C1 (Tier 1).*

### P6 — The Drive-By Searcher *(simulated — the biggest traffic segment)*
> "I searched 'keyword research' and landed here. Clean page, good answer. I read it and
> left — nothing pulled me to a second page, and I never saw a reason to come back."

- **Works today:** strong lesson pages, one H1, FAQ schema, author byline, fast mobile.
- **Needs (highest leverage):**
  1. **In-body interlinking (#22)** so one lesson pulls them to the next.
  2. A **blog (#6d)** + **custom domain + Search Console** so Google sends *more* of them.
  3. A visible **TL;DR / direct-answer block** at the top for AI citation and skimmers (#9).
  → *Changes C1 + C3 (Tier 1).* This persona is where growth is won or lost.

### P7 — The Evaluator *(simulated)*
> "Someone sent me their 'SEO track' certificate link. I opened it and it showed *my* empty
> progress / 'not eligible' instead of their achievement. That's worse than no link."

- **Works today:** certificate pages exist; the LinkedIn share now points at the track (Session 91 fix).
- **Needs:** the **public, read-only profile/certificate** from P1 — a page that shows *the
  owner's* achievement to anyone, not the viewer's progress. → *Change C2 (Tier 2).*

---

## Changes needed — prioritized (what the personas collectively demand)

| ID | Change | Serves | Status / effort | Backlog ref |
|---|---|---|---|---|
| **C1** | **Ship the blog** (fresh, dated, AI-citable posts) | P5, P6 | Approved, not built · own PR | #6d |
| **C1** | **Custom domain (`academy.suryalokesh.me`) + Search Console** | P6 | Decided, not deployed | Rule 83 / `DOMAIN_SETUP.md` |
| **C3** | **In-body interlinking + top-of-lesson TL;DR answer block** | P6 | #22 owner's task; #9 partly done | #22, #9 |
| **C2** | **Shareable public profile / certificate** (owner-approved scope first) | P1, P7 | ⚠️ privacy scope — design boundary first | Tier 2 |
| **C2** | **Guest weekly-digest email opt-in** (no account) | P6→return | Needs guest-subscriber table | Tier 2 / #20 |
| **C4** | **Opt-in XP leaderboard** | P3 | Cheap; `DailyChallenge` already exists | Tier 3 |
| **C5** | **Homepage "resume + recommended next"** for returning learners | P2, P3 | Data exists (`profile-stats`, `spaced-review`) | Tier 3 |
| **C8** | **UI / lesson localization (hi/ta/te)** | P4 | ⚠️ Large program — owner decision | New |
| **C0** | **Ship Sessions 94–96 + author byline (commit/merge)** | all | **Release branch prepared, production rollout pending** | `CODEX_HANDOVER.md` §2 |

> **Already fixed (do not re-raise):** projects-hero grammar, the 807 count, and the
> Auth.js-500-on-every-page issue were resolved in Sessions 95–96 (`PAGE_AUDIT_2026-12-14.md`).
> Global search scope (#10), loading states (#13), geo-audit auth (#21), and capstone XP
> (#16) also shipped locally.

---

## The one thing the rehearsal keeps surfacing

Every high-traffic persona (P5, P6) and every conversion persona (P1, P7) points at the same
two levers: **distribution (blog + domain + interlinking)** and **capture (public profile +
guest digest)**. The product is deep enough; the gap is the loop that turns a drive-by
searcher into a returning, credentialed learner who shares proof. That loop — not more
features — is the change the cast demands most.

Sessions 94–96 and the author byline are on the release branch. C1 and C2 remain separate work after review and release.

---

## Assumptions & limits
- Persona shares and reactions are **role-play grounded in the site's stated audience**, not
  analytics (PostHog unconfigured). Treat as a prioritization aid, not measured behavior.
- No real private individuals simulated; personas are composite archetypes.
- Single-pass rehearsal, not a multi-round ensemble — no probability table is claimed.
- To turn this into a real forecast (e.g. "will the blog + domain lift 4-week retention?"),
  run the full `/swarm-sim` pipeline with reference cases and an ensemble.
