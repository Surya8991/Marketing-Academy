import { z } from "zod";
import { ENGAGEMENT_KEY } from "@/lib/engagement";
import { COMPLETED_KEY } from "@/lib/progress";

// Sync accepts snapshots from older clients and imported data. Validate the
// fields used by the email before calculating totals for this recipient.
const snapshot = z.object({
  [ENGAGEMENT_KEY]: z.object({
    streak: z.number().int().nonnegative(),
    xpByDay: z.record(z.iso.date(), z.number().int().nonnegative()),
    xpLog: z.array(z.object({ action: z.string(), ts: z.number().int().nonnegative() })),
  }),
  [COMPLETED_KEY]: z.array(z.string()).nullish(),
});

export function weeklyProgress(data: string, totalLessons: number, now: Date) {
  let raw: unknown;
  try {
    raw = JSON.parse(data);
  } catch {
    return null;
  }
  const parsed = snapshot.safeParse(raw);
  if (!parsed.success) return null;
  const { streak, xpByDay, xpLog } = parsed.data[ENGAGEMENT_KEY];
  const completed = new Set(parsed.data[COMPLETED_KEY] ?? []);
  // Seven complete UTC dates. A Monday run covers Monday through Sunday,
  // so activity later on the send day belongs to next week's issue.
  const today = now.toISOString().slice(0, 10);
  const end = Date.parse(today);
  const start = end - 7 * 86_400_000;
  const first = new Date(start).toISOString().slice(0, 10);
  const xpThisWeek = Object.entries(xpByDay)
    .filter(([day]) => day >= first && day < today)
    .reduce((sum, [, xp]) => sum + xp, 0);
  const lessonsThisWeek = xpLog.filter(e => e.action === "complete" && e.ts >= start && e.ts < end).length;
  const overallPct = totalLessons > 0 ? Math.min(100, Math.round((completed.size / totalLessons) * 100)) : 0;
  return { streak, xpThisWeek, lessonsThisWeek, overallPct };
}
