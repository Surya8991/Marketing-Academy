import { sql } from "drizzle-orm";
import type { LibSQLDatabase } from "drizzle-orm/libsql";
import * as schema from "./db/schema";

const limits = schema.geoAuditLimits;
const maxAttempts = 10;
const windowSeconds = 60;

/** Reserve an attempt before any outbound request. The database owns both
 * the clock and the counter so all server instances observe the same window. */
export async function checkGeoAuditAccess(
  db: LibSQLDatabase<typeof schema>,
  user: { id?: string; isSuspended?: boolean } | undefined,
): Promise<Response | null> {
  if (!user?.id || user.isSuspended) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }

  const expired = sql`${limits.resetAt} <= unixepoch()`;
  const resetAt = sql`unixepoch() + ${windowSeconds}`;
  try {
    // One atomic INSERT/UPDATE. When the window is full, the WHERE clause
    // prevents the update and RETURNING produces no row.
    const [reserved] = await db.insert(limits)
      .values({ userId: user.id, count: 1, resetAt })
      .onConflictDoUpdate({
        target: limits.userId,
        set: {
          count: sql`CASE WHEN ${expired} THEN 1 ELSE ${limits.count} + 1 END`,
          resetAt: sql`CASE WHEN ${expired} THEN ${resetAt} ELSE ${limits.resetAt} END`,
        },
        setWhere: sql`${expired} OR ${limits.count} < ${maxAttempts}`,
      })
      .returning({ count: limits.count });

    if (reserved) return null;
    return Response.json(
      { error: "rate_limited", detail: "You’ve reached 10 audit attempts. Try again in a minute." },
      { status: 429, headers: { "Retry-After": String(windowSeconds) } },
    );
  } catch {
    // A missing migration or an unavailable database must never open the paid API.
    return Response.json({ error: "audit_unavailable" }, { status: 503 });
  }
}
