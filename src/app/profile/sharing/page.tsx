import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { requireUser } from "@/auth";
import { authConfigured } from "@/lib/env";
import { availableProjects, ownerProfile, skills } from "@/server/sharing";
import SharingEditor from "./SharingEditor";

export const metadata: Metadata = {
  title: "Profile sharing",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

export default async function SharingPage() {
  if (!authConfigured()) redirect("/profile");
  const user = await requireUser();
  const [profile, projects] = await Promise.all([ownerProfile(user.id), availableProjects(user.id)]);
  return <SharingEditor key={user.id + (profile?.revision ?? "")} editor={user.id}
    profile={profile} projects={projects} skills={skills} />;
}
