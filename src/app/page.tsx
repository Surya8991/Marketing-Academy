import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, uniqueLessonCount } from "@/lib/curriculum";
import RecentlyViewed from "@/components/RecentlyViewed";
import ReviewDueBadge from "@/components/ReviewDueBadge";
import RecommendedNext from "@/components/RecommendedNext";
import DailyChallenge from "@/components/gamification/DailyChallenge";
import HeroModern from "@/components/home/HeroModern";
import ProofStrip from "@/components/home/ProofStrip";
import WorldGrid from "@/components/home/WorldGrid";
import LearningPaths from "@/components/home/LearningPaths";
import CaseStudiesSection from "@/components/home/CaseStudiesSection";
import LatestArticles from "@/components/home/LatestArticles";
import FinalCtaSection from "@/components/home/FinalCtaSection";
import { ArrowRight } from "lucide-react";
import { SITE_URL } from "@/lib/site";

const BASE = SITE_URL;

export const metadata: Metadata = {
  title: { absolute: "Marketing Academy: Free Marketing Courses and Lessons" },
  alternates: { canonical: "/" },
};

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": BASE + "/#organization",
  name: "Marketing Academy",
  url: BASE,
  logo: { "@type": "ImageObject", url: `${BASE}/logo.png`, width: 512, height: 512 },
  description: "Free marketing education: SEO, paid ads, growth, social, email, analytics, and AI in plain English.",
  sameAs: ["https://github.com/Surya8991/Marketing-Academy"],
};

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  publisher: { "@id": organizationLd["@id"] },
  name: "Marketing Academy",
  url: BASE,
  description: `${uniqueLessonCount()}+ free marketing lessons across ${CATEGORIES.length} disciplines. No account required.`,
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: `${BASE}/search?q={search_term_string}` },
    "query-input": "required name=search_term_string",
  },
};

export default function HomePage() {
  const totalLessons = uniqueLessonCount();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }} />

      {/* 1. Lab-First Hero (Variation D) */}
      <HeroModern totalLessons={totalLessons} totalCategories={CATEGORIES.length} />

      {/* 2. Proof strip */}
      <ProofStrip />

      {/* 3. Returning-learner state & daily habit loop — surfaced early so
          anyone who has visited before picks up where they left off. Each
          child renders nothing for a first-time visitor. */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 empty:pt-0">
        <RecentlyViewed />
        <RecommendedNext />
        <ReviewDueBadge />
        <DailyChallenge />
      </div>

      {/* 4. Role-Based Track Switcher */}
      <LearningPaths />

      {/* 5. Topic areas (includes the AI world — no separate AI banner) */}
      <WorldGrid />

      {/* 6. Real-World Case Studies */}
      <CaseStudiesSection />

      {/* 7. Latest from the blog */}
      <LatestArticles />

      {/* All topics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-[var(--border)]">
        <div className="mb-10">
          <h2 className="font-serif font-medium text-3xl sm:text-5xl mb-3 text-[var(--foreground)]">All topics</h2>
          <p className="text-[var(--muted-foreground)] max-w-xl font-ui-sans text-sm sm:text-base leading-relaxed">
            {CATEGORIES.length} topics, each ordered from beginner to advanced. Start anywhere.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 border-t border-[var(--border)]">
          {CATEGORIES.map((cat, idx) => (
            <Link
              key={cat.slug}
              href={`/learn/${cat.slug}`}
              title={cat.tagline}
              className="group flex items-center gap-3 py-3.5 border-b border-[var(--border)] transition-colors"
            >
              <span className="font-data text-xs text-[var(--muted-foreground)] tabular-nums w-6 shrink-0">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="font-display font-medium text-base flex-1 min-w-0 truncate group-hover:text-[var(--accent)] transition-colors">
                {cat.title}
              </span>
              <span className="font-data text-xs text-[var(--muted-foreground)] tabular-nums shrink-0">
                {cat.lessons.length}
              </span>
              <ArrowRight
                size={14}
                strokeWidth={1.5}
                className="shrink-0 text-[var(--muted-foreground)] group-hover:text-[var(--accent)] transition-colors"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* 8. Final Closing CTA */}
      <FinalCtaSection />
    </>
  );
}
