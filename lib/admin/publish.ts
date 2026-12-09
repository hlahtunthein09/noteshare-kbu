import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "../supabase/database.types";
import { MATERIALS_BUCKET, MAX_FILE_BYTES, ORIGINAL_MIME_TYPES, safeFilename, validateOriginal, type PublishDocumentInput } from "../contracts";
import { parsePublishInput } from "./validation";

/** User-scoped direct upload. DB/Storage policies enforce every mutation. */
export async function publishWithClient(client: SupabaseClient<Database>, input: PublishDocumentInput, file: File): Promise<string> {
  const metadata = parsePublishInput(input);
  if (!file || file.size <= 0 || file.size > MAX_FILE_BYTES) throw new Error("Choose an original file no larger than 5 MB.");
  const user = await client.auth.getUser();
  if (user.error || !user.data.user || user.data.user.is_anonymous) throw new Error("Sign in as an eligible curator before publishing.");
  const role = await client.rpc("is_admin");
  if (role.error || role.data !== true) throw new Error("Only a team curator can publish documents.");
  const bytes = new Uint8Array(await file.arrayBuffer());
  const fileType = validateOriginal(file, bytes);
  const storagePath = `${crypto.randomUUID()}.${fileType}`;
  const upload = await client.storage.from(MATERIALS_BUCKET).upload(storagePath, file, { contentType: ORIGINAL_MIME_TYPES[fileType], cacheControl: "0", upsert: false });
  if (upload.error) throw new Error("Upload failed. No document was published. Try again.");
  const result = await client.from("documents").insert({
    offering_id: metadata.offeringId, title: metadata.title, description: metadata.description,
    original_filename: safeFilename(file.name), file_type: fileType, size_bytes: file.size,
    storage_path: storagePath, uploaded_by: user.data.user.id, published: true,
  }).select("id").single();
  if (result.error || !result.data) {
    const cleanup = await client.storage.from(MATERIALS_BUCKET).remove([storagePath]);
    if (cleanup.error) {
      // An opaque key, never credentials/content; operator can retry cleanup.
      console.error("NoteShare private upload cleanup pending", { storagePath });
      throw new Error(`Publishing could not be confirmed. Give the demo operator this private file cleanup reference before retrying: ${storagePath}`);
    }
    throw new Error("Publishing failed. The uploaded file was removed. Check the subject and try again.");
  }
  return result.data.id;
}
