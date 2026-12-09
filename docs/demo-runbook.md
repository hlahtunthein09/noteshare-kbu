# NoteShare demo runbook and deployment handoff

Use the controlled NoteShare demo only: `KBU-NoteSharing` /
`pcdazbrywtbcllpntozk`. This is a student-led demonstration with fictional
curriculum and CC0 materials, not an official university service. No enrollment
or email-ownership verification is claimed. Cosmetic UI corrections are deferred
by the PO; functional manual checks below still need actual results.

## Local preparation

Current production review URL: `http://127.0.0.1:3100` when the agent's server is
running. Existing MEMBER, CURATOR, INCOMPLETE and OTHER credentials are in ignored
`.env.demo.local`. Do not copy that file into docs, screenshots or Git. Retained
catalog: seven Figma program destinations; 24 originals (22 PDF, 1 DOCX, 1 XLSX)
and 2 demo subjects under Digital Technology Innovation. Other six programs are empty.

To run a fresh local production instance from the application directory:

```powershell
npm.cmd ci
npm.cmd run build
npm.cmd run start -- --hostname 127.0.0.1 --port 3100
```

Do not start a second process on an occupied port. Build/test results and the
exact source fingerprint are in `passes/pass-3.md`. The loopback URL is local to
this computer; real mobile testing needs an authorized reachable dev/preview URL.

## Demo sequence and manual functional acceptance

Record device/browser, timestamp, source fingerprint and PASS/FAIL in the index.
These steps are instructions, not evidence that the agent performed them.

1. **Guest:** open `/`, choose Browse as guest. Select the actual fictional
   Digital Technology Innovation program, Year 1, Semester 1 and Programming Fundamentals. Search
   `programming`; verify actual results. Search an unmatched phrase and clear the
   search; the selected hierarchy should remain. Confirm no private file opens
   before sign-in.
   Check all seven Home icons and their destinations, including honest empty
   states. Enter Home from the landing page without refreshing: header and padding
   must already be normal. Repeat after actual member sign-in without refreshing;
   verify the student icon, My account and Log out controls. Then compare a reload
   on desktop and mobile. Client transition/visual acceptance is still NOT_RUN.
2. **Member:** sign in with MEMBER. Open Programming basics, verify a readable
   page appears inside the PDF reader. Download its original. Download Programming
   practice DOCX and Multiplication practice XLSX; open them in Word/Excel and
   verify the spreadsheet's expected total is 36. Neither Office file should offer
   an active preview action.
3. **Cross-subject access:** select Year 2, Semester 2, Data Organization. Search
   `keys` and open an actual PDF. Access must depend on the completed member
   profile, not on a member's selected major/year.
4. **Incomplete profile:** sign in with INCOMPLETE. Confirm profile completion is
   required and a fresh known original request is denied. Do not activate these
   retained negative-test accounts just to run the demo. A fresh registration
   demonstration requires an explicitly authorized extra fictional account/ID;
   the existing accounts avoid additional setup. Real registration was separately
   verified in Pass 1; later suites resume those accounts.
5. **Curator:** sign in with CURATOR, open `/admin`, upload a permitted local
   original with a distinct live-demo title to an existing offering. Confirm it
   appears publicly, then find/read/download it as MEMBER. This actual UI upload
   is still a required manual gate; seeded/API uploads do not substitute for it.
6. **Edit/remove:** edit only that new live-demo document's title, description or
   subject. Verify the public result and unchanged original. Confirm its removal
   checkbox and remove it. Fresh member metadata/original requests should fail.
   A cleanup-pending item must stay unpublished and offer Retry removal. Do not
   remove the 24 retained originals to demonstrate this sequence.
7. **Role/privacy:** MEMBER must not see curator controls; direct `/admin` should
   deny access. INCOMPLETE and guest must not retrieve bytes. IDs remain private
   to their owner. Automated direct API/RLS checks are recorded separately.
8. **Logout:** with the member PDF open, click Sign out. Verify the reader clears,
   navigation changes, back/forward does not restore it and a second tab clears.
   Make a fresh unauthenticated original request and confirm denial. Previously
   obtained bytes/downloads cannot be recalled; the recorded Storage CDN replay
   limitation must not be presented as token/byte revocation.
9. **Mobile:** repeat readable in-app PDF, navigation, download and logout checks
   on a real mobile browser. A download fallback alone is not a PDF preview pass.
   Record a native-viewer failure before choosing a PDF.js fallback.

## Saved documents and Back — manual acceptance

As guest, press Save on a document row: a sign-up/sign-in prompt must appear and
nothing is saved. As MEMBER, Save a document and open My account → Saved documents.
Reload/sign out and sign in again; it must remain. Press Saved to unsave, then
check it disappears from the profile/list. Another account must not see that
preference. Save on document details works too after returning from a guest prompt.

Press Back through Home → major → document → account and on auth/error pages.
Check a fresh-tab direct entry has a useful fallback and landing has no Back
control. Test retained-page state, pending/error messages and mobile wrapping
manually. Use existing accounts/materials; undo any manual test bookmark afterward.
These interaction/history checks remain NOT_RUN by the agent.

## Deployment handoff — not executed

The implementation plan separates deployment from the Pass 3 checkpoint.
No Vercel CLI or local `.vercel/project.json` link was detected during Pass 3.
No hosting account/project or preview URL has been verified. No deployment,
remote Auth setting change, commit or push is authorized/performed in this pass.

When the PO authorizes a concrete Vercel target and deployment action:

- Use this existing application and npm lockfile; identify the repository/root
  directory and exact revision/working-tree artifact. Complete required manual
  functional checks and record any accepted residual issues first.
- Configure `NEXT_PUBLIC_SUPABASE_URL` for the dedicated NoteShare project and
  `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. The application does not require a
  secret/service-role key; do not copy local credential or test-state files.
- Review any required Auth Site URL/redirect changes against the exact approved
  hosted origin. Controlled-demo email configuration must remain limited to this
  dedicated project; no new Auth setting change has been made here.
- Deploy only after the target/action approval, then repeat guest/public search,
  member PDF/original retrieval, incomplete/guest denial and curator controls at
  that hosted URL. Repeat the real mobile/native PDF/manual logout checks there.
- Keep private originals in the existing private bucket. Do not create public
  files, conversion/preview derivatives, signed URLs or extra fixture accounts to
  make a hosted smoke appear successful.

Current readiness is PARTIAL while functional UI/device/hosted checks remain
NOT_RUN; cosmetic deferral does not convert those checks into PASS.
