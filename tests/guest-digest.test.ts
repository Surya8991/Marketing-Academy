import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { migrate } from "drizzle-orm/libsql/migrator";
import { eq } from "drizzle-orm";
import * as schema from "@/server/db/schema";
import type { SendMailInput } from "@/lib/email/transport";

const day = 86_400_000;
const monday = Date.parse("2026-12-21T09:15:00Z");
const guests = schema.guestSubscribers;
const client = createClient({ url: "file::memory:?cache=shared" });
const database = drizzle(client, { schema });
const mail: SendMailInput[] = [];
const send = async (message: SendMailInput) => { mail.push(message); return true; };
const getToken = () => mail.at(-1)!.text.match(/confirm#([\w-]{43})/)![1];

test("guest consent, weekly claims and unsubscribe isolation", async t => {
  // Isolated test process. No live account, transport or database credentials.
  process.env.AUTH_SECRET = randomUUID();
  process.env.DATABASE_URL = "file::memory:?cache=shared";
  process.env.CRON_SECRET = randomUUID();
  process.env.EMAIL_SERVER = "";
  process.env.TURSO_AUTH_TOKEN = "";
  const { requestDigest, confirmDigest, runGuestBatch } = await import("@/server/guest-digest");
  const { verifyUnsubscribeToken } = await import("@/lib/email/unsubscribe-token");
  const { issueFor, guestEmail } = await import("@/lib/email/templates/guest-digest");
  const { getAllPosts } = await import("@/lib/blog");
  const published = getAllPosts();
  // Exercise the same rotation on the standalone branch before the blog lands.
  const posts = published.length ? published : [
    "30-day-marketing-roadmap", "marketing-portfolio-without-experience",
    "measure-ai-search-visibility", "run-a-geo-audit", "zero-click-content-strategy",
  ].map(slug => ({ slug, title: slug }));
  const getIssue = (date: string) => issueFor(date, posts);
  const { POST } = await import("@/app/api/cron/guest-digest/route");
  t.after(() => client.close());
  for (let i = 0; i < 2; i++) await migrate(database, { migrationsFolder: "src/server/db/migrations" });
  const address = "guest@example.invalid";
  await t.test("requires the cron secret and stays off without mail configuration", async () => {
    const url = "http://localhost/api/cron/guest-digest";
    assert.equal((await POST(new Request(url))).status, 401);
    const res = await POST(new Request(url, { headers: { authorization: "Bearer " + process.env.CRON_SECRET } }));
    assert.equal((await res.json()).skipped, "Disabled");
  });
  await t.test("covers all editorial packs, links, and the no-guide fallback", () => {
    assert.equal(issueFor("2026-12-21", []), null);
    const titles = new Set();
    for (let i = 0; i < 5; i++) {
      const pack = getIssue(new Date(monday + i * 7 * day).toISOString().slice(0, 10))!;
      titles.add(pack.title);
      const letter = guestEmail(pack, "https://example.invalid/stop");
      assert.equal(new Set(pack.reading.map(l => l.url)).size, 3);
      for (const url of [pack.url, ...pack.reading.map(l => l.url), pack.tool.url, letter.unsubscribeUrl]) {
        assert.ok(letter.text.includes(url) && letter.html.includes(url), url);
      }
    }
    assert.equal(titles.size, 5);
  });
  await t.test("enforces email cooldown, expiry, rotation and explicit confirmation", async () => {
    const now = monday - 3 * day;
    await assert.rejects(requestDigest("invalid", database, send, now));
    await requestDigest(" Guest@Example.invalid ", database, send, now);
    const first = getToken();
    await requestDigest(address, database, send, now + 1);
    assert.equal(mail.length, 1);
    const [row] = await database.select().from(guests);
    assert.equal(row.email, address);
    assert.notEqual(row.confirmationHash, first);
    assert.equal(row.confirmedAt, null);
    assert.equal(await confirmDigest(first, database, now + day), false);
    await requestDigest(address, database, send, now + day + 1);
    const second = getToken();
    assert.notEqual(first, second);
    assert.equal(await confirmDigest(first, database, now + day + 2), false);
    assert.equal(await confirmDigest(second, database, now + day + 2), true);
    assert.equal(await confirmDigest(second, database, now + day + 3), false);
    await requestDigest(address, database, send, now + 2 * day);
    assert.equal(mail.length, 2);
  });
  await t.test("overlapping jobs send once, expire pending signups and honor opt-outs", async () => {
    await requestDigest("expired@example.invalid", database, send, monday - day);
    await requestDigest("waiting@example.invalid", database, send, monday - 1);
    mail.length = 0;
    const run = () => runGuestBatch(database, send, new Date(monday), getIssue);
    await Promise.all([run(), run()]);
    assert.equal(mail.length, 1);
    assert.equal(mail[0].to, address);
    const token = new URL(mail[0].unsubscribeUrl!).searchParams.get("token")!;
    assert.equal(verifyUnsubscribeToken(token + "x"), null);
    const parsed = verifyUnsubscribeToken(token)!;
    assert.equal(parsed.category, "guestDigest");
    assert.equal((await database.select().from(guests)).length, 2);
    await database.delete(guests).where(eq(guests.id, parsed.userId));
    await requestDigest(address, database, send, monday + 1);
    await confirmDigest(getToken(), database, monday + 2);
    assert.equal((await run()).sent, 0);
    const [newRow] = await database.select().from(guests).where(eq(guests.email, address));
    assert.notEqual(newRow.id, parsed.userId);
    assert.equal((await runGuestBatch(database, send, new Date(monday + 7 * day), getIssue)).sent, 1);
  });
  await t.test("batches are bounded and failed attempts are not duplicated", async () => {
    await database.insert(guests).values(Array.from({length: 11}, (_, n) => ({
      email: "check" + n + "@example.invalid", requestedAt: monday - 3 * day, confirmedAt: monday - day,
    })));
    const run = () => runGuestBatch(database, async () => false, new Date(monday), getIssue);
    assert.deepEqual(await run(), { sent: 0, failed: 10, more: true });
    assert.deepEqual(await run(), { sent: 0, failed: 1, more: false });
    assert.deepEqual(await run(), { sent: 0, failed: 0, more: false });
  });
});
