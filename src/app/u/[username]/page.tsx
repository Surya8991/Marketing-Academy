import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SharedProfileCard from "@/components/SharedProfileCard";
import { authConfigured } from "@/lib/env";
import { publicProfile } from "@/server/sharing";

export const dynamic = "force-dynamic";
const title = "Marketing Academy learner profile";
const description = "Explore skills and practice projects shared by a Marketing Academy learner.";
// Generic previews avoid copying a learner's name and selections into social caches.
export const metadata: Metadata = {
  title: { absolute: title }, description,
  robots: { index: false, follow: false },
  openGraph: { title, description },
  twitter: { title, description },
};

export default async function PublicProfilePage({ params }: { params: Promise<{ username: string }> }) {
  if (!authConfigured()) notFound();
  const { username } = await params;
  const profile = await publicProfile(username);
  if (!profile) notFound();
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-16">
      <h1 className="sr-only">{title}</h1>
      <SharedProfileCard profile={profile} />
    </div>
  );
}
