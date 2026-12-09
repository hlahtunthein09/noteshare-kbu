"""Generate 21 team-authored CC0 originals for the approved NoteShare sample scope.
Local only. Upload/publish uses the separate bounded curator script.
"""
import hashlib, json, textwrap
from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'fixtures' / 'pass2-originals'
OUT.mkdir(parents=True, exist_ok=True)
TOPICS = [
('Variables and assignment', 'A variable gives a name to a value. Assignment updates the value associated with that name.', 'price = 12; quantity = 3; total = price * quantity', 'What is total after quantity changes to 4 and total is recalculated?', 'The recalculated total is 48.'),
('Numbers and arithmetic', 'Arithmetic expressions combine numeric values. Parentheses make the order of calculation explicit.', 'subtotal = (8 + 4) * 3', 'Evaluate subtotal, then evaluate 8 + 4 * 3.', 'The first expression is 36; the second is 20.'),
('Strings and text', 'A string represents text. Joining two strings creates a new text value.', 'greeting = "Hello, " + "learner"', 'What text does greeting contain?', 'The text is Hello, learner.'),
('Booleans and comparisons', 'A comparison produces a Boolean value: true or false. A condition uses that value to choose behavior.', 'allowed = age >= 18', 'If age is 20, what is allowed?', 'The comparison is true.'),
('Conditional branches', 'An if/else statement selects a branch according to a condition. Only the selected branch runs.', 'if score >= 50: result = "pass"; else: result = "retry"', 'Which result is selected for scores 49 and 50?', '49 selects retry; 50 selects pass.'),
('Loops and repetition', 'A loop repeats a block. Check the starting value, stopping condition and update to avoid unintended repetition.', 'for number in [1, 2, 3]: print(number)', 'How many numbers are printed, and in what order?', 'Three numbers are printed: 1, 2, then 3.'),
('Lists and positions', 'A list holds an ordered sequence. In a zero-based index system, the first position has index 0.', 'colors = ["red", "blue", "green"]; selected = colors[1]', 'What is selected?', 'The selected value is blue.'),
('Functions and return values', 'A function groups a calculation so it can be reused. A return value passes the result back to the caller.', 'function double(value): return value * 2', 'What does double(7) return?', 'It returns 14.'),
('Input and validation', 'Treat input as untrusted data. Check format and bounds before using it in a calculation.', 'A quantity must be an integer from 1 to 10.', 'Should 0, 3 and 11 be accepted?', 'Only 3 is within the required bounds.'),
('Small test cases', 'A test compares an actual result with an expected result. Boundary cases check the edges of a rule.', 'A score is valid when 0 <= score <= 100.', 'Choose tests for both boundaries and two invalid neighbors.', 'Use 0 and 100 as valid; -1 and 101 as invalid.'),
('Reading error messages', 'An error message points to a failed operation. Reproduce the smallest failing input before changing the program.', 'A program divides 12 by a user-provided quantity.', 'Which input needs a zero check before division?', 'Quantity 0 must be handled before dividing.'),
('Tables and records', 'A table organizes records into rows with named columns. Each row describes one item in the chosen model.', 'A books table has book_id, title and price columns.', 'How many rows represent three distinct books?', 'Three rows, one for each book.'),
('Primary keys', 'A primary key uniquely identifies a row. It is unique and non-null so another operation can refer to that row.', 'Book IDs are B01, B02 and B03.', 'May another row use B02 as its primary key?', 'No. A primary-key value must be unique.'),
('Choosing data types', 'Choose a type that matches the meaning of the value. Identifiers can be strings even when they contain digits.', 'A product code is "0012"; its quantity is 4.', 'Which value needs to preserve leading zeros?', 'The product code should preserve its string value "0012".'),
('Relationships and foreign keys', 'A foreign key refers to an allowed row in another table, helping keep related records consistent.', 'Each order has a customer_id that references a customers table.', 'What should happen when a new order references a missing customer?', 'The reference should be rejected unless the model explicitly permits it.'),
('Avoiding repeated data', 'Keeping one authoritative record for a shared fact reduces inconsistent copies. Related rows refer to it by key.', 'Several orders belong to the same customer.', 'Where should the customer name be stored once?', 'In the customer record, referenced by each order.'),
('Sorting results', 'Sorting puts results into an explicit order. A second unique sort key makes tied values deterministic.', 'Sort books by title, then by book_id.', 'Why add book_id when titles can match?', 'It gives rows with the same title a stable order.'),
('Filtering records', 'A filter selects rows that meet a condition. Combining conditions narrows or broadens the selection.', 'Choose books where price < 20 AND category = "practice".', 'Does a practice book priced at 25 match?', 'No. Both conditions must be true.'),
('Grouping and totals', 'An aggregate summarizes rows, such as a count or sum. Grouping produces one summary for each selected category.', 'There are two practice books and three reference books.', 'What are the grouped counts and the total count?', 'Practice: 2; reference: 3; total: 5.'),
('Indexes and lookups', 'An index can help locate matching rows. Indexes also take space and add work when indexed values change.', 'A catalog often looks up a book by its unique ID.', 'Why might the ID be a useful indexed lookup?', 'The lookup has a specific, frequently used matching value.'),
('Transactions and consistency', 'A transaction groups changes so they can succeed together or roll back together. Constraints still enforce valid data.', 'Create a profile and its unique student identifier together.', 'If the identifier is already taken, should only the profile remain?', 'No. Roll back the grouped activation so no partial profile remains.'),
]
manifest=[]
for index, (title, concept, example, task, answer) in enumerate(TOPICS):
    slug=title.lower().replace(' ', '-')
    filename=f'{slug}.pdf'
    pdf=OUT/filename
    c=canvas.Canvas(str(pdf),pagesize=letter,invariant=1)
    c.setTitle(title+' - fictional NoteShare demo'); c.setAuthor('NoteShare demo team')
    c.setFillColorRGB(1,.58,.30); c.rect(0,770,612,22,fill=1,stroke=0)
    c.setFillColorRGB(.04,.04,.07); c.setFont('Helvetica-Bold',20); c.drawString(72,724,title)
    c.setFont('Helvetica',10); c.setFillColorRGB(.32,.35,.40)
    c.drawString(72,698,'Fictional teaching material. Not an official KBU course document.')
    y=652
    for heading, body in [('Concept',concept),('Example',example),('Practice',task),('Check your answer',answer)]:
        c.setFillColorRGB(.36,.15,0); c.setFont('Helvetica-Bold',12); c.drawString(72,y,heading); y-=24
        c.setFillColorRGB(.04,.04,.07); c.setFont('Helvetica',11)
        for line in textwrap.wrap(body,width=76): c.drawString(72,y,line); y-=17
        y-=24
    assert y>100
    c.setStrokeColorRGB(.85,.86,.88); c.line(72,87,540,87)
    c.setFont('Helvetica',9); c.setFillColorRGB(.32,.35,.40)
    subject='Programming Fundamentals (demo)' if index<11 else 'Data Organization (demo)'
    c.drawString(72,66,subject+' | CC0 1.0 | Team-authored NoteShare demo')
    c.showPage(); c.save()
    reader=PdfReader(pdf); assert len(reader.pages)==1
    extracted=reader.pages[0].extract_text(); assert title in extracted and 'Check your answer' in extracted
    data=pdf.read_bytes()
    manifest.append({'filename':filename,'title':title+' (fictional demo)','description':concept,'mimeType':'application/pdf','sizeBytes':len(data),'sha256':hashlib.sha256(data).hexdigest(),'offeringId':f'30000000-0000-4000-8000-00000000000{1 if index<11 else 2}','license':'CC0-1.0','preview':True})
(ROOT/'fixtures'/'pass2-manifest.json').write_text(json.dumps(manifest,indent=2)+'\n',encoding='utf-8')
print(f'Created {len(manifest)} one-page original PDFs; all reopened and text checked. No upload performed.')
