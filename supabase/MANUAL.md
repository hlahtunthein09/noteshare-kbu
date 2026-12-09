# Manual Supabase handoff

Target: **KBU-NoteSharing**, project reference `pcdazbrywtbcllpntozk`.
PO subsequently saved a working CLI login and authorized read-only retries.
Agent inventory now succeeds. PO's migration history records 000100 and 000200
as applied; the latter removed the app tables. The agent has applied nothing.
**Update:** PO subsequently approved recovery/seed/rollback checks. The agent
applied 000300, ran the seed and SQL smoke successfully, and verified the result.
All three versions are recorded. Do not rerun historical migrations or reseed.
Final state: 1 major, 2 subjects, 2 offerings, seven RLS-enabled tables, private
bucket, and zero Auth accounts/profiles/identities/admin grants/documents/objects.
The procedures below are retained as reference, not outstanding instructions.
Do not use Campusloop or assume that the main branch label `production` means
this is a safe empty demo database. Verify project purpose and data first.

## 1. Inspect before changing anything

Open this project's SQL Editor and run `preflight.sql` as a read-only inventory.
It returns schema/policies/bucket settings and counts, never identity values.
Inspect migration history separately if that schema exists:

```sql
select version, name from supabase_migrations.schema_migrations order by version;
```

If the table is absent, record that; do not create or repair migration history
blindly. Check Auth settings in the dashboard separately. This inventory does
not prove Auth configuration, storage access or application behavior.

## 2. Apply the reviewed foundation through your migration workflow

Current pending migration: `migrations/20261210000300_restore_foundation.sql`.
Do not rerun or edit 000100/000200: both are already recorded remotely.
The forward migration recreates the missing NoteShare tables/RLS/public catalog,
refreshes the NoteShare functions/policies, and preserves the existing private
bucket. It aborts if application relations, users, stored objects, bucket contract
or expected drop-migration history differ from the inspected empty state.
It does not reset/delete tables, create users, change Auth settings or deploy.

Use your manual migration workflow so version **20261210000300** is recorded
exactly once. Pasting only the SQL into SQL Editor does not itself establish
the CLI migration ledger. If you use SQL Editor, reconcile migration history
deliberately before any subsequent migration push; do not blindly mark an
unexecuted migration applied. Share successful execution output without keys.

After the migration, run `seed.sql` once for the fictional major and offerings.
No users, curator grants, files or published document records are seeded.
Inspect any seed ID/code collisions before execution; don't delete unrelated rows.

## 3. Verify the security boundary

`tests/foundation.sql` is a rollback-only SQL smoke for a dedicated demo database.
It creates three fictional identities inside its transaction, sets SQL actor
claims, and checks activation, duplicate rejection, immutability, own-ID privacy
and trusted role provisioning. Its `ROLLBACK` removes every test-created row.
If a statement fails, explicitly roll back the aborted transaction.
These checks are **NOT RUN** by the agent and do not test real Auth/Storage HTTP.

Before real signup tests, the PO/operator must confirm the controlled demo Auth
settings. Email confirmation/SMTP/recovery are deferred by PO; do not request
real student data or send emails. Provision a curator only as an operator after
its fictional member profile has activated. No self-selected admin role exists.

The remaining real session tests need separately authorized fictional accounts:

| Actor | Expected direct API behavior |
|---|---|
| Guest | Published metadata readable; IDs, originals and storage bytes denied |
| Incomplete authenticated | Own profile only; originals and mutations denied |
| Eligible member | Published PDF/DOCX/XLSX readable; unpublished bytes and writes denied |
| Eligible curator | Upload/publish/edit/remove allowed; other private IDs still denied |

Use user-scoped sessions, never the secret/service key, for acceptance checks.
Test a known object path, role spoof, simultaneous duplicate IDs, absent object,
publication without upload, and unpublish-before-delete. Storage checks must
use the actual Storage API; inserting `storage.objects` SQL rows is not upload.

## 4. Manual viewer/download path (after Pass 1)

Upload each `../fixtures/originals/` file as the eligible curator through the app,
using the seeded offering from `../fixtures/manifest.json`. A published record
must point to the uploaded original, with its actual MIME and byte length.
Sign in as a member, open the original PDF bytes in the in-app viewer on desktop
and a real mobile device. DOCX/XLSX offer download only. Compare downloaded
SHA-256 and byte size against the manifest, and open Office originals manually.
Sign out, clear the private reader, then make a fresh unauthenticated byte request.
Also test missing/malformed PDF errors and authorized original download fallback.

No browser automation, public buckets, preview derivatives or signed URLs.
Local file structure/raster checks do not satisfy these manual viewer checks.

## Current Pass 1 evidence (supersedes earlier NOT RUN/empty counts)

The PO-authorized live fixture/test run completed on 2026-12-10. Current retained
state: four fictional Auth accounts, two activated profiles/identities, one
operator-granted curator, three published originals in the private bucket.
Do not rerun the foundation recovery or seed to reproduce these tests.
Use `node scripts/pass1-smoke.mjs --authorized --resume` only within the already
approved fixture scope. Credentials/state stay in ignored local environment files.
See `../docs/passes/pass-1.md` for live test evidence, Storage CDN limitation and
the outstanding manual desktop/mobile/UI checks. Edit/remove acceptance is later
scope; the role matrix above does not mean those UI operations were tested.

## Current Pass 2 retained state

The explicitly authorized Pass 2 scripts completed: 24 published originals and
24 private objects; four fictional Auth accounts, two active profiles/identities
and one curator. The real duplicate-ID race restored both incomplete accounts;
both disposable document tests were cleaned up. No new migration was required.
Metadata edit, unpublish-first removal and retry passed through real user-scoped
APIs; manual curator UI/device acceptance is still NOT_RUN. See
`../docs/passes/pass-2.md`; earlier Pass 1 counts above are historical.
