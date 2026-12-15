import { CATEGORIES } from "@/lib/curriculum";
import { getAllPosts } from "@/lib/blog";
import { NextResponse } from "next/server";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";
const BASE = SITE_URL;

function xmlText(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export async function GET() {
  const articles = getAllPosts().map(post => {
    const url = BASE + "/blog/" + post.slug;
    return `
    <item>
      <title>${xmlText(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${xmlText(post.description)}</description>
      <category>Blog</category>
      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
    </item>`;
  }).join("\n");

  const allLessons = CATEGORIES.flatMap((cat) =>
    cat.lessons.filter(lesson => !lesson.sourceCategory).map((lesson) => ({ cat, lesson }))
  );

  const results = await Promise.allSettled(
    allLessons.map(({ cat, lesson }) =>
      import(`@/content/${cat.slug}/${lesson.slug}.mdx`).then((mod) => ({
        cat,
        lesson,
        meta: mod.lessonMeta as { title: string; summary?: string } | undefined,
      }))
    )
  );

  const items = results
    .flatMap((r) => (r.status === "fulfilled" ? [r.value] : []))
    .map(
      ({ cat, lesson, meta }) => `
    <item>
      <title><![CDATA[${meta?.title ?? lesson.title}]]></title>
      <link>${BASE}/learn/${cat.slug}/${lesson.slug}</link>
      <guid isPermaLink="true">${BASE}/learn/${cat.slug}/${lesson.slug}</guid>
      <description><![CDATA[${meta?.summary ?? ""}]]></description>
      <category><![CDATA[${cat.title}]]></category>
    </item>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Marketing Academy</title>
    <link>${BASE}</link>
    <atom:link href="${BASE}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Free marketing articles and lessons on SEO, paid ads, growth, social, email, analytics, AI tools and more.</description>
    <language>en-us</language>
    <image>
      <url>${BASE}/favicon.ico</url>
      <title>Marketing Academy</title>
      <link>${BASE}</link>
    </image>
${articles}
${items}
  </channel>
</rss>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
