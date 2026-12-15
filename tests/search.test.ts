import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { GET } from "@/app/search/index.json/route";
import { getAllPosts } from "@/lib/blog";
import { buildCommandIndex } from "@/lib/commandIndex";
import { createSearch } from "@/lib/useSearchIndex";
import { CATEGORIES, uniqueLessonCount } from "@/lib/curriculum";
import { GLOSSARY_TERMS } from "@/lib/glossary";
import { projectCatalog } from "@/lib/project-catalog";
import { TOOLS } from "@/lib/tools-directory";
import { TRACKS } from "@/lib/tracks";

describe("Academy search and command palette", () => {
  const entries = buildCommandIndex();
  const search = createSearch(entries);

  it("publishes a unique URL for each result and keeps full project data server-side", async () => {
    const rows = await GET().json();
    assert.equal(rows.length, entries.length);
    assert.equal(new Set(entries.map(item => item.href)).size, entries.length);
    assert.deepEqual(search("", "article").map(a => a.href), getAllPosts().map(p => "/blog/" + p.slug));
    assert.equal(search("", "lesson").length, uniqueLessonCount());
    assert.equal(search("", "track").length, TRACKS.length);
    assert.equal(search("", "glossary").length, GLOSSARY_TERMS.length);
    assert.equal(search("", "tool").length, new Set(TOOLS.map(t => t.name)).size);
    assert.deepEqual(search("", "project").map(p => p.href),
      projectCatalog.map(p => `/projects/${p.category}/${p.id}`));
    assert.ok(rows.every((row: object) => !("conceptsCovered" in row) && !("steps" in row)));
  });

  it("finds each content type by title in both interfaces and reserves navigation for the palette", () => {
    for (const type of ["lesson", "track", "glossary", "tool", "project", "article"]) {
      const sample = entries.find(e => e.type === type)!;
      assert.ok(search(sample.title).slice(0, 8).some(item => item.href === sample.href));
      assert.ok(search(sample.title, "palette").slice(0, 8).some(item => item.href === sample.href));
    }
    assert.ok(search("", "palette").some(e => e.type === "nav"));
    assert.ok(search("").every(e => e.type !== "nav"));
    assert.deepEqual(search("unknown-zzzzzzzzzzzzzzzzzzzzz"), []);
  });

  it("keeps cross-listed lessons in either topic and filters by level", () => {
    for (const category of CATEGORIES) {
      const matches = search("", "all", category.slug);
      assert.equal(matches.length, category.lessons.length);
      assert.deepEqual(search("", "all", category.slug, "Beginner"),
        matches.filter(item => item.level === "Beginner"));
    }
  });

  it("sends tool names to the paginated directory as exact query values", () => {
    for (const tool of search("", "tool")) {
      const url = new URL(tool.href, "https://example.com");
      assert.equal(url.pathname, "/tools");
      assert.equal(url.searchParams.get("q"), tool.title);
      assert.equal(url.hash, "#tool-search");
    }
  });
});
