import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "../supabase/database.types";

export class SavedDocumentError extends Error {
  status: number;
  constructor(message: string, status: number) { super(message); this.status = status; }
}
export function parseSaveInput(input: unknown): { documentId: string; saved: boolean } {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new SavedDocumentError("Invalid save request.", 400);
  const data = input as Record<string, unknown>;
  if (Object.keys(data).some(key => key !== "documentId" && key !== "saved") ||
    typeof data.documentId !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(data.documentId) || typeof data.saved !== "boolean") {
    throw new SavedDocumentError("Invalid save request.", 400);
  }
  return { documentId: data.documentId, saved: data.saved };
}
export async function setSavedWithClient(client: SupabaseClient<Database>, input: unknown): Promise<void> {
  const {documentId, saved} = parseSaveInput(input);
  const actor = await client.auth.getUser();
  if (actor.error || !actor.data.user || actor.data.user.is_anonymous) throw new SavedDocumentError("Sign up or sign in to save documents.", 401);
  const eligibility = await client.rpc("is_eligible_member");
  if (eligibility.error) throw new SavedDocumentError("Your account could not be checked. Try again.", 503);
  if (eligibility.data !== true) throw new SavedDocumentError("Complete your profile to save documents.", 403);
  if (saved) {
    const result = await client.from("saved_documents").insert({user_id: actor.data.user.id, document_id: documentId});
    if (result.error && result.error.code !== "23505") throw new SavedDocumentError("This document could not be saved. It may no longer be available.", 400);
  } else {
    const result = await client.from("saved_documents").delete().eq("user_id", actor.data.user.id).eq("document_id", documentId);
    if (result.error) throw new SavedDocumentError("This saved document could not be removed. Try again.", 503);
  }
}
