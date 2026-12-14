"use client";

import Fuse from "fuse.js";
import { useEffect, useState } from "react";
import { CATEGORY_INDEX } from "@/lib/category-index";
import type { CommandEntry } from "@/lib/commandIndex";

const categoryNames = new Map(CATEGORY_INDEX.map(c => [c.slug, c.title]));

export function createSearch(entries: CommandEntry[]) {
  const fuse = new Fuse(entries, {
    keys: [
      { name: "title", weight: 4 },
      { name: "subtitle", weight: 1 },
      { name: "category", weight: 1, getFn: item => categoryNames.get(item.category ?? "") ?? "" },
      { name: "level", weight: 0.5 },
    ],
    threshold: 0.32,
    ignoreLocation: true,
  });

  return (query: string, type = "all", category = "all", level = "all") => {
    const q = query.trim();
    const matches = q ? fuse.search(q).map(r => r.item) : entries;
    if (type === "palette") return matches;
    return matches.filter(item => {
      if (item.type === "nav" || (type !== "all" && item.type !== type)) return false;
      if (category !== "all" && item.category !== category && !item.alsoIn?.includes(category)) return false;
      return level === "all" || item.level === level;
    });
  };
}

type Search = ReturnType<typeof createSearch>;
let pending: Promise<Search> | undefined;

function loadSearch() {
  pending ??= fetch("/search/index.json")
    .then(async response => {
      if (!response.ok) throw new Error("Search index unavailable");
      return createSearch(await response.json());
    })
    .catch(error => {
      pending = undefined;
      throw error;
    });
  return pending;
}

// Reuse the request and Fuse instance between /search and Ctrl+K.
export function useSearchIndex(enabled: boolean) {
  const [search, setSearch] = useState<Search>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!enabled || search || failed) return;
    let current = true;
    loadSearch().then(
      result => { if (current) setSearch(() => result); },
      () => { if (current) setFailed(true); },
    );
    return () => { current = false; };
  }, [enabled, failed, search]);
  return { search, failed, retry: () => setFailed(false) };
}
