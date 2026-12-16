import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { flatLessons } from "@/lib/curriculum";
import { icons } from "@/components/diagrams/diagram-icons";

test("lesson maps have unique branches and sequences address declared participants", () => {
  for (const { categorySlug, slug, sourceCategory } of flatLessons()) {
    if (sourceCategory) continue;
    const file = "src/content/" + categorySlug + "/" + slug + ".mdx";
    const mdx = readFileSync(file, "utf8");
    for (const [, name] of mdx.matchAll(/<(?:LessonSequence|LessonFlow|VerticalFlow)\s+[^>]*?icon="([^"]+)"/g)) {
      assert.ok(Object.hasOwn(icons, name), file + " uses unknown icon " + name);
    }
    for (const [block, kind] of mdx.matchAll(/<(MindMap|LessonSequence)\b[\s\S]*?\/>/g)) {
      const rows = block.match(/(?:branches|events)=\{(\[[\s\S]*?\])\}/);
      assert.ok(rows, file);
      const data = JSON.parse(rows[1]);
      assert.ok(Array.isArray(data) && data.length, file);
      if (kind === "MindMap") {
        const names = new Set<string>();
        for (const [icon, name, items] of data) {
          assert.ok(Object.hasOwn(icons, icon), file + " uses unknown icon " + icon);
          assert.ok(name && !names.has(name), file);
          names.add(name);
          assert.ok(items.length && new Set(items).size === items.length, file);
        }
      } else {
        const cast = block.match(/participants=\{(\{[\s\S]*?\})\}/);
        assert.ok(cast, file);
        const participants = JSON.parse(cast[1]);
        for (const [from, to, text, type] of data) {
          assert.ok(participants[from] && text.trim(), file);
          assert.ok(to === null || participants[to], file);
          assert.ok(type === undefined || (type === "reply" && to !== null && from !== to), file);
        }
      }
    }
  }
});
