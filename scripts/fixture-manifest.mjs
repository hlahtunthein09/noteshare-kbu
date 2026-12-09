import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const entries = [
  ["programming-basics.pdf", "Programming basics (fictional demo)", "application/pdf"],
  ["programming-practice.docx", "Programming practice (fictional demo)", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
  ["multiplication-practice.xlsx", "Multiplication practice (fictional demo)", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],
];
const manifest = [];
for (const [filename, title, mimeType] of entries) {
  const bytes = await fs.readFile(path.join(root, "fixtures/originals", filename));
  manifest.push({ filename, title, mimeType, sizeBytes: bytes.length, sha256: createHash("sha256").update(bytes).digest("hex"), offeringId: "30000000-0000-4000-8000-000000000001", license: "CC0-1.0", preview: filename.endsWith(".pdf") });
}
await fs.writeFile(path.join(root, "fixtures/manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log("Recorded original byte sizes and SHA-256 for three fictional fixtures.");
