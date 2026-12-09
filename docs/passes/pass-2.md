# Pass 2 — Make it complete

PO authorized the next phase according to `implementation-plan.md`, after noting
insufficient UI spacing. First measured Pass 2 snapshot: 2026-12-10 01:44:57 +07.
Target 90 minutes; project clock continues from 00:05:11. Prior manual gaps stay
NOT_RUN; this authorization advances implementation without declaring Pass 1 ready.

Research remains authoritative; the Figma adaptation is the presentation baseline.
Use writing-plans/executing-plans/TDD for sequential changes in the existing dirty
workspace. No new research, app dependency, browser automation, commit or deployment.

## Bounded implementation plan

- [x] Correct page gutters, banner/content spacing, form/section rhythm without a redesign.
- [x] Search title OR subject name, case-insensitive, scoped by hierarchy; literal punctuation/wildcards; bounded query; clear search preserves filters. Files: `lib/catalog/filters.ts`, `queries.ts`, `components/library.tsx`; red/green targeted search tests.
- [x] Add curator metadata edit and unpublish → object removal → metadata deletion. Verify live actor/admin each call; keep failed cleanup unpublished and retryable with opaque reference. Files: `lib/admin/manage.ts`, browser wrapper, admin list/edit component and routes; targeted order/denial/failure tests, plus real API verification when authorized.
- [x] Improve actionable profile/form/reader/empty states; mobile reader spacing and authorized fallback. No unverified claim of mobile preview and no PDF.js without observed native-viewer failure.
- [x] Prepare 21 new team-authored small CC0 PDF originals across the existing two fictional subjects, giving 24 total with the three existing originals. Record hashes/content/license; prepare idempotent real curator publication script.
- [x] Prepare bounded live verification for real search, metadata edits, temporary test-file removal, denied direct mutation, failure cleanup and concurrent Student ID activation. Keep existing fixtures intact; no extra Auth accounts unless explicitly authorized.
- [x] Run local tests/lint/TypeScript/build, authorized live checks, one focused review, A01–A06 coverage audit; record evidence/fingerprint/time and stop at Pass 2 checkpoint.

## Remote scope

At the pass start, approval covered four fictional accounts, one curator and
three originals on `pcdazbrywtbcllpntozk`. The bounded extension below was prepared,
reviewable and explicitly authorized before execution under AGENTS rule 5.
Independent local work continued while waiting. No remote migration was needed.
If CLI access fails, request the exact manual command; do not repeat the old loop.

Prepared extension requested asynchronously: publish the 21 manifest-listed CC0
PDFs (24 retained materials total); upload/edit/remove two disposable test PDFs;
race real profile activation on existing INCOMPLETE/OTHER accounts, then remove
only their temporary race identity/profile rows via guarded operator SQL. No
new Auth accounts, grants, migrations, email or deployment. The race cleanup
refuses unexpected fixture emails, existing roles/content or unrelated profile
values. It restores both accounts to incomplete; failure gives the exact manual
command. No previously retained original is removed or edited by these tests.

Reviewable scripts: `scripts/pass2-seed.mjs --dry-run` (local hashes, zero remote
writes), `scripts/pass2-smoke.mjs --authorized`,
`scripts/pass2-concurrency.mjs --prepare` (writes ignored cleanup SQL locally),
then its `--authorized` execution. PO answered **Authorize all prepared Pass 2
fixtures and tests**. All three remote scripts executed successfully within that
scope; the guarded race cleanup succeeded without manual intervention.

Status: **PARTIAL at the Pass 2 checkpoint**. Implemented scope and browserless
checks pass; manual visual/PDF/mobile/UI upload/edit/remove/Office/logout checks
remain NOT_RUN. Previously observed authenticated Storage CDN replay limitation
remains; fresh nonce/app requests were denied in removal/unpublish checks.

## Decisions and actual evidence

- Increased desktop page gutters to 32px, content top padding to 24px, banner
  padding to 24/32/28px and section spacing. Mobile uses 20px page gutters and
  semantic full-width major/subject/search controls. Auth/landing retain their
  dedicated layouts. Visual verification remains manual.
- Search validates one-line queries of at most 100 characters. It uses quoted
  PostgREST OR/ILIKE on the public catalog, preserving hierarchy and deterministic
  order. Percent/underscore/backslash/quote punctuation is literal. Live inspection
  found PostgREST treats `*` as a wildcard alias even quoted; that case instead
  filters only hierarchy-scoped public metadata in memory. This is bounded to the
  approved 20–40-document demo, which has no catalog pagination; larger catalogs
  would need server-side literal search/pagination. No private rows are fetched.
- Metadata edit changes only title, description and offering. Removal verifies
  the actual actor/curator, unpublishes, removes the original, then deletes the
  unpublished row. Silent Storage skips are checked before claiming success;
  already-removed objects can finish metadata cleanup on retry. Failures preserve
  an unpublished row and show/log an opaque reference for retry/operator cleanup.
- Real account/profile error paths remain fail-closed; existing identity contracts
  and auth actions did not change. Reader loading is announced and malformed/load
  errors provide an explicit authorized original-download link. No PDF.js added
  because no device evidence establishes native-viewer failure.

| Command/check | Actual result |
|---|---|
| `npm.cmd test` | PASS: 21 tests, zero failures. New search/removal tests observed RED before implementation; fixture hashes and retry branch covered. |
| `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run build` | PASS; final build/HTTP snapshot below. Existing nonfatal Next/Node warnings retained. |
| `node scripts/pass2-seed.mjs --dry-run`, then `--authorized` | PASS: 21 distinct CC0 originals validated, uploaded and published; 24 retained materials total. |
| Python/PdfReader + Poppler/PIL local inspection | PASS: 21 readable one-page originals reopened/text checked; all rendered/contact sheet reviewed, representative full page inspected. Temporary rasters never uploaded. |
| `node scripts/pass2-concurrency.mjs --authorized` | PASS: two actual concurrent Auth-session RPC calls, exactly one winner/one 23505 loser; no losing partial profile; guarded operator cleanup restored both incomplete fixtures. |
| `node scripts/pass2-smoke.mjs --authorized` | PASS: 7 real checks; search/scoped empty state, curator UI markup/member denial, metadata edit + unchanged bytes, direct mutation denial, published-object delete denial, removal access denial, injected Storage failure + real retry. Zero disposable documents remain. |
| `node scripts/pass1-smoke.mjs --authorized --resume` | PASS: all 17 core regression checks with the existing four accounts and three originals. No new Auth accounts. |
| Read-only member retrieval of all 21 added originals | PASS: every downloaded SHA-256 matches manifest; 24 public records across 1 fictional major/2 subjects. Original PDF/DOCX/XLSX checks also pass. |
| Final read-only SQL inventory | PASS: 4 Auth accounts, 2 profiles/identities, 1 curator, 24 published documents and 24 objects; bucket private. |
| Final production build / focused HTTP after last mobile selector fix | PASS: 19 routes; title search 14 records/year 1, subject search 10/year 2, wrong hierarchy and literal wildcard/injection-like strings empty; clear search preserves all 4 hierarchy filters, overlong direct query has actionable error. |
| Final bundle/ignore/whitespace checks | PASS: 33 static files, zero configured secret/password matches; all 6 credential/state/recovery files ignored; no whitespace errors. |

The cleanup failure in the live check is deliberate fault injection around only
Storage.remove; unpublish, inspection and retry use real database/Storage APIs.
It is not evidence of an observed production outage. Local order/failure tests
use an explicit test double and are not counted as live RLS proof.

One independent read-only reviewer (`pass2_security_review`) found no
Critical/Important issue in the new search/mutation/scripts. Its minor missing
retry-branch test was added and passed. No credentials/remote data/browser were
accessed by that reviewer. No new migration, role grant, Auth account, email,
commit, push or deployment was performed.

## A01–A06 audit and next action

| Gate | Browserless evidence | Remaining acceptance |
|---|---|---|
| A01 catalog/search | Actual hierarchy, title/subject matching, punctuation, scoped empty state and clear-search link checked | Manual navigation/usability NOT_RUN |
| A02 identity | Real registration/login/SSR, invalid/duplicate ID, concurrent uniqueness/rollback, privacy, immutability and spoof denial | Browser logout/reload/private-reader UI NOT_RUN |
| A03 originals | Real 24-file catalog, exact originals, private RLS/API denial, unpublished/removed denial, Office preview rejected | Desktop/mobile in-app PDF and Office opening NOT_RUN |
| A04 curation | Real upload/edit/remove, no phantom publication, member denial, cleanup/retry | Upload/edit/remove through actual UI NOT_RUN |
| A05 content | 24 CC0 originals, 1 fictional major, 2 representative subjects, all 3 supported types | Required curator UI upload demonstration NOT_RUN |
| A06 integrated delivery | Local tests/lint/types/build/HTTP and focused independent review | Manual integrated path + hosted checks/deployment NOT_RUN |

Follow the updated `pass-1-manual.md` for device/UI checks. Stop here under AGENTS
rules 2/7; Pass 3 and deployment require PO authorization. Controlled-demo email
ownership/enrollment/SMTP/recovery remain deferred by PO, not verified identity.

API references consulted: [Supabase OR](https://supabase.com/docs/reference/javascript/or),
[PostgREST URL grammar](https://docs.postgrest.org/en/stable/references/api/url_grammar.html),
[delete](https://supabase.com/docs/reference/javascript/delete),
[Storage remove](https://supabase.com/docs/reference/javascript/storage-from-remove),
and installed Next.js Server Actions/font/layout guidance. Context7 was previously
unavailable (invalid key); no repeat infrastructure loop or new dependency.

### Final Pass 2 evidence snapshot

- 2026-12-10 02:07:57 +07. Pass 2 measured wall 23m0s since 01:44:57; target 90m. Continuous project measurement 122m46s since 00:05:11, including PO pauses/discussion. No clock reset; earlier research/event start unknown. Lane/review minute attribution was not separately instrumented.
- Base HEAD 1a2a5e791cb447a6943d59c57340d0576d3abc1b; existing master, all implementation uncommitted. SHA-256 8f56d50d86af0da0afc283f21b8f317cbc283d56e12b8a762669d572e4ea5348; 183 tracked/unignored files, sorted paths + NUL + raw bytes + NUL. Excludes docs/index.md and docs/passes/pass-2.md for self-reference; ignores environment/state/recovery/build files. Previous fingerprints are historical.
- Final local production build/HTTP checks above cover this source; subsequent changes were documentation/tests only. Status PARTIAL for outstanding manual/device acceptance. Stop at Pass 2; no commit/push/deploy.
