import "server-only";
import { getMember } from "../auth/member";
import { createClient } from "../supabase/server";
import { MATERIALS_BUCKET, ORIGINAL_MIME_TYPES, safeFilename, type OriginalDocument } from "../contracts";
import { validUuid } from "../catalog/filters";

export class OriginalAccessError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

export async function readOriginal(id: string): Promise<OriginalDocument> {
  const member = await getMember();
  if (member.status === "unavailable") throw new OriginalAccessError(503, "File access is unavailable. Try again.");
  if (!member.eligible) throw new OriginalAccessError(member.status === "guest" ? 401 : 403, "Sign in and complete your profile to access this original.");
  if (!validUuid(id)) throw new OriginalAccessError(404, "Document not found.");
  const client = await createClient();
  const target = await client.rpc("get_original_document", { document_id_input: id });
  if (target.error) throw new OriginalAccessError(503, "File access could not be checked. Try again.");
  const original = target.data?.[0];
  if (!original) throw new OriginalAccessError(404, "Document not found or no longer published.");
  // A new nonce prevents the Storage CDN from replaying a prior authorized
  // response after unpublication. The resolver and Storage RLS both still apply.
  const result = await client.storage.from(MATERIALS_BUCKET).download(original.storage_path, { cacheNonce: crypto.randomUUID() }, { cache: "no-store" });
  if (result.error || !result.data) throw new OriginalAccessError(404, "The original file is unavailable. Please contact the curator.");
  if (result.data.size !== original.size_bytes) throw new OriginalAccessError(502, "The file is incomplete. Please contact the curator.");
  return {
    bytes: new Blob([await result.data.arrayBuffer()], { type: ORIGINAL_MIME_TYPES[original.file_type] }),
    filename: safeFilename(original.original_filename), fileType: original.file_type,
  };
}
