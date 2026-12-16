// The site's public origin. Set NEXT_PUBLIC_SITE_URL to move to a custom domain.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://marketing-academy-roan.vercel.app").replace(/\/$/, "");

// A new URL also reaches returning visitors still controlled by the old cache-first worker.
export const BRAND_ICON = "/icon.svg?v=ma-orange";

const SUFFIX = " | Marketing Academy"; // the root layout's title.template
// Keep the full title for H1 and sharing. Fit the document title to our 60-character budget.
export function fitTitle(name: string) {
  if (name.length + SUFFIX.length <= 60) return name;
  // A short lead such as "Teardown" repeats across projects. Keep its distinguishing details.
  const topic = name.split(": ", 1)[0];
  const title = name.length > 60 && topic.length >= 22 && topic.length <= 60 ? topic : clip(name, 60);
  return { absolute: title };
}

// Meta descriptions: trim to 160 characters at a word boundary.
export function clip(text: string, max = 160): string {
  if (text.length <= max) return text;
  const boundary = text.lastIndexOf(" ", max - 1);
  const end = boundary > 0 ? boundary : max - 1;
  return text.slice(0, end).replace(/[\s,;:.]+$/, "") + "…";
}

// Social share image from /api/og, plus the matching openGraph/twitter fields.
// A page that sets its own openGraph replaces the layout's, image included (AGENTS.md Rule 79).
export function shareImage(title: string, category = "", level = "") {
  const url = `${SITE_URL}/api/og?title=${encodeURIComponent(title)}&category=${encodeURIComponent(category)}&level=${encodeURIComponent(level)}`;
  return {
    images: [{ url, width: 1200, height: 630, alt: title }],
    twitter: { card: "summary_large_image" as const, images: [url] },
  };
}

/** Keep a page's description, preview text and share image in sync. */
export function pageShare(path: string, summary: string, title: string, category = "") {
  const description = clip(summary);
  const { images, twitter } = shareImage(title, category);
  const url = SITE_URL + path;
  return {
    alternates: { canonical: url },
    description,
    openGraph: { type: "website" as const, title, description, images, url },
    twitter: { ...twitter, title, description },
  };
}
