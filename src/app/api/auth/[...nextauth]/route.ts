import type { NextRequest } from "next/server";
import { handlers } from "@/auth";
import { rateLimit } from "@/lib/rate-limit";
import { db } from "@/server/db/client";
import { allowSignInMail } from "@/server/mail-limit";

export const { GET } = handlers;

// Sign-in links are limited here, before Auth.js stores a token or sends mail.
// Without it anyone could spend the mailbox's daily allowance on strangers' addresses.
export async function POST(req: NextRequest) {
  const url = new URL(req.url);
  if (url.pathname.endsWith("/signin/nodemailer")) {
    const email = (await req.clone().formData().catch(() => null))?.get("email");
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
    if (typeof email === "string") {
      // shortcut: the per-IP check is per server instance, so it is approximate; the per-address and daily limits are exact.
      const allowed = rateLimit("signin:" + ip, 5, 15 * 60_000) && await allowSignInMail(db, email.trim().toLowerCase());
      // Same shape Auth.js returns, so signIn() on the client reports an error.
      if (!allowed) return Response.json({ url: url.origin + "/login?error=TooManyRequests" }, { status: 429 });
    }
  }
  return handlers.POST(req);
}
