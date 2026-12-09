"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { publishDocument } from "@/lib/admin/documents";

export function UploadForm({ offerings }: { offerings: { id: string; label: string }[] }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function publish(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const file = form.get("file");
    if (!(file instanceof File)) { setError("Choose an original file."); return; }
    setBusy(true); setError("");
    try {
      const id = await publishDocument({ offeringId: String(form.get("offeringId") ?? ""), title: String(form.get("title") ?? ""), description: String(form.get("description") ?? "") }, file);
      router.push(`/documents/${id}`); router.refresh();
    } catch (failure) { setError(failure instanceof Error ? failure.message : "Upload failed. Try again."); setBusy(false); }
  }
  return <form onSubmit={publish} className="stack upload-form">
    {error && <p role="alert" className="error-notice">{error}</p>}
    <label>Subject offering<select name="offeringId" required defaultValue=""><option value="" disabled>Choose a subject</option>{offerings.map((offering) => <option value={offering.id} key={offering.id}>{offering.label}</option>)}</select></label>
    <label>Document title<input name="title" maxLength={200} required /></label>
    <label>Description <span className="muted">(optional)</span><textarea name="description" rows={3} maxLength={2000} /></label>
    <label>Original file<input type="file" name="file" accept=".pdf,.docx,.xlsx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" required /></label>
    <p className="field-help">PDF, DOCX or XLSX. Up to 5 MB. Use only materials you have permission to share. PDF previews use this original; Office files are download only.</p>
    <button className="button" type="submit" disabled={busy || !offerings.length}>{busy ? "Uploading and publishing…" : "Upload and publish"}</button>
    <p className="field-help">The document appears in the library only after the private upload succeeds.</p>
  </form>;
}
