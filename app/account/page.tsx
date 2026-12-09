import Link from "next/link";
import { redirect } from "next/navigation";
import { getMember } from "@/lib/auth/member";
import { createClient } from "@/lib/supabase/server";
import { PageBanner } from "@/components/design";
import { listSavedDocuments } from "@/lib/saved/queries";
import { SaveDocumentButton } from "@/components/save-document-button";
import type { CatalogDocument } from "@/lib/contracts";

export default async function AccountPage() {
  const member = await getMember();
  if (member.status === "guest") redirect("/auth/login");
  if (member.status === "incomplete") redirect("/complete-profile");
  if (!member.eligible) return <p className="error-notice" role="alert">Your account could not be loaded. Try again shortly.</p>;
  const client = await createClient();
  const profile = await client.from("profiles").select("display_name").eq("id", member.userId).single();
  if (profile.error || !profile.data) return <p className="error-notice" role="alert">Your profile could not be loaded. Reload this page to try again.</p>;
  const name = profile.data.display_name;
  let savedDocuments: CatalogDocument[] = [];
  let savedError = "";
  try { savedDocuments = await listSavedDocuments(member.userId); }
  catch { savedError = "Saved documents are unavailable. Try again shortly."; }
  const initials = Array.from(name.trim().split(/\s+/).slice(0, 2).map((part) => Array.from(part)[0]).join("").toUpperCase()).slice(0, 2).join("");
  return <>
    <PageBanner profile title="My account" description="Your NoteShare profile and access to shared learning materials.">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/library">Home</Link><span> / My account</span></nav>
    </PageBanner>
    <section className="profile-card" aria-labelledby="profile-name">
      <div className="profile-identity"><span className="avatar" aria-hidden="true">{initials}</span><div><h2 id="profile-name">{name}</h2><span className="role-badge">{member.admin ? "Team curator" : "Registered member"}</span></div></div>
      <dl className="profile-facts"><div><dt>Profile status</dt><dd>Active</dd></div><div><dt>Library access</dt><dd>All published subjects</dd></div><div><dt>File access</dt><dd>PDF reading &amp; original downloads</dd></div></dl>
    </section>
    <p className="notice">Your profile is active. This does not establish verified university enrollment or email ownership.</p>
    <div className="account-actions"><Link className="button" href="/library">Browse the library</Link></div>
    <section className="saved-section" aria-labelledby="saved-heading"><div className="section-heading"><div><h2 id="saved-heading">Saved documents</h2><p className="muted">Your saved materials, available across sign-ins. Only published documents appear here.</p></div></div>
      {savedError ? <p className="error-notice" role="alert">{savedError}</p> : savedDocuments.length ? <ul className="document-list">{savedDocuments.map(document => <li key={document.id}>
        <div className="document-summary"><Link className="document-title" href={`/documents/${document.id}`}>{document.title}</Link><p>{document.subject_name} · {document.file_type.toUpperCase()}</p></div>
        <div className="document-action"><Link className="button secondary compact" href={`/documents/${document.id}`}>Open document</Link><SaveDocumentButton documentId={document.id} title={document.title} initialSaved access="member" /></div>
      </li>)}</ul> : <div className="empty-state"><h3>No saved documents yet</h3><p>Choose Save beside a document in the library to keep it here.</p><Link href="/library">Find documents</Link></div>}
    </section>
  </>;
}
