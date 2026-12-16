import type { Metadata } from "next";
import { getAllPosts, postSchemaDates } from "@/lib/blog";
import { pageShare, shareImage, SITE_URL } from "@/lib/site";
import { tagLabel } from "./ArticleMeta";
import { AUTHOR } from "@/lib/author";
import { HubBreadcrumb, ItemList, JsonLd } from "@/components/JsonLd";
import ArticleIndex from "./ArticleIndex";

export const metadata: Metadata = {
  title: "Marketing Blog",
  ...pageShare("/blog", "Practical marketing articles on AI search, SEO and career development. Try a worked example and continue with a free lesson or project.", "Marketing Blog"),
};

export default function BlogPage() {
  const posts = getAllPosts();
  const url = SITE_URL + "/blog";
  const entries = posts.map(post => ({
    "@type": "BlogPosting",
    "@id": url + "/" + post.slug + "#post",
    headline: post.title,
    url: url + "/" + post.slug,
    image: shareImage(post.title, tagLabel(post.tags[0]), "Article").images[0].url,
    ...postSchemaDates(post),
    author: { "@type": "Person", name: post.author, url: SITE_URL + AUTHOR.url },
  }));
  return (
    <>
      <HubBreadcrumb name="Marketing Blog" path="/blog" />
      <JsonLd data={{
        "@type": "Blog", name: "Marketing Blog", url,
        blogPost: entries.map(entry => ({ "@id": entry["@id"] })),
      }} />
      <ItemList name="Marketing Blog" items={entries} />
      <ArticleIndex posts={posts} />
    </>
  );
}
