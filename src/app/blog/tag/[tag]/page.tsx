import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPosts, getTags } from "@/lib/blog";
import { pageShare } from "@/lib/site";
import { tagLabel } from "../../ArticleMeta";
import ArticleIndex from "../../ArticleIndex";

type Props = { params: Promise<{ tag: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return getTags(getAllPosts()).map(tag => ({ tag }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tag } = await params;
  if (!getTags(getAllPosts()).includes(tag)) notFound();
  const title = tagLabel(tag) + " articles";
  return {
    title,
    alternates: { canonical: "/blog/tag/" + tag },
    ...pageShare("Explore " + tagLabel(tag) + " articles with worked examples and free Marketing Academy lessons.", title, "Blog"),
  };
}

export default async function TagPage({ params }: Props) {
  const { tag } = await params;
  const posts = getAllPosts();
  if (!getTags(posts).includes(tag)) notFound();
  return <ArticleIndex key={tag} tag={tag} posts={posts} />;
}
