import { canonicalLessonId, flatLessons, getCategory, getLesson, type LessonRef } from "@/lib/curriculum";
import RelatedConcepts from "./RelatedConcepts";

type Props = {
  category: string;
  slug: string;
  slugs?: string[];
};

// Prefer author picks from the source category, even on a cross-listed page.
// The previous/next links, however, follow the displayed category's order.
export function selectRelatedLessons({ category, slug, slugs = [] }: Props) {
  const lessons = getCategory(category)?.lessons ?? [];
  const index = lessons.findIndex((lesson) => lesson.slug === slug);
  if (index < 0) return [];

  const current = lessons[index];
  const source = current.sourceCategory ?? category;
  const seen = new Set(
    lessons.slice(Math.max(0, index - 1), index + 2).map((lesson) => canonicalLessonId(category, lesson))
  );
  const picks: { id: string; lesson: LessonRef }[] = [];
  function add(cat: string, lesson: LessonRef) {
    const id = canonicalLessonId(cat, lesson);
    if (seen.has(id)) return;
    seen.add(id);
    picks.push({ id, lesson });
  }

  for (const related of slugs) {
    const own = getLesson(source, related);
    if (own) {
      add(source, own);
    } else {
      const other = flatLessons().find((lesson) => lesson.slug === related && !lesson.sourceCategory);
      if (other) add(other.categorySlug, other);
    }
  }
  if (picks.length) return picks;

  // Prefer nearby lessons at the same difficulty over the first three in the catalog.
  const nearby = lessons.map((lesson, i) => ({ lesson, distance: Math.abs(i - index) }));
  nearby.sort((a, b) =>
    Number(a.lesson.level !== current.level) - Number(b.lesson.level !== current.level)
    || a.distance - b.distance
  );
  for (const { lesson } of nearby) {
    add(category, lesson);
    if (picks.length === 3) break;
  }
  return picks;
}

export default function RelatedLessons(props: Props) {
  return <RelatedConcepts concepts={selectRelatedLessons(props)} />;
}
