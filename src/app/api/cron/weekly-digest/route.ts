import { NextRequest, NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { db } from "@/server/db/client";
import { users, progress } from "@/server/db/schema";
import { isCronAuthorized } from "@/lib/cron-auth";
import { weeklyProgress } from "@/lib/email/weekly-progress";
import { sendMail } from "@/lib/email/transport";
import { weeklyDigestEmail } from "@/lib/email/templates/weekly-digest";
import { buildUnsubscribeToken } from "@/lib/email/unsubscribe-token";
import { uniqueLessonCount } from "@/lib/curriculum";
import { SITE_URL } from "@/lib/site";

/** IMPROVEMENT_PLAN #28. Runs weekly via GitHub Actions, no date-equality gate
 *  needed, every opted-in user gets one every run regardless of activity
 *  level (a quiet week is still worth a digest, unlike the two daily
 *  reminders above which only fire on a specific trigger day). */
export async function GET(req: NextRequest) {
  if (!isCronAuthorized(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const now = new Date();
  const totalLessons = uniqueLessonCount();
  const candidates = await db
    .select({ id: users.id, email: users.email, data: progress.data })
    .from(users)
    .innerJoin(progress, eq(progress.userId, users.id))
    .where(and(eq(users.emailWeeklyDigest, true), eq(users.suspended, false)));

  let sent = 0;
  for (const row of candidates) {
    const totals = weeklyProgress(row.data, totalLessons, now);
    if (!totals) continue;

    const unsubscribeUrl = `${SITE_URL}/api/email/unsubscribe?token=${buildUnsubscribeToken(row.id, "weeklyDigest")}`;
    const { subject, html, text } = weeklyDigestEmail({
      ...totals,
      unsubscribeUrl,
    });
    const ok = await sendMail({ to: row.email, subject, html, text });
    if (ok) sent++;
  }

  return NextResponse.json({ checked: candidates.length, sent });
}
