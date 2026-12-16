import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { TRACKS, getTrack } from "@/lib/tracks";
import TrackLessonList from "@/components/TrackLessonList";
import { TRACK_BIG_PROJECTS } from "@/lib/track-projects";
import { projectXPAction, XP_VALUES } from "@/lib/engagement";
import TrackShareButton from "@/components/TrackShareButton";
import { completionCredential, JsonLd } from "@/components/JsonLd";
import { fitTitle, clip, shareImage, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return TRACKS.map((t) => ({ slug: t.slug }));
}

const BASE = SITE_URL;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const track = getTrack(slug);
  if (!track) return {};
  const description = clip(track.description);
  const { images, twitter } = shareImage(track.title, "Learning track", `${track.lessons.length} lessons`);
  return {
    title: fitTitle(track.title),
    description,
    alternates: { canonical: `${BASE}/tracks/${slug}` },
    openGraph: {
      title: `${track.title} | Marketing Academy`,
      description,
      url: `${BASE}/tracks/${slug}`,
      type: "website",
      images,
    },
    twitter: { ...twitter, title: `${track.title} | Marketing Academy`, description },
  };
}

export default async function TrackDetailPage({ params }: Props) {
  const { slug } = await params;
  const track = getTrack(slug);
  if (!track) notFound();

  const courseLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: track.title,
    description: track.description,
    url: `${BASE}/tracks/${slug}`,
    provider: { "@type": "Organization", name: "Marketing Academy", url: BASE },
    educationalLevel: "Beginner to Advanced",
    educationalCredentialAwarded: completionCredential(track),
    isAccessibleForFree: true,
    inLanguage: "en",
    audience: { "@type": "Audience", audienceType: track.audience },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
    },
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Learning Tracks", item: `${BASE}/tracks` },
      { "@type": "ListItem", position: 3, name: track.title, item: `${BASE}/tracks/${slug}` },
    ],
  };

  return (
    <>
      <JsonLd data={courseLd} />
      <JsonLd data={breadcrumbLd} />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero */}
        <div className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-xs px-2.5 py-1 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] font-medium">
              {track.audience}
            </span>
            <span className="text-xs px-2.5 py-1 rounded-full bg-[var(--muted)] text-[var(--muted-foreground)] font-medium">
              {track.lessons.length} lessons
            </span>
            <span className="text-xs px-2.5 py-1 rounded-full bg-[var(--muted)] text-[var(--muted-foreground)] font-medium">
              {track.duration}
            </span>
            <TrackShareButton title={track.title} url={`${BASE}/tracks/${slug}`} />
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold mb-3">{track.title}</h1>
          <p className="text-[var(--muted-foreground)] text-base leading-relaxed max-w-xl">
            {track.description}
          </p>
          <p className="mt-3 text-sm text-[var(--muted-foreground)]">
            Complete all lessons and pass the{" "}
            <Link href={`/tracks/${track.slug}/quiz`} className="underline">track quiz</Link> to earn a{" "}
            <Link href={`/certificates/${track.slug}`} className="underline">certificate of completion</Link>.
          </p>
          {slug === "first-marketing-job" && (
            <Link href="/interview-questions" className="inline-block mt-3 text-sm font-semibold text-[var(--accent)] hover:underline">
              Practice with the interview questions bank →
            </Link>
          )}
        </div>

        {/* Lesson list with client-side progress */}
        <TrackLessonList track={track} milestones={(TRACK_BIG_PROJECTS[slug] ?? []).map(p => ({
          id: p.id, title: p.title, afterLessonIndex: p.afterLessonIndex,
          minutes: p.timeMinutes, capstone: !!p.capstone,
          xp: XP_VALUES[projectXPAction(p.capstone)],
        }))} />
      </div>
    </>
  );
}
