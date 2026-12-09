# Research-led Figma UI alignment

**Superseding PO amendment, 2026-12-10:** seven Figma program cards are now
authorized and implemented, including the bounded curriculum update. The earlier
seven-card deferral below is historical. See the execution record in
`../plans/2026-12-10-seven-faculties.md` and current index. Student navigation and
active-route layout correction also supersede the earlier header behavior.

Further PO amendment: private saved documents in My account and global Back
controls are now implemented; the saved-items deferral below is historical.
Other prototype extras (folders/history/academic profile fields) remain deferred.

PO instruction (2026-12-10): inspect current implementation and adapt to the
shared UI; implementation research is authoritative and UI extras may be deferred.
This authorizes a local presentation adjustment to Pass 1, not automatic Pass 2.

Source: `project-spec.md`, `implementation-plan.md`, current real Pass 1 code.
Reference: Figma `gYVYg48AhC8mupv2SJPZ2I`, page `6:1089`; landing `18:2922`,
login `18:2975`, registration `18:3093`, majors `18:3265`, materials `18:3434`,
profile `18:3715`. Session `9e0b537f-38ae-4d96-a99c-d4a9446d96d3`.

## Design and scope rulings

Use the existing server routes/actions and user-scoped Supabase clients; replace
the minimal blue presentation with the Figma orange/peach identity. Reuse the
existing forms, buttons, filters and reader. Download Figma SVGs locally; never
use temporary URLs or a screenshot as the application. Inter for body/headings,
JetBrains Mono for compact metadata; white #ffffff, ink #090b12, orange #ff944d,
peach #fff0e5, brown #5c2600, border #d1d5db. Responsive normal-flow layouts.

| Figma element | Research-led result |
|---|---|
| Landing and guest/sign-in actions | Implement real links to existing library/login |
| Seven faculty cards / 190+ courses | Only actual seeded majors/offering data; label fictional curriculum |
| Split login/register layouts | Apply artwork/layout; retain email/password login and existing registration validation |
| University email / Student ID login | Email login remains; no university-domain or email-ownership claim |
| Verified Student / identity security badges | Replace with Registered member / Team curator; no enrollment verification |
| Remember me, recovery, policy checkbox | Omit unsupported controls; disclose demo recovery limitation |
| Major/year/semester/material list | Use actual catalog, study years 1–4, semesters 1/2 and subject filter |
| View/download including PPTX and 7.5 MB | PDF reader only; PDF/DOCX/XLSX original downloads, maximum 5,242,880 bytes |
| Guest file buttons | Route to login/profile with return destination; bytes remain authorized server-side |
| Profile major/year, edit, saved files/folders, download history/counts/search | Omit; schema and approved scope do not provide these features |
| Account card | Real own display name and role; no fabricated academic data or statistics |
| Curator screen absent from Figma | Retain real upload/publish form and apply shared design tokens |
| Repeated two-second decorative animation | Defer; static artwork keeps form/catalog usable and avoids new animation dependency |
| Search, edit/remove, 20–40-file expansion | Remain later-pass requirements, not removed from approved MVP |

Alternative considered: copy all prototype screens literally. Rejected because
it would invent identity verification, content, persistence and unsupported file
types. A CSS-only recolor would miss the requested layout. Chosen approach adapts
the existing functional screens to the reference, using only existing data.

## Local execution plan

Using writing-plans and executing-plans for sequential implementation in the
existing dirty workspace. Existing approved research plus this explicit PO
adaptation request supplies scope; no additional research/approval loop. Preserve
all prior changes; do not commit, deploy, edit remote settings or add migrations.

- [x] Download/inspect source SVG dimensions and record provenance.
- [x] Add reusable local artwork/brand/banner; align typography, layout and controls.
- [x] Adapt landing, existing auth, catalog, account and curator presentation.
- [x] Run existing 13 tests, lint, TypeScript, production build and focused real HTTP/session checks; scan client bundles for configured secrets.
- [x] Record actual results, changed scope, fingerprint, elapsed time and manual limitations in this record and the index.

Pure presentation is reversible/low impact: no tests that mirror markup. Existing
identity/file/security tests remain relevant. Browser automation is prohibited by
AGENTS rule 6; visual geometry and mobile/native PDF acceptance remain manual.

## Actual verification and handoff

Status: **PARTIAL** — requested local UI adaptation implemented; visual/manual
acceptance remains NOT_RUN. This does not advance or approve Pass 2.

- PASS: 13 existing Node tests, ESLint, TypeScript and final production build
  (19 routes). Existing Next partialPrefetching and Node module-type warnings
  remain nonfatal; no new dependency was installed.
- PASS: prepared `scripts/pass1-smoke.mjs --authorized --resume`, all 17 checks
  against the adapted layouts with the same four authorized fixtures/three
  originals. No additional accounts, grants, migrations or Auth changes.
- Final changes after that run were exact SVG swaps/banner icons and two mobile
  CSS corrections. Production build and TypeScript were rerun; a final read-only
  HTTP/session check covered landing/login/signup/library, actual selected-major
  filtering, MEMBER login/SSR/account, CURATOR login/upload form, INCOMPLETE
  profile redirect/API 403, all three member originals with no-store, and fresh
  guest API 401. All PASS. The CSS corrections retain the account role badge on
  mobile and use 16px mobile form text; behavior on a real device is NOT_RUN.
- PASS: 32 SVGs downloaded unchanged, nonempty, served byte-exactly; root
  dimensions and SHA-256 in `ui-assets.json`. No scripts/external references in
  SVGs, no temporary Figma URLs in runtime code. Source groups: landing artwork
  and actions from `18:2922`; auth wave/book/document/field icons from `18:2975`
  and `18:3093`; major-card icon from `18:3265`; header/material/filter/banner
  assets from `18:3434`; profile waves/arrow from `18:3715`. Reusable icons retain
  their source dimensions; responsive wrappers crop decoration without changing
  the SVG files. Effective browser geometry remains unverified manually.
- PASS: 33 static build files scanned, zero configured secret/password matches;
  three credential/state files ignored. No credential values printed.
- Independent static review: `ui_scope_review`, no critical/important findings.
  Both minor mobile CSS findings were corrected. Reviewer did not run tests,
  inspect remote data, read credentials or claim visual validation.
- NOT_RUN: browser screenshot comparison, keyboard/password-toggle interaction,
  desktop/mobile PDF rendering, UI upload, Office opening, browser logout/private
  reader clearing. Follow `pass-1-manual.md`. The previously documented Storage
  CDN replay limitation still applies; these UI changes do not address revocation.

Changed surfaces: `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, account,
admin and document pages; `components/design.tsx`, password field, header,
auth form and library. Backend actions, schema, RLS and file policies unchanged.
The local production server is `http://127.0.0.1:3100`; credentials remain in
ignored `.env.demo.local`. No commit, push, deployment or Figma write was made.

### UI alignment evidence snapshot

- 2026-12-10 01:42:36 +07, base HEAD 1a2a5e791cb447a6943d59c57340d0576d3abc1b, uncommitted working tree.
- Working-tree SHA-256 8f421b7f045c0293eebdeabb21a123e025a5525305998a83e92420f5143786ac, 149 tracked/unignored files, sorted paths + NUL + raw bytes + NUL. Excludes docs/index.md and docs/passes/ui-alignment.md for self-reference; ignored environment/state/build files excluded. Earlier fingerprints are historical.
- First separate UI clock snapshot 01:26:37 +07; measured window through this snapshot 15m59s. Initial context/Figma inspection before that snapshot was not separately timed. Continuous measured project wall 97m25s since 00:05:11, including PO pauses/discussion; no reset, earlier research/event start unknown.
- Local implementation/automated evidence recorded above; visual/manual acceptance NOT_RUN, overall PARTIAL.
