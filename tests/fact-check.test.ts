import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";

const root = "docs/fact-check";
const read = (file: string) => readFileSync(`${root}/${file}`, "utf8");
const batches = readdirSync(root).filter(name => /^claude-blog-B\d+\.md$/.test(name));
const lessonHeading = /^## ([a-z0-9-]+\/[a-z0-9-]+)\s*$/gm;

test("checked lessons have saved reports and the open queue excludes reported lessons", () => {
  const rows = [...read("QUEUE.md").matchAll(/^- \[([ x])\] `([\w/-]+)`/gm)];
  const lessons = new Set(rows.map(row => row[2]));
  assert.equal(lessons.size, rows.length, "duplicate queue entry");
  const reported = new Set(readdirSync(`${root}/gemini`)
    .filter(file => file.endsWith(".md"))
    .map(file => file.slice(0, -3).replace("__", "/")));
  for (const file of batches) {
    for (const [, id] of read(file).matchAll(lessonHeading)) {
      assert.ok(!reported.has(id), `${file} duplicates a report for ${id}`);
      reported.add(id);
    }
  }
  assert.deepEqual(new Set(rows.filter(row => row[1] === "x").map(row => row[2])), reported);
});

// Structural checks only. A reviewer still needs to read the linked passage in context.
for (const file of batches) {
  test(`${file} links scored claims to evidence and rejects low-tier sources`, () => {
    const report = read(file);
    const evidence = new Map<string, number>();
    for (const [, id, tier] of report.matchAll(/^\| (\w+) \| T([1-5]) \| \[.+?\]\(https?:\/\/\S+\) \| “.+” \|$/gm)) {
      assert.ok(!evidence.has(id), `duplicate evidence ID ${id}`);
      evidence.set(id, Number(tier));
    }
    const sections = report.split(lessonHeading);
    assert.ok(sections.length > 1, "missing lesson headings");
    const scores = new Map(Object.entries({ V: "1.0", P: "0.8", W: "0.4", N: "0.0", R: "0.0", U: "N/A" }));
    for (let i = 1; i < sections.length; i += 2) {
      const rows = sections[i + 1].split("## Evidence")[0].split(/\r?\n/).filter(line => /^\| \d/.test(line));
      assert.ok(rows.length, `no claims for ${sections[i]}`);
      for (const row of rows) {
        const [, lines, claim, status, score, id, decision] = row.split("|").map(s => s.trim());
        assert.ok(/^[\d,]+$/.test(lines) && claim && decision && scores.has(status), row);
        assert.equal(score, scores.get(status), row);
        if (status === "U" && id === "-") continue;
        const tier = evidence.get(id);
        assert.ok(tier, `missing source or passage for ${row}`);
        if (tier >= 4) assert.equal(status, "R", row);
      }
    }
  });
}
