# Simple PDF helper functions (needs: python -m pip install reportlab)
import textwrap
from datetime import date

from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas

# STEP 1: change your name and file name here
STUDENT_NAME = "Anas Mehmood"
FILE_NAME = "Anas_Mehmood_PythonBasics.pdf"
TITLE = "Python Basics: Operators, Conditions, Loops and Functions"

WIDTH, HEIGHT = A4
LEFT = 50

pdf = None
y = 0
page = 0


def start_pdf(file_name=FILE_NAME, title=TITLE):
    """Create a new PDF and draw the first header."""
    global pdf, page, TITLE
    TITLE = title
    pdf = canvas.Canvas(file_name, pagesize=A4)
    page = 0
    new_page()


def new_page():
    """Start a page with header, date and page number."""
    global y, page
    if page > 0:
        pdf.showPage()
    page += 1
    pdf.setFillColorRGB(0, 0, 0)
    pdf.setFont("Helvetica-Bold", 11)
    pdf.drawString(LEFT, HEIGHT - 35, TITLE)
    pdf.setFont("Helvetica", 9)
    pdf.drawString(LEFT, HEIGHT - 49, f"Name: {STUDENT_NAME}    Date: {date.today():%d.%m.%Y}")
    pdf.line(LEFT, HEIGHT - 56, WIDTH - LEFT, HEIGHT - 56)
    pdf.drawCentredString(WIDTH / 2, 28, f"Page {page}")
    y = HEIGHT - 76


def check_space(needed):
    """Go to a new page if there is not enough room."""
    if y - needed < 45:
        new_page()


def write_heading(text):
    """Write a task title."""
    global y
    check_space(60)
    y -= 8
    pdf.setFillColorRGB(0.05, 0.25, 0.55)
    pdf.setFont("Helvetica-Bold", 13)
    pdf.drawString(LEFT, y, text)
    y -= 20


def write_line(text, bold=False):
    """Write normal text (long lines wrap automatically)."""
    global y
    for line in textwrap.wrap(str(text), 92) or [""]:
        check_space(15)
        pdf.setFillColorRGB(0, 0, 0)
        pdf.setFont("Helvetica-Bold" if bold else "Helvetica", 10)
        pdf.drawString(LEFT, y, line)
        y -= 14


def write_result(label, value):
    """Write a label and the answer in green."""
    global y
    for line in str(value).split("\n"):
        for part in textwrap.wrap(f"{label} {line}", 82, drop_whitespace=False) or [""]:
            check_space(14)
            pdf.setFillColorRGB(0, 0.45, 0.15)
            pdf.setFont("Courier-Bold", 10)
            pdf.drawString(LEFT, y, part)
            y -= 13
        label = " " * len(label)


def write_code(code_text):
    """Write code in a grey box."""
    global y
    for line in code_text.rstrip().split("\n"):
        for part in textwrap.wrap(line, 88, drop_whitespace=False) or [""]:
            check_space(12)
            pdf.setFillColorRGB(0.93, 0.93, 0.93)
            pdf.rect(LEFT - 4, y - 3, WIDTH - 2 * LEFT + 8, 12, fill=1, stroke=0)
            pdf.setFillColorRGB(0, 0, 0)
            pdf.setFont("Courier", 8.5)
            pdf.drawString(LEFT, y, part)
            y -= 12
    y -= 6


def space(size=20):
    """Add empty space."""
    global y
    y -= size


def save_pdf():
    """Save the PDF file."""
    pdf.save()
    print("PDF saved")
