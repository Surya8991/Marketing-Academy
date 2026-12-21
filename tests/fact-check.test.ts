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

// Preserve the first pass as a historical record. U numbers count only the
// unverified rows in a report, in reading order across its lessons.
test("second review accounts for each original unverified group in B06–B137", () => {
  const expected = new Map<string, { lesson: string; claim: string }>();
  for (let n = 6; n <= 137; n++) {
    const batch = "B" + String(n).padStart(2, "0");
    let ordinal = 0;
    let lesson = "";
    for (const line of read("claude-blog-" + batch + ".md").split(/\r?\n/)) {
      const heading = line.match(/^## ([\w-]+\/[\w-]+)\s*$/);
      if (heading) lesson = heading[1];
      const match = line.match(/^\| [\d,]+ \| ([^|]+) \| U \| N\/A \|/);
      if (!match) continue;
      assert.ok(lesson, batch);
      expected.set(batch + "-U" + String(++ordinal).padStart(2, "0"), { lesson, claim: match[1].trim() });
    }
  }
  assert.equal(expected.size, 1165);
  const files = readdirSync(root + "/rechecks").filter(f => /^part\d+\.jsonl$/.test(f));
  const owners = new Map<string, string>();
  for (const file of files) {
    for (const line of read("rechecks/" + file).trim().split(/\r?\n/)) {
      const row = JSON.parse(line);
      const { id, lesson, claim, status, evidence } = row;
      assert.deepEqual(expected.get(id), { lesson, claim }, file + " unknown, duplicate or mismatched " + id);
      expected.delete(id);
      assert.equal(owners.get(lesson) ?? file, file, lesson);
      owners.set(lesson, file);
      assert.ok(["V", "P", "C", "D", "U"].includes(status), id);
      assert.ok([row.search, row.finding, row.action].every(s => typeof s === "string" && s.trim()), id);
      assert.equal(typeof row.edited, "boolean", id);
      assert.match(row.reviewedOn, /^\d{4}-\d{2}-\d{2}$/, id);
      assert.ok(Array.isArray(evidence), id);
      if (["V", "P", "C"].includes(status)) assert.ok(evidence.length, id);
      for (const source of evidence) {
        assert.ok(["http:", "https:"].includes(new URL(source.url).protocol), id);
        assert.ok([1, 2, 3].includes(source.tier), id);
        assert.ok(source.quote.trim() && source.quote.trim().split(/\s+/).length <= 25, id);
      }
    }
  }
  assert.equal(expected.size, 0, "missing rechecks: " + [...expected.keys()].slice(0, 5).join(", "));
});

test("follow-up reviews each remaining partial or unverified group once", () => {
  const rows = (dir: string) => readdirSync(root + "/" + dir)
    .filter(name => /^part\d+\.jsonl$/.test(name))
    .flatMap(name => read(dir + "/" + name).trim().split(/\r?\n/).map(line => JSON.parse(line)));
  const needed = new Map(rows("rechecks").filter(r => ["P", "U"].includes(r.status)).map(r => [r.id, r]));
  assert.equal(needed.size, 930);
  for (const row of rows("followup")) {
    const { id, lesson, status, evidence, gap, live } = row;
    const prior = needed.get(id);
    assert.ok(prior, id);
    assert.equal(prior.lesson, lesson, id);
    assert.equal(prior.status, row.prior, id);
    needed.delete(id);
    assert.ok(["V", "C", "P", "U", "D"].includes(status), id);
    assert.ok(["removed", "qualified", "illustrative", "supported", "fixed"].includes(live), id);
    assert.equal(typeof row.edited, "boolean", id);
    assert.ok([row.search, row.finding, row.action].every(s => typeof s === "string" && s.trim()), id);
    if (status === "P" || status === "U") assert.ok(gap.trim(), id);
    assert.ok(Array.isArray(evidence), id);
    if (status === "V" || status === "C" || (status === "P" && prior.status === "U")) {
      assert.ok(evidence.length, id);
    }
    for (const e of evidence) {
      assert.ok(["https:", "http:"].includes(new URL(e.url).protocol), id);
      assert.ok([1, 2, 3].includes(e.tier) && e.quote.trim() && e.quote.split(/\s+/).length <= 25, id);
    }
  }
  assert.equal(needed.size, 0);
});
