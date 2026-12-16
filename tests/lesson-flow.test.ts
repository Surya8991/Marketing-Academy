import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import ts from "typescript";
import { flatLessons } from "@/lib/curriculum";

// MDX callers are outside tsc's normal input. Inspect literals without executing lesson code.
test("lesson flows keep step symbols and return arrows attached to valid steps", () => {
  for (const { categorySlug, slug, sourceCategory } of flatLessons()) {
    if (sourceCategory) continue;
    const file = `src/content/${categorySlug}/${slug}.mdx`;
    const mdx = readFileSync(file, "utf8");
    const flows = [...mdx.matchAll(/<LessonFlow\s[^>]*?blocks=\{(\[[\s\S]*?\])\}\s*\/>/g)];
    assert.equal(flows.length, mdx.match(/<LessonFlow\b/g)?.length ?? 0, file);
    for (const [, value] of flows) {
      const source = ts.createSourceFile(file + ".ts", value, ts.ScriptTarget.Latest);
      const statement = source.statements[0];
      assert.ok(ts.isExpressionStatement(statement) && ts.isArrayLiteralExpression(statement.expression), file);
      for (const block of statement.expression.elements) {
        assert.ok(ts.isObjectLiteralExpression(block), file);
        const props = new Map<string, ts.Expression>();
        for (const prop of block.properties) {
          assert.ok(ts.isPropertyAssignment(prop) && ts.isIdentifier(prop.name), file);
          props.set(prop.name.text, prop.initializer);
        }
        const layouts = ["steps", "routes", "items", "groups", "counts"].filter(key => props.has(key));
        assert.equal(layouts.length, 1, file);
        const rows = props.get(layouts[0]);
        assert.ok(rows && ts.isArrayLiteralExpression(rows) && rows.elements.length > 0, file);
        const symbols = props.get("symbols");
        if (symbols) {
          assert.ok(props.has("steps") && ts.isArrayLiteralExpression(symbols), file);
          assert.equal(symbols.elements.length, rows.elements.length, file);
        }
        const target = props.get("loopTo");
        if (target) {
          assert.ok(props.has("steps") && ts.isNumericLiteral(target), file);
          const index = Number(target.text);
          assert.ok(Number.isInteger(index) && index > 0 && index < rows.elements.length, file);
        }
      }
    }
  }
});
