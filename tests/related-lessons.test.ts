import assert from "node:assert/strict";
import { test } from "node:test";
import { selectRelatedLessons } from "@/components/RelatedLessons";
import { canonicalLessonId, flatLessons, getLessonNav } from "@/lib/curriculum";

test("curated suggestions take priority, resolve across categories and exclude adjacent links", () => {
  const picks = selectRelatedLessons({
    category: "seo",
    slug: "search-intent",
    slugs: ["keyword-research", "search-intent", "on-page-seo", "clv", "technical-seo", "clv", "unknown"],
  });
  assert.deepEqual(picks.map((p) => p.id), ["email/clv", "seo/technical-seo"]);
});

test("fallback suggestions avoid the current lesson and both neighbors on every route", () => {
  for (const current of flatLessons()) {
    const { slug, categorySlug: category } = current;
    const { prev, next } = getLessonNav(category, slug);
    const blocked = new Set([current, prev, next].flatMap((l) => l ? [canonicalLessonId(category, l)] : []));
    const picks = selectRelatedLessons({ category, slug, slugs: [...blocked].map((id) => id.split("/")[1]) });
    assert.equal(picks.length, 3);
    for (const { id } of picks) {
      assert.ok(!blocked.has(id), `Unexpected duplicate ${id} on ${category}/${slug}`);
      blocked.add(id);
    }
  }
});
