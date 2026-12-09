# Saved Documents and Back Controls Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans. Preserve existing workspace work; no commit, push or deployment.

**Goal:** Account-persistent Save/Unsave on document lists, saved materials in My account, guest sign-up prompts and Back controls everywhere except landing.

**Architecture:** New account-private `saved_documents` join table, protected by owner/eligibility RLS. User-scoped server API accepts only document ID and desired saved state, derives the actor from verified Auth, and never modifies original content/access. Account and catalog render only published safe metadata. Back uses browser history, with a deterministic internal fallback for direct entry.

**Tech stack:** Existing Next.js/React/TypeScript, Supabase SSR/PostgreSQL and existing CSS/icons.

**Spec:** PO's 2026-12-10 request explicitly adds saved documents to the earlier Demo V1 exclusions; other security/content limits remain in `../project-spec.md`.

## Tasks and checks

- [x] Inspect current migration history/schema, catalog/profile and navigation. First measured snapshot 03:23:36 +07; project clock remains continuous from 00:05:11.
- [x] Prepare additive `supabase/migrations/20261210000400_saved_documents.sql`: composite owner/document key, cascading cleanup, private owner reads/deletes, eligible-owner insert for published documents, no update authority.
- [x] Obtain exact bounded approval to apply this migration and run existing-account bookmark tests/cleanup on KBU-NoteSharing / `pcdazbrywtbcllpntozk`; no accounts, grants, original files, Auth settings or deployment.
- [x] Implement validated Save/Unsave API, private saved queries/types, catalog controls and account saved list; guest presses reveal sign-up/sign-in links, incomplete accounts require completion. Failures show errors rather than optimistic false success.
- [x] Add shared Back control in active route shell, excluded from `/`; no hidden previous-route styling. Include login/signup/profile/error/not-found pages. History returns to previous screen; direct entry falls back internally.
- [x] Test invalid payloads and server identity boundaries; lint/types/build; real existing-account API/RLS tests for persistence, duplicate save, removal, cross-user denial and missing/unpublished denial. Restore existing fixture bookmark state after tests; no original content mutations needed.
- [x] One focused independent security review; affected rechecks only. Record manual UI/back-history checks NOT_RUN until actual browser review. Stop at requested feature checkpoint.

## Constraints

- Saved references confer no original-file access and expose no other account's preferences.
- No service-role clients, public files, preview derivatives, new sample content or new Auth accounts.
- Delete/unpublish safety: FK cascades actual document deletion; unpublished materials are omitted from saved display and cannot be newly saved. Existing private references may remain while unpublished.
- Render useful empty/error states. Use existing controls and styles; no redesign or new dependency.
- AGENTS rule 5 requires explicit remote migration/test scope; if CLI fails, provide exact manual command and continue independent local work. No browser automation under rule 6.
- Back can return to the previous external browser entry when history exists, matching browser Back; direct first-tab entry has an internal fallback.

## Execution evidence

- PO explicitly approved migration 000400 and bounded existing-fictional-account
  bookmark tests/restoration. Initial CLI dry run returned 403; PO relogged in.
  One retry then showed exactly 000400 pending; `supabase db push --remote --yes`
  applied that migration only, no seed or role provisioning. Final migration list
  matches all four versions. Live schema inspection confirms RLS and 3 policies.
- Save/Unsave now appears in the document list and details (so returning from a
  guest sign-up prompt still offers Save). My account lists only this account's
  currently published saved materials and supports removal. Empty/error states,
  pending/pressed labels and guest sign-up/sign-in/profile-completion prompts are
  implemented. Private preferences are never added to public catalog metadata.
- `setSavedAction` and JSON API share verified actor/eligibility validation;
  the UI uses the actual Server Action with account/library/detail revalidation
  so previously visited pages refresh after changes. No local-only bookmark store
  or optimistic success. Originals/access rules remain unchanged.
- Shared Back button uses `router.back()` for existing browser history and an
  internal Home/library fallback for direct entry; excluded on landing. Active
  pathname still controls page chrome, independent of hidden prior Activity DOM.
- PASS: 5 new focused ownership/input/idempotence/deletion tests (observed missing
  module failure before implementation, then green), all 26 total tests, lint,
  TypeScript and final production build. Node strip-only tests required replacing
  a TypeScript constructor parameter property with a normal property.
- Initial live run FAILED because the API compared Origin with Next's normalized
  `localhost` origin instead of browser-facing `127.0.0.1`. Diagnosed with sanitized
  guest response probes. Fixed using incoming host/protocol (including proxy
  forwarding headers), rebuilt and reran. Foreign origins remain rejected.
- PASS: all 6 `scripts/saved-documents-smoke.mjs --authorized` checks against
  actual Auth/PostgreSQL/app Server Action/JSON API: guest/incomplete denial,
  persistence across sign-ins, duplicate idempotence, account/list display,
  cross-user read/insert/delete/update denial, actor spoof/malformed/missing target
  and foreign-Origin denial, own-only unsave, actual UI Server Action save/unsave,
  and Back markup on page types while absent from landing.
- Test cleanup restored both fixture users' exact pre-test bookmark ID sets;
  no pending cleanup. Journal `.env.saved-tests.local` is Git-ignored. Test script
  chooses an existing published document absent from both fixture saved lists and
  does not remove/replace pre-existing bookmarks. No new account or original write.
- Final read-only content counts remain 24 published documents and 24 private
  originals. Unpublished-title hiding and document-deletion cascade were reviewed
  statically against the view/FK/RLS; no original/publication mutation was made to
  manufacture those test cases in this bounded scope.
- One independent reviewer `/root/saved_documents_review` found no actionable
  Critical/Important issue; affected origin fix also reviewed. Proxy forwarding
  headers must be controlled by the eventual hosting proxy. Review was read-only,
  without secrets, remote calls or browser automation.
- NOT_RUN: actual guest prompt clicks, Save/Unsave visual feedback, retained-page
  navigation, browser Back/direct-entry interactions and mobile layout. Automated
  Server Action/HTTP evidence does not substitute for those browser checks.
- Local production review: http://127.0.0.1:3100. No commit/push/deployment.

Status: IMPLEMENTED; manual interaction acceptance pending. See demo runbook.

## Final snapshot

- 2026-12-10 03:37:42 +07. Measured feature interval 14m06s from 03:23:36;
  continuous project wall 212m31s since 00:05:11, including PO pauses/discussion.
  Earlier research/event start unknown; clock not reset.
- 34 static client files scanned; zero configured password/secret matches. All
  seven local credential/state/recovery files ignored. Whitespace clean.
- Existing uncommitted working tree, base HEAD
  `1a2a5e791cb447a6943d59c57340d0576d3abc1b`. Working-tree SHA-256
  `409a01d77f3adde54f23cd7bce5b9802b3694c07b6be7346deaffd9be448cfd5`;
  212 tracked/unignored files, sorted paths + NUL + raw bytes + NUL. Excludes
  `docs/index.md` and this plan to avoid self-reference; Git-ignored state/build
  outputs excluded. Earlier snapshots are historical.
