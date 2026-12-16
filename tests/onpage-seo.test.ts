import { test } from "node:test";
import assert from "node:assert/strict";
import { fitTitle, clip, pageShare, SITE_URL } from "@/lib/site";
import { projectCatalog } from "@/lib/project-catalog";
import { TRACKS } from "@/lib/tracks";
import { generateMetadata as comparison } from "@/app/compare/[slug]/page";
import { generateMetadata as trackQuiz } from "@/app/tracks/[slug]/quiz/page";
import { metadata as projects } from "@/app/projects/page";

test("short project titles stay distinct and fit the document title budget", () => {
  const seen = new Set<string>();
  for (const row of projectCatalog) {
    const title = fitTitle(row.title);
    const actual = typeof title === "string" ? title + " | Marketing Academy" : title?.absolute;
    assert.ok(actual && actual.length <= 60, row.id);
    assert.ok(!seen.has(actual), actual);
    seen.add(actual);
  }
  assert.ok(projects.description && projects.description.length <= 160);
  assert.equal(clip("x".repeat(90), 60).length, 60);
});

test("page previews use the canonical URL and preserve the full topic", async () => {
  const title = "A long marketing project title that needs to fit the document title budget";
  const preview = pageShare("/projects", "Summary", title);
  assert.equal(preview.openGraph.title, title);
  assert.equal(preview.twitter.title, title);
  assert.equal(preview.openGraph.url, SITE_URL + "/projects");
  const alias = await comparison({ params: Promise.resolve({ slug: "ga4-vs-mixpanel" }) });
  assert.equal(alias.openGraph?.url, SITE_URL + "/compare/google-analytics-4-vs-mixpanel");
  assert.equal(alias.openGraph?.url, alias.alternates?.canonical);
  for (const { slug } of TRACKS) {
    const meta = await trackQuiz({ params: Promise.resolve({ slug }) });
    assert.equal(meta.openGraph?.url, SITE_URL + "/tracks/" + slug + "/quiz");
    assert.equal(meta.openGraph?.url, meta.alternates?.canonical);
    assert.ok(meta.description && meta.description.length <= 160);
  }
});
