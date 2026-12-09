import Link from "next/link";
import { getCurriculum, listCatalog } from "@/lib/catalog/queries";
import { parseCatalogFilters } from "@/lib/catalog/filters";
import { getMember } from "@/lib/auth/member";
import { majorPresentation } from "@/lib/catalog/major-presentation";
import { getSavedIds } from "@/lib/saved/queries";
import { SaveDocumentButton } from "./save-document-button";
import { DesignIcon, PageBanner } from "./design";

export async function Library({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  let filters;
  try { filters = parseCatalogFilters(params); }
  catch (error) { return <section><h1>Library</h1><p className="error-notice" role="alert">{error instanceof Error ? error.message : "Invalid filters."}</p><Link href="/library">Clear filters</Link></section>; }
  const curriculum = await getCurriculum();
  const selectedMajor = curriculum.majors.find((major) => major.id === filters.majorId);
  // The Figma Home is the major picker. Course controls and documents belong
  // to the next screen; explicit keyword links still support catalog search.
  if (!selectedMajor && !filters.q) return <>
    <PageBanner home title="Explore by Major" description="Select your faculty." />
    <section className="major-section" aria-label="Available majors"><div className="major-grid">{[...curriculum.majors].sort((a, b) => majorPresentation(a.code).order - majorPresentation(b.code).order || a.name.localeCompare(b.name)).map((major) => <Link className="major-card" key={major.id} href={`/library?${new URLSearchParams({ major: major.id })}`}>
      <div className="major-card-top"><span className="icon-tile"><DesignIcon name={majorPresentation(major.code).icon} /></span><span className="pill">{majorPresentation(major.code).badge}</span></div><h2>{major.name}</h2><div className="major-card-bottom"><span>Select Faculty</span><DesignIcon name="arrow" /></div>
    </Link>)}</div><p className="field-help">Fictional sample curriculum for this student-led demo.</p></section>
  </>;
  const [documents, member] = await Promise.all([listCatalog(filters), getMember()]);
  let savedIds: string[] = [];
  let savedError = "";
  if (member.eligible) {
    try { savedIds = await getSavedIds(member.userId); }
    catch { savedError = "Saved documents could not be loaded. Try again shortly."; }
  }
  const offerings = curriculum.offerings.filter((offering) => (!filters.majorId || offering.major_id === filters.majorId) && (!filters.year || offering.study_year === filters.year) && (!filters.semester || offering.semester === filters.semester));
  const subjects = curriculum.subjects.filter((subject) => offerings.some((offering) => offering.subject_id === subject.id));
  const selectedSubject = curriculum.subjects.find((subject) => subject.id === filters.subjectId);
  const hierarchy = new URLSearchParams();
  if (filters.majorId) hierarchy.set("major", filters.majorId);
  if (filters.year) hierarchy.set("year", String(filters.year));
  if (filters.semester) hierarchy.set("semester", String(filters.semester));
  if (filters.subjectId) hierarchy.set("subject", filters.subjectId);
  const clearSearch = `/library${hierarchy.size ? `?${hierarchy}` : ""}`;
  return <>
    <PageBanner major={Boolean(selectedMajor)} title={selectedMajor?.name ?? "Explore by major"} description={selectedMajor ? "Explore shared course notes and original learning materials." : "Choose a major, or browse all shared course materials."}>
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/library">Home</Link>{selectedMajor && <span> / {selectedMajor.name}</span>}{filters.year && <span> / Year {filters.year}</span>}{filters.semester && <span> / Semester {filters.semester}</span>}{selectedSubject && <span> / {selectedSubject.name}</span>}</nav>
    </PageBanner>
    <div className="library-content">
      <section className="filter-section" aria-labelledby="filters-heading"><h2 id="filters-heading">Select your study period</h2>
        <form className="catalog-filters" action="/library" method="get">
          <label className="search-control"><span>Search shared materials</span><input type="search" name="q" maxLength={100} defaultValue={filters.q ?? ""} placeholder="Search by document title or subject" /></label>
          <label className="major-filter"><span>Major</span><select name="major" defaultValue={filters.majorId ?? ""}><option value="">All majors</option>{curriculum.majors.map((major) => <option key={major.id} value={major.id}>{major.name}</option>)}</select></label>
          <label><span><DesignIcon name="year" />Study year</span><select name="year" defaultValue={filters.year ?? ""}><option value="">All years</option>{[1, 2, 3, 4].map((year) => <option key={year} value={year}>Year {year}</option>)}</select></label>
          <label><span><DesignIcon name="semester" />Semester</span><select name="semester" defaultValue={filters.semester ?? ""}><option value="">Both semesters</option><option value="1">Semester 1</option><option value="2">Semester 2</option></select></label>
          <label className="subject-filter"><span>Subject</span><select name="subject" defaultValue={filters.subjectId ?? ""}><option value="">All subjects</option>{subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.code} — {subject.name}</option>)}</select></label>
          <button className="button" type="submit">Search and browse</button><div className="filter-links">{filters.q && <Link href={clearSearch}>Clear search</Link>}<Link href="/library">Clear all filters</Link></div>
        </form>
      </section>
      <section aria-labelledby="documents-heading"><div className="section-heading"><div><h2 id="documents-heading">Shared documents</h2><p className="muted">{filters.q ? <>Results for “{filters.q}” in your selected courses.</> : "Learning resources for your selected courses."}</p></div><span className="pill">{documents.length} {documents.length === 1 ? "document" : "documents"}</span></div>
        {savedError && <p className="error-notice" role="alert">{savedError}</p>}
        {documents.length ? <ul className="document-list">{documents.map((document) => {
          const details = `/documents/${document.id}`;
          const access = `${member.status === "incomplete" ? "/complete-profile" : "/auth/login"}?${new URLSearchParams({ next: details })}`;
          return <li key={document.id}>
            <span className="icon-tile document-icon"><DesignIcon name="document" /></span>
            <div className="document-summary"><Link href={details} className="document-title">{document.title}</Link><p>{document.subject_name} / Year {document.study_year} / Semester {document.semester}</p>{document.description && <p className="document-description">{document.description}</p>}</div>
            <div className="document-action"><span className={`pill file-${document.file_type}`}>{document.file_type.toUpperCase()} · {(document.size_bytes / 1024).toFixed(1)} KB</span><Link className="button secondary compact" href={details}>{document.file_type === "pdf" ? <><DesignIcon name="view" />View PDF</> : "Details"}</Link>{member.eligible ? <a className="button compact" href={`/api/documents/${document.id}/original`}><DesignIcon name="download" />Download</a> : <Link className="button compact" href={access}>{member.status === "incomplete" ? "Complete profile" : "Sign in to access"}</Link>}<SaveDocumentButton documentId={document.id} title={document.title} initialSaved={savedIds.includes(document.id)} access={member.eligible ? "member" : member.status === "incomplete" ? "incomplete" : "guest"} /></div>
          </li>;
        })}</ul> : <div className="empty-state"><h3>{filters.q ? "No matching documents" : "No documents here yet"}</h3><p>{filters.q ? "Try a shorter keyword, clear the search, or choose a different course." : "Try another course selection. A team curator can add materials to this library."}</p><Link href={filters.q ? clearSearch : "/library"}>{filters.q ? "Clear search" : "Browse all courses"}</Link></div>}
      </section>
    </div>
  </>;
}
