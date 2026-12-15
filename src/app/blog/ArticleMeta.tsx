import type { BlogPost } from "@/lib/blog";

export function tagLabel(tag: string) {
  if (tag === "ai-search") return "AI search";
  if (tag === "seo") return "SEO";
  return tag[0].toUpperCase() + tag.slice(1).replaceAll("-", " ");
}

const dates = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
});

export default function ArticleMeta({ post, full = false }: { post: BlogPost; full?: boolean }) {
  return (
    <div className="flex flex-wrap gap-x-3 gap-y-1 items-center font-data text-xs text-[var(--muted-foreground)]">
      <time dateTime={post.publishedAt}>{full && "Published "}{dates.format(new Date(post.publishedAt))}</time>
      {full && post.updatedAt !== post.publishedAt && (
        <time dateTime={post.updatedAt}>Updated {dates.format(new Date(post.updatedAt))}</time>
      )}
      <span aria-hidden="true">·</span>
      <span>{post.minutes} min read</span>
    </div>
  );
}
