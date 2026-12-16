import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { flatLessons } from "@/lib/curriculum";
import { QUIZZES } from "@/lib/quizzes";

function lesson(id: string) {
  return readFileSync("src/content/" + id + ".mdx", "utf8");
}

test("only the route owns the five-question quiz and completion anchor", () => {
  for (const { categorySlug, slug, sourceCategory } of flatLessons()) {
    if (sourceCategory) continue;
    const id = categorySlug + "/" + slug;
    assert.equal(QUIZZES[id]?.length, 5, id);
    assert.doesNotMatch(lesson(id), /<Quiz\b|id=["']quiz-section["']/, id);
  }
});

test("the former inline quizzes remain available as ungraded practice", () => {
  for (const [id, count] of Object.entries({
    "analytics/ai-powered-insights": 1,
    "growth/product-led-sales": 1,
    "social/creator-economy-strategy": 1,
    "email/ai-email-personalization-scale": 3,
    "psychology/parasocial-relationships-marketing": 1,
  })) {
    const block = lesson(id).match(/<PracticeCheck\b[\s\S]*?\/>/)?.[0] ?? "";
    assert.equal(block.match(/\bquestion:/g)?.length, count, id);
    assert.doesNotMatch(block, /\b(category|slug)=/, id);
  }
});

test("saved diagram fragments remain available after heading cleanup", () => {
  for (const [id, fragment] of Object.entries({
    "copywriting/cta-copy": "mermaid-decision-tree-writing-a-vsf-cta",
    "cro/urgency-design": "mermaid-urgency-decision-flow",
    "product-marketing/pricing-packaging": "mermaid-diagram-pricing-feedback-loop",
  })) {
    const mdx = lesson(id);
    assert.ok(mdx.includes('id="' + fragment + '"'), id);
    assert.doesNotMatch(mdx, /^## .*Mermaid/m, id);
  }
});
