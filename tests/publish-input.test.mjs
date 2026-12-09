import test from "node:test";
import assert from "node:assert/strict";
import { parsePublishInput } from "../lib/admin/validation.ts";
test("curation accepts bounded metadata and an existing-offering-shaped ID", () => {
  const offeringId = "30000000-0000-4000-8000-000000000001";
  assert.deepEqual(parsePublishInput({ offeringId, title: " Notes ", description: " Demo " }), { offeringId, title: "Notes", description: "Demo" });
  for (const changed of [{ offeringId: "malformed" }, { title: " " }, { title: "A".repeat(201) }, { title: "A\nB" }, { description: "A".repeat(2001) }]) assert.throws(() => parsePublishInput({ offeringId, title: "Notes", ...changed }));
});
