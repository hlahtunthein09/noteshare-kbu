# Pass 1 manual check path

Use the four authorized fictional fixtures only. Their credentials are in
`.env.demo.local` (ignored by Git); fixture IDs are in `.env.pass1-fixtures.local`.
Never copy passwords, tokens or Student IDs into screenshots, logs or the index.

Run `npm.cmd run dev` from the application directory for local development,
or `npm.cmd run build` followed by `npm.cmd run start` for the production build.
The agent's local verification server uses `http://127.0.0.1:3100`.

| Check | Manual steps | Actual result |
|---|---|---|
| Figma adaptation | Open `/`, login/sign-up, library, a selected major, account and curator screen. Compare orange/peach artwork, spacing, focus and controls at desktop and mobile widths. Confirm only real sample data and no verified-student/saved-file statistics. | NOT_RUN visually; static/HTTP checks recorded in ui-alignment.md |
| Guest browse | Signed out, open `/library`; filter major/year/semester/subject; open document details. File access should ask for sign-in. | NOT_RUN manually; browserless checks recorded separately |
| Member PDF | Sign in with the MEMBER fixture; open Programming basics. Confirm a readable page is inside the app, not merely a successful download. | NOT_RUN desktop/mobile |
| Office originals | Open the DOCX and XLSX document details. Verify there is no preview button/reader. Download and open in Word/Excel; spreadsheet total should be 36. | NOT_RUN in Office applications |
| Mobile PDF | Use a real mobile browser on an authorized reachable dev/hosted URL. Confirm readable in-app PDF and usable controls at portrait width. Download-only fallback alone is not a preview pass. | NOT_RUN |
| Curator UI | Sign in with CURATOR; open `/admin`; upload a permitted original with a distinct title to the seeded offering. Confirm it appears publicly, then read/download as MEMBER. | NOT_RUN through UI; shared upload implementation tested separately |
| Incomplete account | Sign in with INCOMPLETE; complete-profile page appears; known direct original URL stays denied. | NOT_RUN manually; browserless checks recorded separately |
| Logout/private UI | With PDF reader open, click Sign out. Reader should clear and navigation should show signed-out state. Back/forward and another open tab must not restore the old reader. A fresh original request must be denied. | NOT_RUN in browser |
| Errors | Try missing document, nonexistent original, invalid profile/ID; verify actionable failure without raw credentials/SQL details. | NOT_RUN manually; relevant API checks recorded separately |

Record device/browser, timestamp, result and code revision in the main index.
No browser automation is allowed. Native-viewer/mobile failure is evidence to
consider a lightweight PDF.js fallback; do not claim it works before testing.

The fictional demo Auth configuration has confirmation/recovery deferred.
Neither a format-valid Student ID nor automatic confirmation proves enrollment
or ownership of an email address. No SMTP/email delivery is being tested.

## Pass 2 additions — manual results NOT_RUN

- Check the new page gutters/banner spacing on desktop and at a narrow mobile
  width. Major/subject/search fields should span the mobile form; year/semester
  should fit alongside each other. Confirm no horizontal overflow.
- Search for `programming`, then `DATA ORGANIZATION`; change study year/semester
  and verify results stay scoped. Clear search should keep the hierarchy. An
  unmatched keyword or literal `*` should show a useful empty state.
- As CURATOR upload your own distinct permitted test original through the UI.
  Open its row in Manage materials, edit its title/description/subject and check
  the public result. Confirm its original bytes are unchanged. Remove only that
  newly uploaded test document using its confirmation checkbox; fresh member
  requests should fail. A cleanup-pending row must offer Retry removal.
- Check reader errors show an authorized original-download fallback. Real native
  PDF rendering/mobile compatibility still requires the earlier device checks.

Do not remove retained sample originals just to perform this manual path. Pass 2
script results and its code fingerprint are in `pass-2.md`; they do not replace
these UI/device checks.
