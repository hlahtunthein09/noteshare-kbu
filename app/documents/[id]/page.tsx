import Link from "next/link";
import { notFound } from "next/navigation";
import { getDocument } from "@/lib/catalog/queries";
import { getMember } from "@/lib/auth/member";
import { DocumentReader } from "@/components/document-reader";
import { DesignIcon } from "@/components/design";
import { getSavedIds } from "@/lib/saved/queries";
import { SaveDocumentButton } from "@/components/save-document-button";

export default async function DocumentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const document = await getDocument(id);
  if (!document) notFound();
  const member = await getMember();
  let saved = false;
  let savedError = "";
  if (member.eligible) {
    try { saved = (await getSavedIds(member.userId)).includes(id); }
    catch { savedError = "Saved status is unavailable. Try again shortly."; }
  }
  const next = `/documents/${id}`;
  return <>
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/library">Library</Link><span> / {document.subject_name} / {document.title}</span></nav>
    <section className="document-heading"><span className={`file-type file-${document.file_type}`}>{document.file_type.toUpperCase()}</span><div><h1>{document.title}</h1><p className="muted">{document.major_name} / Year {document.study_year} / Semester {document.semester}</p><p>{document.subject_code} — {document.subject_name}</p></div></section>
    {document.description && <p className="description">{document.description}</p>}
    <div className="access-bar"><span>{document.file_type.toUpperCase()} original / {(document.size_bytes / 1024).toFixed(1)} KB</span>
      <SaveDocumentButton documentId={id} title={document.title} initialSaved={saved} access={member.eligible ? "member" : member.status === "incomplete" ? "incomplete" : "guest"} />
      {member.eligible ? <a className="button" href={`/api/documents/${id}/original`}><DesignIcon name="download" />Download original</a> : <Link className="button" href={`${member.status === "incomplete" ? "/complete-profile" : "/auth/login"}?${new URLSearchParams({ next })}`}>{member.status === "incomplete" ? "Complete profile to access" : "Sign in to access"}</Link>}
    </div>
    {savedError && <p className="error-notice" role="alert">{savedError}</p>}
    {!member.eligible ? <p className="notice">The catalog is public. Reading and downloading files requires a registered member profile.</p> : document.file_type === "pdf" ? <DocumentReader id={id} /> : <p className="notice">Word and Excel files are available as original downloads. Open the downloaded file in your preferred Office application.</p>}
  </>;
}
