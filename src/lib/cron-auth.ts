import { env } from "@/lib/env";

/**
 * .github/workflows/engagement-emails.yml sends `Authorization: Bearer
 * <CRON_SECRET>` with every scheduled call, so the secret must be set both
 * in Vercel and as a GitHub Actions secret. Every /api/cron/* route calls this first;
 * with no CRON_SECRET configured, cron sending stays off entirely (same
 * "safe with zero new env vars" guarantee as the rest of the accounts
 * feature, see src/server/db/client.ts's docblock for the precedent).
 */
export function isCronAuthorized(req: Request): boolean {
  if (!env.CRON_SECRET) return false;
  return req.headers.get("authorization") === `Bearer ${env.CRON_SECRET}`;
}
