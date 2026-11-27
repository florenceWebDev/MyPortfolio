"""Build the unified application CV from one shared content source.

Run with the bundled Python runtime (reportlab, python-docx, pypdf).
"""
from pathlib import Path
from shutil import copyfile
from xml.sax.saxutils import escape
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.opc.constants import RELATIONSHIP_TYPE as RT
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parents[1]
PDF = ROOT / 'output/pdf/Florence_Gutierrez_CV.pdf'
DOCX = ROOT / 'output/doc/Florence_Gutierrez_CV.docx'
PDF.parent.mkdir(parents=True, exist_ok=True)
DOCX.parent.mkdir(parents=True, exist_ok=True)
BLUE = '2563EB'
INK = '0F172A'
SLATE = '334155'
LINKS = [
    ('Portfolio', 'https://florencewebdev.github.io/MyPortfolio/'),
    ('GitHub', 'https://github.com/florenceWebDev'),
    ('LinkedIn', 'https://www.linkedin.com/in/florence-gutierrez-5a3b60260/'),
]
SUMMARY = ('Full stack developer with 3+ years of professional experience building PHP and Laravel applications, '
           'WordPress websites, and internal business systems. Designed and developed Yvander’s Nature Hills, '
           'a Next.js application with a Supabase database and guest booking and staff administration interfaces. '
           'Experience includes business workflows, APIs, and AI agents and automation, with supporting skills in SEO and analytics.')
SKILLS = [
    ('Frontend', 'Next.js, React, JavaScript, HTML, CSS, Tailwind CSS, Bootstrap, responsive UI'),
    ('Backend and data', 'PHP, Laravel, Supabase, MySQL, PostgreSQL, REST APIs, webhooks'),
    ('WordPress', 'Elementor Pro, WooCommerce, theme and plugin customization'),
    ('AI and automation', 'Claude, Codex, AI agents, AI-assisted workflows, Make.com, n8n, Zapier, HighLevel'),
    ('SEO', 'Technical SEO, on-page optimization, keyword research, SEO audits, local SEO'),
    ('SEO tools', 'Google Analytics 4, Google Search Console, Google Tag Manager\nYoast SEO, Rank Math, Ahrefs, Semrush'),
    ('Delivery', 'Git, GitHub, Netlify, Linux, cPanel, Figma, production troubleshooting'),
]
EXPERIENCE = [
    ('Full Stack Developer', 'Golden Pencil', 'Nov 2024 - Present', 'Quezon City / Remote', [
        'Built a PHP/MySQL budget request system covering submissions, departmental approvals, expense tracking, reporting, and role-based access.',
        'Developed inventory and asset workflows for stock monitoring, checkout, endorsements, approvals, and user permissions.',
        'Created a queueing system with kiosk registration, ticket generation, service selection, real-time serving displays, and multi-counter workflows.',
        'Maintain PHP and WordPress applications, integrate third-party APIs, resolve production issues, and provide technical support for online and onsite events.',
    ]),
    ('Full Stack Web Developer', 'Inext Software', 'Apr 2024 - Sep 2024', 'Muntinlupa / Remote', [
        'Developed and maintained Laravel applications and database integrations for business and client requirements.',
        'Updated legacy Laravel systems, resolved defects, and improved code organization and maintainability.',
        'Redesigned web interfaces and implemented WordPress theme, plugin, page layout, and backend changes.',
    ]),
    ('Junior Programmer', 'Prestige Interactive', 'Aug 2023 - Apr 2024', 'Ortigas', [
        'Maintained business and location records using SQL, CRM tools, and HeidiSQL.',
        'Updated directory content and advertising layouts; supported map plotting and Laravel-based directory deployments.',
    ]),
]
EDUCATION = [
    ('Full Stack Web Development Bootcamp', 'KodeGo', '2022 - 2023'),
    ('BS Mechatronics Engineering', 'Batangas State University', '2014 - 2019'),
]

# Embed a widely available TrueType font so PDF text remains selectable.
fonts = Path('C:/Windows/Fonts')
pdfmetrics.registerFont(TTFont('CV', str(fonts / 'arial.ttf')))
pdfmetrics.registerFont(TTFont('CVBold', str(fonts / 'arialbd.ttf')))
pdfmetrics.registerFontFamily('CV', normal='CV', bold='CVBold')
styles = {
    'name': ParagraphStyle('name', fontName='CVBold', fontSize=25, leading=29, textColor=HexColor('#'+INK), spaceAfter=4),
    'role': ParagraphStyle('role', fontName='CVBold', fontSize=11, leading=14, textColor=HexColor('#'+BLUE), spaceAfter=7),
    'contact': ParagraphStyle('contact', fontName='CV', fontSize=9, leading=12.5, textColor=HexColor('#'+SLATE), spaceAfter=3),
    'section': ParagraphStyle('section', fontName='CVBold', fontSize=10, leading=13, textColor=HexColor('#'+BLUE), spaceBefore=12, spaceAfter=6, keepWithNext=True),
    'body': ParagraphStyle('body', fontName='CV', fontSize=9.4, leading=13, textColor=HexColor('#'+INK), spaceAfter=4),
    'job': ParagraphStyle('job', fontName='CVBold', fontSize=10, leading=13.5, textColor=HexColor('#'+INK), spaceBefore=6, spaceAfter=2, keepWithNext=True),
    'meta': ParagraphStyle('meta', fontName='CV', fontSize=8.8, leading=12, textColor=HexColor('#'+SLATE), spaceAfter=4, keepWithNext=True),
    'bullet': ParagraphStyle('bullet', fontName='CV', fontSize=9.4, leading=13, textColor=HexColor('#'+INK), leftIndent=10, firstLineIndent=-8, spaceAfter=3),
}
story = []
def para(text, style='body'):
    story.append(Paragraph(text, styles[style]))
para('Florence Gutierrez', 'name')
para('FULL STACK DEVELOPER', 'role')
para('Philippines - Remote | +63 976 150 5276 | <link href="mailto:florencegutierrezmain@gmail.com">florencegutierrezmain@gmail.com</link>', 'contact')
para(' | '.join('<link href="'+url+'" color="#2563EB">'+label+'</link>' for label, url in LINKS), 'contact')
para('PROFESSIONAL SUMMARY', 'section')
para(escape(SUMMARY))
para('TECHNICAL SKILLS', 'section')
for label, value in SKILLS:
    para('<b>'+label+':</b> '+escape(value).replace('\n', '<br/>'))
para('PROFESSIONAL EXPERIENCE', 'section')
for role, company, dates, location, bullets in EXPERIENCE:
    para(role+' | '+company, 'job')
    para(dates+' | '+location, 'meta')
    for bullet in bullets:
        para('• '+escape(bullet), 'bullet')
para('EDUCATION', 'section')
for qualification, school, dates in EDUCATION:
    para('<b>'+qualification+'</b> | '+school+' | '+dates)
SimpleDocTemplate(str(PDF), pagesize=A4, rightMargin=42, leftMargin=42, topMargin=34, bottomMargin=34,
                  title='Florence Gutierrez - Full Stack Developer', author='Florence Gutierrez').build(story)
reader = PdfReader(PDF)
assert len(reader.pages) == 1, 'CV must fit one page without reducing legibility'
assert 'SELECTED WORK' not in reader.pages[0].extract_text()
copyfile(PDF, ROOT / 'assets/cv/Florence_Gutierrez_CV.pdf')

doc = Document()
sec = doc.sections[0]
sec.page_width, sec.page_height = Pt(A4[0]), Pt(A4[1])
sec.top_margin = sec.bottom_margin = Pt(34)
sec.left_margin = sec.right_margin = Pt(42)
normal = doc.styles['Normal']
normal.font.name = 'Arial'
normal.font.size = Pt(9.4)
normal.font.color.rgb = RGBColor.from_string(INK)
normal.paragraph_format.space_after = Pt(4)
normal.paragraph_format.line_spacing = Pt(13)
for stylename in ['Title', 'Subtitle', 'Heading 1', 'Heading 2']:
    style = doc.styles[stylename]
    style.font.name = 'Arial'
    style.font.italic = False
    style.font.color.rgb = RGBColor.from_string(INK)
    style.paragraph_format.keep_with_next = True
doc.styles['Title'].font.size = Pt(25)
doc.styles['Title'].font.bold = True
doc.styles['Title'].paragraph_format.space_after = Pt(4)
doc.styles['Title'].paragraph_format.line_spacing = Pt(29)
doc.styles['Subtitle'].font.size = Pt(11)
doc.styles['Subtitle'].font.bold = True
doc.styles['Subtitle'].font.color.rgb = RGBColor.from_string(BLUE)
doc.styles['Subtitle'].paragraph_format.space_after = Pt(7)
doc.styles['Heading 1'].font.size = Pt(10)
doc.styles['Heading 1'].font.bold = True
doc.styles['Heading 1'].font.color.rgb = RGBColor.from_string(BLUE)
doc.styles['Heading 1'].paragraph_format.space_before = Pt(12)
doc.styles['Heading 1'].paragraph_format.space_after = Pt(6)
doc.styles['Heading 2'].font.size = Pt(10)
doc.styles['Heading 2'].font.bold = True
doc.styles['Heading 2'].paragraph_format.space_before = Pt(6)
doc.styles['Heading 2'].paragraph_format.space_after = Pt(2)

def hyperlink(p, label, url):
    rid = p.part.relate_to(url, RT.HYPERLINK, is_external=True)
    link = OxmlElement('w:hyperlink')
    link.set(qn('r:id'), rid)
    run = OxmlElement('w:r')
    props = OxmlElement('w:rPr')
    color = OxmlElement('w:color'); color.set(qn('w:val'), BLUE); props.append(color)
    run.append(props)
    text = OxmlElement('w:t'); text.text = label; run.append(text)
    link.append(run); p._p.append(link)

doc.add_paragraph('Florence Gutierrez', 'Title')
doc.add_paragraph('FULL STACK DEVELOPER', 'Subtitle')
p = doc.add_paragraph('Philippines - Remote | +63 976 150 5276 | ')
p.paragraph_format.line_spacing = Pt(12.5)
hyperlink(p, 'florencegutierrezmain@gmail.com', 'mailto:florencegutierrezmain@gmail.com')
p = doc.add_paragraph()
p.paragraph_format.line_spacing = Pt(12.5)
for i, (label, url) in enumerate(LINKS):
    if i: p.add_run(' | ')
    hyperlink(p, label, url)
doc.add_paragraph('PROFESSIONAL SUMMARY', 'Heading 1')
doc.add_paragraph(SUMMARY)
doc.add_paragraph('TECHNICAL SKILLS', 'Heading 1')
for label, value in SKILLS:
    p = doc.add_paragraph()
    p.add_run(label+': ').bold = True
    p.add_run(value)
doc.add_paragraph('PROFESSIONAL EXPERIENCE', 'Heading 1')
for role, company, dates, location, bullets in EXPERIENCE:
    doc.add_paragraph(role+' | '+company, 'Heading 2')
    p = doc.add_paragraph(dates+' | '+location)
    p.paragraph_format.line_spacing = Pt(12)
    p.paragraph_format.keep_with_next = True
    for run in p.runs:
        run.font.size = Pt(8.8)
        run.font.color.rgb = RGBColor.from_string(SLATE)
    for bullet in bullets:
        p = doc.add_paragraph('• '+bullet)
        p.paragraph_format.left_indent = Pt(10)
        p.paragraph_format.first_line_indent = Pt(-8)
        p.paragraph_format.space_after = Pt(3)
doc.add_paragraph('EDUCATION', 'Heading 1')
for qualification, school, dates in EDUCATION:
    p = doc.add_paragraph()
    p.add_run(qualification).bold = True
    p.add_run(' | '+school+' | '+dates)
doc.core_properties.author = 'Florence Gutierrez'
doc.core_properties.title = 'Florence Gutierrez - Full Stack Developer'
doc.core_properties.subject = 'Application CV'
doc.core_properties.last_modified_by = 'Florence Gutierrez'
# Remove template title rules and theme-font overrides that Word otherwise
# prioritizes over the explicit font selections above.
for el in doc.styles.element.iter():
    if el.tag == qn('w:pBdr'):
        el.getparent().remove(el)
    if el.tag == qn('w:rFonts'):
        for key in list(el.attrib):
            if key.rsplit('}', 1)[-1].lower().endswith('theme'):
                del el.attrib[key]
doc.save(DOCX)
print('Created one-page PDF and editable DOCX from shared content.')
