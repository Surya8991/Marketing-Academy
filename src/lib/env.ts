import { z } from "zod";

const envSchema = z.object({
  AUTH_SECRET: z.string().min(16).optional(),
  GOOGLE_CLIENT_ID: z.string().optional(),
  GOOGLE_CLIENT_SECRET: z.string().optional(),
  // file:./data/marketing-academy.db for local dev, libsql://...-turso.io for prod.
  DATABASE_URL: z.string().default("file:./data/marketing-academy.db"),
  TURSO_AUTH_TOKEN: z.string().optional(),
  ADMIN_EMAILS: z.string().default(""),
  // IMPROVEMENT_PLAN #30, a tier ABOVE the DB-persisted `role`/ADMIN_EMAILS
  // admin. Deliberately never written to the database anywhere in this
  // codebase: the only source of truth is this env var, read fresh on every
  // check (see isSuperAdmin() in src/auth.ts), so it can't be escalated by
  // compromising the DB or an admin session, only by editing Vercel env.
  SUPERADMIN_EMAILS: z.string().default(""),
  // Gmail SMTP magic-link auth (IMPROVEMENT_PLAN #26). EMAIL_SERVER is a
  // full smtp:// connection string, e.g.
  // smtp://you%40gmail.com:APP_PASSWORD@smtp.gmail.com:587, the value
  // uses a Gmail App Password (2FA required), never a real account password.
  EMAIL_SERVER: z.string().optional(),
  EMAIL_FROM: z.string().optional(),
  // IMPROVEMENT_PLAN #28, shared secret Vercel Cron sends as
  // `Authorization: Bearer <CRON_SECRET>`. Every /api/cron/* route checks
  // this instead of a user session (there is no user attached to a cron
  // invocation), see that header check in each route for the exact pattern.
  CRON_SECRET: z.string().optional(),
  GUEST_DIGEST_ENABLED: z.string().optional(),
});

// Drop empty-string env values before validating — an env var present but
// blank (e.g. a placeholder left in Vercel's dashboard) should behave as
// "not set," not as a value that fails .min(16).optional().
function withoutBlanks(source: NodeJS.ProcessEnv): Record<string, string | undefined> {
  const out: Record<string, string | undefined> = {};
  for (const [k, v] of Object.entries(source)) {
    if (v === "") continue;
    out[k] = v;
  }
  return out;
}

export const env = envSchema.parse(withoutBlanks(process.env));
export const adminEmails = env.ADMIN_EMAILS.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
export const superAdminEmails = env.SUPERADMIN_EMAILS.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);

/** Allow session lookups when either provider in src/auth.ts is ready. */
export function authConfigured(): boolean {
  return emailAuthConfigured() || Boolean(env.AUTH_SECRET && env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET);
}

/**
 * True only when Gmail-SMTP magic-link sign-in is fully configured
 * (IMPROVEMENT_PLAN #26). This is the narrower gate
 * that drives whether sign-in UI shows: Google OAuth stays wired in
 * src/auth.ts as a provider but is deliberately not the enabled path.
 */
export function emailAuthConfigured(): boolean {
  return Boolean(env.AUTH_SECRET && env.EMAIL_SERVER && env.EMAIL_FROM);
}

/** A deploy must opt in explicitly after migration and mail verification. */
export function guestDigestEnabled(): boolean {
  return env.GUEST_DIGEST_ENABLED === "true" && emailAuthConfigured() && !!env.CRON_SECRET;
}
