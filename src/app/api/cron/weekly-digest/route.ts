import { NextRequest, NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { db } from "@/server/db/client";
import { users, progress } from "@/server/db/schema";
import { claimSend } from "@/server/email-sends";
import { daysAgoKey } from "@/lib/cron-dates";
import { isCronAuthorized } from "@/lib/cron-auth";
import { weeklyProgress } from "@/lib/email/weekly-progress";
import { sendMail } from "@/lib/email/transport";
import { weeklyDigestEmail } from "@/lib/email/templates/weekly-digest";
import { buildUnsubscribeToken } from "@/lib/email/unsubscribe-token";
import { uniqueLessonCount } from "@/lib/curriculum";
import { SITE_URL } from "@/lib/site";

export const maxDuration = 60;

/** IMPROVEMENT_PLAN #28. Runs weekly via GitHub Actions. Every opted-in user
 *  gets one per week regardless of activity (a quiet week is still worth a
 *  digest). Each user is claimed for this week's Monday before the send, so
 *  a second run in the same week mails nobody twice. */
export async function GET(req: NextRequest) {
  if (!isCronAuthorized(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const now = new Date();
  const totalLessons = uniqueLessonCount();
  const candidates = await db
    .select({ id: users.id, email: users.email, data: progress.data })
    .from(users)
    .innerJoin(progress, eq(progress.userId, users.id))
    .where(and(eq(users.emailWeeklyDigest, true), eq(users.suspended, false)));

  const issue = daysAgoKey((now.getDay() + 6) % 7); // this week's Monday
  // Stop before the function limit and let the workflow call again. claimSend() makes that safe.
  const deadline = Date.now() + 40_000;
  let sent = 0, failed = 0, more = false;
  for (const row of candidates) {
    const totals = weeklyProgress(row.data, totalLessons, now);
    if (!totals) continue;
    if (Date.now() > deadline) { more = true; break; }
    if (!(await claimSend(db, row.id, "weeklyDigest", issue))) continue;

    const unsubscribeUrl = `${SITE_URL}/api/email/unsubscribe?token=${buildUnsubscribeToken(row.id, "weeklyDigest")}`;
    const { subject, html, text } = weeklyDigestEmail({
      ...totals,
      unsubscribeUrl,
    });
    const ok = await sendMail({ to: row.email, subject, html, text, unsubscribeUrl });
    if (ok) sent++;
    else failed++;
  }

  return NextResponse.json({ checked: candidates.length, sent, failed, more });
}
