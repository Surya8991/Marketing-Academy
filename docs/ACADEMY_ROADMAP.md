# Marketing Academy roadmap

Updated 15 December 2026. The three release branches start at `origin/main` (`e831edc`). Review `codex/ship-blog` first, then `codex/ship-profiles`, then `codex/ship-digest`. See the [handover](../CODEX_HANDOVER.md) for prerequisites. The original stacked branches are preserved. Lesson interlinking remains owner-led.

## 1. Blog and articles hub

Help readers find a practical answer, try it and continue into the relevant academy lesson or project. Estimated effort of 2–3 development days.

- Publish a searchable, newest-first MDX index at `/blog` with 12 articles per page, dedicated tag archives at `/blog/tag/[tag]` and readers at `/blog/[slug]`.
- Show reading time, a named author, publication and revision dates, source links and two or three contextual lesson links. Reuse the academy’s typography, theme and reading tools.
- Add the latest articles to the homepage. Connect navigation, footer, search, Ctrl+K, RSS, sitemap, `llms.txt`, canonical URLs, Article and BreadcrumbList data and sharing images.
- Check each article against the research rules. Use public sources and clearly marked examples. Verify dates on the actual launch day.

| Launch article | Reader outcome | Destination |
| --- | --- | --- |
| How to Measure Your Brand’s Visibility in AI Search | Build a repeatable prompt sample and measurement sheet | AI Search Optimization |
| How to Run a GEO Audit | Inspect and improve a single page | GEO Auditor |
| What Zero-Click Search Means for Your Content Strategy | Decide what to answer in search and what earns a visit | SEO lessons |
| How to Build a Marketing Portfolio Without Experience | Produce a clearly labelled sample project | Practice Projects |
| A 30-Day Marketing Learning Roadmap | Follow a calendar with tangible weekly outputs | Learning tracks |

Acceptance requires working search, filters and empty states, valid tags, correct 404s, readable mobile tables, one H1 per reader, working source and lesson links, and inclusion in discovery feeds. Keep articles out of lesson counts, quizzes, XP and course certificates.

## 2. Private profiles and shareable certificates

Let learners share selected work on their own terms. Estimated effort of 3–4 days, subject to the verification design.

- On 15 December 2026 the owner approved private-by-default profiles with a preview, a chosen display name, selected projects and skills. The profiles branch includes `docs/SHARING_REVIEW.md`.
- Keep profiles private by default. Require authenticated ownership, preview and explicit publication for `/u/[username]`. Offer deliberate LinkedIn, WhatsApp and copy-link sharing without automatic prompts.
- Label skills and project completion as self-reported. Exclude email addresses, notes, assessments and private learning history from responses, metadata and previews.
- Verified certificates are deferred. Establish trustworthy server-side completion records before issuing verified links at `/verify/[certificate-id]`. Synced browser progress alone does not establish that evidence.
- Test isolation between accounts, unpublished pages, revocation, suspended and deleted accounts, cache invalidation and social previews.

## 3. Guest weekly digest

The owner approved optional signup on the blog and article pages on 15 December 2026. Implemented locally with synthetic addresses and a loopback mail server. The feature stays disabled by default. The digest branch includes `docs/GUEST_DIGEST.md`.

- Use a dedicated guest subscriber store, double opt-in, expiring confirmation links, rate limiting, deduplication and one-click unsubscribe.
- Reuse the mail transport and scheduled workflow. Separate the guest issue from the existing signed-in progress digest. Prevent repeated sends on retries and respect unsubscribes.
- Curate one article, three lessons, a practical challenge, a tool and an actionable tip. Verify the empty-content fallback, consent and unsubscribe flows with test recipients before launch.

## 4. Lesson interlinking

Owner-led and paused. The baseline is 642 canonical lessons with nine SEO lessons in the pilot and 633 remaining. Recount before starting.

Follow [item 22](IMPROVEMENT_PLAN.md). Link existing phrases in paragraphs and lists only. Aim for two or three related lesson or glossary links and two or three authoritative external links per lesson, retaining existing citations. Preserve prose, metadata, components and resources. Work category by category and check destinations, unchanged visible text and rendered pages after each batch.

## Release criteria

Allow roughly 7–10 development days for the first three phases, excluding external setup and review. Keep custom domain and Search Console setup separate. For each phase, document changes, verify desktop and mobile behavior in both themes, run the [pre-push checklist](../PRE_PUSH_CHECKLIST.md) and review the preview before an authorized production rollout.
