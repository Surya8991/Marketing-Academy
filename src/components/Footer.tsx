import Link from "next/link";
import { ArrowRight, ExternalLink, Rss } from "lucide-react";
import { CATEGORY_INDEX } from "@/lib/category-index";
import { BRAND_ICON } from "@/lib/site";

const sections = [
  {
    title: "Learn",
    links: [
      ["/learn", "All lessons"],
      ["/tracks", "Learning tracks"],
      ["/projects", "Practice projects"],
      ["/quizzes", "Quizzes"],
      ["/cheat-sheets", "Cheat sheets"],
    ],
  },
  {
    title: "Explore topics",
    links: ["fundamentals", "seo", "ai-marketing", "analytics", "growth"].map(slug => {
      const category = CATEGORY_INDEX.find(c => c.slug === slug)!;
      return ["/learn/" + slug, category.title];
    }),
  },
  {
    title: "Resources",
    links: [
      ["/blog", "Blog"],
      ["/glossary", "Glossary"],
      ["/resources", "Curated resources"],
      ["/interview-prep", "Interview prep"],
      ["/interview-questions", "Interview questions"],
    ],
  },
  {
    title: "Tools and guides",
    links: [
      ["/tools", "Tools directory"],
      ["/compare", "Compare tools"],
      ["/tools/geo-audit", "GEO auditor"],
      ["/digital-marketing-cheat-sheet", "Marketing cheat sheet"],
      ["/search", "Search the academy"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card mt-20 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-10 grid gap-9 lg:grid-cols-[1fr_3fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 font-semibold text-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={BRAND_ICON} width={28} height={28} alt="" className="rounded-md" />
              Marketing Academy
            </Link>
            <p className="text-muted-foreground leading-relaxed mt-3 mb-4 max-w-sm">
              Learn marketing for free. Start with the fundamentals, then put each skill to work on a project.
            </p>
            <Link href="/learn/fundamentals/what-is-marketing" className="inline-flex items-center gap-2 font-medium text-accent hover:underline">
              Start your first lesson <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 sm:grid-cols-4 gap-x-5 gap-y-7">
            {sections.map(({ title, links }) => (
              <div key={title}>
                <p className="font-semibold mb-3">{title}</p>
                <ul>
                  {links.map(([href, label]) => (
                    <li key={href}>
                      <Link href={href} prefetch={false} className="inline-block text-muted-foreground py-1.5 hover:underline hover:text-foreground">{label}</Link>
                    </li>
                  ))}
                </ul>
                {title === "Explore topics" && (
                  <Link href="/sitemap#topics" prefetch={false} className="inline-flex gap-1.5 items-center text-accent py-1.5 font-medium hover:underline">
                    All {CATEGORY_INDEX.length} topics <ArrowRight size={14} aria-hidden />
                  </Link>
                )}
              </div>
            ))}
          </nav>
        </div>
        {/* Leave the fixed Back to top button clear of the final links and copyright. */}
        <div className="border-t border-border pt-6 pb-20 md:pb-6 md:pr-16 flex flex-col-reverse md:flex-row items-start md:items-center justify-between gap-5 text-muted-foreground">
          <p className="text-xs">&copy; {new Date().getFullYear()} Marketing Academy. Free and open source.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link href="/about" className="hover:underline">About</Link>
            <Link href="/editorial-policy" className="hover:underline">Editorial policy</Link>
            <Link href="/privacy" className="hover:underline">Privacy</Link>
            <Link href="/sitemap" prefetch={false} className="font-medium text-foreground hover:underline">Sitemap</Link>
            <a href="/sitemap.xml" className="hover:underline">XML sitemap</a>
            <a href="/feed.xml" className="flex items-center gap-1.5 hover:underline"><Rss size={14} aria-hidden />RSS</a>
            <a href="https://github.com/Surya8991/Marketing-Academy" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:underline">
              GitHub <ExternalLink size={14} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
