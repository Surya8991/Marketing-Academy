import type { Metadata } from "next";
import SearchClient from "./SearchClient";
import { uniqueLessonCount } from "@/lib/curriculum";

export const metadata: Metadata = {
  alternates: { canonical: "/search" },
  title: "Search the Academy",
  robots: { index: false, follow: true },
  description:
    // uniqueLessonCount() (642), not flatLessons().length (655), per Rule 43.
    `Search ${uniqueLessonCount()} marketing lessons, articles, learning tracks, practice projects, tools and glossary terms. Filter lessons by category and level.`,
};

export default function SearchPage() {
  return <SearchClient />;
}
