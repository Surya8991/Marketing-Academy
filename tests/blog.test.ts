import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { getAllPosts, getPostBySlug, getTags, parsePost } from "@/lib/blog";
import { AUTHOR } from "@/lib/author";
import { flatLessons } from "@/lib/curriculum";
import { LESSON_DATES } from "@/lib/lesson-dates";
import { SITE_URL } from "@/lib/site";
import sitemap from "@/app/sitemap";
import { GET as manifest } from "@/app/llms.txt/route";

const posts = getAllPosts();

describe("blog", () => {
  it("indexes the launch guides with stable slugs, dates and reading estimates", () => {
    assert.ok(posts.length >= 5);
    assert.equal(new Set(posts.map(p => p.title)).size, posts.length);
    for (const [index, post] of posts.entries()) {
      if (index) assert.ok(post.publishedAt <= posts[index - 1].publishedAt);
      assert.equal(post.author, AUTHOR.name);
      assert.ok(post.minutes > 0);
      assert.deepEqual(getPostBySlug(post.slug), post);
      assert.ok(!LESSON_DATES["blog/" + post.slug]);
    }
    assert.equal(getPostBySlug("../seo/keyword-research"), undefined);
  });

  it("rejects malformed metadata, inconsistent dates and unsafe topic paths", () => {
    const source = readFileSync("src/content/blog/30-day-marketing-roadmap.mdx", "utf8");
    const metadata = JSON.parse(source.match(/postMeta\s*=\s*(\{[\s\S]*?\});/)![1]);
    for (const patch of [{ tags: ["../"] }, { tags: [] }, { publishedAt: "2026-02-30" },
      { updatedAt: "2000-01-01" }, { title: "" }]) {
      assert.throws(() => parsePost("sample", "export const postMeta = " + JSON.stringify({ ...metadata, ...patch }) + ";\nBody"));
    }
    assert.throws(() => parsePost("sample", "export const postMeta = { title: fn() };\nBody"));
  });

  it("links to real canonical lessons and cited sources without adding a second H1", () => {
    const canonical = new Set(flatLessons().filter(l => !l.sourceCategory).map(l => l.categorySlug + "/" + l.slug));
    for (const { slug } of posts) {
      const source = readFileSync("src/content/blog/" + slug + ".mdx", "utf8");
      assert.doesNotMatch(source, /^#\s/m);
      assert.match(source, /\]\(https:\/\//);
      const links = new Set([...source.matchAll(/\]\(\/learn\/([a-z0-9-]+\/[a-z0-9-]+)[#)]/g)].map(m => m[1]));
      assert.ok(links.size >= 2, slug);
      for (const link of links) assert.ok(canonical.has(link), link);
    }
  });

  it("publishes every reader and topic in the sitemap and the latest posts in llms.txt", async () => {
    const items = await sitemap();
    const urls = new Map(items.map(item => [item.url, item.lastModified]));
    const blog = SITE_URL + "/blog";
    assert.ok(urls.has(blog));
    for (const tag of getTags(posts)) assert.ok(urls.has(blog + "/tag/" + tag));
    for (const post of posts) assert.equal(urls.get(blog + "/" + post.slug), post.updatedAt);
    const body = await manifest().text();
    for (const post of posts.slice(0, 5)) assert.ok(body.includes(blog + "/" + post.slug));
  });
});
