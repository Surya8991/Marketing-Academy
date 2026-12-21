import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { parseFaq } from "@/lib/faq";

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

test("Claude Blog reviews retain a body citation and complete FAQs before the resources", () => {
  for (const file of batches) {
    for (const [, key] of read(file).matchAll(lessonHeading)) {
      const source = readFileSync(`src/content/${key}.mdx`, "utf8")
        .replace(/^```[^\n]*\n[\s\S]*?^```\s*$/gm, "")
        .replace(/`[^`\n]*`/g, "");
      const [body, resources, duplicate] = source.split(/<ResourceList\b/);
      assert.ok(resources && duplicate === undefined, `${key} needs one ResourceList`);
      assert.match(body, /(?:\]\(https?:\/\/|<InAction\b[^>]*\bsource=["']https?:\/\/)/, key);
      const faq = parseFaq(body);
      assert.ok(faq.length === 3 || faq.length === 4, `${key} has ${faq.length} complete FAQs`);
      assert.equal(new Set(faq.map(item => item.q)).size, faq.length, `${key} repeats a question`);
    }
  }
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
    let claimCount = 0;
    const totals = new Map<string, number>();
    const scores = new Map(Object.entries({ V: "1.0", P: "0.8", W: "0.4", N: "0.0", R: "0.0", U: "N/A" }));
    for (let i = 1; i < sections.length; i += 2) {
      const rows = sections[i + 1].split("## Evidence")[0].split(/\r?\n/).filter(line => /^\| \d/.test(line));
      assert.ok(rows.length, `no claims for ${sections[i]}`);
      claimCount += rows.length;
      for (const row of rows) {
        const [, lines, claim, status, score, id, decision] = row.split("|").map(s => s.trim());
        assert.ok(/^[\d,]+$/.test(lines) && claim && decision && scores.has(status), row);
        totals.set(status, (totals.get(status) ?? 0) + 1);
        assert.equal(score, scores.get(status), row);
        if (status === "U" && id === "-") continue;
        for (const source of id.split(/,\s*/)) {
          const tier = evidence.get(source);
          assert.ok(tier, `missing source or passage for ${row}`);
          if (tier >= 4) assert.equal(status, "R", row);
        }
      }
    }
    const declared = report.match(/^(\d+) claim groups\b(.*)$/m);
    assert.ok(declared, `${file} needs a claim summary`);
    assert.equal(claimCount, Number(declared[1]), `${file} claim count`);
    const counts = [...declared[2].matchAll(/\b([VPWNRU])\)?\s*[:=]?\s*(\d+)\b/g)];
    assert.equal(counts.length, scores.size, `${file} needs all six status counts`);
    assert.equal(new Set(counts.map(match => match[1])).size, scores.size, `${file} duplicate status`);
    for (const [, status, count] of counts) {
      assert.equal(totals.get(status) ?? 0, Number(count), `${file} status ${status}`);
    }
  });
}
