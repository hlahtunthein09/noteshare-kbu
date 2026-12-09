"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { editDocumentMetadata, removeDocument } from "@/lib/admin/documents";
import type { DocumentRow } from "@/lib/supabase/database.types";

type ManagedDocument = Pick<DocumentRow, "id" | "offering_id" | "title" | "description" | "published" | "file_type">;

export function DocumentManager({ documents, offerings }: { documents: ManagedDocument[]; offerings: { id: string; label: string }[] }) {
  const router = useRouter();
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  async function edit(event: React.FormEvent<HTMLFormElement>, id: string) {
    event.preventDefault(); const form = new FormData(event.currentTarget);
    setBusy(id); setError(""); setMessage("");
    try {
      await editDocumentMetadata(id, { offeringId: String(form.get("offeringId") ?? ""), title: String(form.get("title") ?? ""), description: String(form.get("description") ?? "") });
      setMessage("Document details saved."); router.refresh();
    } catch (failure) { setError(failure instanceof Error ? failure.message : "Changes could not be saved. Try again."); }
    finally { setBusy(""); }
  }
  async function remove(event: React.FormEvent<HTMLFormElement>, id: string) {
    event.preventDefault(); const form = new FormData(event.currentTarget);
    if (form.get("confirmation") !== "remove") return;
    setBusy(id); setError(""); setMessage("");
    try {
      const result = await removeDocument(id);
      if (result.status === "removed") setMessage("Document and original removed from the library.");
      else setError(`${result.message} Reference: ${result.reference}`);
      router.refresh();
    } catch (failure) { setError(failure instanceof Error ? failure.message : "Removal could not be completed. Refresh and try again."); }
    finally { setBusy(""); }
  }
  return <section className="management-section" aria-labelledby="manage-heading">
    <div className="section-heading"><div><h2 id="manage-heading">Manage materials</h2><p className="muted">Edit details or remove an original. Files cannot be replaced in place.</p></div><span className="pill">{documents.length} documents</span></div>
    {message && <p role="status" className="notice">{message}</p>}{error && <p role="alert" className="error-notice">{error}</p>}
    {!documents.length ? <p className="empty-state">No materials yet. Upload a permitted original above to get started.</p> : <div className="managed-documents">{documents.map((document) => <details key={document.id} className="managed-document">
      <summary><span>{document.title}</span><span className="pill">{document.published ? "Published" : "Unpublished · cleanup pending"} / {document.file_type.toUpperCase()}</span></summary>
      <div className="management-body"><form onSubmit={(event) => edit(event, document.id)}><fieldset disabled={Boolean(busy)} className="stack">
        <legend className="sr-only">Edit {document.title}</legend>
        <label>Title<input name="title" defaultValue={document.title} maxLength={200} required /></label>
        <label>Subject offering<select name="offeringId" defaultValue={document.offering_id} required>{offerings.map((offering) => <option value={offering.id} key={offering.id}>{offering.label}</option>)}</select></label>
        <label>Description<textarea name="description" defaultValue={document.description ?? ""} maxLength={2000} rows={3} /></label>
        <button className="button" type="submit">{busy === document.id ? "Working…" : "Save details"}</button>
      </fieldset></form>
      <form className="removal-form" onSubmit={(event) => remove(event, document.id)}><fieldset disabled={Boolean(busy)}>
        <legend>Remove material</legend><p>This unpublishes the document before removing its original. Previously downloaded copies cannot be recalled.</p>
        <label className="confirm-removal"><input type="checkbox" name="confirmation" value="remove" required />I want to remove this document and its original.</label>
        <button className="button destructive" type="submit">{busy === document.id ? "Working…" : document.published ? "Remove document" : "Retry removal"}</button>
      </fieldset></form></div>
    </details>)}</div>}
  </section>;
}
