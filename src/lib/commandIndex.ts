import { CATEGORIES, type Level } from "@/lib/curriculum";
import { GLOSSARY_TERMS } from "@/lib/glossary";
import { TOOLS } from "@/lib/tools-directory";
import { TRACKS } from "@/lib/tracks";
import { getAllPosts } from "@/lib/blog";
import { projectCatalog } from "@/lib/project-catalog";

export type CommandEntry = {
  type: "lesson" | "glossary" | "tool" | "article" | "nav" | "track" | "project";
  title: string;
  subtitle?: string;
  href: string;
  category?: string;
  level?: Level;
  alsoIn?: string[];
};

const NAV_ENTRIES: CommandEntry[] = [
  { type: "nav", title: "Home", href: "/" },
  { type: "nav", title: "Marketing Blog", href: "/blog" },
  { type: "nav", title: "Learn All", href: "/learn" },
  { type: "nav", title: "Tracks", href: "/tracks" },
  { type: "nav", title: "Glossary", href: "/glossary" },
  { type: "nav", title: "Tools", href: "/tools" },
  { type: "nav", title: "Projects", href: "/projects" },
  { type: "nav", title: "Search", href: "/search" },
  { type: "nav", title: "Achievements", href: "/achievements" },
  { type: "nav", title: "Skill Map", href: "/skill-map" },
];

// Server only. Both search interfaces load this public projection on demand.
export function buildCommandIndex(): CommandEntry[] {
  const entries = [...NAV_ENTRIES];
  const aliases = new Map<string, string[]>();
  for (const category of CATEGORIES) {
    for (const lesson of category.lessons) {
      if (!lesson.sourceCategory) continue;
      const key = `${lesson.sourceCategory}/${lesson.slug}`;
      aliases.set(key, [...(aliases.get(key) ?? []), category.slug]);
    }
  }
  for (const category of CATEGORIES) {
    for (const lesson of category.lessons) {
      if (lesson.sourceCategory) continue;
      const key = `${category.slug}/${lesson.slug}`;
      entries.push({
        type: "lesson",
        title: lesson.title,
        subtitle: lesson.summary,
        href: `/learn/${key}`,
        category: category.slug,
        level: lesson.level,
        alsoIn: aliases.get(key),
      });
    }
  }

  for (const post of getAllPosts()) {
    entries.push({
      type: "article", title: post.title, href: "/blog/" + post.slug,
      subtitle: post.tags.map(tag => tag.replaceAll("-", " ")).join(" · ") + " · " + post.description,
    });
  }
  for (const track of TRACKS) {
    entries.push({
      type: "track",
      title: track.title,
      subtitle: `${track.lessons.length} lessons · ${track.description}`,
      href: `/tracks/${track.slug}`,
    });
  }
  for (const term of GLOSSARY_TERMS) {
    entries.push({
      type: "glossary",
      title: term.term,
      subtitle: term.definition,
      href: `/glossary/${term.slug}`,
    });
  }
  // The directory lists some tools more than once under the same name.
  for (const tool of new Map(TOOLS.map(t => [t.name, t])).values()) {
    entries.push({
      type: "tool",
      title: tool.name,
      subtitle: `${tool.category} · ${tool.pricing} · ${tool.description}`,
      href: `/tools?${new URLSearchParams({ q: tool.name })}#tool-search`,
    });
  }
  for (const project of projectCatalog) {
    entries.push({
      type: "project",
      title: project.title,
      subtitle: `${project.lessonTitle} · ${project.timeMinutes} min`,
      href: `/projects/${project.category}/${project.id}`,
    });
  }
  return entries;
}
