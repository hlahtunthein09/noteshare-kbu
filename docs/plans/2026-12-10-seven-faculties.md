# Seven Figma Faculties Implementation Plan

**Latest execution:** implemented 2026-12-10 under PO's subsequent UI request
and explicit approval of the seven-faculty curriculum update. The proposed scope
below is now accepted/applied; original planning statements are historical.
Manual client navigation/visual acceptance remains pending. See execution record
at the end; no deployment performed.

> **For agentic workers:** Use superpowers:executing-plans to implement this plan task by task in the existing workspace. Preserve user work; no automatic commit, push or deployment.

**Goal:** Show all seven programs from the Figma Home, each leading to its own real catalog selection.

**Architecture:** Keep the existing `majors` → `subject_offerings` → documents model and `/library?major=<uuid>` navigation. Add six curriculum records and propose relabeling the existing demo major as the technology program, preserving its UUID, two offerings and 24 documents. New programs start with truthful empty states; no fabricated courses or document counts.

**Tech stack:** Existing Next.js/React/TypeScript/CSS and Supabase PostgreSQL; no new dependency or schema table required.

**Spec:** `../project-spec.md`, `../implementation-plan.md`, `../passes/ui-alignment.md`; PO's 2026-12-10 answer “Also plan all seven Figma faculties.” Reference Home node `18:3265`, Figma file `gYVYg48AhC8mupv2SJPZ2I`.

## Scope and decisions

PO authorized planning seven faculties, expanding the previous 1–2-major demo scope for this proposed change. Implementation and remote curriculum writes have not been executed. The proposed rename below must be included explicitly in the eventual bounded execution scope; it is an implementation recommendation, not a claim that PO already approved reclassifying existing materials.

Exactly seven Home cards, in Figma order:

| Order | Program title from Figma | Badge | Proposed stable code | Proposed UUID suffix |
|---|---|---|---|---|
| 1 | Bachelor of Science in Digital Technology Innovation (B.Sc.) | B.Sc. | DEMO-DTI | 000000000001 (existing) |
| 2 | Bachelor of Arts in Thai Language for Foreigners | B.A. | DEMO-THAI | 000000000002 |
| 3 | BA in Hotel and Restaurant Management | BA | DEMO-HRM | 000000000003 |
| 4 | Civil Engineering (B.Eng.) | B.Eng. | DEMO-CE | 000000000004 |
| 5 | Language for Communication (BA) (International Program) | BA · Int'l | DEMO-LC | 000000000005 |
| 6 | Aviation Industry Management (BBA) (International Program) | BBA · Int'l | DEMO-AIM | 000000000006 |
| 7 | BBA in Management and Entrepreneurship | BBA | DEMO-ME | 000000000007 |

UUID prefix: `10000000-0000-4000-8000-`. Names are design labels, not independently verified university offerings. Retain the student-led demo/fictional curriculum disclosure. Degree badges are display metadata, not accreditation claims.

## Global constraints

- Home remains a major picker; study controls/documents appear on the selected-major screen.
- Use actual database majors for card existence and destinations; never create clickable cards for nonexistent records.
- Preserve private original access, RLS, trusted roles, immutable identities and original file bytes.
- Keep all 24 originals and their document/offering IDs unchanged. Other six programs have no subjects/materials until separately populated.
- No new Auth accounts, grants, Auth settings, Storage objects, content generation or deployment.
- Dedicated target only: KBU-NoteSharing / `pcdazbrywtbcllpntozk`. AGENTS rule 5 requires exact bounded remote-write authorization; planning is not that authorization.
- No browser automation. Actual desktop/mobile visual acceptance remains manual.

## Review focus

- Existing Computer Science links still resolve after the proposed label/code change.
- Empty faculties never display another faculty's subjects or materials.
- Long titles and badges wrap without overlap on mobile.
- Sort by Figma order rather than the existing alphabetical query order.
- Curriculum SQL aborts on unexpected records or collisions and is safe to rerun on its exact intended state.

## Task 1: Prepare guarded curriculum update

**Files:** create `supabase/fixtures/seven-faculties.sql` and `supabase/tests/seven-faculties.sql`; preserve historical migrations and `supabase/seed.sql` unchanged.

- [x] Inspect current remote majors, offerings and exact counts read-only before preparing final SQL. Confirm existing major UUID/code/name and no proposed ID/code collisions.
- [x] Prepare a transactional data script: narrowly rename only the expected `DEMO-CS` major to row 1, or accept the exact already-applied row 1; insert only the six exact missing records. Abort on mismatched IDs/codes/names or unexpected curriculum. Do not delete/reassign offerings or documents.
- [x] Rehearse the exact guarded transaction with rollback and verify seven majors/two preserved offerings/24 documents and objects read-only. Additional injected-collision and repeated-application tests were NOT_RUN; see execution ruling.
- [x] Show the final SQL and exact target/write scope for PO authorization. Apply only when authorized; if CLI access fails, provide the exact manual file command rather than repeat login loops.
- [x] Verify counts and applied labels read-only; no schema migration is needed for this data update.

## Task 2: Align seven Home cards and empty faculty navigation

**Files:** create `lib/catalog/major-presentation.ts`; modify `components/library.tsx`, `app/globals.css`, `docs/passes/ui-assets.json`; add seven exact downloaded local faculty SVGs under `public/figma/` as needed.

**Interfaces:** expose presentation metadata keyed by the seven stable codes: order, degree badge and local icon name. Database `id` and `name` remain authoritative for links/titles. Unknown majors retain a neutral fallback rather than disappearing.

- [x] Refresh Figma context/screenshot for Home `18:3265`; follow figma-design-to-code and use exact local SVG assets for each faculty. Reuse existing matching asset(s); retain source dimensions and record provenance.
- [x] Map Figma order, per-faculty icon and badge to returned real major records. Do not expose internal `DEMO-*` codes as degree badges.
- [x] Keep the three-column desktop grid and responsive two-/one-column layout; match Home card/banner spacing and support long titles.
- [x] In selected empty faculties, show a clear no-materials state and a route back Home. Do not offer unrelated subjects; keep years 1–4 and semesters 1/2 as demo controls where applicable.
- [x] Verify explicit keyword search still works, selected-major search stays scoped, and clearing search preserves the selected major.

## Task 3: Verify and record the bounded change

**Files:** update `docs/index.md`, `docs/demo-runbook.md` and the accepted scope note in `docs/project-spec.md` at implementation time; update `docs/passes/ui-alignment.md` to supersede its earlier seven-card deferral.

- [x] Run `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd test` and `npm.cmd run build`; require exit 0.
- [x] Read-only HTTP: Home has seven real distinct major destinations and no study controls/document list; each destination has the correct heading. Technology keeps the existing 24 documents; each other faculty has zero documents and no leaked cross-faculty subjects.
- [x] Read-only checks: selected-major search/clear behavior; same existing member can retrieve an unchanged representative original, while a guest receives denial. Reuse approved accounts; no disposable upload suite needed for this presentation/curriculum change.
- [x] Verify local SVG provenance, nonempty files, callsites and sizes using recorded source dimensions and actual served bytes.
- [ ] PO/team manually checks seven cards on desktop/mobile, wrapping, first navigation without refresh, selection and return Home. Do not label HTTP checks visual acceptance.
- [x] Record revision/fingerprint, actual elapsed time, commands and manual gaps in the index. Previous source snapshots remain historical; stop at the requested checkpoint with no deployment.

## Planning status

2026-12-10 02:43 +07: PLAN_PREPARED. Only this plan and its index entry are being added. No curriculum SQL, schema, application or remote data change made in this planning step. Existing local server continues to show the corrected one-major Home until implementation is authorized and completed.

## Execution record — seven faculties and first-entry layout

- Authorization: PO requested seven selectable Home icons for guests and users,
  student icon/My account/Log out in signed-in navigation, and normal header and
  padding on first entry. PO separately answered “Approve the seven-faculty
  curriculum update” for the prepared exact-target rename and six inserts.
- `supabase/fixtures/seven-faculties.sql`: guarded transactional major rename
  and six inserts only; existing major UUID, offerings and materials preserved.
  `supabase/tests/seven-faculties.sql` rehearsed the exact operation with rollback
  first. Both commands exited 0, returning seven expected faculties. No schema
  migration, role, policy, file, account or Auth setting change.
- Final read-only SQL: seven faculties; technology has two offerings/24 published
  documents, each other faculty zero offerings/documents; private bucket still has
  24 objects. One curator. Auth count is now 5 (earlier snapshot was 4); this work
  created zero accounts and did not inspect/change the additional account.
- Figma Home `18:3265`, session `ba4e5495-39d6-49a7-83ef-f67596819eb8`:
  exact seven per-faculty icons and three Home wave SVGs downloaded locally;
  source nodes, hashes and dimensions recorded in `../passes/ui-assets.json`.
  Cards use real DB IDs/names, Figma order/degree badges, responsive layout and
  current selected-major query isolation. Degree badges do not claim verification.
- Signed-in navigation: removed Library and Member labels; student icon has an
  accessible Student label, followed by My account and Log out. Curators retain
  their authorized management link. Guest controls remain Guest and Sign in.
- Root cause of refresh-dependent layout: `cacheComponents` preserves prior
  routes as hidden React Activity DOM. Global `body:has(.landing/.auth-layout)`
  and `.site-main:has(...)` therefore matched inactive screens after navigation.
  `components/site-frame.tsx` now classifies the active pathname; scoped
  `.fullscreen-shell` styles cannot be triggered by hidden previous screens.
  Installed Next docs confirm Activity preservation and `usePathname` behavior.
- PASS: TypeScript, ESLint, 21 existing tests, fresh production build. Expected
  module-type/partial-prefetch warnings remain nonfatal. No new dependency.
- PASS: `node scripts/home-ui-smoke.mjs` with existing fictional member/curator
  sessions: seven ordered real destinations and exact icon slots for guests and
  signed-in users; six empty faculties exclude unrelated subjects/documents;
  actual login redirect's first server HTML and reload use normal Home shell;
  correct header controls; all ten assets served byte-exactly at source
  dimensions; representative protected original unchanged, guest denied.
  Initial test assertions matched the streamed loading header and React text
  comment separators; corrected the assertions, not application behavior.
- PASS: 33 static bundle files, zero configured secret/password matches; six
  credential/state/recovery files ignored; whitespace clean.
- One independent read-only reviewer `/root/home_ui_review` found no actionable
  Critical/Important issue in active-route layout, role controls, mappings,
  scoped queries and SQL. Static review does not prove visual/client behavior.
- Ruling: retain normal responsive flow rather than Figma's fixed-position grid;
  use exact static assets, while previously deferred decorative motion stays
  deferred. No invented courses, document counts or faculty materials.
- Ruling: use exact transactional rollback rehearsal and read-only postconditions
  for this bounded curriculum data change; additional deliberately corrupted
  remote collision fixtures were NOT_RUN. Guards were statically reviewed.
- NOT_RUN: actual desktop/mobile first client navigation from landing/login
  without refresh, hydration/chrome timing, card/header wrapping and visual
  comparison. Browser automation is prohibited. Manual steps are in the updated
  demo runbook. Broader PDF/Office/UI upload/logout-reader gates remain pending.
- Local production review remains `http://127.0.0.1:3100`. No commit/push/deploy.
- Snapshot 2026-12-10 03:17:02 +07: measured correction window 10m18s from
  first snapshot 03:06:44; earlier prompt inspection was not separately timed.
  Continuous project measurement 191m51s since 00:05:11, including PO pauses;
  original event/research start remains unknown. No clock reset.
- Base HEAD `1a2a5e791cb447a6943d59c57340d0576d3abc1b`; existing uncommitted
  working tree. SHA-256
  `8cf29de129e6347b6a6d44d63516183276bad688956f6fcc7191672bb7b49aaa`,
  202 tracked/unignored files, sorted paths + NUL + raw bytes + NUL. Excludes
  `docs/index.md` and this plan for self-reference; ignored credentials/state/
  build outputs excluded. Prior fingerprints are historical.
