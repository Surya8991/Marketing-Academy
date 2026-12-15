import { getAllPosts } from "@/lib/blog";
import { flatLessons } from "@/lib/curriculum";
import { SITE_URL } from "@/lib/site";
import { TOOLS } from "@/lib/tools-directory";
import { renderEmailLayout } from "../layout";

const editions = [
  {
    slug: "30-day-marketing-roadmap",
    lessons: ["fundamentals/stp", "fundamentals/value-proposition", "analytics/analytics-101"],
    tool: "Google Sheets",
    challenge: "Sketch a campaign for a local event. Pick one audience, one promise and one way to count bookings.",
    tip: "Write the booking target before choosing a channel.",
  },
  {
    slug: "marketing-portfolio-without-experience",
    lessons: ["copywriting/cta-copy", "cro/landing-page-anatomy", "fundamentals/value-proposition"],
    tool: "Canva",
    challenge: "Create a one-page sample showing how you would rewrite the first screen of a landing page.",
    tip: "Label the sample as practice work and distinguish a predicted result from an observed one.",
  },
  {
    slug: "measure-ai-search-visibility",
    lessons: ["seo/search-intent", "seo/ai-search-visibility-metrics", "analytics/attribution"],
    tool: "Google Sheets",
    challenge: "Test three buyer questions. Record brand mentions and source links in separate columns.",
    tip: "Keep the wording and date beside each result so you can repeat the test.",
  },
  {
    slug: "run-a-geo-audit",
    lessons: ["seo/technical-seo", "seo/schema-structured-data", "seo/ai-search-visibility-metrics"],
    tool: "Google Search Console",
    challenge: "Find a page that answers a buyer question. Check whether its visible price agrees with the structured data.",
    tip: "Keep a copy of the original wording so you can explain exactly what changed.",
  },
  {
    slug: "zero-click-content-strategy",
    lessons: ["seo/search-intent", "seo/content-decay-refresh", "analytics/analytics-101"],
    tool: "Google Trends",
    challenge: "Sort five queries into two groups. Which need a quick fact and which need a working example?",
    tip: "Compare changes in ranking before attributing a drop in clicks to search summaries.",
  },
];

export function confirmationEmail(token: string) {
  const subject = "Confirm your weekly Marketing Academy digest";
  return { subject, ...renderEmailLayout({
    heading: subject, preheader: "One more step to get your Monday email.",
    bodyHtml: "<p>Open the page below and confirm to receive one marketing guide, three lessons and a practice challenge each Monday. This link expires in 24 hours.</p>",
    ctaLabel: "Review subscription",
    ctaUrl: SITE_URL + "/digest/confirm#" + token,
    confirmation: true,
  }) };
}

const lessons = flatLessons().filter(l => !l.sourceCategory);
const escape = (value: string) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

// The same Monday always maps to the same editorial pack, including on retries.
export function issueFor(monday: string, posts: { slug: string; title: string }[] = getAllPosts()) {
  const available = editions.flatMap(e => {
    const post = posts.find(p => p.slug === e.slug);
    return post ? [{ ...e, post }] : [];
  });
  if (!available.length) return null;
  const index = Math.floor(Date.parse(monday) / (7 * 86_400_000)) % available.length;
  const edition = available[index];
  const tool = TOOLS.find(t => t.name === edition.tool);
  if (!tool) throw new Error("Missing digest tool " + edition.tool);
  const reading = edition.lessons.map(id => {
    const lesson = lessons.find(l => l.categorySlug + "/" + l.slug === id);
    if (!lesson) throw new Error("Missing digest lesson " + id);
    return { title: lesson.title, url: SITE_URL + "/learn/" + id };
  });
  return { title: edition.post.title, url: SITE_URL + "/blog/" + edition.post.slug,
    reading, tool, challenge: edition.challenge, tip: edition.tip };
}

export function guestEmail(issue: NonNullable<ReturnType<typeof issueFor>>, unsubscribeUrl: string) {
  const links = [...issue.reading, { title: "Tool to try · " + issue.tool.name, url: issue.tool.url }];
  const { html, text } = renderEmailLayout({
    heading: escape(issue.title), preheader: escape(issue.challenge),
    bodyText: [issue.challenge, ...links.map(l => l.title + "\n" + l.url), issue.tip].join("\n\n"),
    bodyHtml: "<p><strong>This week's challenge</strong></p><p>" + escape(issue.challenge) +
      "</p><p><strong>Three lessons to try</strong></p>" +
      links.map(link => '<p><a href="' + link.url + '">' + escape(link.title) + "</a></p>").join("\n") +
      "<p><strong>Tip</strong> · " + escape(issue.tip) + "</p>",
    ctaLabel: "Read the guide", ctaUrl: issue.url, unsubscribeUrl,
  });
  return { subject: issue.title, html, text, unsubscribeUrl };
}
