import Link from "next/link";
import type { LessonRef } from "@/lib/curriculum";
import LevelBadge from "./LevelBadge";

export default function RelatedConcepts({
  concepts,
}: {
  concepts: { id: string; lesson: LessonRef }[];
}) {
  if (!concepts.length) return null;

  return (
    <section className="mt-10">
      <h2 className="text-base font-semibold mb-3">Related lessons</h2>
      <div className="grid gap-3 sm:grid-cols-[repeat(auto-fit,minmax(10rem,1fr))]">
        {concepts.map(({ id, lesson }) => (
          <Link
            key={id}
            href={`/learn/${id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-xl border border-[var(--border)] p-4 hover:border-[var(--accent)] transition-colors"
          >
            <LevelBadge level={lesson.level} />
            <p className="font-semibold text-sm mt-2 mb-1.5">{lesson.title}</p>
            <p className="text-xs text-[var(--muted-foreground)] leading-relaxed line-clamp-2">
              {lesson.summary}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
