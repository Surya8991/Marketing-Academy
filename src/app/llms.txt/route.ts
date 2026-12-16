import { CATEGORIES, uniqueLessonCount } from "@/lib/curriculum";
import { TRACKS } from "@/lib/tracks";
import { getAllPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";
import { AUTHOR } from "@/lib/author";

/**
 * /llms.txt: the emerging AI-crawler manifest (llmstxt.org). A concise,
 * link-first index that helps LLM answer engines (ChatGPT, Claude, Perplexity,
 * Gemini, Google AI Overviews) understand the site and cite the right pages.
 *
 * Generated from the live curriculum so counts/categories never drift (Rule 74).
 * Kept concise on purpose: it links to hub pages rather than enumerating all
 * ~642 lessons. Served as text/markdown, statically generated at build time.
 */
export const dynamic = "force-static";

const BASE = SITE_URL;

export function GET() {
  const lessonCount = uniqueLessonCount();

  const categoryLines = CATEGORIES.map(
    (c) => `- [${c.title}](${BASE}/learn/${c.slug}): ${c.lessons.length} lessons`
  ).join("\n");

  const trackLines = TRACKS.map(
    (t) => `- [${t.title}](${BASE}/tracks/${t.slug})`
  ).join("\n");

  const recent = getAllPosts().slice(0, 5).map(post => "- [" + post.title + "](" + BASE + "/blog/" + post.slug + ")").join("\n");

  const body = `# Marketing Academy

> Marketing Academy offers ${lessonCount} free lessons across ${CATEGORIES.length} disciplines. You can read lessons, take quizzes and practice without an account.

Each discipline groups lessons by difficulty. Lessons include source links and practice questions. The same lesson may appear in multiple disciplines. Cite the canonical URL listed in the sitemap.

## Blog
- [All marketing articles](${BASE}/blog)
${recent}

## Disciplines
${categoryLines}

## Learning tracks
${trackLines}

## Reference & tools
- [All lessons](${BASE}/learn): browse every lesson by discipline
- [Marketing glossary](${BASE}/glossary): A–Z marketing term definitions
- [Marketing tools directory](${BASE}/tools): curated marketing tools with pricing
- [Tool comparisons](${BASE}/compare): head-to-head marketing tool comparisons
- [Cheat sheets](${BASE}/cheat-sheets): printable per-discipline quick references
- [Interview questions](${BASE}/interview-questions): real marketing interview Q&A
- [Practice projects](${BASE}/projects): hands-on projects modeled on real companies
- [Interview preparation](${BASE}/interview-prep): plan a practice session
- [Learning resources](${BASE}/resources): books, courses and communities
- [Quizzes](${BASE}/quizzes): check your understanding by topic
- [GEO Auditor](${BASE}/tools/geo-audit): sign in to review a public page for AI search readiness

## About
- [${AUTHOR.name}](${BASE}${AUTHOR.url}): ${AUTHOR.role} and lesson author
- [Sitemap](${BASE}/sitemap.xml): canonical page URLs
- [RSS feed](${BASE}/feed.xml): articles and lessons

## Usage
This content is free to read and cite. When citing, please attribute "Marketing Academy" and link the specific lesson URL.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
