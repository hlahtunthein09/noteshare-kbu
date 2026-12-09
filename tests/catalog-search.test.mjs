import test from "node:test";
import assert from "node:assert/strict";
import { parseCatalogFilters } from "../lib/catalog/filters.ts";

test("catalog search trims a bounded literal keyword without losing hierarchy", () => {
  assert.deepEqual(parseCatalogFilters({ q: "  Programming basics  ", year: "1" }), { year: 1, q: "Programming basics" });
  assert.deepEqual(parseCatalogFilters({ q: "   " }), {});
  for (const q of ["a".repeat(101), "line\nbreak", ["one", "two"]]) assert.throws(() => parseCatalogFilters({ q }));
});

test("search punctuation stays data rather than becoming PostgREST logic", async () => {
  const { catalogSearchExpression } = await import("../lib/catalog/search.ts");
  assert.equal(catalogSearchExpression("programming"), 'title.ilike."%programming%",subject_name.ilike."%programming%"');
  const expression = catalogSearchExpression('50%_\\",published.eq.true)');
  assert.ok(expression.startsWith('title.ilike."%'));
  assert.ok(expression.includes('\\\\%\\\\_'));
  assert.ok(expression.includes('\\"'));
  assert.equal(expression.split(',subject_name.ilike.').length, 2);
});

test("a star is a literal keyword rather than PostgREST's wildcard alias", async () => {
  const { matchesCatalogKeyword } = await import("../lib/catalog/search.ts");
  assert.equal(matchesCatalogKeyword({ title: "Ordinary notes", subject_name: "Programming" }, "*"), false);
  assert.equal(matchesCatalogKeyword({ title: "A* path example", subject_name: "Programming" }, "a*"), true);
  assert.equal(matchesCatalogKeyword({ title: "Notes", subject_name: "Data Organization" }, "DATA"), true);
});
