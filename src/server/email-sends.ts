import { lt } from "drizzle-orm";
import type { LibSQLDatabase } from "drizzle-orm/libsql";
import * as schema from "./db/schema";

const sends = schema.emailSends;

/** Record that `issue` of `category` is going to this user, before the mail is sent.
 *  False when it was already claimed, so a re-run or an overlapping run never mails
 *  the same person twice. A failed send still uses up the issue. */
export async function claimSend(
  db: LibSQLDatabase<typeof schema>,
  userId: string,
  category: string,
  issue: string,
): Promise<boolean> {
  const rows = await db.insert(sends)
    .values({ userId, category, issue })
    .onConflictDoUpdate({ target: [sends.userId, sends.category], set: { issue }, setWhere: lt(sends.issue, issue) })
    .returning({ userId: sends.userId });
  return rows.length === 1;
}
