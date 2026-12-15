import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import { pageShare } from "@/lib/site";
import ArticleIndex from "./ArticleIndex";

export const metadata: Metadata = {
  title: "Marketing Blog",
  alternates: { canonical: "/blog" },
  ...pageShare("Practical marketing articles on AI search, SEO and career development. Try a worked example and continue with a free lesson or project.", "Marketing Blog"),
};

export default function BlogPage() {
  return <ArticleIndex posts={getAllPosts()} />;
}
