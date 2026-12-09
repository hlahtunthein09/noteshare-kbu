import { redirect, notFound } from "next/navigation";
import { getMember } from "@/lib/auth/member";
import { getCurriculum } from "@/lib/catalog/queries";
import { UploadForm } from "@/components/upload-form";
import { PageBanner } from "@/components/design";
import { DocumentManager } from "@/components/document-manager";
import { createClient } from "@/lib/supabase/server";
export default async function AdminPage() {
  const member = await getMember();
  if (member.status === "guest") redirect("/auth/login?next=%2Fadmin");
  if (member.status === "incomplete") redirect("/complete-profile?next=%2Fadmin");
  if (member.status === "unavailable") return <p role="alert" className="error-notice">Curator access is unavailable. Try again.</p>;
  if (!member.admin) notFound();
  const curriculum = await getCurriculum();
  const offerings = curriculum.offerings.map((offering) => ({ id: offering.id, label: `${curriculum.majors.find((major) => major.id === offering.major_id)?.code} / Year ${offering.study_year} / Semester ${offering.semester} / ${curriculum.subjects.find((subject) => subject.id === offering.subject_id)?.name}` }));
  const client = await createClient();
  const documents = await client.from("documents").select("id,offering_id,title,description,published,file_type").order("created_at", { ascending: false }).order("id");
  return <><PageBanner title="Curator library" description="Publish permitted originals and manage course materials." /><section className="admin-panel" aria-labelledby="publish-heading"><h2 id="publish-heading">Publish course material</h2><p className="muted">Select an existing subject and upload its original file.</p><UploadForm offerings={offerings} /></section>{documents.error ? <p className="error-notice" role="alert">Materials could not be loaded. Reload the curator library to try again.</p> : <DocumentManager documents={documents.data ?? []} offerings={offerings} />}</>;
}
