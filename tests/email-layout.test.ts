import { test } from "node:test";
import assert from "node:assert/strict";
import { weeklyDigestEmail } from "@/lib/email/templates/weekly-digest";
import { resumeLearningEmail } from "@/lib/email/templates/resume-learning";
import { streakReminderEmail } from "@/lib/email/templates/streak-reminder";
import { magicLinkEmail } from "@/lib/email/templates/magic-link";
import { weeklyProgress } from "@/lib/email/weekly-progress";
import { COMPLETED_KEY } from "@/lib/progress";
import { ENGAGEMENT_KEY } from "@/lib/engagement";

test("every engagement email preserves its unsubscribe URL in HTML and plain text", () => {
  const unsubscribeUrl = "https://example.invalid/api/email/unsubscribe?token=synthetic";
  for (const message of [
    weeklyDigestEmail({ lessonsThisWeek: 2, xpThisWeek: 60, streak: 2, overallPct: 15, unsubscribeUrl }),
    resumeLearningEmail({ lessonTitle: "Sample", lessonUrl: "/learn", unsubscribeUrl }),
    streakReminderEmail({ streak: 2, unsubscribeUrl }),
  ]) {
    assert.ok(message.html.includes('href="' + unsubscribeUrl + '"'));
    assert.ok(message.text.includes("Unsubscribe: " + unsubscribeUrl));
  }
  const url = "https://example.invalid/sign-in";
  const transactional = magicLinkEmail({ url });
  assert.ok(transactional.text.includes(url));
  assert.doesNotMatch(transactional.text, /unsubscribe/i);
});

test("bad progress cannot stop the next learner's weekly issue", () => {
  const now = new Date("2026-12-14T09:00:00Z");
  const data = {
    streak: 3,
    xpByDay: { "2026-12-06": 100, "2026-12-07": 50, "2026-12-13": 30, "2026-12-14": 10 },
    xpLog: ["2026-12-06T23:59:59Z", "2026-12-07T00:00:00Z", "2026-12-13T23:59:59Z", "2026-12-14T00:00:00Z"]
      .map(ts => ({ action: "complete", ts: Date.parse(ts) })),
  };
  const inputs = [
    "{", "null", "[]",
    ...[{}, { ...data, xpLog: [null] }, { ...data, xpByDay: null }, { ...data, streak: "3" }, data]
      .map(row => JSON.stringify({ [ENGAGEMENT_KEY]: row, [COMPLETED_KEY]: ["a", "a", "b"] })),
  ];
  assert.deepEqual(inputs.map(input => weeklyProgress(input, 4, now)).filter(Boolean), [
    { streak: 3, xpThisWeek: 80, lessonsThisWeek: 2, overallPct: 50 },
  ]);
});
