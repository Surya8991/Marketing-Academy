import Link from "next/link";
import { Rss } from "lucide-react";
import PageMasthead from "@/components/PageMasthead";
import { getTags, type BlogPost } from "@/lib/blog";
import { tagLabel } from "./ArticleMeta";
import PostList from "./PostList";
import Signup from "@/app/digest/Signup";
import { guestDigestEnabled } from "@/lib/env";

export default function ArticleIndex({ posts, tag }: { posts: BlogPost[]; tag?: string }) {
  const selection = tag ? posts.filter(p => p.tags.includes(tag)) : posts;
  return (
    <>
      <PageMasthead left="Marketing Academy · Blog" right={selection.length + (selection.length === 1 ? " article" : " articles")} />
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 pb-20 sm:pt-16">
        <div className="flex items-end justify-between gap-3">
          <h1 className="font-serif text-4xl sm:text-7xl tracking-tight text-balance">
            {tag ? tagLabel(tag) + " articles" : "Marketing blog"}
          </h1>
          <a href="/feed.xml" className="inline-flex items-center gap-2 py-2 font-data text-sm text-[var(--accent)] hover:underline">
            <Rss size={15} aria-hidden="true" /> RSS
          </a>
        </div>
        <p className="mt-4 text-lg text-[var(--muted-foreground)] text-pretty">
          {tag ? "Explore this topic through examples, lessons and projects." : "Practical guides for your next campaign, career move or day of study."}
        </p>
        <PostList posts={selection} key={tag ?? "all"}>
          <nav aria-label="Article topics" className="flex flex-wrap gap-x-5 gap-y-1 font-ui-sans text-sm">
            {["", ...getTags(posts)].map(t => (
              <Link key={t} href={t ? "/blog/tag/" + t : "/blog"}
                aria-current={(tag ?? "") === t ? "page" : undefined}
                className="py-2 border-b-2 border-transparent hover:text-[var(--accent)] aria-[current=page]:border-[var(--accent)] aria-[current=page]:text-[var(--accent)] aria-[current=page]:font-semibold">
                {t ? tagLabel(t) : "All articles"}
              </Link>
            ))}
          </nav>
        </PostList>
        {!tag && guestDigestEnabled() && <Signup />}
      </div>
    </>
  );
}
