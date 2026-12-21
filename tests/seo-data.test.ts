/**
 * SEO/AEO data invariants (docs/SEO_AEO_GEO_FIX_PLAN_2026-11-20.md).
 */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { GLOSSARY_TERMS } from "@/lib/glossary";
import { LESSON_DATES } from "@/lib/lesson-dates";
import { parseFaq } from "@/lib/faq";
import { fitTitle, clip, SITE_URL } from "@/lib/site";
import { createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AppRouterContext, type AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { categoryCourse, FaqJsonLd, LessonQuizJsonLd } from "@/components/JsonLd";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import SitemapPage from "@/app/sitemap/page";
import { GET as manifest } from "@/app/llms.txt/route";
import Certificates, { metadata as certificatesMeta } from "@/app/certificates/page";
import InterviewQuestions from "@/app/interview-questions/page";
import InterviewTopic from "@/app/interview-questions/[category]/page";
import { INTERVIEW_SECTIONS } from "@/lib/interview-questions";
import { AUTHOR } from "@/lib/author";
import { getAllPosts } from "@/lib/blog";
import { canonicalLessonId, CATEGORIES, flatLessons } from "@/lib/curriculum";
import { projectCatalog } from "@/lib/project-catalog";
import { TOOLS } from "@/lib/tools-directory";
import { PROJECT_ASSIGNMENT } from "@/lib/projects-assignment";
import { PROJECTS_INDEX } from "@/lib/projects-index";
import { TRACKS } from "@/lib/tracks";
import About from "@/app/about/page";
import Blog from "@/app/blog/page";
import CheatSheets from "@/app/cheat-sheets/page";
import Compare from "@/app/compare/page";
import Glossary from "@/app/glossary/page";
import Projects from "@/app/projects/page";
import Tools from "@/app/tools/page";
import Tracks from "@/app/tracks/page";
import CategoryPage, { generateMetadata } from "@/app/learn/[category]/page";
import TrackDetail from "@/app/tracks/[slug]/page";

const CONTENT = path.join(process.cwd(), "src", "content");
const mdxIds = fs
  .readdirSync(CONTENT)
  .filter(c => c !== "blog")
  .flatMap((c) => fs.readdirSync(path.join(CONTENT, c)).filter((f) => f.endsWith(".mdx")).map((f) => `${c}/${f.slice(0, -4)}`));

function readSchema(page: ReactNode) {
  // CompareSelector calls useRouter during render. No navigation occurs on the server.
  const html = renderToStaticMarkup(createElement(AppRouterContext.Provider, { value: {} as AppRouterInstance }, page));
  const nodes = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(match => JSON.parse(match[1]));
  for (const node of nodes) assert.equal(node["@context"], "https://schema.org");
  return { html, nodes };
}

describe("server-rendered structured data", () => {
  const posts = getAllPosts();
  const hubs = [
    ["glossary", Glossary, "DefinedTerm", GLOSSARY_TERMS.length],
    ["tools", Tools, "SoftwareApplication", TOOLS.length],
    ["tracks", Tracks, "Course", TRACKS.length],
    ["projects", Projects, "LearningResource", projectCatalog.length],
    ["cheat-sheets", CheatSheets, "LearningResource", CATEGORIES.length + 1],
    ["compare", Compare, "WebPage", undefined],
    ["blog", Blog, "BlogPosting", posts.length],
    ["interview-questions", InterviewQuestions, "WebPage", INTERVIEW_SECTIONS.length],
  ] as const;

  for (const [slug, Page, type, total] of hubs) {
    it("matches the catalog and breadcrumb on /" + slug, () => {
      const { html, nodes } = readSchema(createElement(Page));
      const byType = (type: string) => nodes.find(node => node["@type"] === type);
      assert.equal(byType("FAQPage"), undefined);
      const crumbs = byType("BreadcrumbList").itemListElement;
      assert.deepEqual(crumbs.map((c: { item: string }) => c.item), [SITE_URL, SITE_URL + "/" + slug]);
      assert.deepEqual(crumbs.map((c: { position: number }) => c.position), [1, 2]);
      if (slug === "glossary") {
        assert.deepEqual(byType("DefinedTermSet").hasDefinedTerm, GLOSSARY_TERMS.map(t => ({
          "@type": type, name: t.term, description: t.definition, url: SITE_URL + "/glossary/" + t.slug,
        })));
        return;
      }
      const list = byType("ItemList");
      const rows = list.itemListElement;
      assert.ok(rows.length > 0);
      assert.equal(list.numberOfItems, total ?? rows.length);
      if (slug === "projects") {
        // The hub renders a full crawlable index of every project (the JSON-LD
        // ItemList above is only the featured subset), so assert complete link
        // coverage instead of a 1:1 match (TECHNICAL_SEO_AUDIT_2026-12-17 §5).
        for (const p of projectCatalog) {
          assert.ok(html.includes('href="/projects/' + p.category + '/' + p.id + '"'), p.id);
        }
      } else if (slug === "compare") {
        assert.equal(rows.length, html.split('href="/' + slug + '/').length - 1);
      } else {
        assert.equal(rows.length, total);
      }
      for (const [i, row] of rows.entries()) {
        assert.equal(row["@type"], "ListItem");
        assert.equal(row.position, i + 1);
        const item = row.item;
        assert.equal(item["@type"], type);
        if (slug === "tools") {
          const tool = TOOLS[i];
          assert.equal(item.url, tool.url);
          assert.equal(item.applicationCategory, tool.category);
          assert.equal(item.offers.name, tool.pricing);
          assert.equal(item.offers.price, ["Free", "Freemium"].includes(tool.pricing) ? 0 : undefined);
        } else {
          assert.ok(item.url.startsWith(SITE_URL + "/"));
          assert.ok(html.includes('href="' + item.url.slice(SITE_URL.length) + '"'), item.url);
        }
        if (slug === "blog") {
          assert.equal(byType("Blog").blogPost[i]["@id"], item["@id"]);
          assert.equal(item.headline, posts[i].title);
          assert.equal(item.datePublished, new Date(posts[i].publishedAt).toISOString());
          assert.equal(item.dateModified, new Date(posts[i].updatedAt).toISOString());
          assert.ok(item.image.startsWith(SITE_URL + "/api/og?"));
          assert.equal(item.author.name, posts[i].author);
        }
      }
    });
  }

  it("uses complete editorial answers only on the matching interview topic", async () => {
    for (const section of INTERVIEW_SECTIONS) {
      const page = await InterviewTopic({ params: Promise.resolve({ category: section.id }) });
      const { nodes } = readSchema(page);
      const faq = nodes.find(n => n["@type"] === "FAQPage");
      const entries = [...section.conceptualQAs, ...section.scenarioQAs];
      assert.deepEqual(faq.mainEntity, entries.map(qa => ({
        "@type": "Question", name: qa.q, acceptedAnswer: { "@type": "Answer", text: qa.a },
      })));
    }
  });

  it("supplies the required fields for courses nested in lesson articles", () => {
    for (const category of CATEGORIES) {
      const course = categoryCourse(category);
      assert.equal(course["@type"], "Course");
      assert.equal(course.url, SITE_URL + "/learn/" + category.slug);
      assert.ok(course.name.trim() && course.description.trim(), category.slug);
      assert.equal(course.provider.name, "Marketing Academy");
      assert.equal(course.provider.url, SITE_URL);
    }
  });

  it("describes a lesson quiz at its canonical anchor without publishing solutions", () => {
    const lessonUrl = SITE_URL + "/learn/mental-models/pattern-recognition";
    const { nodes: [quiz] } = readSchema(createElement(LessonQuizJsonLd, { lessonUrl, title: "Pattern Recognition" }));
    assert.equal(quiz["@type"], "Quiz");
    assert.equal(quiz.url, lessonUrl + "#quiz-section");
    assert.equal(quiz.isPartOf.url, lessonUrl);
    assert.equal(quiz.assesses, "Pattern Recognition");
    assert.doesNotMatch(JSON.stringify(quiz), /acceptedAnswer|correctAnswer|suggestedAnswer/);
  });

  it("names the Academy as course provider and reserves instructor for a person", async () => {
    const category = await CategoryPage({ params: Promise.resolve({ category: "seo" }) });
    const track = await TrackDetail({ params: Promise.resolve({ slug: TRACKS[0].slug }) });
    for (const page of [category, track]) {
      const course = readSchema(page).nodes.find(n => n["@type"] === "Course");
      assert.equal(course.provider["@type"], "Organization");
      const instance = course.hasCourseInstance;
      assert.equal(instance.courseMode, "online");
      if (instance.instructor) assert.equal(instance.instructor["@type"], "Person");
      if (page === track) assert.equal(course.educationalCredentialAwarded["@type"], "EducationalOccupationalCredential");
    }
  });

  it("describes available completion certificates without indexing private progress", () => {
    assert.equal(certificatesMeta.robots.index, false);
    const { nodes: [list] } = readSchema(createElement(Certificates));
    assert.equal(list["@type"], "ItemList");
    assert.equal(list.numberOfItems, TRACKS.length);
    for (const [i, track] of TRACKS.entries()) {
      const { item } = list.itemListElement[i];
      assert.equal(item["@type"], "EducationalOccupationalCredential");
      assert.equal(item.url, SITE_URL + "/certificates/" + track.slug);
      assert.equal(item.credentialCategory, "Certificate of completion");
      assert.ok(item.name.startsWith(track.title));
    }
  });

  it("links the About page to the organization and its founder", () => {
    const { html, nodes } = readSchema(createElement(About));
    const about = nodes.find(n => n["@type"] === "AboutPage");
    const org = nodes.find(n => n["@type"] === "Organization");
    const person = nodes.find(n => n["@type"] === "Person");
    assert.equal(about.mainEntity["@id"], org["@id"]);
    assert.equal(org.founder["@id"], person["@id"]);
    assert.equal(person.name, AUTHOR.name);
    assert.deepEqual(person.sameAs, AUTHOR.sameAs);
    assert.ok(AUTHOR.sameAs.some(url => url.startsWith("https://www.linkedin.com/in/")));
    for (const url of AUTHOR.sameAs) assert.ok(html.includes('href="' + url + '"'));
  });

  it("emits only complete FAQ sections and escapes script delimiters", () => {
    const render = (mdx: string) => readSchema(createElement(FaqJsonLd, { entries: parseFaq(mdx) }));
    const one = "## Frequently Asked Questions\n### One?\nFirst answer.";
    assert.equal(render("## Introduction").nodes.length, 0);
    assert.equal(render(one).nodes.length, 0);
    const { nodes, html } = render(one + "\n### Two?\nUse </script> here.\n## Next\nUnrelated.");
    assert.equal(nodes[0]["@type"], "FAQPage");
    assert.equal(nodes[0].mainEntity[1].acceptedAnswer.text, "Use </script> here.");
    assert.equal(html.match(/<\/script>/g)?.length, 1);
  });
});

describe("crawl directives", () => {
  it("allows public share images while keeping other API paths excluded", () => {
    const { rules, sitemap } = robots();
    assert.equal(sitemap, SITE_URL + "/sitemap.xml");
    assert.ok(!Array.isArray(rules));
    assert.equal(rules.userAgent, "*");
    assert.deepEqual(rules.allow, ["/", "/api/og$", "/api/og?"]);
    assert.ok(rules.disallow?.includes("/api/"));
  });

  it("renders every XML destination in the browsable sitemap before hydration", () => {
    const { html } = readSchema(createElement(SitemapPage));
    const links = [...html.matchAll(/<li><a href="(\/[^"]*)"/g)].map(m => m[1]);
    const urls = sitemap().map(entry => new URL(entry.url).pathname);
    assert.ok(urls.includes("/sitemap"));
    assert.deepEqual(links.sort(), urls.sort());
    assert.ok(html.includes('href="/sitemap.xml"'));
  });

  it("omits noindexed track quizzes, lists projects and canonical lessons once, with editorial dates", async () => {
    const entries = await sitemap();
    const urls = new Map(entries.map(row => [row.url, row.lastModified]));
    assert.equal(urls.size, entries.length);
    // Track-quiz pages are noindexed thin gate pages — kept out of the sitemap
    // (TECHNICAL_SEO_AUDIT_2026-12-17 §5.1, sitemap/directory.ts).
    for (const track of TRACKS) assert.ok(!urls.has(SITE_URL + "/tracks/" + track.slug + "/quiz"));
    for (const row of projectCatalog) assert.ok(urls.has(SITE_URL + "/projects/" + row.category + "/" + row.id));
    for (const category of CATEGORIES) {
      for (const lesson of category.lessons) {
        const id = category.slug + "/" + lesson.slug;
        const url = SITE_URL + "/learn/" + id;
        if (lesson.sourceCategory) assert.ok(!urls.has(url), id);
        else assert.equal(urls.get(url), LESSON_DATES[id][1], id);
      }
    }
    for (const url of urls.keys()) assert.doesNotMatch(new URL(url).pathname, /^\/(certificates|api|u|account|admin|profile|search|settings|login)(\/|$)/);
    const index = await manifest().text();
    assert.ok(index.includes("[" + AUTHOR.name + "](" + SITE_URL + AUTHOR.url + ")"));
    for (const [, link] of index.matchAll(/\]\((https?:\/\/[^)]+)\)/g)) {
      if (!link.endsWith(".xml")) assert.ok(urls.has(link), link);
    }
  });
});

describe("glossary", () => {
  it("every glossary lesson link points at a real lesson MDX file", () => {
    const ids = new Set(mdxIds);
    const bad = GLOSSARY_TERMS.flatMap((t) => (t.lessons ?? []).filter((id) => !ids.has(id)).map((id) => `${t.slug} -> ${id}`));
    assert.deepEqual(bad, []);
  });
});

describe("lesson titles", () => {
  it("keeps the rendered lesson heading and its catalog labels in sync", () => {
    const titles = new Map<string, string>();
    for (const lesson of flatLessons()) {
      const id = canonicalLessonId(lesson.categorySlug, lesson);
      if (!titles.has(id)) {
        // The reader uses the exported title. The MDX component map hides Markdown H1s.
        const mdx = fs.readFileSync(path.join(CONTENT, id + ".mdx"), "utf8");
        const title = mdx.match(/export const lessonMeta\s*=\s*\{[^}]*?\btitle:\s*("(?:[^"\\]|\\.)*")/);
        assert.ok(title, "Missing lessonMeta.title in " + id);
        titles.set(id, JSON.parse(title[1]));
      }
      assert.equal(lesson.title, titles.get(id), "Curriculum entry for " + id);
    }

    for (const track of TRACKS) {
      for (const lesson of track.lessons) {
        const id = lesson.category + "/" + lesson.slug;
        assert.equal(lesson.title, titles.get(id), track.slug + " track entry for " + id);
      }
    }
    for (const card of PROJECTS_INDEX) {
      assert.equal(card.lessonTitle, titles.get(card.category + "/" + card.lessonSlug), card.id);
    }
    for (const [id, assignment] of Object.entries(PROJECT_ASSIGNMENT)) {
      assert.equal(assignment.title, titles.get(id), "Project assignment for " + id);
    }
  });
});

describe("contextual lesson links", () => {
  it("uses named, canonical destinations for contextual lesson links and avoids self-links", () => {
    const ids = new Set(flatLessons().map(l => canonicalLessonId(l.categorySlug, l)));
    for (const id of ids) {
      // Navigation, related cards, examples of Markdown syntax and resource lists don't count.
      const body = fs.readFileSync(path.join(CONTENT, id + ".mdx"), "utf8")
        .replace(/^export const lessonMeta\s*=\s*\{[\s\S]*?^\};?/m, "")
        .replace(/^```[^\n]*\n[\s\S]*?^```|`[^`\n]+`/gm, "")
        .split(/^(?:<ResourceList\b|## (?:Related Concepts|Frequently Asked Questions)\s*$)/im, 1)[0];
      for (const [, label, target] of body.matchAll(/\[([^\]\n]+)\]\(\/learn\/([^/)\s]+\/[^)#?\s]+)(?:[?#][^)]+)?\)/g)) {
        assert.ok(label.trim() && ids.has(target), id + " → " + target);
        assert.notEqual(id, target, "Self-link in " + id);
      }
    }
  });
});

describe("lesson dates", () => {
  it("every lesson has a [published, updated] date pair (re-run scripts/lesson-dates.mjs after adding lessons)", () => {
    const missing = mdxIds.filter((id) => !LESSON_DATES[id]);
    assert.deepEqual(missing, []);
    for (const [pub, upd] of Object.values(LESSON_DATES)) assert.ok(pub <= upd);
  });
});

describe("lesson FAQs", () => {
  it("every FAQ section parses into question/answer pairs for FAQPage JSON-LD", () => {
    const bad = mdxIds.filter((id) => {
      const s = fs.readFileSync(path.join(CONTENT, `${id}.mdx`), "utf8");
      return s.includes("## Frequently Asked Questions") && parseFaq(s).length < 2;
    });
    assert.deepEqual(bad, []);
  });

  it("parseFaq stops at the next heading or JSX block", () => {
    const md = "## Frequently Asked Questions\n\n### What is X?\n\nX is **a thing**.\n\n### Why?\n\nBecause.\n\n<ResourceList resources={[]} />\n";
    assert.deepEqual(parseFaq(md), [
      { q: "What is X?", a: "X is a thing." },
      { q: "Why?", a: "Because." },
    ]);
  });
});

describe("titles and descriptions", () => {
  it("keeps category descriptions complete and consistent in previews", async () => {
    for (const cat of CATEGORIES) {
      const meta = await generateMetadata({ params: Promise.resolve({ category: cat.slug }) });
      assert.ok(meta.description && meta.description.length <= 160 && !meta.description.endsWith("…"), cat.slug);
      assert.equal(meta.openGraph?.description, meta.description);
      assert.equal(meta.twitter?.description, meta.description);
    }
  });

  it("fitTitle drops the brand suffix only when it would pass 60 characters", () => {
    assert.equal(fitTitle("Short title"), "Short title");
    assert.deepEqual(fitTitle("x".repeat(45)), { absolute: "x".repeat(45) });
  });

  it("clip trims to 160 characters at a word boundary", () => {
    const out = clip("word ".repeat(50));
    assert.ok(out.length <= 160 && out.endsWith("word…"));
  });
});
