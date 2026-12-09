# Fictional original materials

Team-created CC0 1.0 teaching samples for the dedicated NoteShare demo. No real
student data or official curriculum. Original bytes only, outside `public/`.

- `originals/programming-basics.pdf`: one readable page, PDF preview candidate.
- `originals/programming-practice.docx`: native Word paragraphs, download only.
- `originals/multiplication-practice.xlsx`: native cells and a multiplication formula, download only.

`manifest.json` records MIME, exact byte size, SHA-256, fictional offering and title.
Do not insert published document records before an authenticated curator uploads
the corresponding bytes successfully. Use a generated UUID plus extension as
the object name. Do not upload using a service-role key.

Local PDF text extraction and DOCX/package reopening are structural checks.
Local raster inspection is separate from the required authenticated browser PDF
viewer check. Office originals still require manual opening in Word/Excel.
No preview derivative belongs in Storage, the document schema or the app.

The three originals are the shared foundation sample set. Pass 2 adds 21 distinct
one-page PDFs under `pass2-originals/`, with `pass2-manifest.json` recording each
title, description, MIME, size, SHA-256, CC0 license and one of the two seeded
offerings. All 21 were parsed, rasterized and reviewed locally, then published
through the PO-authorized real curator flow: 24 retained materials in total.
`scripts/create-pass2-fixtures.py` reproduces the originals locally.
`scripts/pass2-seed.mjs --dry-run` validates the manifest without remote writes;
its authorized mode resumes the same retained records using ignored fixture state.
No previews/derivatives are stored. A curator upload/edit/remove through UI remains
a separate manual acceptance check.
