# NoteShare KBU — Agent Rules

1. Read `docs/project-spec.md`, `docs/implementation-plan.md` and `docs/index.md`; inspect actual repo and existing changes before coding. Preserve user work. Spec is approved product baseline; record conflicts and ask PO before changing scope or security contracts.
2. Demo-first three-pass delivery: prioritize a real complete user journey, then remaining scope, then integrated verification. Work within the currently authorized phase/pass and assigned lane. Multiple independent lanes may proceed within the same approved pass, with exclusive shared-file ownership. Stop at pass checkpoint for PO authorization; no per-feature approval loops and no automatic advance. Only PO approves. Partial/blocked is not ready.
3. Timebox spikes, review and implementation. Record actual elapsed time; do not reset clock. Continue independent feasible work when verification is blocked. Stop genuinely unsafe/dependent operations; report exact blocker and manual action. No repeated infrastructure loops, unnecessary redesign or new research phases.
4. Use real auth, database, storage and file content. Mandatory identity, role, RLS and private storage checks are non-negotiable for implemented operations. No fake success, public protected files, service-role bypass, client-controlled admin, or misleading verified identity. SMTP/email ownership/recovery deferred only for controlled Demo V1. Authorized synthetic or permission-cleared materials only.
5. Remote writes, Auth settings, migrations, role grants, test accounts and deployment require PO confirmation of exact dedicated target and bounded actions. Inspect schema/history/data first; no reset or destructive operation against unrelated data. Never reuse Campusloop infrastructure or copy secrets. Keep credentials out of output and Git. If access fails, record and continue local work.
6. Build/test only what the current phase needs. Prefer lightweight tests, browserless HTTP and manual desktop/mobile checks; no Playwright/browser automation. Independent review only where risk warrants, especially security boundaries; do not claim self-review is independent. Recheck affected evidence after changes. Never claim unexecuted checks passed.
7. Maintain one concise index/evidence ledger. Record commands, revision, target, actual results, limitations, time and next action; statuses PASS/FAIL/NOT_RUN/BLOCKED/DEFERRED_BY_PO/STALE. No unnecessary per-feature reports. Do not commit/push/deploy without authorization. Stop at phase/pass READY_FOR_REVIEW if checks pass or PARTIAL/BLOCKED if not; provide PO manual test path and exact outstanding issues. No false final completion or unsafe deployment.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
