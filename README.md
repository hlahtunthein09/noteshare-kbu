# NoteShare KBU

A student-led demo library for fictional or permission-cleared course materials.
Next.js App Router and Supabase provide real sessions, PostgreSQL/RLS and private Storage.

## Run locally

Use the existing npm lockfile and scaffold. Configure the public Supabase URL and
publishable key in ignored `.env.local`, following `.env.example`.
The application does not use a secret/service-role key for user flows.

```powershell
npm.cmd install
npm.cmd run dev
```

Open the local URL printed by Next.js. For a production build:

```powershell
npm.cmd run build
npm.cmd run start
```

## Current demo routes (Pass 2)

- `/`: Figma-based landing page with working sign-in and guest-library links.
- `/library`: public major/year/semester/subject filtering, title/subject keyword search and published metadata.
- `/auth/sign-up`, `/auth/login`, `/complete-profile`, `/account`: real Auth and atomic profile activation.
- `/documents/[id]`: details, member PDF reader and original download.
- `/admin`: trusted eligible curator upload/publish, metadata editing and unpublish-first removal with cleanup retry.
- `/api/documents/[id]/original`: authenticated, no-store original bytes; Office preview requests rejected.

Only PDF originals have a reader. DOCX/XLSX are download only. No conversion,
preview copies, signed URLs, public protected files, SMTP or verified-enrollment claim.
The controlled demo must have email confirmation disabled by its operator;
registration fails closed before sending an email if that setup is missing.

## Verification and operator handoff

```powershell
npm.cmd test
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run build
```

Read [the execution index](docs/index.md), [Pass 1 record](docs/passes/pass-1.md),
[manual checks](docs/passes/pass-1-manual.md) and [Supabase history](supabase/MANUAL.md).
Do not reset, replay historical migrations, reseed blindly or deploy without authorization.

The approved live smoke uses fictional fixtures and real user-scoped clients.
Run `scripts/pass1-smoke.mjs` only within the explicit PO-approved remote scope.
Existing demo credentials and fixture state are in ignored `.env.demo.local` and
`.env.pass1-fixtures.local`. Do not print, share or commit those files.
An interrupted run resumes those same fixtures with `--authorized --resume`.

Manual native PDF desktop/mobile rendering, Office opening, curator UI upload,
and logout/private-reader clearing are separate acceptance checks. Browserless
API success does not prove these UI checks. No browser automation is used.

Pass 2 added search/edit/remove and expanded the real catalog to 24 CC0 originals.
See [Pass 2 evidence](docs/passes/pass-2.md), the canonical [spec](docs/project-spec.md)
and [implementation plan](docs/implementation-plan.md). Integrated manual acceptance
and deployment remain outstanding; no deployment has been performed.

Pass 3 automated verification is recorded in [the Pass 3 ledger](docs/passes/pass-3.md).
Use [the demo runbook](docs/demo-runbook.md) for remaining manual checks and the
deployment handoff. Cosmetic UI corrections are deferred by the PO.

The shared Figma prototype supplies the visual reference. The research remains
authoritative: [UI mapping and deferred prototype elements](docs/passes/ui-alignment.md).

Private saved documents and shared Back controls were added under PO approval.
See [feature evidence](docs/plans/2026-12-10-saved-documents-and-back.md) and the
updated manual runbook. Saved references do not grant access to original files.
