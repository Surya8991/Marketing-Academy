# Private sharing review

Prepared 15 December 2026 for Phase 2. The owner approved opt-in sharing of a display name, selected practice projects and skills. Verified certificates and assessment sharing are deferred. Use synthetic accounts for these tests.

## Local implementation

Signed-in learners open **Profile sharing** from their dashboard. The editor at `/profile/sharing` offers up to six synced projects and six skills from the academy disciplines. The preview stays in the current tab. Publishing saves an explicit selection and reserves a lowercase address at `/u/[username]`. Later syncs cannot add to that selection.

Making a page private disables the link and keeps the selection and handle for the owner. Republishing reactivates that address. Deleting the account deletes its publication. Account suspension hides the page while the suspension lasts. Social metadata uses a generic title and description.

Migration `0004_shared_profiles.sql` is required before deploying this feature. The blog branch has no dependency on this migration. The profile work is local only.

## What the current site can prove

The [printable certificate](../src/app/certificates/%5Bslug%5D/page.tsx) reads completions, a track pass and a name from the browser opening it. A recruiter following that URL sees their own browser state. Keep the print view available to learners.

The [sync endpoint](../src/app/api/sync/route.ts) saves a learner-supplied snapshot. [Project progress](../src/lib/projects-progress.ts) contains project and step IDs. These are suitable for selecting self-reported projects. They provide no reviewed deliverables or independently verified results.

The [track quiz](../src/components/TrackQuizPageClient.tsx) currently grades in the browser. An assessment record needs the server to grade the submitted answers against the course version, enforce the 80% overall threshold and 50% minimum per lesson, and store the outcome for the signed-in learner. A passing record can attest to that assessment only. The learner supplies the display name.

## Release checks

Use two synthetic accounts in an isolated database and a third browser with empty storage. Repeat public reads in a browser that already has unrelated progress.

| Scenario | Expected result |
| --- | --- |
| First visit or preview without publication | Only the owner can see the preview. A signed-out visitor gets the same response as for an unknown handle. |
| A chooses two of three completed projects | A reviews the same name, two titles, project links and skills that a visitor will see. The third project stays private, including in the page source. |
| B opens A's public page | Neither B's local progress nor B's account changes the displayed content. B cannot edit or revoke A's publication. |
| A edits a draft or completes another project | The published selection stays unchanged until A reviews and publishes again. |
| A enters a duplicate handle or a malformed selection | The form shows a useful correction and preserves the previous publication. |
| A unpublishes, is suspended or is deleted | A fresh request for the shared page returns 404. Private fields stay out of metadata, public search, feeds and social cards. |
| A visitor goes offline after viewing a link | The [service worker](../public/sw.js) must skip shared and owner-only routes, including navigation payloads. Verify that Cache Storage contains no copy. Third-party screenshots and saved previews cannot be recalled. |
| A passes locally, imports progress or changes a browser flag | None of these events creates a verified credential or publishes new content. |

Public content should be assembled from an explicit list of fields. Test the HTML, navigation payload, page title, description and social metadata for synthetic email addresses, notes, private progress and internal account IDs. Do this before any public rollout.
