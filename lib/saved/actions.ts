"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../supabase/server";
import { SavedDocumentError, setSavedWithClient } from "./manage";

export async function setSavedAction(input: unknown) {
  try {
    await setSavedWithClient(await createClient(), input);
    // Invalidate retained account/catalog pages as well as the current screen.
    revalidatePath("/account");
    revalidatePath("/library");
    revalidatePath("/documents/[id]", "page");
    return {ok: true, status: 200, error: ""};
  } catch (error) {
    return {ok: false, status: error instanceof SavedDocumentError ? error.status : 503,
      error: error instanceof SavedDocumentError ? error.message : "Saved documents are unavailable. Try again."};
  }
}
