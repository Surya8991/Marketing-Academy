import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { directory } from "./sitemap/directory";

export default function sitemap(): MetadataRoute.Sitemap {
  return directory().flatMap(section => section.groups.flatMap(group =>
    group.links.map(({ href, priority, weekly, lastModified }) => ({
      url: href === "/" ? SITE_URL : SITE_URL + href,
      priority,
      changeFrequency: priority === undefined ? undefined : weekly ? "weekly" as const : "monthly" as const,
      lastModified,
    }))
  ));
}
