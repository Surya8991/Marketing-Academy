# Guest weekly digest

The optional signup appears below the blog index and after each article. Reading stays open. Signing up creates no account and does not change the separate progress email in account settings.

## Consent and privacy

- A form submission normalizes the address and requests a single confirmation message. The same response covers new, pending and already confirmed addresses.
- A database rule allows one confirmation per address every 30 minutes. Each running server instance also limits a source address to five requests per 15 minutes.
- The link carries a random token after the URL fragment marker. The database stores only its hash. The recipient presses **Confirm subscription** to activate delivery. Opening the page does not subscribe anyone.
- Confirmation links expire after 24 hours. The next enabled digest run removes expired pending addresses. A newer request replaces the old hash.
- A signed unsubscribe link deletes the guest subscription. The mail client can also submit a one-click POST. A later subscription must confirm again and gets a new identifier.

## Weekly edition

[The editorial list](../src/lib/email/templates/guest-digest.ts) rotates five packs. Each uses a published guide, three canonical lessons, a tool, a challenge and a tip. Review the list before it repeats in week six. If no listed guide is published, the job skips delivery.

[GitHub Actions](../.github/workflows/engagement-emails.yml) calls the guest endpoint on Mondays at 09:15 UTC (14:45 IST). Subscribers confirmed before 09:00 UTC qualify that week. Later confirmations start the following Monday. The existing signed-in digest has its own schedule and recipient list.

The job processes up to ten addresses per request and 100 batches per workflow run. It claims each recipient in SQLite immediately before attempting SMTP. This favors avoiding duplicates. A timeout or failed SMTP attempt can result in a missed issue. The workflow reports failed attempts in aggregate. Rerunning in the same week picks up unclaimed recipients only.

## Before enabling a deployment

1. Ship the blog and profiles first. The standalone digest branch includes only the new migration `0005_guest_digest.sql`. When updating it from main, reconcile the journal and snapshot with `0004` as described in the [handover](../CODEX_HANDOVER.md). Check the migration order and target database before applying pending migrations through `0005`.
2. Configure `EMAIL_SERVER`, `EMAIL_FROM`, `AUTH_SECRET`, `NEXT_PUBLIC_SITE_URL` and `CRON_SECRET`. Use the same cron secret in GitHub Actions. Check that the workflow's `APP_URL` points to the intended site.
3. Verify outbound delivery with a controlled test recipient and the correct origin before authorizing public signup. Set `GUEST_DIGEST_ENABLED=true` for the intended build and runtime. Rebuild the static blog pages after changing it.
4. Check signup, explicit confirmation, duplicate suppression, the HTTP 401 for an unauthorized job, and unsubscribe from both mail formats. Keep guest data separate from learner progress.

To pause, disable the flag and rebuild. This stops new requests and weekly sends. Keep the unsubscribe route, database and signing secret available for previously issued links.
