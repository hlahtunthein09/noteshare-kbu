import assert from "node:assert/strict";
import test from "node:test";
import { validStudentId, validateOriginal, safeFilename, canPreview } from "../lib/contracts.ts";

test("student ID accepts ASCII 12-digit strings with prefix 20 through 30 only", () => {
  for (const id of ["200000000001", "290000000001", "300000000001"]) assert.equal(validStudentId(id), true);
  for (const id of ["190000000001", "310000000001", "20000000001", "2000000000001", "２００００００００００１", "200000000001\n", 200000000001, null]) assert.equal(validStudentId(id), false);
});

test("only PDFs offer preview", () => {
  assert.equal(canPreview("pdf"), true);
  for (const type of ["docx", "xlsx", "doc", "xls", "exe", "PDF"]) assert.equal(canPreview(type), false);
});

test("filenames cannot inject paths, controls or response headers", () => {
  assert.equal(safeFilename("../../notes\r\n.pdf"), "notes.pdf");
  assert.equal(safeFilename("C:\\fakepath\\original.docx"), "original.docx");
  assert.equal(safeFilename("review.xlsx"), "review.xlsx");
  assert.equal(safeFilename(".."), "download");
});

test("originals enforce extension, MIME, nonempty bytes, size and signature", () => {
  const pdf = new TextEncoder().encode("%PDF-1.4\nfixture\n%%EOF");
  assert.equal(validateOriginal({ name: "notes.pdf", type: "application/pdf", size: pdf.length }, pdf), "pdf");
  for (const file of [
    { name: "notes.pdf", type: "text/plain", size: pdf.length },
    { name: "notes.docm", type: "application/pdf", size: pdf.length },
    { name: "notes.pdf", type: "application/pdf", size: 0 },
    { name: "notes.pdf", type: "application/pdf", size: 5242881 },
    { name: "notes.pdf", type: "application/pdf", size: pdf.length + 1 },
  ]) assert.throws(() => validateOriginal(file, pdf));
  assert.throws(() => validateOriginal({ name: "notes.pdf", type: "application/pdf", size: 4 }, new Uint8Array([77, 90, 0, 0])));
});

test("Office originals require ZIP bytes and the matching package entry", () => {
  const docx = new TextEncoder().encode("PK\x03\x04[Content_Types].xml word/document.xml");
  const file = { name: "sample.docx", type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", size: docx.length };
  assert.equal(validateOriginal(file, docx), "docx");
  assert.throws(() => validateOriginal({ ...file, name: "sample.xlsx", type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }, docx));
  // This is a basic signature check, not a ZIP validator or malware scanner.
});
