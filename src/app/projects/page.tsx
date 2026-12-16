import { pageShare, SITE_URL } from "@/lib/site";
import { HubBreadcrumb, ItemList } from "@/components/JsonLd";
import type { Metadata } from "next";
import { projectCatalog } from "@/lib/project-catalog";
import ProjectsClient from "./ProjectsClient";
import PageMasthead from "@/components/PageMasthead";

export const metadata: Metadata = {
  title: "Practice Projects",
  ...pageShare("/projects", `Practice marketing with ${projectCatalog.length} hands-on projects based on real company case studies. Each includes a way to complete it with free tools.`, "Practice Projects | Marketing Academy"),
};

export default function ProjectsPage() {
  const totalProjects = projectCatalog.length;
  const initial = [...projectCatalog].sort((a, b) => a.timeMinutes - b.timeMinutes).slice(0, 9);
  const categories = new Set(projectCatalog.filter(p => !p.track).map(p => p.category));
  const companies = new Set(projectCatalog.map((p) => p.companyName));
  const totalMinutes = projectCatalog.reduce((sum, p) => sum + p.timeMinutes, 0);

  const stats = [
    { code: "01", value: String(totalProjects), label: `Project${totalProjects === 1 ? "" : "s"}` },
    { code: "02", value: String(categories.size), label: "Categories covered" },
    { code: "03", value: String(companies.size), label: "Case companies, cited" },
    { code: "04", value: totalMinutes >= 60 ? `${Math.round(totalMinutes / 60)}h` : `${totalMinutes}m`, label: "Total practice time" },
  ];

  return (
    <>
      <HubBreadcrumb name="Practice Projects" path="/projects" />
      <ItemList name="Practice Projects" total={totalProjects} items={initial.map(({ title, category, id }) => ({
        "@type": "LearningResource", name: title, url: SITE_URL + "/projects/" + category + "/" + id,
      }))} />
      <PageMasthead
        left="Marketing Academy · Field Work"
        right={`${totalProjects} projects · ${companies.size} cited companies`}
      />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <p className="font-data text-xs text-[var(--accent)] mb-1.5">Not reading — doing</p>
        <h1 className="font-display font-semibold text-4xl sm:text-5xl mb-4 max-w-2xl text-balance">
          Practice Projects
        </h1>
        <p className="text-lg text-[var(--muted-foreground)] max-w-2xl mb-8 font-ui-sans leading-relaxed">
          Put what you learned to work. Choose from{" "}
          <span className="text-[var(--foreground)] font-medium">
            {totalProjects} hands-on project{totalProjects === 1 ? "" : "s"}
          </span>{" "}
          and practice making decisions with a deadline, a budget or a customer problem to solve.
        </p>

        {/* Stats — same specimen-row pattern as Home's credibility strip */}
        <div className="border border-[var(--border)] grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-[var(--border)] max-w-2xl">
          {stats.map((s) => (
            <div key={s.label} className="p-4 font-ui-sans">
              <p className="font-data text-xs text-[var(--muted-foreground)] mb-1.5">{s.code}</p>
              <p className="font-display font-semibold text-2xl text-[var(--foreground)]">{s.value}</p>
              <p className="text-xs text-[var(--muted-foreground)] mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive client section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <ProjectsClient
          initial={initial}
          total={totalProjects}
          categories={Array.from(new Set(projectCatalog.map(p => p.category))).sort()}
          archetypes={Array.from(new Set(projectCatalog.map(p => p.archetype))).sort()}
          modes={Array.from(new Set(projectCatalog.map(p => p.mode))).sort()}
          tiers={Array.from(new Set(projectCatalog.map(p => p.tier)))}
        />
      </section>
    </>
  );
}
