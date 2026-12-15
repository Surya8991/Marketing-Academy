"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/auth";
import { rateLimit } from "@/lib/rate-limit";
import type { ProfileSelection } from "@/lib/sharing";
import { hideProfile, publishProfile } from "@/server/sharing";

export async function changeSharing(
  editor: string, revision: string | null, selection: ProfileSelection | null,
) {
  const user = await requireUser();
  if (user.id !== editor) return "The signed-in account changed. Reload before editing.";
  if (selection === null) {
    await hideProfile(user.id);
  } else {
    if (!rateLimit("publish:" + user.id, 12, 60_000)) return "Please wait a minute before publishing again.";
    const error = await publishProfile(user.id, revision, selection);
    if (error) return error;
  }
  revalidatePath("/profile/sharing");
  return null;
}
