// Server-only inputs. Clients receive a summary or a public catalog row.
import { CASE_COMPANIES } from "./case-companies";
import { PROJECTS_INDEX, type ProjectCardData } from "./projects-index";
import type { Project } from "./projects/types";
import { TRACK_BIG_PROJECTS } from "./track-projects";
import { getTrack } from "./tracks";

const names = new Map(CASE_COMPANIES.map(c => [c.id, c.name]));
export function companyName(id: string) {
  return names.get(id) ?? id;
}

export function projectPreview(p: Project) {
  const { id, title, tier, archetype, timeEstimate, timeMinutes, objective, scenario,
    brief, keyQuestion, skills, conceptsCovered } = p;
  return { id, title, tier, archetype, timeEstimate, timeMinutes, objective, scenario,
    brief, keyQuestion, skills, conceptsCovered, companyName: companyName(p.companyId) };
}
export type ProjectPreview = ReturnType<typeof projectPreview>;

export const trackProjects = Object.values(TRACK_BIG_PROJECTS).flat();

export type CatalogRow = Omit<ProjectCardData, "companyId"> & {
  companyName: string;
  track?: boolean;
  capstone?: boolean;
};

export const projectCatalog: CatalogRow[] = [
  ...PROJECTS_INDEX.map(({ companyId, ...row }) => ({ ...row, companyName: companyName(companyId) })),
  ...trackProjects.map(p => ({
    id: p.id,
    title: p.title,
    category: p.trackSlug,
    track: true,
    capstone: p.capstone,
    lessonSlug: p.trackSlug,
    lessonTitle: getTrack(p.trackSlug)!.title,
    timeMinutes: p.timeMinutes,
    companyName: companyName(p.companyId),
    tier: p.tier,
    archetype: p.archetype,
    mode: p.mode,
    conceptsCovered: p.conceptsCovered,
  })),
];

export function stepLessonUrls(row: CatalogRow, project: Project) {
  const track = row.track ? getTrack(row.category) : undefined;
  return (project.steps ?? []).map(step => {
    const source = track?.lessons.find(l => l.slug === step.lessonSlug);
    const base = source ? `/learn/${source.category}/${source.slug}` : `/learn/${row.category}/${row.lessonSlug}`;
    return `${base}#${step.lessonAnchor}`;
  });
}
