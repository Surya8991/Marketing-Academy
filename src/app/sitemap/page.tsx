import type { Metadata } from "next";
import Link from "next/link";
import { HubBreadcrumb } from "@/components/JsonLd";
import { pageShare } from "@/lib/site";
import { directory } from "./directory";
import SitemapBrowser from "./SitemapBrowser";

export const metadata: Metadata = {
  title: "Sitemap",
  ...pageShare("/sitemap", "Browse Marketing Academy by topic. Find lessons, projects, learning tracks, quizzes, glossary terms, interviews, tool comparisons and articles.", "Marketing Academy Sitemap"),
};

export default function SitemapPage() {
  // Keep editorial and crawler fields off the client.
  const sections = directory().map(({ id, title, groups }) => ({
    id, title, groups: groups.map(({ name, links }) => ({
      name, links: links.map(({ href, title }) => ({ href, title })),
    })),
  }));
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-9 pb-10">
      <HubBreadcrumb name="Sitemap" path="/sitemap" />
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground flex gap-3 mb-6">
        <Link href="/" className="hover:underline">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Sitemap</span>
      </nav>
      <SitemapBrowser sections={sections} />
    </div>
  );
}
