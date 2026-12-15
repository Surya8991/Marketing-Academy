"use client";

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import type { BlogPost } from "@/lib/blog";
import ArticleMeta, { tagLabel } from "./ArticleMeta";
import RoadmapCover from "./RoadmapCover";

const PAGE_SIZE = 12;

export default function PostList({ posts, children }: { posts: BlogPost[]; children: ReactNode }) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const top = useRef<HTMLDivElement>(null);
  const words = query.toLowerCase().trim().split(/\s+/);
  const matches = posts.filter(p => {
    const entry = [p.title, p.description, ...p.tags.map(tagLabel)].join(" ").toLowerCase();
    return words.every(word => entry.includes(word));
  });
  const visible = matches.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const lead = !query.trim() && page === 0 && visible[0]?.slug === "30-day-marketing-roadmap" ? visible[0] : null;

  function goTo(next: number) {
    setPage(next);
    top.current?.focus({ preventScroll: true });
    top.current?.scrollIntoView({ block: "start" });
  }

  return (
    <div ref={top} tabIndex={-1} className="mt-8 scroll-mt-20 focus:outline-none">
      <div className="flex flex-col-reverse lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[var(--border)]">
        {children}
        <label className="flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2.5 focus-within:border-[var(--accent)]">
          <Search size={17} className="text-[var(--muted-foreground)]" aria-hidden="true" />
          <input className="w-full lg:w-52 outline-none bg-transparent text-base lg:text-sm" type="search"
            aria-label="Search articles" placeholder="Search articles" value={query}
            onChange={e => { setQuery(e.target.value); setPage(0); }} />
        </label>
      </div>
      <p role="status" className="sr-only">{matches.length} results, page {page + 1}</p>
      {lead && (
        <Link href={"/blog/" + lead.slug} className="group grid gap-6 md:grid-cols-2 md:gap-10 items-center py-8 sm:py-10">
          <RoadmapCover />
          <div>
            <p className="font-data text-xs text-[var(--accent)] mb-4">Featured guide · {tagLabel(lead.tags[0])}</p>
            <h2 className="font-serif text-3xl lg:text-5xl leading-[1.08] tracking-tight text-balance group-hover:text-[var(--accent)]">{lead.title}</h2>
            <p className="mt-4 mb-5 leading-relaxed text-[var(--muted-foreground)]">{lead.description}</p>
            <ArticleMeta post={lead} />
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)]">
              Read the guide <ArrowRight size={16} aria-hidden="true" />
            </span>
          </div>
        </Link>
      )}
      <div className="grid md:grid-cols-2 gap-x-12">
        {visible.filter(p => p !== lead).map(p => (
          <Link key={p.slug} href={"/blog/" + p.slug}
            className="group flex flex-col border-t border-[var(--border)] py-7 sm:py-9">
            <div className="flex items-center justify-between text-[var(--accent)] mb-4">
              <span className="font-data text-xs">{p.tags.map(tagLabel).join(" · ")}</span>
              <ArrowRight size={19} aria-hidden="true" className="motion-safe:transition-transform group-hover:translate-x-1" />
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight text-balance group-hover:text-[var(--accent)]">{p.title}</h2>
            <p className="mt-3 mb-5 grow leading-relaxed text-[var(--muted-foreground)]">{p.description}</p>
            <ArticleMeta post={p} />
          </Link>
        ))}
      </div>
      {!matches.length && (
        <div className="text-center py-16">
          <h2 className="font-serif text-3xl">No matching articles</h2>
          <button type="button" className="py-3 text-[var(--accent)] underline" onClick={() => setQuery("")}>Clear search</button>
        </div>
      )}
      {matches.length > PAGE_SIZE && (
        <nav aria-label="Article pages" className="flex items-center justify-between border-t border-[var(--border)] text-sm">
          <button className="py-4 text-[var(--accent)] disabled:opacity-50" disabled={!page} onClick={() => goTo(page - 1)}>Previous</button>
          Page {page + 1} of {Math.ceil(matches.length / PAGE_SIZE)}
          <button className="py-4 text-[var(--accent)] disabled:opacity-50" disabled={(page + 1) * PAGE_SIZE >= matches.length} onClick={() => goTo(page + 1)}>Next</button>
        </nav>
      )}
    </div>
  );
}
