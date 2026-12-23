import assert from "node:assert/strict";
import { test } from "node:test";
import { migrate } from "drizzle-orm/libsql/migrator";
import { eq } from "drizzle-orm";
import * as schema from "@/server/db/schema";

test("opening an unsubscribe link changes nothing; only the POST does", async () => {
  // Set before the route (and through it src/lib/env.ts) is first imported.
  process.env.AUTH_SECRET = "unit-test-secret-0123456789";
  process.env.DATABASE_URL = ":memory:";
  const { getDb } = await import("@/server/db/client");
  const { GET, POST } = await import("@/app/api/email/unsubscribe/route");
  const { buildUnsubscribeToken } = await import("@/lib/email/unsubscribe-token");
  const { NextRequest } = await import("next/server");

  const db = getDb();
  await migrate(db, { migrationsFolder: "./src/server/db/migrations" });
  await db.insert(schema.users).values({ id: "a", email: "a@example.invalid", emailWeeklyDigest: true });
  const optedIn = async () => (await db.select().from(schema.users).where(eq(schema.users.id, "a")))[0].emailWeeklyDigest;
  const url = "http://localhost/api/email/unsubscribe?token=" + buildUnsubscribeToken("a", "weeklyDigest");

  // A mail scanner or link preview does this.
  const shown = await (await GET(new NextRequest(url))).text();
  assert.match(shown, /<form method="post"/);
  assert.equal(await optedIn(), true);

  const done = await (await POST(new NextRequest(url, { method: "POST" }))).text();
  assert.match(done, /Unsubscribed/);
  assert.equal(await optedIn(), false);

  const forged = await (await POST(new NextRequest(url.slice(0, -1) + (url.endsWith("0") ? "1" : "0"), { method: "POST" }))).text();
  assert.match(forged, /Invalid link/);
});
