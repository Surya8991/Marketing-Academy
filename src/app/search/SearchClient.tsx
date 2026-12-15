"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { CATEGORY_INDEX } from "@/lib/category-index";
import { useSearchIndex } from "@/lib/useSearchIndex";
import LevelBadge from "@/components/LevelBadge";
import SearchQuerySync from "@/components/SearchQuerySync";

const TYPES = {
  all: "All results",
  lesson: "Lessons",
  article: "Articles",
  track: "Tracks",
  project: "Projects",
  glossary: "Glossary",
  tool: "Tools",
};
const PAGE_SIZE = 30;

const LEVELS = ["Beginner", "Intermediate", "Advanced"] as const;

type ChipProps = {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
};

function Chip({ active, onClick, children }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={[
        "rounded-full px-3 py-1 text-sm font-medium cursor-pointer transition-colors whitespace-nowrap shrink-0",
        active
          ? "bg-[var(--accent)] text-[var(--accent-foreground)]"
          : "border border-[var(--border)] text-[var(--muted-foreground)] hover:border-[var(--accent)]",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

export default function SearchClient() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [activeLevel, setActiveLevel] = useState<string>("all");

  const [type, setType] = useState("all");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const lessonFilters = activeCategory !== "all" || activeLevel !== "all";
  const showEmptyState = !query.trim() && type === "all" && !lessonFilters;
  const { search, failed, retry } = useSearchIndex(!showEmptyState);
  const filteredResults = useMemo(
    () => search && !showEmptyState ? search(query, type, activeCategory, activeLevel) : [],
    [search, query, type, activeCategory, activeLevel, showEmptyState],
  );

  function chooseType(value: string) {
    setType(value);
    setActiveCategory("all");
    setActiveLevel("all");
    setLimit(PAGE_SIZE);
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-semibold text-[var(--foreground)] mb-2">Search the academy</h1>
      <p className="text-[var(--muted-foreground)] mb-8">
        Find lessons, articles, tracks, practice projects, glossary terms and tools.
      </p>

      <SearchQuerySync onQuery={setQuery} />
      <div className="relative mb-6">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)] pointer-events-none"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setLimit(PAGE_SIZE); }}
          placeholder="Search for a topic, concept, or tool…"
          aria-label="Search the academy"
          autoFocus
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] text-sm"
        />
      </div>

      <div className="flex flex-wrap gap-2 mb-5" role="group" aria-label="Result type">
        {Object.entries(TYPES).map(([value, label]) => (
          <Chip
            key={value}
            active={value === (lessonFilters ? "lesson" : type)}
            onClick={() => chooseType(value)}
          >
            {label}
          </Chip>
        ))}
      </div>

      {(type === "all" || type === "lesson") && (
        <fieldset className="min-w-0">
          <legend className="text-xs text-[var(--muted-foreground)] mb-2">Filter lessons by topic and level</legend>
          <div className="relative mb-3">
            <div className="overflow-x-auto flex gap-2 pb-2 -mx-1 px-1">
              <Chip active={activeCategory === "all"} onClick={() => setActiveCategory("all")}>
                All topics
              </Chip>
              {CATEGORY_INDEX.map((cat) => (
                <Chip
                  key={cat.slug}
                  active={activeCategory === cat.slug}
                  onClick={() => { setActiveCategory(cat.slug); setLimit(PAGE_SIZE); }}
                >
                  {cat.title}
                </Chip>
              ))}
            </div>
          </div>

          {/* Level filter chips */}
          <div className="relative mb-6">
            <div className="overflow-x-auto flex gap-2 pb-2 -mx-1 px-1">
              <Chip active={activeLevel === "all"} onClick={() => setActiveLevel("all")}>
                All Levels
              </Chip>
              {LEVELS.map((level) => (
                <Chip
                  key={level}
                  active={activeLevel === level}
                  onClick={() => { setActiveLevel(level); setLimit(PAGE_SIZE); }}
                >
                  {level}
                </Chip>
              ))}
            </div>
          </div>

        </fieldset>
      )}
      {showEmptyState ? (
        <div>
          <p className="text-xs text-[var(--muted-foreground)] mb-4 font-data">Browse by topic</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {CATEGORY_INDEX.map((cat, idx) => (
              <Link
                key={cat.slug}
                href={`/learn/${cat.slug}`}
                className="flex items-center gap-3 p-3 rounded-xl border border-[var(--border)] bg-[var(--card)] hover:border-[var(--accent)] transition-colors group"
              >
                <span className="font-data text-xs text-[var(--muted-foreground)] tabular-nums shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate group-hover:text-[var(--accent)] transition-colors">{cat.title}</p>
                  <p className="text-xs text-[var(--muted-foreground)] tabular-nums">{cat.lessonCount} lessons</p>
                </div>
                <ArrowRight size={14} strokeWidth={1.5} className="shrink-0 text-[var(--muted-foreground)] ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            ))}
          </div>
        </div>
      ) : failed ? (
        <p role="alert">Search is unavailable. <button className="underline" onClick={retry}>Try again</button></p>
      ) : !search ? (
        <p role="status">Loading search…</p>
      ) : (
        <>
          {/* Result count */}
          <p className="text-xs text-[var(--muted-foreground)] mb-4">
            {query.trim()
              ? `${filteredResults.length} result${filteredResults.length !== 1 ? "s" : ""} for "${query.trim()}"`
              : `${filteredResults.length} result${filteredResults.length !== 1 ? "s" : ""}`}
          </p>

          {/* Results */}
          {filteredResults.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-[var(--muted-foreground)] text-lg">No results found for that search.</p>
              <p className="text-[var(--muted-foreground)] text-sm mt-2">Try a different term, e.g. &ldquo;funnel&rdquo;, &ldquo;email&rdquo;, &ldquo;TikTok&rdquo;</p>
            </div>
          ) : (
            <ul className="divide-y divide-[var(--border)]">
              {filteredResults.slice(0, limit).map(item => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    prefetch={false}
                    className="flex items-start justify-between gap-4 py-4 group"
                  >
                    <div className="min-w-0">
                      <p className="text-xs text-[var(--muted-foreground)] mb-1 capitalize">
                        {item.type}
                        {item.category && ` · ${CATEGORY_INDEX.find(cat => cat.slug === item.category)?.title}`}
                      </p>
                      <p className="font-medium group-hover:text-[var(--accent)] transition-colors break-words">
                        {item.title}
                      </p>
                      <p className="text-sm text-[var(--muted-foreground)] mt-0.5 line-clamp-2">
                        {item.subtitle}
                      </p>
                    </div>
                    {item.level ? <LevelBadge level={item.level} className="shrink-0 mt-1" />
                      : <ArrowRight size={16} className="mt-1 shrink-0 text-[var(--muted-foreground)]" />}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {filteredResults.length > limit && (
            <button className="mt-4 underline" onClick={() => setLimit(n => n + PAGE_SIZE)}>Show more results</button>
          )}
        </>
      )}
    </div>
  );
}
