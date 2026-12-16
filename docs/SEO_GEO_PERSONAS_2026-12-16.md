# Learner journeys and accessibility | 16 December 2026

**Most consequential finding** — Desktop keyboard navigation changed the active menu section as focus moved. A reader could tab across the section buttons and find only the last section’s links. The local fix keeps the selected section active until the reader selects another. The mobile menu now includes search.

## Evidence and scope

The [seven personas](PERSONAS_AND_CHANGES.md) are scenarios for review. Search phrases below are examples. The audit did not measure traffic shares, rankings, AI citations or conversion rates.

I requested seven public pages on [the production host](https://academy.suryalokesh.com). All returned HTTP 200 with a device-width viewport and the expected H1. The sample comprised [home](https://academy.suryalokesh.com/), [first job](https://academy.suryalokesh.com/tracks/first-marketing-job), [solo founder](https://academy.suryalokesh.com/tracks/solo-founder), [projects](https://academy.suryalokesh.com/projects), [keyword research](https://academy.suryalokesh.com/learn/seo/keyword-research), [GEO guide](https://academy.suryalokesh.com/blog/run-a-geo-audit) and [GEO Auditor](https://academy.suryalokesh.com/tools/geo-audit). Landing observations below use page order and opening copy. Exact fold positions vary by screen.

The additional counts below come from the pre-change local production build. The HTML scan excluded underscore-prefixed error routes and scripts, included streamed HTML outside the loading placeholders, and checked 969 HTML documents. It excluded separately rendered project detail pages and dynamic account pages. The profile review used code only. No learner records were opened. Changes marked fixed exist in the working tree and still need deployment.

## What changed since the rehearsal

- **C1** — The blog and custom .com domain are live. The earlier .me hostname and proposal to build the blog are stale.
- **C2** — Optional profile publishing and a guest digest exist in code. Profile access depends on auth configuration. The signup in [the blog layout](../src/app/blog/layout.tsx) depends on the guest digest setting. Neither is evidence of subscriber delivery or a verified credential.
- **C5** — [Recently viewed](../src/components/RecentlyViewed.tsx) and [recommendations](../src/components/RecommendedNext.tsx) already appear below the homepage case studies. The new track link addresses return visits directly.
- **C3, C4, C8** — Contextual links, a leaderboard and full localization are separate proposals. This review favors answer quality, access and navigation. A leaderboard or translation rollout would require separate scope and consent decisions.

## Persona findings

### P1 · Career switcher

**Discovery and landing.** “First marketing job” maps to the track named *Your First Marketing Job*. Its opening identifies interview preparation, 11 lessons and practical work. It links to the interview question bank. The homepage’s opening calculator addresses budget decisions more directly than hiring.

**P1 priority · Fixed locally.** The homepage offered a role selector without the existing first-job track. [LearningPaths](../src/components/home/LearningPaths.tsx) now includes Career Switcher. Follow *Pick your role → Career Switcher → Start Career Switcher Track*. Check that the destination is `/tracks/first-marketing-job`, the outline changes, and the user can begin without signing in.

**P2 checklist.** After a practice project, invite the learner to prepare a work sample using the [portfolio guide](https://academy.suryalokesh.com/blog/marketing-portfolio-without-experience). Keep publishing optional and explain what a recruiter can actually see.

### P2 · Solo founder

**Discovery and landing.** “Marketing for solo founders” maps to *Solo Founder Track*. The homepage lets a founder try campaign math before opening the 18-lesson path. The track describes the outcome, states its 14–17 hour estimate and displays progress. Specific lesson pages are better entry points for a calculation or definition.

**P1 priority · Fixed locally.** The progress panel led to a track-wide quiz, leaving a returning reader to scan the list again. [TrackLessonList](../src/components/TrackLessonList.tsx) now offers *Continue with* the first incomplete lesson after recorded progress. Verify an empty track, a partially completed one and a complete one. The new link uses the track’s order and leaves quiz gates unchanged. This is a next lesson shortcut, not restoration of scroll position.

### P3 · Upskilling marketer

**Discovery and landing.** “Technical SEO practice” maps to *Technical SEO Mastery Track* and relevant project briefs. *Practice Projects* exposes time, categories and filters, but the general heading alone says little about the technical question. A specialist can move from a track to practice or from search directly to a brief.

**P1 priority · Fixed locally.** Phone users lacked the desktop command palette entry in the narrow header. The [mobile menu](../src/components/Nav.tsx) now provides *Search the academy*. [Project search and sort](../src/app/projects/ProjectsClient.tsx) have explicit accessible names. Each *View details* and [*Open project*](../src/components/ProjectCard.tsx) link includes the project’s title and new-tab behavior for assistive technology. Verify with a search for a known project, sort results, then follow its brief by keyboard.

### P4 · Multilingual Indian learner

**Discovery and landing.** English lesson titles and summaries answer English queries. A Hindi, Tamil or Telugu query has weaker first-screen evidence. The main lessons are in English. On all 642 canonical lessons the resources section mentioned all three languages. On 319 pages at least one channel search appeared. A search shortcut does not establish that a useful video exists or that its audio matches the requested language.

**P1 priority · Fixed locally.** [Lesson resources](../src/components/LessonResourcesClient.tsx) now contribute an identifiable heading to [On this page](../src/components/TableOfContents.tsx). Direct video choices include native-script labels with language attributes and larger controls. From *On this page → Videos and lesson resources*, choose the preferred language. Verify both a direct list and a fallback-only language. Keep channel searches separate from counts.

**P2 checklist.** Sample the language and topic of direct picks, then replace searches with reviewed videos where possible. Full UI and lesson translation remains an owner decision.

### P5 · AI-curious marketer

**Discovery and landing.** “How to run a GEO audit” matches the dated, bylined worked example at `/blog/run-a-geo-audit`. The six-step guide offers concrete passages to assess. The AI category contains 36 lessons, including advanced material. The separate calculator asks for a public URL and access requires an account.

**P1 priority · Fixed locally.** Guests and deployments without sign-in had a blocked tool path. [GeoAuditClient](../src/app/tools/geo-audit/GeoAuditClient.tsx) now offers *Read a worked GEO audit without an account*. Verify the guide loads while signed out, sign-in remains available when configured and no external audit starts. Use the blog subscription only if enabled.

### P6 · Search visitor

**Discovery and landing.** “What is keyword research?” matches the title and H1 of [the lesson](../src/content/seo/keyword-research.mdx). Its short summary describes the outcome. The original first paragraph used a metaphor before the definition. A visitor can reach the exercise, related concepts and quiz without an account.

**Implemented.** In the pre-change HTML, 23 of 642 canonical lessons linked to another lesson before the resource block. Keyword research now opens with a definition and a contextual link to search intent. The [interlinking follow-up](SEO_GEO_AUDIT_2026-12-16.md) covers the remaining lessons and excludes navigation and related cards from its counts.

### P7 · Evaluator

**Discovery and landing.** This is a shared-link journey. [The public profile route](../src/app/u/[username]/page.tsx) deliberately uses a generic preview and noindex. [SharedProfileCard](../src/components/SharedProfileCard.tsx) displays the chosen name, skills and original project briefs with a self-report disclosure. A signed-out viewer should open the owner’s published selection. A local certificate page cannot establish another person’s record.

**P2 checklist · Trust.** A reviewer may follow a brief expecting the learner’s submitted work. Move the self-report disclosure next to the name before the first project, or add a short label beside *Practice projects*. Prefer *View project brief* as the action. Verify with synthetic profiles, including skills only, project selection, signed-out viewing and revocation. Preserve privacy and do not imply certification or verified completion.

## Accessibility findings and verification

| Priority | Evidence and change | How to reproduce or verify |
|---|---|---|
| P1 · Fixed | [Nav](../src/components/Nav.tsx) changed section on focus. Enter and Space now activate each section independently of Tab. Menus close on Escape or focus leaving the header. Mobile navigation exposes its expanded state. | Open Resources, activate Reference and tab past Tools. Blog must remain reachable. Escape returns to the opener. Repeat with Topics and Learn. [Disclosure navigation guidance](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/) |
| P1 · Fixed | A global bare slash opened search. Ctrl/Cmd + / now opens search. Ctrl/Cmd + K still opens the command palette. | Type a slash in a text input, then on the page. Neither should navigate. Verify both modified shortcuts. [WCAG 2.1.4](https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html) |
| P1 · Fixed | [Light accent](../src/app/globals.css) on background measured 4.48:1 and on muted 4.25:1. The replacement measures 5.10:1 and 4.83:1 respectively. On white it measures 5.33:1. The dark accent has a minimum 6.29:1 across the same three dark surfaces. | Recompute relative luminance from the theme tokens. Ordinary text requires at least 4.5:1. [WCAG 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) |
| P1 · Fixed | Hard-coded green text in [lesson completion](../src/components/MarkComplete.tsx), track and project steps measured 3.30:1 on white. The shared success token measures 7.13:1 on white. | Check complete and next states against their actual tinted surfaces in both themes. Token comparisons alone cannot cover hover, opacity or gradients. |
| P1 · Fixed | [Homepage exercises](../src/components/home/InteractiveLab.tsx) and role choices advertised incomplete tab widgets. They now expose labeled groups and pressed states. The ROAS lab’s four range inputs lacked associated names. Search fields for glossary, projects and tracks lacked explicit labels. | Inspect the accessibility tree, operate selectors with Space and sliders with arrow keys, and check unit announcements. [WCAG 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html) |
| P1 · Fixed | Heading jumps occurred on 21 category pages and six lessons with interactive labs. [LabShell](../src/components/interactive/LabShell.tsx), [HeadlineTester](../src/components/interactive/HeadlineTester.tsx) and [RoasCalculator](../src/components/interactive/RoasCalculator.tsx) now put lab titles at H2. Full projects use H2 sections, H3 tool paths and steps, and H4 answer details. | Compare rendered heading levels on keyword research, paid ads, landing page copy, a category and a full project. Also inspect a revealed teardown answer. Two utility pages, achievements and profile, lacked a static H1 in the baseline. Verify after hydration before drawing conclusions. |
| P1 · Fixed | The lab selector now wraps. Navigation uses compact controls below 1024 CSS pixels and scrollable menus on short screens. Track controls are 32 CSS pixels square and long lesson names wrap. | At 320, 390, 768 and 1024 CSS pixels, check horizontal overflow, sticky headers, focus visibility and touch access. [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) includes spacing exceptions for small targets. |
| P2 · Review | All 4,982 image occurrences in the static sample had an alt attribute and either dimensions or Next Image fill. All had empty alternatives. Repeated icons beside text and linked thumbnails beside the video title can be decorative. | Review each distinct image in context. Supply meaningful alternatives for any informative image without equivalent adjacent text. The count alone cannot establish conformance. |

### Checks performed and limits

The baseline HTML scan found a skip link with a matching main landmark and viewport metadata on every sampled document. A direct React server render of the changed role selector, homepage lab, ROAS calculator, footer and a synthetic Hindi resource checked the new markup. The active theme colors were recalculated from CSS. Browser, build and automated test outcomes belong in the main report. This appendix does not claim a complete screen-reader pass, keyboard pass, physical-device test or WCAG certification.
