import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "../supabase/database.types";
import { MATERIALS_BUCKET, type PublishDocumentInput } from "../contracts";
import { validUuid } from "../catalog/filters";
import { parsePublishInput } from "./validation";

async function requireCurator(client: SupabaseClient<Database>, id: string) {
  if (!validUuid(id)) throw new Error("Choose a valid document from the curator library.");
  const user = await client.auth.getUser();
  if (user.error || !user.data.user || user.data.user.is_anonymous) throw new Error("Sign in as a team curator to manage documents.");
  const role = await client.rpc("is_admin");
  if (role.error || role.data !== true) throw new Error("Only a team curator can manage documents.");
}

export async function editWithClient(client: SupabaseClient<Database>, id: string, input: PublishDocumentInput): Promise<void> {
  const metadata = parsePublishInput(input);
  await requireCurator(client, id);
  const result = await client.from("documents").update({ offering_id: metadata.offeringId, title: metadata.title, description: metadata.description }).eq("id", id).select("id").single();
  if (result.error || !result.data) throw new Error("The changes could not be saved. Check the subject or refresh the curator library.");
}

export type RemovalResult = { status: "removed" } | { status: "cleanup_pending"; reference: string; message: string };

/** Non-atomic by design: any failure after unpublish keeps fresh member reads denied. */
export async function removeWithClient(client: SupabaseClient<Database>, id: string): Promise<RemovalResult> {
  await requireCurator(client, id);
  const unpublished = await client.from("documents").update({ published: false }).eq("id", id).select("id,storage_path").single();
  if (unpublished.error || !unpublished.data) throw new Error("The document could not be unpublished. No original was removed. Refresh and try again.");
  const storagePath = unpublished.data.storage_path;
  const pending = (step: string): RemovalResult => {
    console.error("NoteShare document removal pending", { documentId: id, storagePath, step });
    return { status: "cleanup_pending", reference: id, message: "The document is unpublished. Cleanup could not be confirmed. Retry removal or give the demo operator this reference." };
  };
  try {
    const removed = await client.storage.from(MATERIALS_BUCKET).remove([storagePath]);
    if (removed.error) return pending("original removal");
    if (!removed.data?.some((object) => object.name === storagePath)) {
      // A retry may find an already removed object. Silent RLS skips are not success.
      const remaining = await client.storage.from(MATERIALS_BUCKET).list("", { search: storagePath, limit: 2 });
      if (remaining.error || !remaining.data || remaining.data.some((object) => object.name === storagePath)) return pending("original verification");
    }
    const deleted = await client.from("documents").delete().eq("id", id).eq("published", false).select("id").maybeSingle();
    if (deleted.error || !deleted.data) return pending("metadata removal");
    return { status: "removed" };
  } catch {
    return pending("request interrupted");
  }
}
