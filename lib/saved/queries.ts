import "server-only";
import { createClient } from "../supabase/server";
import type { CatalogDocument } from "../contracts";

export async function getSavedIds(userId: string): Promise<string[]> {
  const client = await createClient();
  const result = await client.from("saved_documents").select("document_id").eq("user_id", userId).order("created_at", {ascending: false});
  if (result.error) throw new Error("Saved documents are unavailable. Try again shortly.");
  return (result.data ?? []).map(row => row.document_id);
}
export async function listSavedDocuments(userId: string): Promise<CatalogDocument[]> {
  const ids = await getSavedIds(userId);
  if (!ids.length) return [];
  const client = await createClient();
  const result = await client.from("catalog_documents").select("*").in("id", ids);
  if (result.error) throw new Error("Saved documents are unavailable. Try again shortly.");
  const rows = new Map((result.data ?? []).map(row => [row.id, row]));
  return ids.flatMap(id => rows.has(id) ? [rows.get(id)!] : []);
}
