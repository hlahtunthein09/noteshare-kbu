# Pass 1 — Make it work

Subsequent PO-authorized research-led Figma presentation adjustment is recorded
in [ui-alignment.md](ui-alignment.md). Its final build/HTTP evidence and fingerprint
supersede the earlier source snapshot below. Manual acceptance remains PARTIAL.

Authorization: PO "read implementation-plan.md and continue", 2026-12-10.
Start measured 00:45:41 +07; target 120 minutes. Prior project clock continues
from 00:05:11; earlier research/event start unknown. Owner: Codex, sequential lanes.

Build the approved thin journey: public hierarchy/catalog → register/login and
atomic profile → original PDF reader/all downloads → curator upload/publish.
Existing schema 000300 and scaffold are reused. No new dependencies or viewer
library unless native PDF viewing is demonstrated insufficient. Edit/remove,
keyword-search UI, 20–40-file expansion and deployment remain later passes.

Implementation decisions:
- Keep existing Tailwind/Geist configuration. White/slate catalog with blue
  actions, left-aligned course filters and document list. Minimal responsive
  forms and a dark PDF reader surface; no imagery, animation or dashboard widgets.
- Server Actions for Auth/profile; request-scoped Supabase clients use verified
  users and RLS. Never use user metadata as identity or role authority.
- Public metadata through catalog_documents only. Native reader fetches an
  authenticated same-origin bytes endpoint, creates/revokes a local blob URL.
  Word/Excel expose original download only. Private bytes use no-store headers.
- Curator selects a seeded offering. Validate original bytes, upload through a
  user-scoped Storage session, then insert published metadata; cleanup on failure.
- Lightweight Node tests for validation/security contracts, real browserless
  HTTP/API checks where authorized, and PO desktop/mobile manual path. No browser
  automation. Record unexecuted checks without inflating readiness.

## Checkpoint: PARTIAL — implementation and browserless checks passed

PO authorized the four fictional accounts, one curator grant and three retained
CC0 originals on `pcdazbrywtbcllpntozk`, and manually disabled Confirm email.
The script checked auto-confirm before signup; no emails or secret/service-key
clients were used. After PO relogin the operator curator grant succeeded.
No new Pass 1 migration, deployment, commit or push was performed.

Implemented: public hierarchy filters/catalog/details; real registration/login,
atomic private profile activation, profile completion/account/logout; eligible
PDF reader and PDF/DOCX/XLSX original endpoint; curator upload/publish with failed
publication cleanup. Search, edit/remove, content expansion and deployment are
later-pass work. Main code is in `lib/auth`, `lib/catalog`, `lib/documents`,
`lib/admin`, corresponding `app` routes and `components`.

### Fresh evidence — 2026-12-10, local production build

| Check / command | Actual result |
|---|---|
| `npm.cmd test` | PASS: 13 tests, zero failures; validation, authorization contracts, fixture hashes |
| `npm.cmd run typecheck` / `npm.cmd run lint` | PASS, exit 0 after final code changes |
| `npm.cmd run build` | PASS, exit 0, 19 routes generated |
| `node scripts/pass1-smoke.mjs --authorized --resume` | PASS: 17 live checks, zero failures, final build at loopback port 3100 |
| Read-only final fixture counts | PASS: 4 Auth accounts, 2 profiles/identities, 1 curator, 3 published documents, 3 originals; bucket private |
| Static bundle scan against locally configured secret/password values | PASS: 25 static files, zero matches; no values printed |
| Git ignore / `git diff --check` | PASS: all three local credential/state files ignored; no whitespace errors |
| Additional HTTP checks | Filtered library returns 200; guest admin redirects with preserved next destination |
| Missing document page | Not-found rendering and Next 404 marker/noindex present; streamed HTML status is 200. Original API missing-file response is 404. |

The first live run created MEMBER and CURATOR through actual application
registration Server Actions and persisted SSR sessions. Resumes log into those
same accounts. INCOMPLETE/OTHER are synthetic Auth API fixtures. Live checks
cover guest/incomplete byte denial, actual PDF/DOCX/XLSX hash equality through
Storage and the app, inline versus attachment headers, PDF-only reader markup,
member write denial, operator-only curator recognition, spoofed RPC arguments,
private ID visibility/immutability, duplicate-ID rollback, missing originals,
phantom publication denial, unpublish denial and failed-publication cleanup.
Auth SDK logout/fresh guest denial passed; clicking browser logout was NOT_RUN.
The upload core is the same implementation used by the curator UI; UI interaction
was NOT_RUN. Negative temporary uploads were removed; documents were republished
after unpublish checks. Fixtures remain for the PO's authorized manual review.

### Review and limitations

One independent read-only security reviewer (`pass1_security_review`) examined
the Pass 1 boundaries and the final Storage nonce change. No critical/important
app bypass found. Minor cleanup-reference visibility and lost login destination
were fixed and affected checks rerun. This review is not manual UI acceptance.

An immediate unpublish test initially replayed a previously fetched authenticated
Storage response with the same token/URL: HTTP 200, CDN HIT, despite the live
resolver denying access. Fresh cache nonce and a newly signed-in member session
were denied. The application checks live eligibility/publication before each
Storage request and now adds a random cache nonce plus no-store. This does not
revoke already obtained bytes or guarantee revocation of a previously cached
Storage response. No fresh guest/incomplete/new-session bypass was observed.

Desktop/mobile native PDF rendering, Office opening, curator upload through UI
and logout/private-reader clearing remain **NOT_RUN**. No browser automation was
used. Follow [the manual path](pass-1-manual.md); native-viewer failure should
drive any PDF.js fallback. Format-valid IDs/auto-confirm do not verify enrollment
or email ownership. SMTP/recovery remain deferred for this controlled demo.

Nonfatal existing Next Cache Components/partialPrefetching warning and Node's
typeless-package warning in the smoke loader remain. Tailwind v3 scaffold variance
is unchanged. Local test logs are in the OS temporary directory, not Git.

Stopped at the required Pass 1 checkpoint under AGENTS rules 2 and 7. Pass 2
requires PO authorization. Exact working-tree fingerprint and final measured
elapsed time are recorded below and in the index; manual gaps prevent READY.

### Final Pass 1 evidence snapshot

- Snapshot: 2026-12-10 01:19:21 +07; Pass 1 measured wall 33m40s since 00:45:41; continuous measured project wall 74m10s since 00:05:11. Includes PO pauses and infrastructure work; original research/event start unknown. No separate reliable lane/review-minute attribution.
- Base HEAD: 1a2a5e791cb447a6943d59c57340d0576d3abc1b, uncommitted working tree. SHA-256: e2b9051634c7af5d356d2de80ce818c0aa5984e7e371ed4029db3ea02a0c8975; 113 tracked/unignored files, sorted paths + NUL + raw bytes + NUL. Excludes docs/index.md and docs/passes/pass-1.md to avoid self-reference; ignores environment/state/build files under Git rules.
- Final build/test/live evidence above covers this source; subsequent changes were documentation only. Status PARTIAL; manual desktop/mobile/UI checks remain NOT_RUN.
