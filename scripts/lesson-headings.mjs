import { existsSync, readFileSync } from "node:fs";
import { compileSync } from "@mdx-js/mdx";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";

const cache = new Map();

// Collect the same IDs as Next's MDX pipeline, including punctuation gaps and repeated headings.
export function headingIdsFor(mdxPath) {
  if (!existsSync(mdxPath)) return null;
  if (!cache.has(mdxPath)) {
    const ids = new Set();
    function collect(node) {
      if (/^h[1-6]$/.test(node.tagName) && node.properties.id) ids.add(node.properties.id);
      node.children?.forEach(collect);
    }
    compileSync(readFileSync(mdxPath, "utf8"), {
      remarkPlugins: [remarkGfm],
      rehypePlugins: [rehypeSlug, () => collect],
    });
    cache.set(mdxPath, ids);
  }
  return cache.get(mdxPath);
}
