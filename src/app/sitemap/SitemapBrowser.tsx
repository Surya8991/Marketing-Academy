"use client";

import { useState } from "react";
import { ChevronRight, FileCode2, Search } from "lucide-react";
import { CategoryIcon } from "@/lib/ui-icons";

type Entry = { href: string; title: string };
type Section = { id: string; title: string; groups: { name: string; links: Entry[] }[] };

function Links({ links, topics }: { links: Entry[]; topics: boolean }) {
  // Native anchors keep the full directory usable without JS or thousands of route prefetches.
  return (
    <ul className={topics ? "grid sm:grid-cols-2 xl:grid-cols-3 gap-x-5 gap-y-1" : "grid sm:grid-cols-2 gap-x-7"}>
      {links.map(link => (
        <li key={link.href}>
          <a href={link.href} aria-current={link.href === "/sitemap" ? "page" : undefined}
            className="flex items-center gap-2.5 py-2 text-sm leading-5 hover:text-accent hover:underline underline-offset-4">
            {topics && <CategoryIcon slug={link.href.slice(7)} className="shrink-0 text-accent" />}
            {link.title}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function SitemapBrowser({ sections }: { sections: Section[] }) {
  const [query, setQuery] = useState("");
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const searching = words.length > 0;
  const results = sections.map(section => {
    const groups = section.groups.map(group => ({
      name: group.name,
      links: !searching ? group.links : group.links.filter(link => {
        const text = [section.title, group.name, link.title].join(" ").toLowerCase();
        return words.every(word => text.includes(word));
      }),
    })).filter(group => group.links.length);
    const count = groups.reduce((n, group) => n + group.links.length, 0);
    return { ...section, groups, count };
  }).filter(section => section.count);
  const count = results.reduce((n, section) => n + section.count, 0);

  return (
    <>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-8 border-b border-border">
        <div>
          <h1 className="font-display text-5xl sm:text-6xl font-semibold tracking-tight">Sitemap</h1>
          <p role="status" className="text-muted-foreground mt-3">
            {searching
              ? count ? `${count.toLocaleString("en-US")} matching ${count === 1 ? "page" : "pages"}` : "No matches. Try a shorter title or a different topic."
              : `Explore all ${count.toLocaleString("en-US")} public pages in Marketing Academy.`}
          </p>
        </div>
        <label className="flex items-center gap-3 py-3 px-4 w-full md:max-w-sm rounded-xl border border-border bg-card focus-within:ring-2 focus-within:ring-accent">
          <Search size={18} aria-hidden className="text-muted-foreground shrink-0" />
          <input type="search" aria-label="Search sitemap" placeholder="Search by title or topic" value={query}
            onChange={event => setQuery(event.target.value)} className="min-w-0 flex-1 text-base bg-transparent outline-none" />
        </label>
      </div>
      {searching && <button className="mt-4 text-sm text-accent underline underline-offset-4" onClick={() => setQuery("")}>Clear search</button>}
      <div className="mt-8 grid lg:grid-cols-[15rem_1fr] gap-9 lg:gap-14 items-start">
        <nav aria-label="Sitemap sections" className="lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-auto">
          <ul className="grid sm:grid-cols-2 lg:grid-cols-1 gap-x-5">
            {results.map(({ id, title, count }) => (
              <li key={id}>
                <a href={"#" + id} className="flex items-center justify-between gap-3 py-2.5 px-2 rounded-lg text-sm font-medium hover:bg-muted hover:text-accent">
                  {title}<span className="tabular-nums text-muted-foreground text-xs">{count}</span>
                </a>
              </li>
            ))}
          </ul>
          <a className="flex items-center gap-2 text-accent text-sm font-medium border-t border-border pt-4 mt-3 px-2 hover:underline" href="/sitemap.xml">
            <FileCode2 size={16} aria-hidden /> XML sitemap
          </a>
        </nav>
        <div className="min-w-0 space-y-12">
          {results.map(({ id, title, groups, count }) => (
            <section key={id} id={id} className="scroll-mt-24">
              <h2 className="flex items-baseline gap-3 border-b border-border pb-3 mb-3 font-display text-3xl font-semibold">
                {title}<span className="font-sans text-sm font-normal text-muted-foreground">{count} {count === 1 ? "page" : "pages"}</span>
              </h2>
              {groups.map(({ name, links }) => name ? (
                <details key={name + searching} open={searching} className="border-b border-border">
                  <summary className="flex items-center cursor-pointer gap-3 py-4 font-medium hover:text-accent [&::-webkit-details-marker]:hidden">
                    <ChevronRight size={17} aria-hidden className="details-chevron shrink-0 text-accent" />
                    {name}<span className="ml-auto text-sm text-muted-foreground tabular-nums">{links.length}</span>
                  </summary>
                  <div className="pl-7 pb-4"><Links links={links} topics={false} /></div>
                </details>
              ) : <Links key={id} links={links} topics={id === "topics"} />)}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
