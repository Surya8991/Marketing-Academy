import { fitTitle, pageShare } from "@/lib/site";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { TRACKS, getTrack } from "@/lib/tracks";
import { QUIZZES, TRACK_QUIZZES } from "@/lib/quizzes";
import TrackQuizPageClient from "@/components/TrackQuizPageClient";
import { ChevronLeft } from "lucide-react";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return TRACKS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const track = getTrack(slug);
  if (!track) return {};
  return {
    title: fitTitle(`${track.title} Quiz`),
    ...pageShare(`/tracks/${slug}/quiz`, `Test your knowledge across all ${track.lessons.length} lessons in the ${track.title}.`, `${track.title} Quiz`, "Track quiz"),
    // Thin, utility gate page with no search value — keep it out of the index so
    // crawl budget flows to the lessons (TECHNICAL_SEO_AUDIT_2026-12-17 §5.1).
    // `follow: true` keeps its internal links crawlable; it stays reachable from
    // the track page. Also dropped from the sitemap (see sitemap/directory.ts).
    robots: { index: false, follow: true },
  };
}

export default async function TrackQuizPage({ params }: Props) {
  const { slug } = await params;
  const track = getTrack(slug);
  if (!track) notFound();

  // Each pooled question is tagged with the lesson it came from (lessonKey
  // null for track-level synthesis questions, which don't belong to any one
  // lesson). PROJECTS_PLAN.md Stage 1.5 needs this per-question association
  // to compute a per-lesson minimum score after the pooled set is shuffled,
  // shuffling a plain Quiz[] would otherwise lose which question came from
  // which lesson.
  const lessonQuestions = track.lessons.flatMap((l) =>
    (QUIZZES[`${l.category}/${l.slug}`] ?? []).map((quiz) => ({
      lessonKey: `${l.category}/${l.slug}`,
      quiz,
    }))
  );
  const synthesisQuestions = (TRACK_QUIZZES[slug] ?? []).map((quiz) => ({
    lessonKey: null as string | null,
    quiz,
  }));
  const questions = [...lessonQuestions, ...synthesisQuestions];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link
        href={`/tracks/${slug}`}
        className="inline-flex items-center gap-1 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors mb-8"
      >
        <ChevronLeft size={14} />
        Back to {track.title}
      </Link>

      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-semibold mb-2">{track.title}: Knowledge Check</h1>
        <p className="text-[var(--muted-foreground)]">
          {questions.length} questions across {track.lessons.length} lessons. Pass with 80% overall.
          To earn completion for a lesson, also score at least 50% on its questions.
        </p>
        <details className="mt-4">
          <summary className="cursor-pointer font-medium">Review the lessons before you start</summary>
          <ol className="mt-3 list-decimal pl-6">
            {track.lessons.map(lesson => (
              <li key={lesson.category + "/" + lesson.slug}>
                <Link className="inline-block py-1 underline" href={`/learn/${lesson.category}/${lesson.slug}`}>
                  {lesson.title}
                </Link>
              </li>
            ))}
          </ol>
        </details>
      </div>

      <TrackQuizPageClient
        trackSlug={slug}
        lessons={track.lessons}
        questions={questions}
      />
    </div>
  );
}
