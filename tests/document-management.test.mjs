import test from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
registerHooks({ resolve(specifier, context, next) {
  try { return next(specifier, context); }
  catch (error) { if (error.code === "ERR_MODULE_NOT_FOUND" && specifier.startsWith(".")) return next(`${specifier}.ts`, context); throw error; }
} });
const id = "92000000-0000-4000-8000-000000000001";

function scenario({ admin = true, unpublishError = false, removeError = false, deleteError = false, remains = false, alreadyRemoved = false } = {}) {
  const calls = [];
  const client = {
    auth: { getUser: async () => ({ data: { user: { id } }, error: null }) },
    rpc: async () => ({ data: admin, error: null }),
    from() {
      let operation;
      const query = {
        update(input) { operation = input.published === false ? "unpublish" : "edit"; return query; },
        delete() { operation = "delete"; return query; }, eq() { return query; }, select() { return query; },
        async single() { calls.push(operation); return { data: unpublishError ? null : { id, storage_path: "opaque.pdf" }, error: unpublishError ? {} : null }; },
        async maybeSingle() { calls.push(operation); return { data: deleteError ? null : { id }, error: deleteError ? {} : null }; },
      };
      return query;
    },
    storage: { from: () => ({
      remove: async () => { calls.push("remove object"); return { data: remains || alreadyRemoved ? [] : [{ name: "opaque.pdf" }], error: removeError ? {} : null }; },
      list: async () => { calls.push("check object"); return { data: remains ? [{ name: "opaque.pdf" }] : [], error: null }; },
    }) },
  };
  return { client, calls };
}

test("removal unpublishes before deleting bytes and then metadata", async () => {
  const { removeWithClient } = await import("../lib/admin/manage.ts");
  const { client, calls } = scenario();
  assert.deepEqual(await removeWithClient(client, id), { status: "removed" });
  assert.deepEqual(calls, ["unpublish", "remove object", "delete"]);
});

test("failed cleanup retains an unpublished retryable row; no false removal", async () => {
  const { removeWithClient } = await import("../lib/admin/manage.ts");
  for (const options of [{ removeError: true }, { remains: true }, { deleteError: true }]) {
    const { client, calls } = scenario(options);
    const result = await removeWithClient(client, id);
    assert.equal(result.status, "cleanup_pending");
    assert.equal(result.reference, id);
    assert.equal(calls[0], "unpublish");
    if (!options.deleteError) assert.ok(!calls.includes("delete"));
  }
});

test("failed unpublish or a noncurator never deletes bytes", async () => {
  const { removeWithClient, editWithClient } = await import("../lib/admin/manage.ts");
  for (const options of [{ unpublishError: true }, { admin: false }]) {
    const { client, calls } = scenario(options);
    await assert.rejects(removeWithClient(client, id));
    assert.ok(!calls.includes("remove object"));
  }
  const { client, calls } = scenario({ admin: false });
  await assert.rejects(editWithClient(client, id, { title: "Changed", offeringId: id }));
  assert.deepEqual(calls, []);
});

test("retry finishes metadata cleanup after the original was already removed", async () => {
  const { removeWithClient } = await import("../lib/admin/manage.ts");
  const { client, calls } = scenario({ alreadyRemoved: true });
  assert.deepEqual(await removeWithClient(client, id), { status: "removed" });
  assert.deepEqual(calls, ["unpublish", "remove object", "check object", "delete"]);
});
