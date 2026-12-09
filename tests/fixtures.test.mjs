import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { createHash } from "node:crypto";
import { validateOriginal, canPreview } from "../lib/contracts.ts";

test("real fixture originals satisfy the upload contract and recorded byte integrity", async () => {
  const manifest = JSON.parse(await fs.readFile(new URL("../fixtures/manifest.json", import.meta.url), "utf8"));
  assert.equal(manifest.length, 3);
  for (const fixture of manifest) {
    const bytes = await fs.readFile(new URL(`../fixtures/originals/${fixture.filename}`, import.meta.url));
    const type = validateOriginal({ name: fixture.filename, type: fixture.mimeType, size: fixture.sizeBytes }, bytes);
    assert.equal(createHash("sha256").update(bytes).digest("hex"), fixture.sha256);
    assert.equal(canPreview(type), fixture.preview);
  }
});
