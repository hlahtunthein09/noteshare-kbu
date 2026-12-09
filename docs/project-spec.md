# NoteShare KBU — Project Specification

Version 1.0 | Demo V1 | Product decisions approved 2026-12-09

PO amendment 2026-12-10: Home shows all seven Figma program cards for guests and
signed-in users. Exact bounded curriculum rename/six inserts explicitly approved.
Existing demo subjects/materials remain under the technology program; six other
programs have truthful empty states. Labels follow the supplied design and are
not a claim of verified official curriculum. Other product/security scope remains.

PO amendment 2026-12-10: account-private saved documents and Back controls are
now included. This supersedes the earlier saved-items UI deferral. Save references
published materials; originals retain their existing access rules.

## 1. Problem and objective
KBU students report that course materials are dispersed across LINE groups and Microsoft Teams, with some files becoming unavailable before exam preparation. NoteShare KBU provides one organized catalog of authorized academic materials. It is a student-led demo, not an official university service or LMS. The reported one-week LINE expiry is local experience, not a verified universal policy.

Success: a guest discovers a document, registers with an email and student ID, signs in, previews a PDF or downloads an original PDF/Word/Excel file; a team curator can publish material which then appears in the library. Real persistence and access control are required.

## 2. Approved decisions
| ID | Decision |
|---|---|
| PD-01 | Study years 1–4, not enrollment years |
| PD-02 | **Revised:** PDF preview + original download; Word and Excel download only. No conversion or separate preview copy. |
| PD-03 | Email/password + Student ID; SMTP and ownership verification deferred for Demo V1 |
| PD-04 | Minimal admin upload and management UI |
| PD-05 | **Amended 2026-12-10:** seven Figma program cards; representative demo subjects and 20–40 documents in the technology program; other programs may be empty |
| PD-06 | Academic hierarchy and keyword search |
| PD-07 | All eligible members may access all published subjects |
| PD-08 | Next.js + Supabase; reuse compatible Campusloop code after inspection |

## 3. Product requirements
- **Catalog:** Major → Year (1–4) → Semester → Subject → Documents. Use Semester 1/2 as provisional demo values, not an assertion about every KBU program. Show breadcrumbs, clear empty/loading/error states and responsive layout. Public catalog contains titles, subject names, file types, sizes and optional descriptions; never document contents, private identities, or file-access tokens. Search by title or subject name, case-insensitive, scoped to selected hierarchy when applicable; clear search resets it. No full-text search inside files.
- **Registration:** email, password, display name and Student ID. Provisional ID contract carried from Campusloop: exactly 12 ASCII digits, prefix 20–30 inclusive; string storage; one immutable ID per account and one account per ID. University survey is still outstanding. Profile activation is atomic and server-controlled; an authenticated account without a completed profile is not eligible. Real Supabase sessions, login/logout and reload persistence. No claims of verified student status or email ownership. Production SMTP, confirmation and email recovery are deferred. Dedicated controlled demo project only; use fictional IDs and authorized test emails. Do not enable this configuration on unrelated projects.
- **Content access:** guests and incomplete profiles cannot retrieve original bytes, preview, or download. Eligible members may preview PDFs and download all published supported types, regardless of major. Word and Excel must have no active preview action. PDF preview uses the original bytes, with no generated derivative. A real in-app reader must be demonstrated on desktop and mobile; use browser viewer first, lightweight PDF.js if necessary. Original downloads preserve content and a safe filename; no conversion. Handle unavailable files and malformed PDF with a clear error and authorized download fallback (fallback alone does not satisfy PDF preview acceptance).
- **Admin:** only explicitly provisioned team curators can upload, publish, edit metadata, and remove documents; ordinary members cannot self-promote or mutate catalog/storage. Admin is an eligible member with a trusted server-controlled role. Curators select an existing subject offering and supply title, optional description and original file. Publish only after storage upload succeeds and metadata is valid. Removal unpublishes before object deletion; failed cleanup is recorded and retried manually. No replacement workflow required: remove and upload a new document if needed. Seed curriculum via SQL; no curriculum management UI required.
- **Content:** 20–40 small authorized or team-created fictional materials in the technology demo program; seven program destinations on Home, with empty states for unpopulated programs. Include actual readable PDF and valid downloadable DOCX/XLSX files. Do not label sample curriculum as official. Use only materials permitted for redistribution; no private student records, restricted exams, or unlicensed textbooks. No LINE/Teams scraping.

## 4. Access matrix

Saved documents/navigation: eligible signed-in users can Save/Unsave published
documents and find their own saved materials in My account across sign-ins.
Guest Save presses prompt sign-up/sign-in without changing data; incomplete
accounts must complete their profile. Preferences are private to each account,
including against curators. Unpublishing hides a saved material; deleting a
document cascades its saved references. Every page except landing has a Back
control using browser history, with an internal fallback for direct entry.

| Operation | Guest / incomplete member | Eligible member | Eligible admin |
|---|---|---|---|
| Read published metadata, browse, search | Yes | Yes | Yes |
| Read PDF / download supported original | No | Yes | Yes |
| Read unpublished materials | No | No | Yes, for management |
| Publish/edit/remove | No | No | Yes |
| Read Student ID | Guest: no; incomplete: own only if present | Own only | Own only by default |
| Save/unsave and read saved list | No | Own only | Own only |
| Assign admin role | No | No | No via app; operator provisioning only |

## 5. Architecture and logical schema
Next.js App Router, TypeScript, Tailwind CSS v4, shadcn/ui where useful; Supabase Auth, PostgreSQL, Storage, SSR clients; React Hook Form + Zod for forms if compatible. Vercel for hosting. No separate backend, realtime, TanStack Query, or additional viewer libraries unless demonstrated necessary. Use existing working scaffold and lockfile; inspect installed versions. Do not copy Campusloop secrets, migrations wholesale, or unrelated features.

Shared schema (names can be adapted once, before parallel work, and recorded in index):
- `profiles`: auth user FK/PK, display_name, created_at.
- `student_identities`: user FK/PK, student_id UNIQUE/CHECK, immutable; private own-row access only. Trusted activation RPC and eligibility helper, no client authority over identity or role.
- `admin_members` (restricted/private): user FK/PK; granted only by authorized operator. No client writes; trusted role check.
- `majors`: id, name/code (unique code).
- `subjects`: id, code, name (unique code within agreed demo catalog).
- `subject_offerings`: id, major_id, subject_id, study_year, semester; unique combination; FKs and year/semester bounds.
- `documents`: id, offering_id, title, description, original_filename, file_type, size_bytes, storage_path (unique), published flag, uploaded_by, created_at/updated_at. Store one original per record. No preview_path or duplicate derivative. Public catalog projection exposes only approved metadata. Use RLS and column grants or a carefully reviewed public projection that cannot bypass publication policies; do not rely on UI hiding. Index FKs and useful catalog lookup columns; simple ILIKE search with safe parameterization and deterministic sorting.

Private bucket `learning-materials`: use opaque generated object keys and an allowlist PDF/DOCX/XLSX, proposed 5 MB per file as a reversible demo default (record exact bytes chosen and enforce on bucket + app). No legacy/macro-enabled Office formats. Validate filename/extension, content type and basic file signatures where feasible; these checks do not establish malware safety. Admin-only uploads/deletes; read policy requires eligible member AND matching published document, or eligible admin for management. Test real storage API with anon/incomplete/member/admin sessions; never use service role for regular app reads. Keep secrets out of browser, logs, and Git. Use direct authenticated upload/download with user-scoped clients; no public bucket, no intentional signed links. PDF preview fetches authenticated bytes and uses local viewer/blob URL; revoke object URLs and clear private UI on navigation/logout. Avoid shared/public caching of content. Mobile compatibility is a spike. Authenticated users may retain downloads or share bytes/credentials; signed URLs if supported by storage are bearer links; this is not DRM. No claim that logout revokes all issued tokens or previously fetched bytes.

## 6. Functional contracts (six questions)
| Block | State | Transition | Preconditions | Postconditions | Invariants | Liveness (healthy backend) |
|---|---|---|---|---|---|---|
| Identity | Account/profile/ID | Register, activate, login, logout | Valid input; authenticated actor for activation | Unique eligible profile or no partial profile | ID immutable/private; no role spoof | Valid account can sign in and complete profile |
| Catalog | Major/offering/document metadata | Browse, search | Public published data | Correct filtered list | No unpublished metadata or private fields for guests | Existing materials discoverable |
| Access | Session, eligibility, published doc, object | Preview, download | Eligible actor; published target; PDF for preview | Correct original bytes or error | No unauthorized retrieval; no Office preview | Available file opens/downloads |
| Curation | Admin, object, metadata | Upload, publish, edit, remove | Trusted admin; valid file and offering | Published metadata points to uploaded file; removed doc inaccessible to members | No member mutation; no phantom success | Valid upload becomes discoverable |

## 7. Scope exclusions
Student uploads, practice-note community, requests, duplicate detection, exam timetable/reminders, AI, file conversion, Office preview/editing, messaging, ratings, subscriptions, LMS functions, real university integration, production identity/email hardening, automatic malware scanning, bulk ingestion, full curriculum admin UI. These are not acceptance blockers for Demo V1. Public production use requires actual identity/email checks, content permissions and operational safeguards; a valid-looking ID does not establish enrollment.

## 8. Acceptance gates
- A01: Guest can navigate hierarchy and search real published data; empty results sensible.
- A02: Real registration/profile/login/logout/reload works. Invalid ID, duplicate ID (including concurrent attempt), and identity update/spoof rejected. Incomplete account cannot access content. Other members/guests cannot read private IDs.
- A03: Guest/incomplete account direct storage/API access denied even with known object path. Eligible member retrieves correct PDF and original DOCX/XLSX; unpublished file denied. PDF previews on desktop/mobile; no Office preview UI. Download preserves bytes and filename. No public file URLs.
- A04: Admin can upload/publish/edit/remove; ordinary member cannot mutate or escalate role through direct requests; failed upload cannot publish nonexistent file. Removal blocks fresh unauthorized reads. Verify bucket policy and file restrictions.
- A05: Seven Figma program destinations and 20–40 authorized real sample files in the technology demo program, all supported types represented; other programs show honest empty states; catalog reflects actual storage. Test a document uploaded through UI, not only seeded records.
- A06: Lint, typecheck, relevant tests, build and browserless HTTP smoke checks; integrated manual guest/member/admin journey, desktop/mobile; deployed target with same isolation rules. Record actual results and revision; no synthetic PASS or claim of production readiness.

## 9. Technical references
- https://supabase.com/docs/guides/storage/buckets/fundamentals
- https://supabase.com/docs/guides/storage/security/access-control
- https://supabase.com/docs/reference/javascript/file-buckets-download
- https://supabase.com/docs/guides/auth/general-configuration
- https://supabase.com/docs/guides/auth/quickstarts/nextjs
- https://supabase.com/docs/guides/storage/uploads/standard-uploads
