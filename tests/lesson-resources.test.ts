import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";
import { flatLessons } from "@/lib/curriculum";
import { LESSON_RESOURCES, resolveResources, type Resource } from "@/lib/lesson-resources";

// Parse the authored literal without evaluating lesson code. This also catches
// a missing or duplicate ResourceList, the mount point for the whole section.
function authored(id: string): Resource[] {
  const mdx = readFileSync("src/content/" + id + ".mdx", "utf8");
  const lists = [...mdx.matchAll(/<ResourceList\s+resources=\{(\[[\s\S]*?\])\}\s*\/>/g)];
  assert.equal(lists.length, 1, id);
  const file = ts.createSourceFile("links.ts", lists[0][1], ts.ScriptTarget.Latest);
  const statement = file.statements[0];
  assert.ok(ts.isExpressionStatement(statement) && ts.isArrayLiteralExpression(statement.expression), id);
  return statement.expression.elements.map(element => {
    assert.ok(ts.isObjectLiteralExpression(element), id);
    const resource: Record<string, string | boolean> = {};
    for (const prop of element.properties) {
      if (!ts.isPropertyAssignment(prop) || !ts.isIdentifier(prop.name)) continue;
      const value = prop.initializer;
      if (ts.isStringLiteralLike(value)) resource[prop.name.text] = value.text;
      if (prop.name.text === "free") resource.free = value.kind === ts.SyntaxKind.TrueKeyword;
    }
    return resource as Resource;
  });
}

test("every canonical lesson offers each regional language by direct pick or explicit channel search", () => {
  for (const { categorySlug, slug, sourceCategory } of flatLessons()) {
    if (sourceCategory) continue;
    const id = categorySlug + "/" + slug;
    const { data, searches } = resolveResources(authored(id), categorySlug, slug);
    for (const lang of ["hi", "ta", "te"] as const) {
      assert.equal(searches.filter(s => s.lang === lang).length, data.videos[lang].length ? 0 : 1, id + " " + lang);
    }
    const videos = Object.values(data.videos).flat();
    for (const video of videos) {
      const url = new URL(video.url);
      const videoId = url.hostname === "youtu.be" ? url.pathname.slice(1) : url.searchParams.get("v");
      assert.match(videoId ?? "", /^[A-Za-z0-9_-]{11}$/, id + " " + video.url);
    }
    const links = [...videos, ...data.articles, ...data.docs, ...data.tools, ...searches];
    assert.equal(new Set(links.map(r => r.url)).size, links.length, id);
    for (const link of searches) assert.ok(new URL(link.url).searchParams.get("query"), id);
  }
});

test("missing curated data uses authored docs and tools without miscounting channel links", () => {
  const { data, searches } = resolveResources(authored("seo/mobile-first-indexing"), "seo", "mobile-first-indexing");
  assert.ok(data.docs.some(d => d.url.includes("9012289")));
  assert.ok(data.tools.some(d => d.url.endsWith("rich-results")));
  assert.equal(searches.length, 3);
  assert.equal(Object.values(data.videos).flat().length, 0);
});

test("same slug in PR and product marketing keeps distinct resources", () => {
  const picks = ["pr-communications", "product-marketing"].map(category =>
    resolveResources(authored(category + "/analyst-relations"), category, "analyst-relations").data);
  assert.ok(picks.every(p => p.videos.en.length && p.articles.length));
  assert.notDeepEqual(picks[0].videos.en, picks[1].videos.en);
  assert.notDeepEqual(picks[0].articles, picks[1].articles);
});

test("paid, duplicate and unsafe links are excluded", () => {
  const link: Resource = { title: "Example", type: "article", free: true, url: "https://example.org/" };
  const { data } = resolveResources([link, link, { ...link, url: "javascript:void(0)" },
    { ...link, url: "https://example.org/course", free: false }]);
  assert.deepEqual(data.articles, [{ title: link.title, url: link.url }]);
});

test("lesson difficulty matches the canonical catalog", () => {
  for (const { categorySlug, slug, level, sourceCategory } of flatLessons()) {
    if (sourceCategory) continue;
    const id = categorySlug + "/" + slug;
    const mdx = readFileSync("src/content/" + id + ".mdx", "utf8");
    assert.equal(mdx.match(/^\s*level:\s*"(\w+)"/m)?.[1], level, id);
  }
});

test("an explicit language in a curated video title matches its tab", () => {
  const markers = { hi: /\bhindi\b|हिंदी|हिन्दी/i, ta: /\btamil\b|தமிழ்/i,
    te: /\btelugu\b|తెలుగు/i, en: /\bin english\b|\(english\)/i };
  for (const [key, data] of Object.entries(LESSON_RESOURCES)) {
    for (const [lang, videos] of Object.entries(data.videos)) {
      for (const video of videos) {
        const labels = Object.entries(markers).filter(([, re]) => re.test(video.title));
        if (labels.length === 1) assert.equal(lang, labels[0][0], key + " " + video.title);
      }
    }
  }
});
