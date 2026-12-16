import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { z } from "zod";
import { AUTHOR } from "./author";
import { parseFaq } from "./faq";

const dir = path.join(process.cwd(), "src", "content", "blog");
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const postMeta = z.object({
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
  publishedAt: z.iso.date(),
  updatedAt: z.iso.date(),
  author: z.literal(AUTHOR.name),
  tags: z.array(z.string().regex(slugPattern)).min(1),
}).refine(p => p.updatedAt >= p.publishedAt, "Update date precedes publication")
  .refine(p => new Set(p.tags).size === p.tags.length, "Duplicate tag");

export type BlogPost = z.infer<typeof postMeta> & { slug: string; minutes: number };

// Match the feed's UTC start of day for the calendar dates in postMeta.
export function postSchemaDates(post: BlogPost) {
  return {
    datePublished: new Date(post.publishedAt).toISOString(),
    dateModified: new Date(post.updatedAt).toISOString(),
  };
}

// Index only the JSON metadata. Load the actual MDX component on its reader route.
export function parsePost(slug: string, text: string): BlogPost {
  const header = text.match(/^\s*export const postMeta\s*=\s*(\{[\s\S]*?\})\s*;\s*(?:\r?\n|$)/);
  if (!slugPattern.test(slug) || !header) throw new Error("Invalid blog slug or postMeta in " + slug);
  const data = postMeta.parse(JSON.parse(header[1]));
  const body = text.slice(header[0].length).replace(/<[^>]*>|\]\([^)]+\)/g, " ");
  const words = body.match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu)?.length ?? 0;
  return { ...data, slug, minutes: Math.max(1, Math.ceil(words / 220)) };
}

export function getAllPosts(): BlogPost[] {
  if (!existsSync(dir)) return [];
  const today = new Date().toISOString().slice(0, 10);
  return readdirSync(dir)
    .filter(file => file.endsWith(".mdx"))
    .map(file => parsePost(file.slice(0, -4), readFileSync(path.join(dir, file), "utf8")))
    .filter(post => post.publishedAt <= today)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.slug.localeCompare(b.slug));
}

export function getPostBySlug(slug: string) {
  return getAllPosts().find(post => post.slug === slug);
}

// Keep answers off the blog index and out of the client-side search data.
export function getPostFaq({ slug }: BlogPost) {
  if (!slugPattern.test(slug)) throw new Error("Invalid blog slug");
  return parseFaq(readFileSync(path.join(dir, slug + ".mdx"), "utf8"));
}

export function getTags(posts: BlogPost[]) {
  return [...new Set(posts.flatMap(p => p.tags))].sort();
}
