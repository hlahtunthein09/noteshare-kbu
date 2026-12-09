# Pass 3 — Integrated verification and demo handoff

PO authorized the next phase under the existing implementation plan and deferred
UI corrections. First measured Pass 3 snapshot: 2026-12-10 02:15:34 +07; target
60 minutes. Project clock continues from 00:05:11; no reset. Research/spec remain
authoritative. Cosmetic UI corrections: DEFERRED_BY_PO, not silently fixed here.

## Execution plan

Using executing-plans and verification-before-completion. No new feature/research
phase. Reuse the explicitly authorized four fictional accounts, 24 retained
originals and the prepared bounded test/cleanup scripts on `pcdazbrywtbcllpntozk`.
No new Auth account, role grant, email, migration or content expansion is planned.
No browser automation, commit, push, deployment or Figma modification.

- [x] Confirm target, current source, fixture counts, private bucket and migration history read-only.
- [x] Run local tests, lint, TypeScript and production build for this pass.
- [x] Run prepared core and curation integration suites sequentially, including their bounded temporary uploads/removals and cleanup; recheck concurrent activation using the already-authorized two-account script.
- [x] Verify the guest/incomplete/member/curator matrix against actual REST/Storage APIs; all retained byte hashes; forged session rejection and public metadata privacy. No synthetic success.
- [x] One independent focused security review of Auth, RLS, trusted roles, file paths, caching and publish/remove; no critical/important finding required a fix.
- [x] Prepare demo sequence/deployment handoff without deploying. Record A01–A06 coverage, manual gaps, exact source fingerprint and elapsed time; stop at Pass 3 checkpoint.

## Evidence boundary

UI correction deferral does not prove functional UI/device acceptance. Desktop
and mobile in-app native PDF rendering, actual curator upload/edit/remove through
UI, Office opening and browser logout/private-reader clearing stay NOT_RUN until
performed by PO/team. Fresh registration used real actions in Pass 1; resumable
integration uses the existing accounts rather than creating extra users. The
previous Storage CDN replay limitation remains relevant; no revocation/DRM claim.

## Fresh automated evidence

Target: dedicated KBU-NoteSharing / `pcdazbrywtbcllpntozk`; local production
server `http://127.0.0.1:3100`, freshly built during this pass. Existing dirty
`master`, base HEAD `1a2a5e791cb447a6943d59c57340d0576d3abc1b`.
No application feature source changed during Pass 3; added the retained-content
audit script and this handoff documentation.

| Command/check | Result | Evidence and limits |
|---|---|---|
| `supabase migration list --remote`; read-only `supabase/preflight.sql` | PASS | All three local/remote migrations match, through 000300; private bucket, expected MIME/size restrictions and RLS/policies inspected. Initial CLI 403 resolved after PO relogin; no migration rerun. |
| `npm.cmd run lint`; `npm.cmd run typecheck`; `npm.cmd test` | PASS | 21 tests, zero failures. Audit script also syntax/lint checked after creation. |
| `npm.cmd run build` | PASS | Fresh production build; nonfatal framework partial-prefetch warning retained. Node v24.19.0 / npm 11.17.0. |
| `node scripts/pass2-concurrency.mjs --authorized` | PASS | Real concurrent activation: exactly one winner, one unique-constraint loser, no partial losing profile. Guarded operator cleanup restored both incomplete accounts. |
| `node scripts/pass1-smoke.mjs --authorized --resume` | PASS | All 17 checks against fresh production build; actual login/SSR, invalid/duplicate IDs, privacy, roles, originals, publication failure cleanup, unpublish denial and fresh unauthenticated denial. Registration itself was verified in Pass 1; no extra accounts created. |
| `node scripts/pass2-smoke.mjs --authorized` | PASS | All 7 checks: actual search, edit preserving bytes, member mutation denial, unpublish-first removal, injected Storage failure and real cleanup retry. Zero disposable documents remain. |
| `node scripts/pass3-readonly.mjs` | PASS | All 7 checks: safe 24-record public projection, own-only identities, trusted roles/forged JWT rejection, app role routing, exact Storage and app byte hashes/filenames for all 24 originals, guest/incomplete known-path denial for all 24, PDF-only preview/Office markup and sanitized missing response. No content/profile/account writes. |
| Final read-only exact counts | PASS | 4 Auth users, 2 profiles, 2 identities, 1 curator, 24 published documents, 24 originals; bucket public=false. Initial count query used incorrect table name `admin_users` and failed read-only; corrected to schema's `admin_members`, then passed. |
| Client bundle secret scan / Git ignores / whitespace | PASS | 33 static files, zero configured password/secret matches; all 6 credential/state/recovery files ignored; `git diff --check` clean. Bounded exact-value scan, not a general secret audit. |

Command logs remain in OS temporary files `noteshare-pass3-{unit,build,core,
curation,concurrency,matrix}.log`; no credentials or private identity values are
copied into this ledger. Expected fault-injection cleanup warning is not an
unresolved removal failure. Node module-type autodetection warnings are nonfatal.

## Independent focused review

One read-only reviewer, `/root/pass3_security_review`, reviewed the working-tree
Auth/session flows, private identity/role boundaries, active 000300 RLS/Storage
policies, original endpoint/reader caching, publication/edit/remove and catalog
projection/search. No actionable critical/important finding and no additional
minor security finding. This was separate from implementer self-review; reviewer
did not mutate files/remote data or run browser acceptance. Runtime claims rely
on the actual integration checks above, not static review alone.

## Acceptance coverage and handoff

| Gate | Verified evidence | Remaining functional acceptance |
|---|---|---|
| A01 | Actual public hierarchy/title/subject search and scoped empty result | Manual navigation/usability NOT_RUN |
| A02 | Real Auth/SSR, ID validation, privacy, immutability, role spoof denial and concurrent uniqueness with cleanup | Browser reload/logout/private-reader clearing NOT_RUN |
| A03 | Actual authenticated original retrieval and private API/Storage denials; PDF-only preview endpoint and Office download-only markup | Readable in-app PDF on desktop/mobile and Office opening NOT_RUN |
| A04 | Actual upload/publication, metadata edit, removal/retry and direct member mutation denial | Curator upload/edit/remove through actual UI NOT_RUN |
| A05 | 24 CC0 originals: 22 PDF, 1 DOCX, 1 XLSX; 1 fictional major, 2 subjects | Required UI upload demonstration NOT_RUN |
| A06 | Local tests/lint/types/build/HTTP and independent focused review | Manual integrated/device journey and hosted smoke NOT_RUN |

Use [the demo runbook](../demo-runbook.md) for the manual guest/member/curator,
mobile and deployment handoff. Existing credentials remain only in ignored
`.env.demo.local`. No Vercel CLI/link or hosted target verified; no deployment,
Auth setting change, grant, migration, new account, content expansion, commit or
push performed. Cosmetic UI corrections remain DEFERRED_BY_PO.

Known Storage CDN behavior remains: replay of an already fetched authenticated
URL/token previously returned a cache HIT after unpublish. Fresh nonce/new session
and app reads were denied. Live app authorization plus nonce/no-store does not
revoke previously obtained bytes or guarantee cached-response revocation.

**Pass 3 checkpoint: PARTIAL.** Authorized automated verification and handoff
work finished; manual functional/device and hosted acceptance remain NOT_RUN.
No automatic advance to deployment. UI corrections remain DEFERRED_BY_PO.

## Final evidence snapshot

- 2026-12-10 02:29:13 +07. Pass 3 measured wall **13m39s** since 02:15:34,
  against 60m target. Continuous project measurement **144m02s** since 00:05:11,
  including PO pauses/discussion; no reset. Earlier research/event start and
  separate lane/review-minute attribution remain unknown.
- Base HEAD `1a2a5e791cb447a6943d59c57340d0576d3abc1b`, existing `master`,
  uncommitted working tree. SHA-256
  `e7d0f135ec7fca0887103e7ae59a7cf37cf167c7d16f46461099a0e911add384`;
  186 tracked/unignored files, sorted paths + NUL + raw bytes + NUL. Excludes
  `docs/index.md` and `docs/passes/pass-3.md` to avoid self-reference; Git-ignored
  environment/state/build files excluded. Previous snapshots are historical.
- Audit syntax, final ESLint and whitespace checks PASS after documentation
  updates. Fresh production build remains representative: no application source
  changed during this pass. Server left running on loopback 3100 for PO review.
