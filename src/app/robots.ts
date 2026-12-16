import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const BASE = SITE_URL;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      // The more specific rules let crawlers fetch the public share image
      // without opening the other API routes. Match the path or a query.
      allow: ["/", "/api/og$", "/api/og?"],
      // Keep crawlers out of API routes and per-user/utility pages that carry no
      // indexable content. The pages also set `robots: { index: false }` in their
      // own metadata (belt-and-braces, since disallow only blocks crawling, not
      // indexing of already-known URLs). The wildcard also covers search
      // crawlers and model-training bots. Keep the same exclusions for both.
      disallow: [
        "/api/",
        "/account",
        "/login",
        "/settings",
        "/bookmarks",
        "/portfolio",
        "/review",
        "/skill-map",
        "/achievements",
        "/profile",
        "/admin",
      ],
    },
    sitemap: `${BASE}/sitemap.xml`,
  };
}
