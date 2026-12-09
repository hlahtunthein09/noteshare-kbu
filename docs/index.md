# NoteShare KBU — Execution Index

Canonical product: `project-spec.md` | Execution: `implementation-plan.md` | Rules: `../AGENTS.md`

## GitHub handoff — 2026-12-10

PO authorized repository creation, commit and push. Private repository created:
[hlahtunthein09/noteshare-kbu](https://github.com/hlahtunthein09/noteshare-kbu).
Existing `master` branch retained. Fresh pre-publication test run: 26 PASS;
credential scan covered 214 candidate files and 54 existing-history blobs, with
zero configured secret/token-pattern findings or private credential paths.
Environment credentials, fixture state, build output and dependencies stay
ignored. This authorization does not deploy the application or waive the manual
acceptance checks below. Push outcome/remote commit are verified in the task
handoff; earlier working-tree hashes remain historical implementation evidence.

## Current — Implementation finished; manual acceptance pending

Recorded at PO request on **2026-12-10 03:38:40 +07**. Requested implementation
is finished: real Auth/profile/identity controls, catalog/search, protected
original downloads/PDF reader, curator publish/edit/remove, 24 sample originals,
seven Figma faculty destinations, corrected Home/navigation/first-entry layout,
account-private saved documents and shared Back controls except landing.

Latest verification snapshot: **03:37:42 +07**, 26 tests, lint, TypeScript,
production build and six focused saved-document integration checks PASS. Earlier
pass records retain their security/content evidence and limitations. Four applied
migrations through 000400; fixture bookmark cleanup complete. This completion
entry changes documentation only; the recorded source hashes remain historical
snapshots of their stated file sets.

Manual desktop/mobile visual and interaction acceptance, native PDF/Office
opening, curator UI journeys, reader clearing on logout and hosted verification
remain pending. No additional feature work, commit, push or deployment is inferred
from this record. [Manual runbook](demo-runbook.md).

### Final implemented feature — Saved documents and Back
- Implemented Save/Unsave in lists/details, private Saved documents in My account, guest sign-up/sign-in prompts and shared Back controls except landing. [Plan, commands and detailed evidence](plans/2026-12-10-saved-documents-and-back.md).
- PO approved exact migration/test scope on KBU-NoteSharing / `pcdazbrywtbcllpntozk`; 000400 applied after successful dry run following PO relogin. All four migration versions match. One account-private table, RLS enabled with three policies; no accounts, original files, role provisioning, Auth settings or deployment changed.
- PASS: 26 tests (5 new), lint, types, final production build and 6 actual integration checks including UI Server Action, persistence/duplicate saves, My account display, cross-account attacks, guest/incomplete denial, missing/spoof/foreign-Origin denial, own unsave and page Back presence. Fixture bookmark state restored exactly, cleanup pending=0. Initial origin failure was diagnosed/fixed/rebuilt/rechecked; independent review and affected follow-up found no critical/important issue.
- **NOT_RUN:** browser guest prompt clicks, visual Save/Unsave, retained-page freshness, actual browser Back/direct-entry and mobile layout. [Manual sequence](demo-runbook.md). Prior PDF/Office/UI upload/logout/hosted gates remain pending. Server remains http://127.0.0.1:3100; no deployment/commit/push.
- Final snapshot 2026-12-10 03:37:42 +07: measured feature interval 14m06s from 03:23:36, continuous project wall 212m31s since 00:05:11 (includes PO pauses; earlier event start unknown). 34 static files have zero configured secret matches, seven local state files ignored, whitespace clean. Base HEAD `1a2a5e791cb447a6943d59c57340d0576d3abc1b`; uncommitted working-tree SHA-256 `409a01d77f3adde54f23cd7bce5b9802b3694c07b6be7346deaffd9be448cfd5`, 212 tracked/unignored files, sorted paths + NUL + raw bytes + NUL, excluding index and saved-documents plan for self-reference and Git-ignored state/build outputs.

## Historical — Home UI correction, manual review pending
- Implemented PO's signed-in student icon/My account/Log out controls, seven real Figma faculty cards for guests/users, and active-route layout styling to prevent hidden landing/login screens from suppressing Home header/padding. [Plan and execution evidence](plans/2026-12-10-seven-faculties.md).
- Exact approved remote curriculum update applied after rollback rehearsal: seven faculties, two preserved technology offerings, 24 published documents/private objects; other six faculties empty. No new accounts/files/grants/schema/policy/Auth setting change. Final Auth count 5 (previous snapshot 4); agent created none during this work.
- PASS: lint, TypeScript, 21 tests, production build; real-login/read-only Home and original access checks; ten exact new local Figma assets, zero configured secret matches in 33 static files. Focused independent review found no critical/important issue. Source snapshots below predate these corrections.
- **Manual check still needed:** enter Home from landing and actual sign-in without refreshing; confirm header/padding immediately, then compare reload on desktop/mobile. No automated browser/visual pass is claimed. Broader manual functional and hosted gates remain pending; no deployment.
- Review URL http://127.0.0.1:3100. [Updated manual runbook](demo-runbook.md). Existing credentials remain ignored and private.
- Snapshot 2026-12-10 03:17:02 +07; correction measured 10m18s from 03:06:44, continuous project 191m51s since 00:05:11 (includes PO pauses; earlier research/event start unknown). Base HEAD `1a2a5e791cb447a6943d59c57340d0576d3abc1b`; uncommitted working-tree SHA-256 `8cf29de129e6347b6a6d44d63516183276bad688956f6fcc7191672bb7b49aaa`, 202 tracked/unignored files, sorted paths + NUL + raw bytes + NUL; excludes index and seven-faculty plan for self-reference, plus Git-ignored state/build files.

## Historical — Pass 3 checkpoint, PARTIAL
- **Guest header correction, 2026-12-10 02:55:17 +07:** guest navigation now shows the local Guest icon/badge and Sign in button together on the right; removed guest Library/Join the demo controls. Guest-only mobile styles retain a horizontal header and visible badge; member/curator controls unchanged. Figma header `18:3266` inspected via design context/screenshot; adapted student indicator to the actual guest role per PO. Fresh TypeScript, lint, build and read-only production HTML/icon checks PASS on `/` and `/library`. Manual desktop/mobile geometry remains NOT_RUN; no browser automation or backend change. Updated server remains at loopback 3100; earlier source fingerprints are historical.
- **Seven-faculty follow-up:** PO selected “Also plan all seven Figma faculties.” [Implementation plan](plans/2026-12-10-seven-faculties.md) prepared: seven real catalog destinations, exact Figma card identities/order, proposed preservation/relabeling of existing technology demo data, empty states for six unpopulated faculties. Planning only; no application/remote curriculum change in this step. Proposed rename and six inserts must be included in the eventual explicit remote scope.
- **Guest Home correction, 2026-12-10 02:41:56 +07:** PO reported Home mixed major selection with course UI. Compared Figma Home `18:3265` (session `d436aad6-6e15-4b56-a8d6-c221d1a428ee`) with current component. `components/library.tsx` now returns the major picker before rendering course filters/documents; selected-major breadcrumb returns to `/library` Home. Explicit keyword URLs retain approved search. Existing single fictional major retained pending PO choice about seven faculties; no DB writes or invented faculties. Other styling/motion remains outside this navigation correction.
- Correction evidence: old production `/library` reproduced both unwanted sections. Fresh TypeScript, ESLint, production build PASS; read-only HTTP confirms guest landing → Home with major card and no course controls/document list → selected-major screen with controls/documents, Home breadcrumb, explicit scoped search and nonempty reused SVGs. Actual visual/device check remains NOT_RUN (no browser automation). Updated build is running at loopback 3100. Earlier Pass 3 fingerprint describes the pre-correction snapshot; these affected route/build checks supersede that evidence, while unchanged backend checks remain applicable.
- PO authorized Pass 3 under the existing plan and deferred cosmetic UI corrections. Automated integration and focused review are finished; [Pass 3 evidence](passes/pass-3.md) and [demo/manual runbook](demo-runbook.md).
- **PASS:** lint, TypeScript, 21 local tests, production build, 17 core checks, 7 curation checks, 7 retained-content/role checks, and concurrent activation with guarded cleanup. All 24 originals match their manifest hashes through both authenticated Storage and app downloads; guest/incomplete known-path reads are denied for all 24. Forged elevated JWT rejected.
- CLI access restored after PO relogin: all three migrations match remote; no migration rerun. Final state: 4 Auth accounts, 2 profiles/identities, 1 curator, 24 published documents/private objects. One independent focused security review found no critical/important issue. 33 static files contain zero configured secret/password matches; 6 local credential/state files ignored.
- **NOT_RUN:** actual desktop/mobile in-app PDF rendering, Office opening, curator upload/edit/remove through UI, browser logout/private-reader clearing and hosted smoke. Cosmetic deferral does not waive functional acceptance. Prior Storage CDN replay limitation remains documented; no byte/cache revocation guarantee.
- Review URL: http://127.0.0.1:3100; existing credentials remain in ignored `.env.demo.local`. No new account, role grant, migration, content expansion, Auth setting change, commit, push or deployment in Pass 3. Stopped at checkpoint; no hosting target verified or deployment authorized.

## Historical — Pass 2 checkpoint, PARTIAL
- **Implemented:** corrected page/banner/section margins and padding, title/subject keyword search with hierarchy-preserving clear action, curator metadata editing, unpublish-first removal with cleanup retry, actionable PDF error/download fallback. [Pass 2 evidence and A01–A06 audit](passes/pass-2.md).
- **Real content:** 24 published originals across 1 fictional major/2 subjects (22 PDF, 1 DOCX, 1 XLSX), matching 24 private Storage objects. The 21 new CC0 PDFs were locally text/raster reviewed; real member downloads match every new manifest hash.
- **PASS:** 21 local tests, lint, TypeScript, final production build, 7 new live checks and 17 core regression checks. Real concurrent activation produced one winner/one duplicate-ID loser; guarded cleanup restored both incomplete fixtures. Two disposable PDFs were removed; final state remains 4 Auth users, 2 profiles/identities, 1 curator.
- PO explicitly authorized all prepared Pass 2 fixture/test actions on pcdazbrywtbcllpntozk. No new Auth user, grant, migration, email, dependency, commit, push or deployment. One independent focused reviewer found no critical/important issue; minor retry test gap covered. Static bundles: 33 files, zero configured secret/password matches; all 6 local credential/state/recovery files ignored.
- **NOT_RUN:** visual spacing review, desktop/mobile PDF rendering, actual curator upload/edit/remove through UI, Office opening and browser logout/private-reader clearing. [Manual path](passes/pass-1-manual.md). Original Storage CDN replay limitation remains. No browser automation. Partial is not final acceptance.
- Review URL: http://127.0.0.1:3100. Same ignored .env.demo.local credentials. Stopped at the required Pass 2 checkpoint; Pass 3/deployment remain unapproved. Older state/fingerprints below are historical; current snapshot below.

## Latest — research-led Figma UI adaptation, PARTIAL
- PO requested aligning the current implementation with the shared Figma UI, keeping implementation research authoritative. Local adaptation is implemented: landing, split auth, major cards, material rows, account card and curator styling. [Scope mapping and evidence](passes/ui-alignment.md).
- Email login, immutable private 12-digit ID, PDF-only reader, original PDF/DOCX/XLSX downloads, real catalog data and trusted curator controls retained. No fabricated seven-major catalog, verification badges, saved folders/history/counts or academic profile fields. Unsupported prototype extras deferred; approved search/edit/remove/content expansion remain later-pass requirements.
- Final production build, TypeScript, lint and 13 existing tests PASS. 17 prepared live checks PASS against the adapted layouts; final read-only HTTP/session smoke after minor asset/mobile fixes PASS for all roles and original downloads. 32 local SVGs served byte-exactly; 33 static files contain zero configured secret/password matches. Independent static review found no critical/important issue; two mobile CSS notes fixed.
- Visual screenshot comparison, mobile/desktop native PDF, UI upload, password-toggle interaction, Office opening and browser logout/private-reader clearing remain NOT_RUN. Manual path updated. Original Storage CDN replay limitation remains. No browser automation, new migration, new account, role grant, deployment, commit, push or Figma modification.
- Current review URL: http://127.0.0.1:3100. Same ignored demo credentials. Status remains PARTIAL; this task does not automatically authorize Pass 2. Earlier source fingerprints are historical; current snapshot below.

## Current state — Pass 1 checkpoint, PARTIAL
- **Pass 1 implemented; browserless verification PASS.** Public hierarchy/catalog/details, real Auth/profile, original PDF reader/downloads and curator upload/publish are in place. [Detailed evidence](passes/pass-1.md) and [manual review path](passes/pass-1-manual.md).
- Final production build, TypeScript, ESLint and 13 Node tests PASS. Final production-server live run: **17 checks PASS**, zero failures, using actual Auth, database and Storage on KBU-NoteSharing / pcdazbrywtbcllpntozk. No service-key bypass or browser automation.
- PO manually disabled Confirm email and explicitly authorized four fictional accounts, one curator grant and three retained CC0 originals. Agent grant succeeded after relogin. Final read-only counts: **4 Auth accounts, 2 profiles/identities, 1 curator, 3 published documents, 3 Storage objects; bucket private**. Credential/state files remain ignored. No Pass 1 migration, commit, push or deployment.
- **NOT_RUN:** desktop/mobile native PDF rendering, Office opening, curator upload through UI, browser logout and private-reader clearing. These prevent READY_FOR_REVIEW. Local production server: http://127.0.0.1:3100; credentials in ignored .env.demo.local.
- **Storage limitation:** immediate replay of a previously fetched authenticated Storage URL/token returned a CDN HIT after unpublish. Fresh cache nonce and a new member session were denied. App gates each read with live eligibility/publication and uses random nonce/no-store; this does not revoke prior bytes or guarantee cached-response revocation. See detailed evidence.
- One independent read-only security reviewer found no critical/important app bypass; two minor findings were fixed and affected checks rerun. Review is not manual browser acceptance. Static bundle scan: 25 files, zero configured secret/password matches. Git credential ignores and whitespace checks PASS.
- Base HEAD 1a2a5e791cb447a6943d59c57340d0576d3abc1b, existing master; all work remains uncommitted. Foundation history 000100 → 000200 → 000300 remains unchanged; seed is 1 fictional major/2 subjects/2 offerings. Earlier empty-state and NOT_RUN claims below are historical.
- **Stopped at Pass 1 under AGENTS rules 2/7.** Pass 2, content expansion, edit/remove, search and deployment remain pending PO authorization. No new permission is needed for the retained-fixture manual review.

### Earlier access notes (historical; superseded by current result above)
- **LATEST — saved login works (2026-12-10 00:37–00:38 +07):** agent reran the read-only inventory successfully on `pcdazbrywtbcllpntozk`. PostgreSQL 17.12; zero Auth accounts and zero actual Storage objects. No application tables/views remain in `public` or `noteshare_private`; the migration ledger remains. Seven NoteShare functions and `materials_read`/`materials_upload` policies remain. `learning-materials` is private, limit 5,242,880 bytes, correct PDF/DOCX/XLSX MIME allowlist. This resolves the earlier agent 403 blocker; those entries below are history.
- **Recovery prepared, NOT APPLIED:** `supabase/migrations/20261210000300_restore_foundation.sql`, SHA-256 `eb5537c2851bbdb232a9617283683d9ea9a5b99c73f333d828d1c3dd58e2b99d`. Read-only `supabase migration list --remote` confirms 000100/000200 applied. `supabase db push --remote --dry-run` succeeds and lists only 000300 as pending; dry-run is not SQL execution/security verification. No remote write executed by the agent.
- Recovery recreates missing application relations/constraints/RLS/public projection, refreshes only NoteShare functions and Storage policies, restores the private original resolver, retains bucket settings and applied history, and uses `[.]` for object-key extension checks to avoid backslash ambiguity observed in surviving policy text. Preconditions abort if application relations, Auth accounts, objects, bucket settings or expected history differ from the inspected empty state. No DROP TABLE, reset, accounts, roles, Auth changes or deployment. Old migration files preserved unchanged.
- **Next bounded authorization requested:** apply exactly 000300 to `pcdazbrywtbcllpntozk`, run the fictional curriculum seed and rollback-only SQL contract smoke, then re-inspect. This excludes real Auth accounts, persistent curator grants, Storage fixture uploads, Auth settings, deployment and Pass 1. AGENTS rule 5 requires explicit target/action approval; restored credentials alone do not supply it. Checkpoint remains PARTIAL pending this action and real/manual security/viewer checks.
- Latest measured command snapshot: `00:38:40 +07`, **33m29s** since first measurement, including all PO pauses/discussion. Prior fingerprints are historical; recovery/preflight/docs are new local changes. Event/research start remains unknown.
- **PO inventory output follow-up:** supplied output contains only `pg_stat_user_tables` results: Storage relations only, estimated bucket count 1/object count 0. This is consistent with removed app tables, but is not a complete schema/policy/Auth inventory and estimates are not exact counts. Updated `supabase/preflight.sql` to one read-only JSON result so the CLI cannot hide preceding result sets; no remote call or mutation performed. Await that complete inventory before preparing a forward recovery migration. Prior working-tree fingerprint remains historical/STALE.
- **Latest access update, 2026-12-10 00:34 +07:** PO supplied successful terminal evidence: read-only query as `supabase_read_only_user`, migrations `20261210000100` and `20261210000200` recorded remotely, push/dry-run report up to date. This supersedes the earlier assumption that the foundation was unapplied, but does not prove its tables still exist.
- **New user migration:** `supabase/migrations/20261210000200_drop_all.sql` drops `admin_members`, `documents`, `subject_offerings`, `subjects`, `majors`, `student_identities`, `profiles` with CASCADE. SHA-256 `bcd1c7282d2b5e1de72576ea7bbaf469406f7b0ee6cee5ed73cc0774d4ac778e`. Preserved unchanged. Applied history plus this local file indicates the foundation may have been removed; actual remote schema must be inspected. Do not rerun/edit historical migrations, reset, or restore remotely without an inspected, explicitly authorized forward migration.
- **Agent access remains BLOCKED:** `SUPABASE_ACCESS_TOKEN` and `SUPABASE_DB_PASSWORD` are absent from the agent process (presence only checked, no values printed). Environment assignments in PO's separate terminal are not inherited by this already-running agent. One newly authorized read-only `supabase db query --remote --read-only --file supabase/preflight.sql` retry still returned HTTP 403. No remote writes performed; no further retry loop. PO can run that inventory file in the working terminal and share its nonsecret results. CLI use remains limited to the read-only retry implied by this access update.
- **Evidence freshness:** the prior working-tree fingerprint is historical/STALE after the user-added drop migration; prior local test/build results cover the earlier source and do not verify current remote schema. Prior checkpoint details below remain as history. Pass 1 has not started.
- Research and decisions: APPROVED (PD-01–08, PD-02 revised to PDF-only preview).
- Checkpoint: **PARTIAL — local S00/shared foundation prepared; remote and manual acceptance incomplete.**
- Target: `KBU-NoteSharing` / `pcdazbrywtbcllpntozk`. CLI listing, both local link files and environment URL agree. PO asked to access this setup. Dedicated purpose reported by PO; actual schema/history/data/Auth/bucket settings remain unverified. Never use Campusloop's backend.
- Repository: `D:\Hackathon\note_share\noteshare-kbu`, existing `master`, base HEAD `1a2a5e791cb447a6943d59c57340d0576d3abc1b`; all implementation changes remain uncommitted. Original untracked instructions/docs/config preserved. No branch/commit/push/deploy action taken.
- Working-tree evidence SHA-256: `b759a58c13c40215d0d1eb1a5ad43e8e654a710a28414e28b2c6c09312cc2948` (83 tracked/unignored files, sorted paths plus NUL-delimited raw bytes; excludes this index to avoid self-reference).
- Clock: first measured `2026-12-10 00:05:11 +07:00`; evidence snapshot `00:27:48`, **22m37s measured wall elapsed**, including PO stop/discussion. Resume first measured `00:20:07`. No clock reset. Earlier prompt reading and research/event start are unknown; no claim about total 8-hour event usage. Phase timers were not separately instrumented; overlapping S00/foundation time cannot honestly be split precisely.
- Authorization: kickoff permits local S00 and shared foundation; PO subsequently requested access, then stopped agent CLI use and requested local implementation with manual Supabase execution. **Do not invoke Supabase CLI again.** No specific remote migration/Auth/account/curator/deployment write scope authorized to the agent. Pass 1 remains NOT_RUN; stop at this checkpoint.

| Work | Status | Target budget | Actual elapsed | Evidence / next action |
|---|---|---|---|---|
| Research + decisions | APPROVED | 45m | Unknown | Approved baseline in spec |
| S01 access | PASS | 10m | Recovery follow-up 1m16s; prior overlapping timing above | Saved CLI login works; actual inventory and applied history inspected on confirmed target. |
| S02 private storage + identity | PASS | 15m | Shared foundation and authorized Pass 1/2 work; no separate original spike timer | Real user sessions, private Storage/direct API denials, identity privacy/uniqueness/concurrency and curator enforcement verified. |
| S03 PDF/download | PARTIAL | 15m | Included in combined 22m37s | Actual PDF/DOCX/XLSX originals and authenticated exact-byte downloads PASS; desktop/mobile in-app viewer NOT_RUN. |
| S04 deployment preflight | PARTIAL | 5m | Included in combined 22m37s | Local production build/HTTP smoke PASS; no Vercel CLI/link detected; deployment access/hosted smoke NOT_RUN. |
| Shared foundation | PARTIAL | 30m | Prior local time plus 1m16s recovery follow-up; no precise original phase split | Shared schema applied via 000300; fictional curriculum and 24 actual originals; SQL/real Auth/Storage checks PASS. Manual viewer verification remains. |
| Pass 1 | PARTIAL | 120m | See final snapshot below | Implemented; 13 local and 17 live checks PASS. Desktop/mobile/UI acceptance NOT_RUN. |
| Pass 2 | PARTIAL | 90m | See final snapshot below | Implemented; 21 local, 7 new live and 17 regression checks PASS. Manual/device acceptance NOT_RUN. |
| Pass 3 | PARTIAL | 60m | See final snapshot below | Automated integrated tests/review PASS; manual functional/device/hosted checks NOT_RUN; cosmetic corrections DEFERRED_BY_PO. |
| Deploy/demo | PENDING | 45m | — | Hosted verification |
| Contingency | PENDING | 45m | — | Critical fixes |

## Lane ownership and shared contracts
Current owner: Codex coordinator, single existing working tree. Implementation was sequential; one independent read-only security reviewer was used, with no delegated edits. Shared schema/types/config/layout remain coordinator-owned; proposed lanes below are for an authorized pass, not current assignments.

| Lane | Proposed ownership |
|---|---|
| A | Coordinator: `supabase/migrations/`, `lib/supabase/`, `lib/contracts.ts`, `lib/auth/`, shared config/layout, registration/profile/login/logout |
| B | Catalog routes/components and `lib/catalog/queries.ts`; no shared schema edits |
| C | Reader/download components and `lib/documents/original.ts`; no Office preview |
| D | Curator routes/components and `lib/admin/documents.ts`; content expansion |

Installed scaffold reused: Next 16.5.1, Supabase SSR 0.12.7, supabase-js 2.120.0, Tailwind 3.4.19. **Variance:** scaffold is Tailwind v3, while the spec names v4. Kept the working config/lockfile under kickoff's reuse instruction; no upgrade or new app dependencies. Existing ESLint config package is 15.3.1. Framework still warns about `cacheComponents` without `partialPrefetching`; unchanged, nonfatal. No UI redesign or polish.

Shared identifiers/contracts:

- Historical migration `supabase/migrations/20261210000100_shared_foundation.sql`; SHA-256 `f9262cd19e4284812ae598071045d48d7a38eb908d5f427aa9607438fef0e8c3`. Applied by PO, then tables dropped by PO's 000200. **Active schema restored by applied 000300**, SHA-256 `eb5537c2851bbdb232a9617283683d9ea9a5b99c73f333d828d1c3dd58e2b99d`. Creates `profiles`, `student_identities`, `majors`, `subjects`, `subject_offerings`, `documents`, safe `catalog_documents` view, and private `noteshare_private.admin_members`. No preview column/derivative.
- `lib/contracts.ts`: `MemberState`, `CatalogFilters`, `CatalogDocument`, `FileType`, `StudyYear`, `Semester`, `PublishDocumentInput`, `OriginalDocument`; student ID, safe filename and basic original file checks. Limit **5,242,880 bytes**, PDF/DOCX/XLSX MIME allowlist; these checks are not malware or full package validation.
- `lib/supabase/database.types.ts`: hand-maintained migration-derived `Database` and row types; **not remote-generated**. Typed browser/server/proxy clients retain existing cookie SSR setup.
- `lib/auth/member.ts`: implemented `getMember(): Promise<MemberState>`, verified Auth user plus own-actor eligibility/admin RPCs; guest/incomplete/unavailable fail closed. No metadata-based roles and no service key use. Not tested with real sessions yet.
- `public.activate_student_profile(display_name_input text, student_id_input text)`: actor-only atomic activation, same-account serialization, unique immutable ID, own-row profile/ID reads. Eligibility excludes anonymous/banned accounts; no claim of verified enrollment/email ownership. `public.is_eligible_member()` and `public.is_admin()` accept no caller-selected user ID.
- `public.catalog_documents`: explicit `published` predicate, read-only safe columns; no storage keys, filenames, uploader IDs, identity fields or file tokens. Owner-executed security-barrier view deliberately exposes only this projection; policy/view behavior needs real DB verification.
- `public.get_original_document(document_id_input uuid)`: eligible actor resolves private original metadata for a published record; trusted eligible admin may manage unpublished records. Storage independently checks eligibility + matching published key/admin. No intentional signed/public URLs.
- Private bucket `learning-materials`: draft admin-only INSERT/DELETE, no UPDATE/overwrite policy; member SELECT only for matching published record. Publish guard checks object existence, size and MIME. Delete requires unpublication first; failed cleanup retains the unpublished metadata for manual retry.
- `lib/auth/route-access.ts`: public catalog routes stay public; explicit protected route prefixes redirect guests. Proxy preserves refreshed cookies on redirects and sets private/no-store headers. Redirects are UX, never the authority for eligibility/content.
- Reserved **Pass 1**, not implemented: `lib/catalog/queries.ts` exports `listCatalog(filters: CatalogFilters): Promise<CatalogDocument[]>` (title then ID deterministic ordering; escaped keyword filters scoped to hierarchy) and `getDocument(id): Promise<CatalogDocument | null>`; `lib/documents/original.ts` exports `readOriginal(id): Promise<OriginalDocument>` (live eligibility, resolver RPC, authenticated original bytes, explicit no-store, missing/denied errors without private leaks); `lib/admin/documents.ts` exports `publishDocument(input, file)` (admin, validation, generated UUID key, successful upload before publication, failure cleanup). Edit/remove remain Pass 2. No placeholder implementations or fake success.
- `supabase/seed.sql`: one fictional major, two subjects/offerings, no users/roles/documents. `fixtures/manifest.json`: exact MIME/size/SHA-256 and offering ID for three genuine original files in `fixtures/originals/`, outside `public/`. DOCX/XLSX download only. Expansion to 20–40 and UI upload remain later pass work.

## Evidence ledger
| Check/AC | Environment + revision | Command/manual steps | Result | Evidence / limitation |
|---|---|---|---|---|
| S01 CLI access | Confirmed linked target, before PO CLI stop | `supabase --version`; `supabase projects list --output json` | PASS | Version 3.5.0; target listed, link/environment match. This proves visibility only. CLI initially hit sandbox telemetry writes; read-only escalation was allowed, not rejected. No credentials printed. |
| S01 history | Same target | `supabase migration list --linked` | BLOCKED | HTTP 403 initializing login role: account lacks necessary endpoint privileges. No migration applied. |
| S01 SQL inventory | Same target | `supabase db query --remote --read-only --file supabase/preflight.sql` | BLOCKED | HTTP 403. Schema/history/data counts/bucket/policy inventory not obtained. No SQL mutation. |
| Scaffold baseline | Local base HEAD, loopback placeholder public env | `npm run build` | PASS | Existing scaffold production build passed before foundation changes. Initial lint failed on generated `.next` and scaffold `require`; fixed generated-file ignores and Tailwind plugin import. |
| Foundation checks | Local working tree fingerprint above | `npm.cmd test` | PASS | 8 tests: ID format, PDF-only preview, filename safety, MIME/size/signatures, genuine fixture byte hashes, public/private route prefixes. Node emits nonfatal module-type autodetection warnings; no test runner dependency added. Does not prove DB/Auth/Storage authorization. |
| A06 local static/build | Same working tree; loopback env, no hosted project contacted | `npm.cmd run lint`; `npm.cmd run typecheck`; `npm.cmd run build`; `git diff --check` | PASS | Zero lint/type/diff errors; production compiled. Existing framework partial-prefetch warning remains. Used npm.cmd to avoid PowerShell npm-wrapper access warning. |
| S04 local HTTP | Production server 127.0.0.1:3100; same build | Node fetch, redirects disabled | PASS | `/` 200, `/auth/login` 200, `/protected` 307 to `/auth/login`, `/library` 404 (not implemented, no guest auth redirect). Private/no-store headers observed. Server stopped after smoke. Browserless checks only. |
| Secrets in client assets | Same local build | Exact-value scan of `.next/static` against local secret/service env values; values never printed | PASS | 30 files scanned, zero matches. Secret key remains ignored and unused by app code. This bounded scan is not a general credential audit. |
| S03 local originals | `fixtures/manifest.json` hashes | ReportLab/PdfReader; python-docx reopen; artifact-tool XLSX export/inspect; bundled formula/style checks | PASS | One readable PDF page; native DOCX paragraphs reopened; XLSX formula 12×3 caches 36; saved formula/style checks pass. Basic upload validator accepts all originals. |
| Local file raster inspection | Same originals | Poppler PDF raster and artifact-tool spreadsheet raster viewed locally | PASS | Readable single-page PDF and unclipped sheet. Temporary inspection images only, never published previews. Word rendering unavailable/not performed. Windows font-format helper required a local compatibility workaround for unsupported `os.fchmod`; skill files were not modified. |
| Recovery migration | `pcdazbrywtbcllpntozk`, 000300 SHA above | `supabase db push --remote --yes` | PASS | Exactly 000300 applied; all three history versions confirmed by final read-only query. Original history files preserved. |
| Fictional curriculum seed | Same target | `supabase db query --remote --file supabase/seed.sql --yes` | PASS | Exact counts 1 major / 2 subjects / 2 offerings. Seed SHA-256 `9cea3a1d8fb6ceae82664f7e2a1a7d76bdb5644f172f8cc2c4798ac7c911ed76`. Do not reseed blindly. |
| SQL contract smoke | Same target, applied 000300 | `supabase db query --remote --file supabase/tests/foundation.sql --yes` | PASS | Explicit SQL success result; test SHA-256 `4c8a7e63c91912a4131acec626ea0c846112faf707d75de8a1f559a50cf52b06`. Fictional SQL actors/temporary curator grant rolled back, verified zero remaining account/profile/identity/admin rows. Not real Auth/Storage HTTP evidence. |
| Post-recovery inventory | Same target after test rollback | One read-only JSON query of exact counts/RLS/bucket/policies/history | PASS | Seven RLS-enabled tables; bucket private; 3 materials policies; history 000100/000200/000300; expected curriculum counts; all accounts/content/roles zero. |
| A02–A04 real identity/storage | Same target, actual fictional sessions not yet authorized | See `supabase/MANUAL.md` | NOT_RUN | SQL boundary smoke passed, but real session/Storage/API/concurrent checks and getMember live integration remain unexecuted. |
| A03 desktop/mobile viewer | Real authenticated app flow required | Manual native browser PDF viewer and original downloads/hash comparison | NOT_RUN | No browser automation. PDF.js not introduced without evidence it is needed. Native viewer/mobile compatibility and Office application opening not tested. |
| A01/A04/A05 product journeys | Pass 1/2 | Guest catalog, signup/member reader, curator UI upload, 20–40 real files | NOT_RUN | Foundation only; no product UI or core slice represented as complete. |
| A06 hosted target | Hosting target/authorization absent | Vercel/deployed smoke/manual demo | NOT_RUN | No Vercel CLI/link detected; no deployment or hosted connection test. |
| Production email/enrollment | Controlled Demo V1 | PO baseline | DEFERRED_BY_PO | SMTP, email ownership/recovery, real university identity checks deferred. No emails sent. |

## Blockers and decisions
| Date | Item | Effect | Next action / owner |
|---|---|---|---|
| 2026-12-09 | PD-02 amendment | PDF-only preview; Office download only | No preview derivatives |
| 2026-12-09 | Demo scope | SMTP/email recovery/actual university identity verification deferred | Synthetic content and IDs only |
| 2026-12-09 | Infrastructure | No target or repo verified | PO provides target; run preflight |
| 2026-12-10 | Target/access | KBU-NoteSharing is listed/linked, but SQL/history 403 prevents inspection | PO handles manual Supabase execution. Do not retry CLI or bypass with secret key. |
| 2026-12-10 | PO steering | "get rid off ... cli ... I'll run manual ... now start implementation" | Agent stops CLI use, continues local preparation. No global CLI uninstall or credential change requested/performed. |
| 2026-12-10 | Target changes | Exact foundation migration now reviewable; no agent remote writes authorized | PO inspects `preflight.sql`, runs migration through their workflow, preserves migration ledger, then seed + rollback SQL smoke. Details: `../supabase/MANUAL.md`. |
| 2026-12-10 | Documentation tooling | Context7 rejected its API key | Did not retry; used official Supabase documentation and installed Next docs, not a new research stage. |
| 2026-12-10 | Security review | Foundation self-reviewed only; no independent reviewer | Real RLS/Storage tests and focused security review remain required before an acceptance claim. |

## Checkpoint record (append per pass, keep concise)
- Phase / authorization / owner:
- Start/end/elapsed (actual):
- Implemented / remaining:
- Evidence links, revision, commands and results:
- Critical issues, stale or blocked tests, deferred scope:
- Verdict: READY_FOR_REVIEW / PARTIAL / BLOCKED; PO decision and next authorization:

### S00 + shared foundation checkpoint — 2026-12-10

- Owner/authorization: Codex coordinator; local scope from kickoff, CLI stopped by PO, manual Supabase handoff.
- Measured interval: 00:05:11–00:27:48 +07, 22m37s including stop/discussion; checkpoint documentation time follows. Spike/foundation activity overlapped and was not individually timed; unknown earlier research clock remains disclosed.
- Final measured handoff snapshot: **00:29:19 +07, 24m08s** since first measurement, including checkpoint documentation and PO stop/discussion. The evidence/table snapshot remains 00:27:48; no source changes occurred after that fingerprint.
- Local deliverables and evidence: shared draft SQL/security contracts, fictional curriculum/three originals, typed SSR/getMember, upload validations, 8 tests, lint/type/build/local HTTP/secret-value scan PASS as recorded above. Relevant Campusloop identity logic inspected/adapted; no secrets or backend reused.
- Outstanding: manual target inventory/migration/history/seed; live guest/incomplete/member/admin DB/Storage negatives and byte checks; desktop/mobile PDF viewer and Office opening; hosting/deployment authorization/readiness. No protected file made public, no remote fixture data created, no emails, commits, pushes or deployment.
- **Verdict: PARTIAL**, not READY_FOR_REVIEW; core remote/manual security evidence is missing. **Pass 1 is NOT_RUN**. PO may authorize Pass 1 or a bounded continuation; no automatic pass advance.

## Handoff
Recovery, seed and SQL checks are complete under PO approval; do not repeat migration or seed. Local code remains uncommitted at base HEAD above; earlier working-tree fingerprint is historical after later migration/preflight/manual/index changes. Next work requires a bounded real Auth/Storage spike continuation or Pass 1 authorization; actual UI/reader/mobile/deployment checks remain. Remaining 8-hour event time cannot be calculated without original event/research start; do not reset its clock. Proposed feature lanes stay inactive. Existing tutorial UI/auth routes are scaffold, not accepted NoteShare behavior.

Changed tracked files: `../eslint.config.mjs`, `../tailwind.config.ts`, `../package.json`, typed `../lib/supabase/{server,client,proxy}.ts`. Added foundation artifacts: `../lib/contracts.ts`, `../lib/auth/`, `../lib/supabase/database.types.ts`, `../supabase/{migrations,tests,preflight.sql,seed.sql,MANUAL.md}`, `../fixtures/`, `../scripts/`, `../tests/`. Existing instructions/spec/plan/kickoff/config remain preserved. Lockfile and secret environment values unchanged.

### Final Pass 1 evidence snapshot

- Snapshot: 2026-12-10 01:19:21 +07; Pass 1 measured wall 33m40s since 00:45:41; continuous measured project wall 74m10s since 00:05:11. Includes PO pauses and infrastructure work; original research/event start unknown. No separate reliable lane/review-minute attribution.
- Base HEAD: 1a2a5e791cb447a6943d59c57340d0576d3abc1b, uncommitted working tree. SHA-256: e2b9051634c7af5d356d2de80ce818c0aa5984e7e371ed4029db3ea02a0c8975; 113 tracked/unignored files, sorted paths + NUL + raw bytes + NUL. Excludes docs/index.md and docs/passes/pass-1.md to avoid self-reference; ignores environment/state/build files under Git rules.
- Final build/test/live evidence above covers this source; subsequent changes were documentation only. Status PARTIAL; manual desktop/mobile/UI checks remain NOT_RUN.

### UI alignment evidence snapshot

- 2026-12-10 01:42:36 +07, base HEAD 1a2a5e791cb447a6943d59c57340d0576d3abc1b, uncommitted working tree.
- Working-tree SHA-256 8f421b7f045c0293eebdeabb21a123e025a5525305998a83e92420f5143786ac, 149 tracked/unignored files, sorted paths + NUL + raw bytes + NUL. Excludes docs/index.md and docs/passes/ui-alignment.md for self-reference; ignored environment/state/build files excluded. Earlier fingerprints are historical.
- First separate UI clock snapshot 01:26:37 +07; measured window through this snapshot 15m59s. Initial context/Figma inspection before that snapshot was not separately timed. Continuous measured project wall 97m25s since 00:05:11, including PO pauses/discussion; no reset, earlier research/event start unknown.
- Local implementation/automated evidence recorded above; visual/manual acceptance NOT_RUN, overall PARTIAL.

### Final Pass 2 evidence snapshot

- 2026-12-10 02:07:57 +07. Pass 2 measured wall 23m0s since 01:44:57; target 90m. Continuous project measurement 122m46s since 00:05:11, including PO pauses/discussion. No clock reset; earlier research/event start unknown. Lane/review minute attribution was not separately instrumented.
- Base HEAD 1a2a5e791cb447a6943d59c57340d0576d3abc1b; existing master, all implementation uncommitted. SHA-256 8f56d50d86af0da0afc283f21b8f317cbc283d56e12b8a762669d572e4ea5348; 183 tracked/unignored files, sorted paths + NUL + raw bytes + NUL. Excludes docs/index.md and docs/passes/pass-2.md for self-reference; ignores environment/state/recovery/build files. Previous fingerprints are historical.
- Final local production build/HTTP checks above cover this source; subsequent changes were documentation/tests only. Status PARTIAL for outstanding manual/device acceptance. Stop at Pass 2; no commit/push/deploy.

### Final Pass 3 evidence snapshot

- 2026-12-10 02:29:13 +07: Pass 3 13m39s since 02:15:34 (target 60m); continuous measured project wall 144m02s since 00:05:11, including PO pauses/discussion. Earlier research/event start unknown; no clock reset or invented lane/review timing.
- Base HEAD `1a2a5e791cb447a6943d59c57340d0576d3abc1b`, existing master, uncommitted. Working-tree SHA-256 `e7d0f135ec7fca0887103e7ae59a7cf37cf167c7d16f46461099a0e911add384`, 186 tracked/unignored files, sorted paths + NUL + raw bytes + NUL. Excludes `docs/index.md` and `docs/passes/pass-3.md` for self-reference; ignored environment/state/build files excluded.
- [Fresh results and A01–A06 coverage](passes/pass-3.md). Automated work finished; checkpoint PARTIAL for actual functional UI/device/hosted acceptance. Cosmetic corrections DEFERRED_BY_PO. No deployment/commit/push; local production review server remains on port 3100.
