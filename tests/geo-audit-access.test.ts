import assert from "node:assert/strict";
import { test } from "node:test";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { migrate } from "drizzle-orm/libsql/migrator";
import { eq } from "drizzle-orm";
import * as schema from "@/server/db/schema";
import { checkGeoAuditAccess } from "@/server/geo-audit-access";

test("GEO Auditor rejects guests, suspended accounts and unavailable storage", async (t) => {
  const client = createClient({ url: ":memory:" });
  t.after(() => client.close());
  const db = drizzle(client, { schema });
  assert.equal((await checkGeoAuditAccess(db, undefined))?.status, 401);
  assert.equal((await checkGeoAuditAccess(db, {}))?.status, 401);
  assert.equal((await checkGeoAuditAccess(db, { id: "a", isSuspended: true }))?.status, 401);
  // No migration yet. A real signed-in account cannot bypass the quota on DB errors.
  assert.equal((await checkGeoAuditAccess(db, { id: "a" }))?.status, 503);
});

test("GEO Auditor shares a ten-attempt window per account and resets expired counters", async (t) => {
  const client = createClient({ url: ":memory:" });
  t.after(() => client.close());
  const db = drizzle(client, { schema });
  await migrate(db, { migrationsFolder: "./src/server/db/migrations" });
  await db.insert(schema.users).values([
    { id: "a", email: "a@example.invalid" },
    { id: "b", email: "b@example.invalid" },
  ]);

  const requests = Array.from({ length: 16 }, () => checkGeoAuditAccess(db, { id: "a" }));
  const results = await Promise.all(requests);
  assert.equal(results.filter((r) => r === null).length, 10);
  assert.equal(results.filter((r) => r?.status === 429 && r.headers.get("Retry-After") === "60").length, 6);
  assert.equal(await checkGeoAuditAccess(db, { id: "b" }), null);

  const { geoAuditLimits, users } = schema;
  const accountA = eq(geoAuditLimits.userId, "a");
  const [before] = await db.select().from(geoAuditLimits).where(accountA);
  assert.equal(before.count, 10);
  await db.update(geoAuditLimits).set({ resetAt: 0 }).where(accountA);
  assert.equal(await checkGeoAuditAccess(db, { id: "a" }), null);
  const [after] = await db.select().from(geoAuditLimits).where(accountA);
  assert.equal(after.count, 1);
  assert.ok(after.resetAt > 0);

  await db.delete(users).where(eq(users.id, "a"));
  assert.deepEqual(await db.select().from(geoAuditLimits).where(accountA), []);
});
