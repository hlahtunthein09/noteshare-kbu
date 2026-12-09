"""Create tiny team-authored demo originals, never public web assets.

Requires reportlab, python-docx, pypdf. Run with the bundled artifact runtime.
Visual review is separate from structural checks; no Office preview is generated.
"""
from pathlib import Path
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "fixtures" / "originals"
OUT.mkdir(parents=True, exist_ok=True)

pdf = OUT / "programming-basics.pdf"
c = canvas.Canvas(str(pdf), pagesize=letter, invariant=1)
c.setTitle("Programming basics - fictional NoteShare demo")
c.setAuthor("NoteShare demo team")
c.setFont("Helvetica-Bold", 18)
c.drawString(72, 720, "Programming basics")
c.setFont("Helvetica", 11)
lines = [
    "Fictional teaching material created for the NoteShare KBU demo.",
    "This is not an official KBU course document.",
    "", "A variable stores a value that a program can use later.",
    "Example: total = price * quantity", "", "Practice",
    "1. Set price to 12 and quantity to 3.",
    "2. Calculate total. The expected result is 36.",
    "3. Change quantity to 4. The expected result is 48.",
    "", "Reuse permission: CC0 1.0. Created entirely by the demo team.",
]
for index, text in enumerate(lines):
    c.drawString(72, 682 - index * 21, text)
c.showPage()
c.save()
reader = PdfReader(pdf)
assert len(reader.pages) == 1 and "expected result is 36" in reader.pages[0].extract_text()

doc = Document()
section = doc.sections[0]
section.page_width, section.page_height = Inches(8.5), Inches(11)
section.top_margin = section.bottom_margin = section.left_margin = section.right_margin = Inches(1)
for name, size in [("Normal", 12), ("Title", 18), ("Heading 1", 15)]:
    style = doc.styles[name]
    style.font.name = "Times New Roman"
    style.font.size = Pt(size)
    style.font.color.rgb = RGBColor(0, 0, 0)
    style.paragraph_format.space_after = Pt(6)
    style.paragraph_format.line_spacing = 1.1
doc.core_properties.title = "Programming practice - fictional demo"
doc.core_properties.author = "NoteShare demo team"
doc.add_heading("Programming practice", 0)
doc.add_paragraph("Fictional teaching material created for NoteShare. Not an official KBU course document.")
doc.add_heading("Exercise", 1)
doc.add_paragraph("Write a program that multiplies a unit price by a quantity. Use price 12 and quantity 3. The expected total is 36.")
doc.add_heading("Reflection", 1)
doc.add_paragraph("What happens when quantity is zero? Explain the result in one sentence.")
doc.add_paragraph("Reuse permission: CC0 1.0. Created entirely by the demo team.")
docx = OUT / "programming-practice.docx"
doc.save(docx)
assert "Programming practice" == Document(docx).paragraphs[0].text
print("PDF: one readable page; DOCX: native paragraphs re-opened. Office visual check remains manual.")
