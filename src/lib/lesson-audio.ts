import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { z } from "zod";

const metadata = z.object({
  sourceHash: z.string().regex(/^[a-f0-9]{64}$/),
  audioHash: z.string().regex(/^[a-f0-9]{64}$/),
  seconds: z.number().int().positive(),
  chapters: z.array(z.object({ title: z.string().min(1), start: z.number().nonnegative() })).min(1),
});

// The same canonical key is used for cross-listed lessons, media and local resume.
export function getLessonAudio(category: string, slug: string, source: string) {
  if (![category, slug].every(part => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(part))) return null;
  const base = `/audio/lessons/${category}/${slug}`;
  if (!existsSync(`public${base}.json`) || !existsSync(`public${base}.mp3`)) return null;
  try {
    const data = metadata.parse(JSON.parse(readFileSync(`public${base}.json`, "utf8")));
    const { sourceHash, audioHash, seconds, chapters } = data;
    if (createHash("sha256").update(source.replace(/\r\n?/g, "\n")).digest("hex") !== sourceHash) return null;
    if (chapters[0].start !== 0 || chapters.some(({ start }, i) =>
      start >= seconds || (i > 0 && start <= chapters[i - 1].start))) return null;
    return { src: `${base}.mp3?v=${audioHash.slice(0, 12)}`, seconds, chapters };
  } catch {
    // Missing or invalid local output must never take a lesson offline.
    return null;
  }
}
