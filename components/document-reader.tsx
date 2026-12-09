"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function DocumentReader({ id }: { id: string }) {
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    let objectUrl: string | null = null;
    let active = true;
    function clearPrivate() {
      active = false;
      controller.abort();
      if (objectUrl) { URL.revokeObjectURL(objectUrl); objectUrl = null; }
      setUrl(null);
      setError("The reader was cleared. Sign in again to open the PDF.");
    }
    setError("");
    setUrl(null);
    async function load() {
      try {
        const response = await fetch(`/api/documents/${id}/original?preview=1`, { cache: "no-store", credentials: "same-origin", signal: controller.signal });
        if (!response.ok) {
          const payload = await response.json().catch(() => ({}));
          throw new Error(payload.error || "The PDF could not be loaded. Try downloading the original.");
        }
        const bytes = await response.arrayBuffer();
        const text = new TextDecoder("latin1").decode(bytes);
        if (!text.startsWith("%PDF-") || !text.slice(-1024).includes("%%EOF")) throw new Error("This PDF appears malformed. You can still try downloading the original.");
        if (!active) return;
        objectUrl = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
        setUrl(objectUrl);
      } catch (failure) {
        if (active && !controller.signal.aborted) setError(failure instanceof Error ? failure.message : "The PDF is unavailable.");
      }
    }
    window.addEventListener("noteshare:clear-private", clearPrivate);
    window.addEventListener("pagehide", clearPrivate);
    const { data: subscription } = createClient().auth.onAuthStateChange((event) => { if (event === "SIGNED_OUT") clearPrivate(); });
    void load();
    return () => {
      active = false;
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      window.removeEventListener("noteshare:clear-private", clearPrivate);
      window.removeEventListener("pagehide", clearPrivate);
      subscription.subscription.unsubscribe();
    };
  }, [id, attempt]);
  return <section className="reader" aria-label="PDF reader" aria-busy={!url && !error}>
    <div className="reader-toolbar"><h2>PDF reader</h2><button className="text-button" onClick={() => setAttempt((value) => value + 1)}>Reload PDF</button></div>
    {error ? <div><p className="error-notice" role="alert">{error}</p><p className="reader-help"><a href={`/api/documents/${id}/original`}>Try downloading the original PDF</a></p></div> : url ? <object data={url} type="application/pdf" className="pdf-frame" aria-label="Original PDF document">
      <p>Your browser did not open its PDF viewer. Try another browser, or <a href={`/api/documents/${id}/original`}>download the original PDF</a>.</p>
    </object> : <p className="reader-loading" role="status">Loading the original PDF…</p>}
    <p className="reader-help">If the browser cannot display this PDF, use the original download. Mobile reader compatibility is still being tested.</p>
  </section>;
}
