import assert from "node:assert/strict";
import { test } from "node:test";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { migrate } from "drizzle-orm/libsql/migrator";
import { eq, like } from "drizzle-orm";
import * as schema from "@/server/db/schema";
import { allowMail, allowSignInMail } from "@/server/mail-limit";
import { claimSend } from "@/server/email-sends";
import { saveProgress } from "@/server/progress-store";

async function database(t: { after: (fn: () => void) => void }, migrated = true) {
  const client = createClient({ url: ":memory:" });
  t.after(() => client.close());
  const db = drizzle(client, { schema });
  if (migrated) await migrate(db, { migrationsFolder: "./src/server/db/migrations" });
  return db;
}

test("sign-in mail fails open when the table is missing, so a late migration cannot lock out sign-in", async (t) => {
  const db = await database(t, false);
  assert.equal(await allowSignInMail(db, "a@example.invalid"), true);
});

test("sign-in mail allows one link per address per minute inside a shared daily allowance", async (t) => {
  const db = await database(t);
  const { rateLimits } = schema;

  const burst = await Promise.all(Array.from({ length: 8 }, () => allowSignInMail(db, "a@example.invalid")));
  assert.equal(burst.filter(Boolean).length, 1);
  assert.equal(await allowSignInMail(db, "b@example.invalid"), true);

  // Refused repeats did not use the shared allowance, and no address is stored.
  const rows = await db.select().from(rateLimits);
  assert.equal(rows.find((r) => r.key === "mail:day")?.count, 2);
  assert.ok(rows.every((r) => !r.key.includes("@")));

  await db.update(rateLimits).set({ resetAt: 0 }).where(like(rateLimits.key, "signin:%"));
  assert.equal(await allowSignInMail(db, "a@example.invalid"), true);

  await db.update(rateLimits).set({ count: 300 }).where(eq(rateLimits.key, "mail:day"));
  assert.equal(await allowSignInMail(db, "c@example.invalid"), false);
  assert.equal(await allowMail(db), false);
});

test("an engagement email is claimed once per user, category and issue", async (t) => {
  const db = await database(t);
  await db.insert(schema.users).values({ id: "a", email: "a@example.invalid" });

  const twice = await Promise.all([claimSend(db, "a", "weeklyDigest", "2026-12-21"), claimSend(db, "a", "weeklyDigest", "2026-12-21")]);
  assert.equal(twice.filter(Boolean).length, 1);
  assert.equal(await claimSend(db, "a", "weeklyDigest", "2026-12-14"), false); // an older issue never re-sends
  assert.equal(await claimSend(db, "a", "weeklyDigest", "2026-12-28"), true);
  assert.equal(await claimSend(db, "a", "streakReminder", "2026-12-21"), true);

  await db.delete(schema.users).where(eq(schema.users.id, "a"));
  assert.deepEqual(await db.select().from(schema.emailSends), []);
});

test("a sync push based on an older copy is refused and leaves the newer row alone", async (t) => {
  const db = await database(t);
  await db.insert(schema.users).values({ id: "a", email: "a@example.invalid" });
  const stored = async () => (await db.select().from(schema.progress))[0].data;

  assert.equal(await saveProgress(db, "a", "laptop-1", 0, new Date(1000)), 1000);
  assert.equal(await saveProgress(db, "a", "stale-phone", 500, new Date(2000)), null);
  assert.equal(await stored(), "laptop-1");
  assert.equal(await saveProgress(db, "a", "phone-merged", 1000, new Date(3000)), 3000);
  // Clients from before this check send no base and still overwrite.
  assert.equal(await saveProgress(db, "a", "old-client", null, new Date(4000)), 4000);
  assert.equal(await stored(), "old-client");
});
