import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { flatLessons } from "@/lib/curriculum";
import { layoutFlow, type Edge } from "@/lib/vertical-flow";

test("vertical flows preserve every node and directed edge, including parallel answers", () => {
  for (const { categorySlug, slug, sourceCategory } of flatLessons()) {
    if (sourceCategory) continue;
    const file = "src/content/" + categorySlug + "/" + slug + ".mdx";
    const mdx = readFileSync(file, "utf8");
    const graphs = [...mdx.matchAll(/<VerticalFlow\s+[\s\S]*?nodes=\{(\{[\s\S]*?\})\}\s+(?:decisions=\{(\[.*?\])\}\s+)?edges=\{(\[[\s\S]*?\])\}/g)];
    assert.equal(graphs.length, mdx.match(/<VerticalFlow\b/g)?.length ?? 0, file);
    for (const [, nodeData, decisionData, edgeData] of graphs) {
      const nodes: Record<string, string> = JSON.parse(nodeData);
      const edges: Edge[] = JSON.parse(edgeData);
      const decisions: string[] = JSON.parse(decisionData ?? "[]");
      assert.ok(Object.values(nodes).every(text => text.trim().length), file);
      assert.ok(decisions.every(id => nodes[id]), file);
      const { order, loopTo, sections } = layoutFlow({ nodes, edges, decisions });
      const covered = new Set<string>();
      const used: Edge[] = [];
      if (order) {
        order.forEach((id, i) => {
          covered.add(id);
          if (i) used.push([order[i - 1], id]);
        });
        if (loopTo) used.push([order[order.length - 1], order[loopTo - 1]]);
      } else {
        for (const { start, lead, branches } of sections) {
          covered.add(start);
          const follow = (from: string, path: Edge[]) => {
            for (const edge of path) {
              assert.equal(edge[0], from, file);
              from = edge[1];
              covered.add(from);
              used.push(edge);
            }
            return from;
          };
          const fork = follow(start, lead);
          for (const branch of branches) follow(fork, branch);
        }
      }
      assert.deepEqual(covered, new Set(Object.keys(nodes)), file);
      const sorted = (list: Edge[]) => list.map(e => JSON.stringify(e)).sort();
      assert.deepEqual(sorted(used), sorted(edges), file);
    }
  }
});

test("a loop returns to its actual entry point", () => {
  const result = layoutFlow({
    nodes: { a: "Start", b: "Review", c: "Revise" },
    edges: [["a", "b"], ["b", "c"], ["c", "b"]],
  });
  assert.deepEqual(result, { order: ["a", "b", "c"], loopTo: 2 });
});

test("a closed decision loop opens on the first declared step", () => {
  const result = layoutFlow({
    nodes: { a: "Draft", b: "Ready?", c: "Publish" },
    edges: [["a", "b"], ["b", "c", "Yes"], ["b", "a", "No"]],
  });
  assert.equal(result.sections?.[0].start, "a");
  assert.deepEqual(result.sections?.[0].branches[1], [["b", "a", "No"]]);
});
