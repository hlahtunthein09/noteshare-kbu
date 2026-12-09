import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { createHash } from "node:crypto";
import { validateOriginal } from "../lib/contracts.ts";

test("expanded samples are 21 distinct valid originals across both seeded subjects", async () => {
  const manifest = JSON.parse(await fs.readFile(new URL("../fixtures/pass2-manifest.json", import.meta.url)));
  assert.equal(manifest.length, 21);
  assert.equal(new Set(manifest.map((file) => file.filename)).size, 21);
  assert.equal(new Set(manifest.map((file) => file.offeringId)).size, 2);
  for (const file of manifest) {
    const bytes = await fs.readFile(new URL(`../fixtures/pass2-originals/${file.filename}`, import.meta.url));
    assert.equal(file.license, "CC0-1.0");
    assert.equal(bytes.length, file.sizeBytes);
    assert.equal(createHash("sha256").update(bytes).digest("hex"), file.sha256);
    assert.equal(validateOriginal({ name: file.filename, type: file.mimeType, size: bytes.length }, bytes), "pdf");
  }
});
