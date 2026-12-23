import { NextResponse, after } from "next/server";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { auth, type SessionUser } from "@/auth";
import { db } from "@/server/db/client";
import { users } from "@/server/db/schema";
import { rateLimit } from "@/lib/rate-limit";
import { clearSessionCookie } from "@/lib/session-cookie";
import { sendMail } from "@/lib/email/transport";
import { accountDeletedEmail } from "@/lib/email/templates/account-deleted";

export async function POST() {
  const session = await auth();
  const user = session?.user as SessionUser | undefined;
  if (!user?.id || user.isSuspended) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!rateLimit(`self-delete-account:${user.id}`, 3, 60_000)) {
    return NextResponse.json({ error: "Too many attempts — slow down" }, { status: 429 });
  }
  if (user.isAdmin) {
    return NextResponse.json({ error: "Admin accounts can't self-delete" }, { status: 400 });
  }

  // Cascading FKs handle accounts/sessions/progress (all reference users.id
  // with onDelete: "cascade" — see src/server/db/schema.ts).
  await db.delete(users).where(eq(users.id, user.id));

  const jar = await cookies();
  clearSessionCookie(jar);

  // Confirmation email (IMPROVEMENT_PLAN §D2), best-effort, sent after the
  // delete succeeds so a mail failure can never block account deletion.
  const { email } = user;
  if (email) after(() => sendMail({ to: email, ...accountDeletedEmail() }));

  return NextResponse.json({ ok: true });
}
