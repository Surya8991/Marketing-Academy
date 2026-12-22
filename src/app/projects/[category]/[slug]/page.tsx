import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { projectCatalog, stepLessonUrls, trackProjects } from "@/lib/project-catalog";
import ToolStack from "@/components/ToolStack";
import { getProjectByCategoryAndId } from "@/lib/projects/lookup";
import { getCategory } from "@/lib/curriculum";
import PageMasthead from "@/components/PageMasthead";
import ProjectCard from "@/components/ProjectCard";
import { fitTitle, clip, shareImage, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ category: string; slug: string }> };

// Static SSG: every project detail page is prerendered at build and served from
// the CDN. These pages were briefly on-demand ISR to keep ~142 MB of .rsc + .html
// out of the build artifact (Deployment Storage), but that made every project-page
// request an ISR Read, which became the binding Vercel limit (~96% of the monthly
// cap). Full SSG shifts that traffic to CDN Requests / Fast Data Transfer, both
// far from their caps, at the cost of the build-artifact size. See AGENTS.md
// Rule 60. dynamicParams=false so an unknown slug 404s at the edge.
export const dynamicParams = false;

export function generateStaticParams() {
  return projectCatalog.map((p) => ({ category: p.category, slug: p.id }));
}

const BASE = SITE_URL;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params;
  const row = projectCatalog.find((p) => p.category === category && p.id === slug);
  if (!row) return {};

  // fitTitle drops the layout's "| Marketing Academy" suffix when it would push past 60 chars (Rule 79).
  const socialTitle = `${row.title} | Marketing Academy Projects`;
  const url = `${BASE}/projects/${category}/${slug}`;
  const project = row.track ? trackProjects.find(p => p.id === slug && p.trackSlug === category)
    : await getProjectByCategoryAndId(category, slug);
  const description = clip(
    project?.objective ?? `A hands-on ${row.archetype} project (~${row.timeMinutes} min) for the "${row.lessonTitle}" lesson.`,
  );
  const { images, twitter } = shareImage(row.title, row.track ? row.lessonTitle : getCategory(category)?.title, row.capstone ? "Track capstone" : "Practice project");

  return {
    title: fitTitle(row.title),
    description,
    alternates: { canonical: url },
    openGraph: { title: socialTitle, description, type: "article", images, url },
    twitter: { ...twitter, title: socialTitle, description },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { category, slug } = await params;
  const row = projectCatalog.find((p) => p.category === category && p.id === slug);
  if (!row) notFound();

  const project = row.track ? trackProjects.find(p => p.id === slug && p.trackSlug === category)
    : await getProjectByCategoryAndId(category, slug);
  if (!project) notFound();

  const categoryTitle = row.track ? row.lessonTitle : getCategory(category)?.title ?? category;

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Practice Projects", item: `${BASE}/projects` },
      { "@type": "ListItem", position: 3, name: row.title, item: `${BASE}/projects/${category}/${slug}` },
    ],
  };

  const projectLd = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: row.title,
    description: clip(project.objective),
    url: `${BASE}/projects/${category}/${slug}`,
    learningResourceType: "Project",
    educationalUse: "practice",
    timeRequired: `PT${row.timeMinutes}M`,
    isAccessibleForFree: true,
    inLanguage: "en",
    provider: { "@type": "Organization", name: "Marketing Academy", url: BASE },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectLd) }} />
      <PageMasthead left="Marketing Academy · Field Work" right={categoryTitle} />

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[var(--muted-foreground)]">
          <Link href="/projects" className="inline-flex items-center gap-1 hover:text-[var(--accent)] transition-colors">
            <ChevronLeft size={14} />
            All projects
          </Link>
          <span>&middot;</span>
          <Link
            href={row.track ? `/tracks/${category}#project-${project.id}` : `/learn/${category}/${row.lessonSlug}#project-${project.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--accent)] transition-colors"
          >
            From: {row.lessonTitle}
          </Link>
        </div>

        <ProjectCard project={project} variant="full" companyName={row.companyName}
          capstone={row.capstone} stepUrls={stepLessonUrls(row, project)}
          tools={<ToolStack stack={project.toolStack} />} />
      </section>
    </>
  );
}
