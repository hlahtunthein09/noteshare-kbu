# NoteShare KBU — Rapid Implementation Plan

Demo V1 | Three-pass delivery | 8-hour experimental team budget

## Implementation completion record — 2026-12-10

Recorded at PO request, **03:38:40 +07**: implementation work for Passes 1–3
and the subsequent authorized UI/saved-document additions is finished. Delivered
real Auth/profile/identity controls, catalog hierarchy/search, protected original
downloads and PDF reader, curator publish/edit/remove, 24 CC0 originals, seven
Figma faculty destinations, corrected guest/student navigation and active-route
layout, private Saved documents in My account and Back controls except landing.

The most recent verification snapshot (03:37:42 +07) records 26 passing tests,
lint, TypeScript, production build and six real saved-document integration checks.
Migration history matches through 000400 and temporary bookmarks are cleaned up.
Full evidence and historical snapshots are in [the index](index.md), including
the [saved-document execution record](plans/2026-12-10-saved-documents-and-back.md).

**Implementation finished does not mark the remaining acceptance gates PASS.**
Manual desktop/mobile UI/native PDF/Office checks, curator UI journeys, browser
history/retained-page/logout-reader behavior and hosted verification remain
pending under the [demo runbook](demo-runbook.md). Deployment has not been
performed; no commit/push/deploy authorized by this recording request. The plan
below remains the historical delivery process, not a new instruction to restart it.

## Rules of execution
Read `project-spec.md` and `index.md`. Scope is frozen; no additional research stage. Product coverage first, then completeness, then integrated acceptance. Authorize a bounded pass rather than one feature at a time. Mandatory security for each implemented operation ships with that operation, never deferred. PO reviews at pass checkpoints. Timeboxes are target budgets, not proof of feasibility. Record actual elapsed time from the real start; do not restart the clock to hide overruns. Research time already spent counts toward the 8 hours if using that full event clock.

## Budget and milestones
| Elapsed | Activity | Budget | Exit evidence |
|---|---|---|---|
| 0:00–0:45 | Research + decisions | 45m | Approved spec |
| 0:45–1:30 | Contracts + spikes | 45m | Real risk evidence; fallbacks recorded |
| 1:30–2:00 | Shared foundation | 30m | Schema/contracts/fixtures/scaffold usable |
| 2:00–4:00 | Pass 1 | 120m | Thin real guest → member → file, admin publish |
| 4:00–5:30 | Pass 2 | 90m | Remaining approved scope |
| 5:30–6:30 | Pass 3 | 60m | Integrated checks and targeted review |
| 6:30–7:15 | Deployment/demo | 45m | Hosted smoke and demo script |
| 7:15–8:00 | Contingency | 45m | Critical fixes, record residual gaps |

If time slips, prioritize real read/download, catalog and admin publish; preserve security and disclose unmet approved requirements. Do not silently cut MVP or mark partial acceptance complete. Protect release window. Deploy a safe scaffold early when authorized; do not expose incomplete protected content.

## S00 — Risk-first technical spikes (45m total)
Run before large UI implementation. Use synthetic fixtures only; owner must identify and authorize a dedicated NoteShare project before remote mutations. Reuse no Campusloop backend. If project is not ready, inspect locally and give exact manual steps; do not spend the whole budget troubleshooting.

| Spike | Budget | Procedure & evidence | If blocked |
|---|---|---|---|
| S01 infrastructure | 10m | Check CLI version, projects list, intended project in dashboard, read-only schema/migration inspection, environment key classification (no value output), ability to deploy. Confirm project purpose/permissions. | Stop remote writes; ask owner to fix account/membership or run exact setup. Continue independent local work. |
| S02 identity + private storage | 15m | In authorized isolated target, minimal eligibility/role and private bucket policies using the intended versioned schema or explicitly tracked disposable fixtures. Test guest/incomplete/member/admin with real credentials and known object key; guest denied, member read, member write denied. | Do not make bucket public or substitute fake auth. Record security blocker, continue non-dependent work. |
| S03 viewer + download | 15m | Preview a permitted PDF using authenticated bytes on desktop/mobile; download actual DOCX and XLSX and compare bytes. Test missing file. | Native viewer fails: try minimal PDF.js. If unresolved, record preview blocked; secure download can proceed. |
| S04 deployment | 5m | Check build/deploy access and connection to intended project; public route smoke, no secrets in bundles. | Record specific hosting blocker, proceed locally. |

Spikes may reuse small real implementation pieces. No untracked remote schema drift: either version the actual changes or use explicitly authorized disposable fixtures and clean up. Do not claim success without real evidence. Record time, results, decision and next action in index. At checkpoint show owner results and proposed fallbacks; no full project re-research.

## Shared foundation (30m)
One coordinator owns migrations, RLS, shared database types and auth contracts. Agree schema identifiers and interfaces from spec before feature work; record deviations. Initialize one Next.js app (reuse compatible existing scaffold), SSR auth, environment example, SQL migrations, private bucket and test fixtures. Validate target/schema before applying bounded additive migrations. Test schema on real authorized target when available. Seed minimal representative hierarchy and one file of each supported type; admin role provisioned by trusted operator, never self-selected. Use small sample content to avoid upload delay. Existing Campusloop auth code is a candidate, not certified; audit dependencies, privacy and target config. No secrets or data copied. Deploy a safe skeleton if authorized. No future feature schema.

### Shared interface contract
- `getMember()` → authenticated actor + eligibility + trusted admin status; absent/incomplete returns ineligible. Server/DB authorization authoritative.
- `listCatalog({majorId?, year?, semester?, subjectId?, q?})` → public-safe published metadata; deterministic order. No file content or URLs.
- `getDocument(id)` → public metadata or not found; `readOriginal(id)` → authenticated eligible read of matching published object (admin management exception); errors distinguish missing/denied without leaking secrets.
- `publishDocument(input, file)` → admin-only upload then validate/insert published metadata; safe generated path; clean up on failure. `editDocumentMetadata` / `removeDocument` admin-only in Pass 2; remove unpublishes first.
- Agree exact TS types/function paths once in index. Use server-side verification and RLS; client controls are UX only. No service-role bypass for user flows.

## Parallel lanes (four people or agents with distinct worktrees)
| Lane | Owner scope | Pass 1 | Pass 2 |
|---|---|---|---|
| A | Foundation/Auth, shared migrations, auth files | Registration/login/profile/logout, eligibility, RLS fixtures | Identity UX, security/concurrency fixes |
| B | Catalog routes/components/queries | Hierarchy and real published metadata | Keyword search, empty/loading states |
| C | Reader/download feature | Real PDF preview and all original downloads | Mobile viewer, errors, filename and cache cleanup |
| D | Admin/content feature | Upload/publish one actual file, initial seeds | Edit/remove, cleanup, 20–40 sample docs |

Coordinator alone edits shared schema/types/layout/config unless delegated; separate worktrees/branches where available, merge small changes early. No multiple agents editing the same files. A single developer executes same lanes in short priority batches, not four simultaneous tasks; 8-hour four-person budget is not a single-person guarantee. Do not wait for full auth UI to develop public catalog; use real test fixture contracts without claiming integration before tested.

## Pass 1 — Make it work (120m)
PO authorizes whole pass. Build minimal UI + backend in parallel/short slices. Use real database and storage, real authentication. Deliver guest browsing, register/login and profile completion, PDF preview, PDF/DOCX/XLSX download, admin upload/publish. RLS, role restrictions and identity uniqueness must be enforced before any feature is exposed. Each lane runs a smoke and a negative authorization test relevant to its operation. Integrate and show end-to-end journey. Record evidence and stop at `READY_FOR_REVIEW` for **Pass 1** only if pass checks pass. This is not final MVP approval. Otherwise mark `BLOCKED` or `PARTIAL` with exact reasons; PO can authorize a revised pass or specific continuation without false approval.

## Pass 2 — Make it complete (90m)
After PO authorization, add keyword search, robust profile/empty/error states, mobile preview adjustments, admin edit/remove, content seed expansion. Verify document removal and failure cleanup, direct API denial, concurrent Student ID uniqueness and all core invariants. Check every approved requirement against A01–A06. Do not add Office readers, duplicate detection, LMS or other future features. Stop at pass checkpoint; report gaps rather than spending unbounded time polishing.

## Pass 3 — Make it demo-ready (60m) + deployment (45m)
After PO authorization, run integrated guest/member/admin checks including unauthorized direct Storage and database API access, actual byte retrieval and preview, invalid/duplicate ID, role spoof, upload and remove. Run lint, TypeScript, targeted tests, production build and HTTP smoke. Independent reviewer if available: focus on RLS, role grants, eligibility, file paths, caching, publish/remove and auth. Limit review to one focused round plus necessary critical fixes and affected rechecks; never ignore a critical defect for timing. Record reviewer independence and reviewed revision; self-review is not independent. Do not use Playwright MCP or automated browsers. Manual desktop/mobile check by PO/team.

Deploy to authorized Vercel + dedicated Supabase demo target only. Confirm environment target matches; no production migration or credential leakage. Repeat critical hosted smoke and access tests after deploy. Demo script: guest browses and searches; register fictional member; preview PDF, download spreadsheet/Word; admin uploads authorized sample; member finds it; member cannot upload; sign out and new unauthenticated access denied. Use existing demo accounts if signup is not part of presentation, but separately verify registration. Keep real passwords outside repo. Production identity/email requirements remain `DEFERRED_BY_PO`.

## Verification and timeboxing
Evidence states: PASS / FAIL / NOT_RUN / BLOCKED / DEFERRED_BY_PO / STALE. Attach command, result, revision or working-tree evidence, environment and date. Affected evidence becomes STALE after code/config changes; rerun relevant checks. No repeat whole-project audit at each lane. Use concise index updates at spike/pass checkpoint and when handing off. For a verification blocker continue unblocked work; remote security checks not run cannot count as ready. If the deadline arrives, stop, list demo coverage, missing checks, and safe deployment restrictions; PO decides what to demonstrate. Never deploy known insecure protected content.

## Retrospective
Record actual elapsed per phase/lane, review minutes, infrastructure delay, time to first real end-to-end journey, coverage at hour 4 and 8, blocked tasks, agent context/rework, and changes for next training run. Compare with Campusloop's user-reported ~7 hours to F03; no claim of speedup without comparable measures.
