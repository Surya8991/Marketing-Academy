"use client";
import { useEffect } from "react";
import { trackLesson } from "@/lib/recentlyViewed";
import { trackEvent } from "@/lib/ga";

type Props = {
  categorySlug: string;
  slug: string;
  title: string;
  categoryTitle: string;
  level?: string;
};

export default function LessonViewTracker({ categorySlug, slug, title, categoryTitle, level }: Props) {
  useEffect(() => {
    trackLesson({ categorySlug, slug, title, categoryTitle });
    trackEvent("lesson_view", { category: categorySlug, lesson_id: `${categorySlug}/${slug}`, level: level ?? "Unknown" });
  }, [categorySlug, slug, title, categoryTitle, level]);

  return null;
}
