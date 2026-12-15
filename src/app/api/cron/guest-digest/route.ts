import { isCronAuthorized } from "@/lib/cron-auth";
import { guestDigestEnabled } from "@/lib/env";
import { runGuestBatch } from "@/server/guest-digest";

export async function POST(request: Request) {
  if (!isCronAuthorized(request)) return Response.json({ error: "Unauthorized" }, { status: 401 });
  if (!guestDigestEnabled()) return Response.json({ skipped: "Disabled", more: false, failed: 0 });
  return Response.json(await runGuestBatch());
}
