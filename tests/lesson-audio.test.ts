import { it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { canonicalLessonId, flatLessons, uniqueLessonCount } from "@/lib/curriculum";
import NarrationPlayer from "@/components/NarrationPlayer";
import { getLessonAudio } from "@/lib/lesson-audio";

it("uses the spoken title, headings, label and example without reading markup, answers or URLs", async () => {
  const { scriptFor } = await import("../scripts/lesson-speech.mjs");
  const passages = scriptFor(`export const lessonMeta = { title: "Private metadata" }

# How to measure results

## Make a decision

See [the example](https://example.org/path) before you begin.

<Callout type="info" title="One more thing">
Try this question.
</Callout>

<InAction companyName="Example" where="A cafe" why="Slow mornings" what="Test a sign" benefit="More sales" timeframe="June" source="https://example.org/source" />

| Plan | Cost |
| --- | --- |
| Starter | $20 |

\`\`\`js
const skipCode = true;
\`\`\`

<Quiz questions={[{answer: "skipQuiz"}]} />
<ResourceList resources={[{title: "skipLinks"}]} />
`, "Fallback title");
  const words = passages.map(p => p.text).join(" ");
  assert.deepEqual(passages.filter(p => p.chapter).map(p => p.chapter), ["Introduction", "Make a decision"]);
  for (const phrase of ["How to measure results", "See the example", "One more thing", "Try this question", "More sales", "Starter. Cost: 20 dollars"]) {
    assert.ok(words.includes(phrase), words);
  }
  assert.doesNotMatch(words, /Private metadata|example.org|https|skipCode|skipQuiz|skipLinks/);
});

it("reads the marketing concepts and amounts aloud and preserves the example flow", async () => {
  const { scriptFor, speak } = await import("../scripts/lesson-speech.mjs");
  assert.equal(speak("SEO, CTR and ROAS"), "S E O, C T R and return on ad spend");
  assert.equal(speak("$1.5 million and ₹1,200 at 12.5%"), "1.5 million dollars and 1200 rupees at 12.5 percent");
  const lesson = readFileSync("src/content/fundamentals/what-is-marketing.mdx", "utf8");
  const text = scriptFor(lesson, "Marketing").map(p => p.text).join(" ");
  assert.match(text, /Start by understanding your customer/);
  assert.match(text, /What you learn takes you back to the customer/);
  assert.equal(speak("CAC = Spend / New customers"), "C eigh C equals Spend divided by New customers");
  assert.equal(speak("E-E-A-T, 404 errors and robots.txt"), "E E eigh T, four oh four errors and robots dot text");
  assert.equal(speak("A report from Ahrefs on AI and hreflang"), "A report from H refs on eigh I and H ref lang");
  assert.equal(speak("H1 and LLMO"), "H one and L L M O");
  assert.doesNotMatch(text, /RefreshCw|ResourceList|youtube\.com/);
});

it("routes every cross-listing to the same optional recording and hides stale audio", () => {
  const lessons = flatLessons();
  const keys = new Set(lessons.map(l => canonicalLessonId(l.categorySlug, l)));
  assert.equal(keys.size, uniqueLessonCount());
  assert.equal(keys.size, lessons.filter(l => !l.sourceCategory).length);
  assert.equal(getLessonAudio("..", "anything", ""), null);
  assert.equal(getLessonAudio("fundamentals", "unknown-post", ""), null);
  for (const lesson of lessons) {
    const key = canonicalLessonId(lesson.categorySlug, lesson);
    if (lesson.sourceCategory) {
      assert.equal(key, lesson.sourceCategory + "/" + lesson.slug);
      assert.ok(lessons.some(l => !l.sourceCategory && l.categorySlug === lesson.sourceCategory && l.slug === lesson.slug));
    }
    if (!existsSync("public/audio/lessons/" + key + ".json")) continue;
    const source = readFileSync("src/content/" + key + ".mdx", "utf8");
    const category = lesson.sourceCategory ?? lesson.categorySlug;
    const media = getLessonAudio(category, lesson.slug, source);
    // Locally generated files can be behind the latest edit. The page hides those.
    if (!media) continue;
    assert.equal(getLessonAudio(category, lesson.slug, source + "changed"), null);
    assert.ok(media.src.startsWith("/audio/lessons/" + key + ".mp3?v="));
  }
});

it("labels lesson playback separately from article playback", () => {
  const html = renderToStaticMarkup(createElement(NarrationPlayer, {
    kind: "lesson", src: "/example.mp3", seconds: 175,
    chapters: [{ title: "Introduction", start: 0 }, { title: "How it works", start: 75 }],
  }));
  assert.match(html, /Listen to this lesson/);
  assert.match(html, /Play How it works at 1:15/);
  assert.doesNotMatch(html, /autoplay|Listen to this article/);
});
