import { lte } from "drizzle-orm";
import type { LibSQLDatabase } from "drizzle-orm/libsql";
import * as schema from "./db/schema";

const { progress } = schema;

/** Store a user's snapshot and return the new server time. `base` is the server time
 *  the client last saw: the write only lands if the row has not moved on since, and
 *  null comes back on that conflict. A null `base` (older clients) always overwrites. */
export async function saveProgress(
  db: LibSQLDatabase<typeof schema>,
  userId: string,
  data: string,
  base: number | null,
  now = new Date(),
): Promise<number | null> {
  const rows = await db.insert(progress)
    .values({ userId, data, updatedAt: now })
    .onConflictDoUpdate({
      target: progress.userId,
      set: { data, updatedAt: now },
      ...(base === null ? {} : { setWhere: lte(progress.updatedAt, new Date(base)) }),
    })
    .returning({ userId: progress.userId });
  return rows.length ? now.getTime() : null;
}
