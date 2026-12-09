import type { CatalogFilters, StudyYear, Semester } from "../contracts";

export function validUuid(value: unknown): value is string {
  return typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
}

export function parseCatalogFilters(input: Record<string, string | string[] | undefined>): CatalogFilters {
  const filters: CatalogFilters = {};
  for (const [key, property] of [["major", "majorId"], ["subject", "subjectId"]] as const) {
    const value = input[key];
    if (value === "" || value === undefined) continue;
    if (!validUuid(value)) throw new Error("Invalid catalog selection. Clear the filters and try again.");
    filters[property] = value;
  }
  if (input.year) {
    if (typeof input.year !== "string" || !/^[1-4]$/.test(input.year)) throw new Error("Select a study year from 1 to 4.");
    filters.year = Number(input.year) as StudyYear;
  }
  if (input.semester) {
    if (input.semester !== "1" && input.semester !== "2") throw new Error("Select semester 1 or 2.");
    filters.semester = Number(input.semester) as Semester;
  }
  if (input.q !== undefined) {
    if (typeof input.q !== "string" || input.q.length > 100 || /[\u0000-\u001f\u007f]/.test(input.q)) throw new Error("Use a search of up to 100 characters on one line.");
    const keyword = input.q.trim();
    if (keyword) filters.q = keyword;
  }
  return filters;
}
