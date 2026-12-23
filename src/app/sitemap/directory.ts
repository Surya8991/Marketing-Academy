import { existsSync } from "node:fs";
import { join } from "node:path";
import { getAllPosts, getTags } from "@/lib/blog";
import { POPULAR_COMPARISONS } from "@/lib/comparisons";
import { CATEGORIES } from "@/lib/curriculum";
import { GLOSSARY_TERMS } from "@/lib/glossary";
import { INTERVIEW_SECTIONS } from "@/lib/interview-questions";
import { LESSON_DATES } from "@/lib/lesson-dates";
import { projectCatalog } from "@/lib/project-catalog";
import { TRACKS } from "@/lib/tracks";
import { tagLabel } from "../blog/ArticleMeta";

function page(href: string, title: string, priority?: number, weekly = false, lastModified?: string) {
  return { href, title, priority, weekly, lastModified };
}

type Entry = ReturnType<typeof page>;
function section(id: string, title: string, links: Entry[]) {
  return { id, title, groups: [{ name: "", links }] };
}

// Both sitemap formats use this public inventory. Group names describe the HTML
// layout only. Dates come from the original publication or editorial history.
export function directory() {
  const topics = [...CATEGORIES].sort((a, b) => a.title.localeCompare(b.title, "en"));
  const posts = getAllPosts();
  const projects = (rows: typeof projectCatalog) => rows.map(p =>
    page(`/projects/${p.category}/${p.id}`, p.title, 0.6));
  const terms = [...GLOSSARY_TERMS].sort((a, b) => a.term.localeCompare(b.term, "en"));
  return [
    section("topics", "Topics", topics.map(c => page("/learn/" + c.slug, c.title, 0.8, true))),
    {
      id: "lessons", title: "Lessons",
      groups: topics.map(c => ({
        name: c.title,
        links: c.lessons.flatMap(lesson => {
          const id = c.slug + "/" + lesson.slug;
          if (lesson.sourceCategory || !existsSync(join(process.cwd(), "src/content", id + ".mdx"))) return [];
          return [page("/learn/" + id, lesson.title, 0.7, false, LESSON_DATES[id]?.[1])];
        }),
      })),
    },
    {
      id: "projects", title: "Practice projects",
      groups: [
        ...topics.map(c => ({
          name: c.title,
          links: projects(projectCatalog.filter(p => !p.track && p.category === c.slug)),
        })),
        { name: "Track projects", links: projects(projectCatalog.filter(p => p.track)) },
      ],
    },
    section("tracks", "Learning tracks", TRACKS.map(t => page("/tracks/" + t.slug, t.title, 0.7))),
    // Track-quiz pages (/tracks/[slug]/quiz) are intentionally omitted: they are
    // thin gate pages marked noindex (TECHNICAL_SEO_AUDIT_2026-12-17 §5.1), so
    // advertising them in the sitemap would contradict the noindex directive.
    {
      id: "glossary", title: "Glossary",
      groups: [...new Set(terms.map(t => t.category))].sort().map(name => ({
        name, links: terms.filter(t => t.category === name).map(t => page("/glossary/" + t.slug, t.term, 0.6)),
      })),
    },
    section("cheat-sheets", "Cheat sheets", [
      page("/digital-marketing-cheat-sheet", "Digital marketing cheat sheet", 0.9),
      ...topics.map(c => page("/cheat-sheets/" + c.slug, c.title + " cheat sheet", 0.6)),
    ]),
    section("interviews", "Interview questions", INTERVIEW_SECTIONS.map(s =>
      page("/interview-questions/" + s.id, s.title, 0.8))),
    section("comparisons", "Tool comparisons", POPULAR_COMPARISONS.map(c =>
      page("/compare/" + c.slug, c.title, 0.7))),
    section("blog", "Blog", [
      ...posts.map(p => page("/blog/" + p.slug, p.title, undefined, false, p.updatedAt)),
      ...getTags(posts).map(tag => page("/blog/tag/" + tag, tagLabel(tag) + " articles")),
    ]),
    section("quick-links", "Quick links", [
      page("/", "Home", 1, true),
      page("/about", "About Marketing Academy", 0.5),
      page("/editorial-policy", "How we write and check sources", 0.5),
      page("/privacy", "Privacy", 0.3),
      page("/learn", "Browse all lessons", 0.9, true),
      page("/tracks", "Learning tracks", 0.8, true),
      page("/projects", "Practice projects", 0.8, true),
      page("/quizzes", "Quizzes", 0.7),
      page("/glossary", "Glossary", 0.8, true),
      page("/cheat-sheets", "Cheat sheets", 0.7),
      page("/interview-prep", "Interview prep", 0.8),
      page("/interview-questions", "Interview question bank", 0.9),
      page("/tools", "Tools directory", 0.8, true),
      page("/tools/geo-audit", "GEO auditor", 0.6),
      page("/compare", "Compare tools", 0.8, true),
      page("/resources", "Curated resources", 0.7),
      page("/blog", "Blog"),
      page("/sitemap", "Sitemap", 0.5, true),
    ]),
  ];
}
