import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { LESSON_SEO } from "@/lib/lesson-seo";
import { CATEGORIES } from "@/lib/curriculum";
import { fitTitle } from "@/lib/site";

const documentTitle = (name: string) => {
  const t = fitTitle(name);
  return typeof t === "string" ? t + " | Marketing Academy" : t.absolute;
};

test("lesson search overrides point at canonical lesson files", () => {
  for (const key of Object.keys(LESSON_SEO)) {
    const file = path.join(process.cwd(), "src", "content", `${key}.mdx`);
    assert.ok(fs.existsSync(file), `${key}: no lesson at src/content/${key}.mdx (use sourceCategory/slug)`);
    const [category, slug] = key.split("/");
    const listed = CATEGORIES.find(c => c.slug === category)?.lessons.find(l => l.slug === slug);
    assert.ok(listed && !listed.sourceCategory, `${key}: must be the canonical listing, not a cross-listing`);
  }
});

test("lesson search titles fit the title budget without truncation and stay unique", () => {
  const seen = new Set<string>();
  for (const [key, { title }] of Object.entries(LESSON_SEO)) {
    if (!title) continue;
    assert.ok(title.length <= 60, `${key}: title is ${title.length} characters`);
    const doc = documentTitle(title);
    assert.ok(doc.length <= 60, `${key}: document title "${doc}" is over 60 characters`);
    assert.ok(!doc.endsWith("…"), `${key}: title would be truncated`);
    assert.ok(!seen.has(title), `${key}: duplicate title`);
    seen.add(title);
  }
});

test("lesson search descriptions are complete sentences that fit a snippet", () => {
  for (const [key, { description }] of Object.entries(LESSON_SEO)) {
    if (!description) continue;
    assert.ok(description.length >= 110 && description.length <= 160, `${key}: description is ${description.length} characters (want 110-160)`);
    assert.match(description, /[.?!]$/, `${key}: description should end with punctuation`);
  }
});

test("category search titles and descriptions fit", () => {
  for (const cat of CATEGORIES) {
    if (cat.seoTitle) {
      const doc = documentTitle(cat.seoTitle);
      assert.ok(doc.length <= 60 && !doc.endsWith("…"), `${cat.slug}: "${doc}"`);
    }
    if (cat.metaDescription) assert.ok(cat.metaDescription.length <= 160, `${cat.slug}: metaDescription is ${cat.metaDescription.length} characters`);
  }
});
