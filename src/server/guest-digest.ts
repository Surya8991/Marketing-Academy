import { createHash, randomBytes } from "node:crypto";
import { and, eq, gt, isNull, lt, lte, or } from "drizzle-orm";
import { z } from "zod";
import { confirmationEmail, guestEmail, issueFor } from "@/lib/email/templates/guest-digest";
import { buildUnsubscribeToken } from "@/lib/email/unsubscribe-token";
import { sendMail } from "@/lib/email/transport";
import { SITE_URL } from "@/lib/site";
import { db } from "./db/client";
import { guestSubscribers as guests } from "./db/schema";

const DAY = 86_400_000;
const hash = (token: string) => createHash("sha256").update(token).digest("hex");
export const address = z.string().trim().toLowerCase().max(254).pipe(z.email());

// A database cooldown also covers simultaneous requests to different instances.
export async function requestDigest(email: string, database = db, send = sendMail, now = Date.now()) {
  const normalized = address.parse(email);
  const token = randomBytes(32).toString("base64url");
  const pending = { requestedAt: now, confirmationHash: hash(token) };
  const [accepted] = await database.insert(guests).values({ email: normalized, ...pending })
    .onConflictDoUpdate({
      target: guests.email, set: pending,
      setWhere: and(isNull(guests.confirmedAt), lte(guests.requestedAt, now - 30 * 60_000)),
    }).returning({ id: guests.id });
  if (!accepted) return;
  await send({ to: normalized, ...confirmationEmail(token) });
}

export async function confirmDigest(token: string, database = db, now = Date.now()) {
  if (!/^[a-zA-Z0-9_-]{43}$/.test(token)) return false;
  const changed = await database.update(guests).set({ confirmedAt: now, confirmationHash: null })
    .where(and(eq(guests.confirmationHash, hash(token)), isNull(guests.confirmedAt),
      gt(guests.requestedAt, now - DAY))).returning({ id: guests.id });
  return changed.length === 1;
}

export async function runGuestBatch(database = db, send = sendMail, now = new Date(), resolveIssue = issueFor) {
  const start = Date.parse(now.toISOString().slice(0, 10)) - ((now.getUTCDay() + 6) % 7) * DAY;
  const monday = new Date(start).toISOString().slice(0, 10);
  await database.delete(guests).where(and(isNull(guests.confirmedAt), lte(guests.requestedAt, now.getTime() - DAY)));
  const issue = resolveIssue(monday);
  if (!issue) return { sent: 0, failed: 0, more: false, skipped: "No published guide" };

  // Freeze the audience at Monday 09:00 UTC. A new subscription after a
  // manual retry or re-enrolment starts with the following Monday's edition.
  const cutoff = start + 9 * 60 * 60_000;
  if (now.getTime() < cutoff) return { sent: 0, failed: 0, more: false, skipped: "Before send time" };
  const eligible = and(lt(guests.confirmedAt, cutoff), or(isNull(guests.lastIssue), lt(guests.lastIssue, monday)));
  const limit = 10;
  const batch = await database.select({ id: guests.id }).from(guests)
    .where(eligible).orderBy(guests.id).limit(limit + 1);
  let sent = 0, failed = 0;
  for (const { id } of batch.slice(0, limit)) {
    // Claim immediately before SMTP, rechecking consent. An ambiguous SMTP
    // failure consumes this week's attempt instead of risking a duplicate.
    const [claim] = await database.update(guests).set({ lastIssue: monday })
      .where(and(eq(guests.id, id), eligible)).returning({ email: guests.email });
    if (!claim) continue;
    const url = SITE_URL + "/api/email/unsubscribe?token=" + buildUnsubscribeToken(id, "guestDigest");
    if (await send({ to: claim.email, ...guestEmail(issue, url) })) sent++;
    else failed++;
  }
  return { sent, failed, more: batch.length > limit };
}
