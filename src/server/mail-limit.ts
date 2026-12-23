import { createHash } from "node:crypto";
import { sql } from "drizzle-orm";
import type { LibSQLDatabase } from "drizzle-orm/libsql";
import * as schema from "./db/schema";

type Db = LibSQLDatabase<typeof schema>;
const limits = schema.rateLimits;
// The mailbox has its own daily sending cap. Stop well before it.
const DAILY_MAIL_CAP = 300;

/** Take one slot for `key` in a single statement. The database owns the clock
 *  and the counter, so every server instance sees the same window. */
export async function reserve(db: Db, key: string, max: number, windowSeconds: number): Promise<boolean> {
  const expired = sql`${limits.resetAt} <= unixepoch()`;
  const resetAt = sql`unixepoch() + ${windowSeconds}`;
  const [row] = await db.insert(limits)
    .values({ key, count: 1, resetAt })
    .onConflictDoUpdate({
      target: limits.key,
      set: {
        count: sql`CASE WHEN ${expired} THEN 1 ELSE ${limits.count} + 1 END`,
        resetAt: sql`CASE WHEN ${expired} THEN ${resetAt} ELSE ${limits.resetAt} END`,
      },
      setWhere: sql`${expired} OR ${limits.count} < ${max}`,
    })
    .returning({ count: limits.count });
  return Boolean(row);
}

/** One sign-in link per address per minute, inside a daily allowance shared by all outbound sign-up mail. */
export async function allowSignInMail(db: Db, email: string): Promise<boolean> {
  try {
    // An expired row means the same as no row.
    await db.delete(limits).where(sql`${limits.resetAt} <= unixepoch()`);
    // Hashed, so the table never holds the address of someone who is not a user.
    const who = createHash("sha256").update(email).digest("hex").slice(0, 32);
    // Address first: a refused repeat must not use up the shared allowance.
    return (await reserve(db, `signin:${who}`, 1, 60)) && (await allowMail(db));
  } catch {
    // Fail open. A missing migration must not lock everyone out of sign-in.
    return true;
  }
}

/** The shared daily allowance on its own, for mail that has its own per-address cooldown. */
export function allowMail(db: Db): Promise<boolean> {
  return reserve(db, "mail:day", DAILY_MAIL_CAP, 86_400);
}
