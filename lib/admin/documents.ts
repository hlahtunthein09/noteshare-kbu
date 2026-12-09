"use client";
import { createClient } from "../supabase/client";
import { publishWithClient } from "./publish";
import type { PublishDocumentInput } from "../contracts";
import { editWithClient, removeWithClient } from "./manage";
export async function publishDocument(input: PublishDocumentInput, file: File): Promise<string> {
  return publishWithClient(createClient(), input, file);
}
export async function editDocumentMetadata(id: string, input: PublishDocumentInput) {
  return editWithClient(createClient(), id, input);
}
export async function removeDocument(id: string) {
  return removeWithClient(createClient(), id);
}
