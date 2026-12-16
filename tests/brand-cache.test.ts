import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { BRAND_ICON } from "@/lib/site";

test("returning visitors get the current monogram and retain an offline fallback", async () => {
  const origin = "https://academy.example";
  const handlers: Record<string, (event: object) => void> = {};
  const deleted: string[] = [];
  let offline = false;
  const cached = new Map([["/icon.svg", "old chart"]]);
  runInNewContext(readFileSync("public/sw.js", "utf8"), {
    URL,
    self: {
      location: { origin },
      clients: { claim() {} },
      addEventListener(name: string, handler: (event: object) => void) { handlers[name] = handler; },
    },
    caches: {
      keys: async () => ["ma-v3", "unrelated"],
      delete: async (key: string) => deleted.push(key),
      match: async (req: Request) => cached.get(new URL(req.url).pathname),
      open: async () => ({
        put: (req: Request, value: string) => cached.set(new URL(req.url).pathname, value),
      }),
    },
    fetch: async () => {
      if (offline) throw Error("offline");
      return { status: 200, type: "basic", headers: new Headers(), clone: () => "new monogram" };
    },
  });
  let pending: Promise<unknown> = Promise.resolve();
  handlers.activate({ waitUntil(task: Promise<unknown>) { pending = task; } });
  await pending;
  assert.deepEqual(deleted, ["ma-v3"]);
  assert.match(BRAND_ICON, /^\/icon\.svg\?v=.+/);
  const request = new Request(origin + BRAND_ICON);
  const load = () => {
    handlers.fetch({ request, respondWith(task: Promise<unknown>) { pending = task; } });
    return pending;
  };
  await load();
  assert.equal(cached.get("/icon.svg"), "new monogram");
  offline = true;
  assert.equal(await load(), "new monogram");
});
