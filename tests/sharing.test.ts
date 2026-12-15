import { test } from "node:test";
import assert from "node:assert/strict";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { migrate } from "drizzle-orm/libsql/migrator";
import { eq } from "drizzle-orm";
import * as schema from "@/server/db/schema";
import { PROJECTS_PROGRESS_KEY } from "@/lib/events";
import { projectCatalog } from "@/lib/project-catalog";
import { availableProjects, hideProfile, ownerProfile, publicProfile, publishProfile } from "@/server/sharing";

test("profile sharing isolates owners, filters snapshots and revokes stale links", async () => {
  const client = createClient({ url: "file::memory:?cache=shared" });
  const database = drizzle(client, { schema });
  try {
    const folder = { migrationsFolder: "src/server/db/migrations" };
    await migrate(database, folder);
    await migrate(database, folder);
    await client.execute("PRAGMA foreign_keys=ON");
    await database.insert(schema.users).values([
      { id: "owner", email: "private@example.invalid", name: "Private Name" },
      { id: "other", email: "other@example.invalid" },
    ]);
    const [first, second, third] = projectCatalog;
    const snapshot = {
      [PROJECTS_PROGRESS_KEY]: { completedProjectIds: [first.id, second.id, "fake"] },
      notes: "private notes",
    };
    await database.insert(schema.progress).values({ userId: "owner", data: JSON.stringify(snapshot), updatedAt: new Date() });
    const profile = { username: "test-learner", displayName: "A Learner", projects: [first.id], skills: ["SEO"] };
    const read = () => publicProfile(profile.username, database);
    assert.equal(await read(), null);
    assert.equal(await ownerProfile("owner", database), null);
    assert.equal((await availableProjects("owner", database)).length, 2);
    assert.deepEqual(await availableProjects("other", database), []);
    for (const invalid of [
      { projects: [third.id] }, { projects: [first.id, first.id] }, { skills: ["secret"] },
      { skills: [], projects: [] }, { username: "bad/path" }, { username: "admin" },
      { displayName: "private@example.invalid" }, { email: "leak@example.invalid" },
    ]) {
      assert.ok(await publishProfile("owner", null, { ...profile, ...invalid }, database));
    }
    assert.equal(await read(), null);
    assert.equal(await publishProfile("owner", null, profile, database), null);
    const initial = await ownerProfile("owner", database);
    assert.ok(initial?.published);
    assert.deepEqual(await read(), {
      ...profile, projects: [{ id: first.id, title: first.title, category: first.category }],
    });
    const other = { ...profile, projects: [] };
    assert.ok(await publishProfile("other", null, other, database));
    assert.ok(await publishProfile("other", initial.revision, other, database));
    await hideProfile("other", database);
    assert.ok(await read());
    assert.equal(await publishProfile("owner", initial.revision, { ...profile, projects: [second.id] }, database), null);
    assert.equal((await read())?.projects[0].id, second.id);
    const edited = await ownerProfile("owner", database);
    assert.ok(edited);
    await hideProfile("owner", database);
    assert.equal(await read(), null);
    assert.ok(await publishProfile("owner", edited.revision, profile, database));
    assert.ok(await publishProfile("other", null, other, database));
    const hidden = await ownerProfile("owner", database);
    assert.ok(hidden && !hidden.published);
    assert.equal(await publishProfile("owner", hidden.revision, profile, database), null);
    await database.update(schema.users).set({ suspended: true }).where(eq(schema.users.id, "owner"));
    assert.equal(await read(), null);
    await database.delete(schema.users).where(eq(schema.users.id, "owner"));
    assert.equal(await ownerProfile("owner", database), null);
    assert.equal(await read(), null);
  } finally {
    client.close();
  }
});
