import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { CATEGORIES } from "@/lib/curriculum";
import { PROJECTS_PROGRESS_KEY } from "@/lib/events";
import { projectCatalog } from "@/lib/project-catalog";
import { MAX_PICKS, projectSelection, type ProfileSelection } from "@/lib/sharing";
import { db } from "./db/client";
import { progress, sharedProfiles, users } from "./db/schema";

const catalog = projectCatalog.map(({ id, title, category }) => ({ id, title, category }));
export const skills = CATEGORIES.map(c => c.title);
const username = z.string().min(3).max(32).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  .refine(s => !["admin", "support", "marketing-academy", "academy", "official"].includes(s));
const picks = z.array(z.string().min(1).max(100)).max(MAX_PICKS)
  .refine(ids => new Set(ids).size === ids.length);
const selection = z.strictObject({
  username,
  displayName: z.string().trim().min(1).max(60).regex(/^[\p{L}\p{N}][\p{L}\p{M}\p{N} .'’-]*$/u),
  projects: picks,
  skills: picks.refine(values => values.every(value => skills.includes(value))),
}).refine(p => p.projects.length + p.skills.length > 0);
const stale = "Your sharing settings changed. Reload before trying again.";

function savedSelection(data: string) {
  try {
    return selection.parse(JSON.parse(data));
  } catch {
    return null;
  }
}

export async function availableProjects(userId: string, database = db) {
  const [snapshot] = await database.select({ data: progress.data }).from(progress)
    .where(eq(progress.userId, userId));
  if (!snapshot) return [];
  try {
    const ids = JSON.parse(snapshot.data)?.[PROJECTS_PROGRESS_KEY]?.completedProjectIds;
    if (!Array.isArray(ids)) return [];
    const completed = new Set(ids);
    return catalog.filter(p => completed.has(p.id));
  } catch {
    return [];
  }
}

export async function ownerProfile(userId: string, database = db) {
  const [row] = await database.select().from(sharedProfiles).where(eq(sharedProfiles.userId, userId));
  if (!row) return null;
  return {
    username: row.username,
    published: row.published,
    revision: row.revision,
    selection: savedSelection(row.selection),
  };
}

// Public requests never read progress, account names, email, or the learner's notes.
export async function publicProfile(handle: string, database = db) {
  if (!username.safeParse(handle).success) return null;
  const [row] = await database.select({ data: sharedProfiles.selection }).from(sharedProfiles)
    .innerJoin(users, eq(users.id, sharedProfiles.userId))
    .where(and(eq(sharedProfiles.username, handle), eq(sharedProfiles.published, true), eq(users.suspended, false)));
  const data = row && savedSelection(row.data);
  if (!data || data.username !== handle) return null;
  return projectSelection(data, catalog);
}

export async function publishProfile(userId: string, revision: string | null, input: ProfileSelection, database = db) {
  const parsed = selection.safeParse(input);
  if (!parsed.success) return "Check your name, handle and selections. Choose at least one project or skill.";
  const data = parsed.data;
  const available = await availableProjects(userId, database);
  if (data.projects.some(id => !available.some(item => item.id === id))) {
    return "A selected project is no longer in your synced portfolio. Refresh and review your choices.";
  }
  const fields = { selection: JSON.stringify(data), revision: crypto.randomUUID(), published: true };
  if (revision === null) {
    const created = await database.insert(sharedProfiles).values({ userId, username: data.username, ...fields })
      .onConflictDoNothing().returning({ revision: sharedProfiles.revision });
    return created.length ? null : "That address is already reserved. Choose another or reload your profile.";
  }
  if (typeof revision !== "string") return stale;
  const changed = await database.update(sharedProfiles).set(fields)
    .where(and(eq(sharedProfiles.userId, userId), eq(sharedProfiles.username, data.username),
      eq(sharedProfiles.revision, revision))).returning({ revision: sharedProfiles.revision });
  return changed.length ? null : stale;
}

export async function hideProfile(userId: string, database = db) {
  // Always allow the owner to revoke, even with stale form data or missing progress.
  await database.update(sharedProfiles).set({ published: false, revision: crypto.randomUUID() })
    .where(eq(sharedProfiles.userId, userId));
}
