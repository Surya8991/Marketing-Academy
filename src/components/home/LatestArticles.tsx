import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllPosts } from "@/lib/blog";
import ArticleMeta, { tagLabel } from "@/app/blog/ArticleMeta";

export default function LatestArticles() {
  const posts = getAllPosts().slice(0, 3);
  if (!posts.length) return null;
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-t border-[var(--border)]">
      <div className="flex flex-wrap items-baseline justify-between gap-4 mb-7">
        <h2 className="font-serif text-3xl sm:text-5xl">Latest from the blog</h2>
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-[var(--accent)] hover:underline">
          All articles <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {posts.map(post => (
          <Link key={post.slug} href={"/blog/" + post.slug}
            className="group flex flex-col border-t border-[var(--border)] pt-5">
            <span className="font-data text-xs text-[var(--accent)]">{tagLabel(post.tags[0])}</span>
            <h3 className="font-serif text-2xl text-balance leading-tight mt-3 mb-5 grow group-hover:text-[var(--accent)]">{post.title}</h3>
            <ArticleMeta post={post} />
          </Link>
        ))}
      </div>
    </section>
  );
}
