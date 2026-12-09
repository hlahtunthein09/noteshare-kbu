import "server-only";
import { createClient } from "../supabase/server";
import type { CatalogFilters, CatalogDocument } from "../contracts";
import { validUuid } from "./filters";
import { catalogSearchExpression, matchesCatalogKeyword } from "./search";

export async function listCatalog(filters: CatalogFilters = {}): Promise<CatalogDocument[]> {
  const client = await createClient();
  let query = client.from("catalog_documents").select("*").order("title").order("id");
  if (filters.majorId) query = query.eq("major_id", filters.majorId);
  if (filters.year) query = query.eq("study_year", filters.year);
  if (filters.semester) query = query.eq("semester", filters.semester);
  if (filters.subjectId) query = query.eq("subject_id", filters.subjectId);
  // PostgREST translates '*' into '%' even in a quoted LIKE value. For this
  // 20–40-document demo, filter that literal against scoped public metadata.
  if (filters.q && !filters.q.includes("*")) query = query.or(catalogSearchExpression(filters.q));
  const result = await query;
  if (result.error) throw new Error("The document library is unavailable. Try again shortly.");
  const documents = result.data ?? [];
  return filters.q?.includes("*") ? documents.filter((document) => matchesCatalogKeyword(document, filters.q!)) : documents;
}

export async function getDocument(id: string): Promise<CatalogDocument | null> {
  if (!validUuid(id)) return null;
  const client = await createClient();
  const result = await client.from("catalog_documents").select("*").eq("id", id).maybeSingle();
  if (result.error) throw new Error("This document could not be loaded. Try again shortly.");
  return result.data;
}

export async function getCurriculum() {
  const client = await createClient();
  const [majors, subjects, offerings] = await Promise.all([
    client.from("majors").select("*").order("name"),
    client.from("subjects").select("*").order("name"),
    client.from("subject_offerings").select("*").order("study_year").order("semester"),
  ]);
  if (majors.error || subjects.error || offerings.error) throw new Error("The course catalog is unavailable. Try again shortly.");
  return { majors: majors.data ?? [], subjects: subjects.data ?? [], offerings: offerings.data ?? [] };
}
