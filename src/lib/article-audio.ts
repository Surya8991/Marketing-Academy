import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import recordings from "./blog-audio.json";

// Match Python's universal newlines. Withhold outdated recordings until the
// corresponding post has been narrated again.
export function getPostAudio(slug: string) {
  const recording = recordings.find(item => item.slug === slug);
  if (!recording || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return null;
  const source = readFileSync(`src/content/blog/${slug}.mdx`, "utf8").replace(/\r\n?/g, "\n");
  if (createHash("sha256").update(source).digest("hex") !== recording.sourceHash) return null;
  return {
    src: `/audio/blog/${slug}.mp3?v=${recording.audioHash.slice(0, 12)}`,
    seconds: recording.seconds,
    chapters: recording.chapters,
  };
}
