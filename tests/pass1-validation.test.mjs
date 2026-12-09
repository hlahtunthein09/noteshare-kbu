import test from "node:test";
import assert from "node:assert/strict";
import { parseRegistration, parseProfile, safeNext } from "../lib/auth/validation.ts";
import { parseCatalogFilters, validUuid } from "../lib/catalog/filters.ts";

test("registration validates private identity before requesting an Auth account", () => {
  const good = { email: " demo@example.invalid ", password: "LongDemoPass123!", confirmPassword: "LongDemoPass123!", displayName: " Demo ", studentId: "209200000001" };
  assert.deepEqual(parseRegistration(good), { email: "demo@example.invalid", password: "LongDemoPass123!", displayName: "Demo", studentId: "209200000001" });
  for (const bad of [{ studentId: "319200000001" }, { email: "invalid" }, { password: "short" }, { confirmPassword: "mismatch" }, { displayName: "\n" }, { displayName: "Name\nAdmin" }]) assert.throws(() => parseRegistration({ ...good, ...bad }));
});

test("profile accepts only display name and provisional immutable ID input", () => {
  assert.deepEqual(parseProfile({ displayName: " Member ", studentId: "209200000002", role: "admin" }), { displayName: "Member", studentId: "209200000002" });
});

test("return destinations cannot redirect off-site or into mutation endpoints", () => {
  assert.equal(safeNext("/documents/abc?view=reader"), "/documents/abc?view=reader");
  for (const value of ["https://evil.invalid", "//evil.invalid", "/\\evil.invalid", "/api/file", "\n/library", undefined]) assert.equal(safeNext(value), "/library");
});

test("catalog filters reject invalid IDs and academic bounds", () => {
  const majorId = "10000000-0000-4000-8000-000000000001";
  assert.equal(validUuid(majorId), true);
  assert.equal(validUuid("id.or.published.eq.false"), false);
  assert.deepEqual(parseCatalogFilters({ major: majorId, year: "2", semester: "1" }), { majorId, year: 2, semester: 1 });
  for (const bad of [{ year: "5" }, { year: "1abc" }, { semester: "3" }, { major: "bad" }, { subject: "bad" }]) assert.throws(() => parseCatalogFilters(bad));
});
