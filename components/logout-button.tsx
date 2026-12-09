"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
export function LogoutButton() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function signOut() {
    setBusy(true);
    window.dispatchEvent(new Event("noteshare:clear-private"));
    const result = await createClient().auth.signOut({ scope: "local" });
    if (result.error) { setError("Sign-out failed. Try again."); setBusy(false); return; }
    window.location.replace("/auth/login?signedOut=1");
  }
  return <span><button className="text-button" onClick={signOut} disabled={busy}>{busy ? "Logging out…" : "Log out"}</button>{error && <small role="alert">{error}</small>}</span>;
}
