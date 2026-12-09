"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { setSavedAction } from "@/lib/saved/actions";

export function SaveDocumentButton({ documentId, title, initialSaved = false, access }: { documentId: string; title: string; initialSaved?: boolean; access: "member" | "guest" | "incomplete" }) {
  const [saved, setSaved] = useState(initialSaved);
  const [busy, setBusy] = useState(false);
  const [prompt, setPrompt] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  useEffect(() => { setSaved(initialSaved); }, [initialSaved]);
  const next = new URLSearchParams({next: `/documents/${documentId}`});
  async function toggle() {
    if (access !== "member") { setPrompt(true); return; }
    setBusy(true); setError("");
    try {
      const result = await setSavedAction({documentId, saved: !saved});
      if (!result.ok) throw new Error(result.error || "The save could not be updated.");
      setSaved(!saved);
      router.refresh();
    } catch (error) { setError(error instanceof Error ? error.message : "The save could not be updated. Try again."); }
    finally { setBusy(false); }
  }
  return <div className="save-control"><button type="button" className="button secondary compact" aria-label={`${saved ? "Unsave" : "Save"} ${title}`} aria-pressed={saved} disabled={busy} onClick={toggle}>{busy ? "Saving…" : saved ? "Saved ✓" : "Save"}</button>
    {prompt && <span className="save-prompt" role="status">{access === "incomplete" ? <Link href={`/complete-profile?${next}`}>Complete your profile to save documents.</Link> : <>Sign up to save documents. <Link href={`/auth/sign-up?${next}`}>Sign up</Link> · <Link href={`/auth/login?${next}`}>Sign in</Link></>}</span>}
    {error && <span className="save-prompt error-notice" role="alert">{error}</span>}
  </div>;
}
