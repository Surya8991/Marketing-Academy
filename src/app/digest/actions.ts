"use server";

import { headers } from "next/headers";
import { guestDigestEnabled } from "@/lib/env";
import { rateLimit } from "@/lib/rate-limit";
import { db } from "@/server/db/client";
import { address, confirmDigest, requestDigest } from "@/server/guest-digest";
import { allowMail } from "@/server/mail-limit";

export async function subscribe(_state: string, form: FormData) {
  if (!guestDigestEnabled()) return "disabled";
  const email = address.safeParse(form.get("email"));
  if (!email.success) return "invalid";
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (!rateLimit("guest-signup:" + ip, 5, 15 * 60_000)) return "limited";
  // Same response for pending and subscribed addresses. Never reveal list membership.
  try {
    if (!(await allowMail(db))) return "limited";
    await requestDigest(email.data);
    return "submitted";
  } catch {
    return "unavailable";
  }
}

export async function confirm(_state: string, form: FormData) {
  if (!guestDigestEnabled()) return "disabled";
  const token = form.get("token");
  try {
    return typeof token === "string" && await confirmDigest(token) ? "confirmed" : "invalid";
  } catch {
    return "unavailable";
  }
}
