import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { it } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import NarrationPlayer from "@/components/NarrationPlayer";
import { getPostAudio } from "@/lib/article-audio";
import recordings from "@/lib/blog-audio.json";

it("matches each narration to the current article and versioned public MP3", () => {
  const files = readdirSync("public/audio/blog").filter(file => file.endsWith(".mp3"));
  assert.deepEqual(files.sort(), recordings.map(({ slug }) => slug + ".mp3").sort());
  for (const { slug, seconds, audioHash, chapters } of recordings) {
    const bytes = readFileSync(`public/audio/blog/${slug}.mp3`);
    assert.equal(createHash("sha256").update(bytes).digest("hex"), audioHash, slug);
    // All current recordings are 80 kbps CBR. Allow for headers and rounding.
    assert.ok(seconds > 0 && Math.abs(bytes.length / 10000 - seconds) < 1, slug);
    const article = readFileSync(`src/content/blog/${slug}.mdx`, "utf8");
    const titles = Array.from(article.matchAll(/^#{2,6} (.+)$/gm), match => match[1]);
    assert.deepEqual(chapters.map(ch => ch.title), ["Introduction", ...titles]);
    assert.equal(chapters[0].start, 0);
    chapters.forEach(({ start }, i) => {
      assert.ok(start < seconds && (!i || start > chapters[i - 1].start), slug);
    });
    assert.deepEqual(getPostAudio(slug), {
      src: `/audio/blog/${slug}.mp3?v=${audioHash.slice(0, 12)}`, seconds, chapters,
    }, `Check the recording after editing ${slug}`);
  }
  assert.equal(getPostAudio("unrecorded-post"), null);
  assert.equal(getPostAudio("../seo/keyword-research"), null);
});

it("offers labelled playback with no autoplay or audio preload", () => {
  const html = renderToStaticMarkup(createElement(NarrationPlayer, {
    kind: "article",
    src: "/example.mp3", seconds: 389,
    chapters: [{ title: "Introduction", start: 0 }, { title: "Worked example", start: 75.12 }],
  }));
  assert.match(html, /<audio [^>]*preload="none"/);
  assert.doesNotMatch(html, /autoplay/i);
  assert.match(html, /Listen to this article/);
  assert.match(html, /AI narration/);
  assert.match(html, /aria-label="Playback speed"/);
  assert.match(html, /aria-label="Play Worked example at 1:15"/);
  assert.match(html, /aria-valuetext="0:00 of 6:29"/);
  assert.match(html, /<noscript>.*href="\/example.mp3"/);
});
