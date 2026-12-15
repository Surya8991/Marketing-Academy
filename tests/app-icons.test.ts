import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

function checkPng(file: string, size: number, opaque = false) {
  const png = readFileSync(file);
  assert.equal(png.toString("hex", 0, 8), "89504e470d0a1a0a", file);
  assert.equal(png.readUInt32BE(16), size, file);
  assert.equal(png.readUInt32BE(20), size, file);
  // A plain RGB PNG without a transparency chunk has a solid background.
  if (opaque) {
    assert.equal(png[25], 2, file);
    assert.ok(!png.includes("tRNS"), file);
  }
}

test("Apple touch icon and PNG favicon have the intended dimensions", () => {
  checkPng("src/app/apple-icon.png", 180, true);
  checkPng("src/app/icon.png", 48);
});

test("install icons match the sizes and purposes declared in the manifest", () => {
  const manifest = JSON.parse(readFileSync("public/manifest.json", "utf8"));
  for (const [size, purpose] of [[192, "any"], [512, "any"], [512, "maskable"]] as const) {
    const icon = manifest.icons.find((entry: { sizes: string; purpose: string; type: string }) =>
      entry.type === "image/png" && entry.sizes === `${size}x${size}` && entry.purpose === purpose
    );
    assert.ok(icon, `Missing ${size}px ${purpose} icon`);
    checkPng("public" + icon.src, size, purpose === "maskable");
  }
});
