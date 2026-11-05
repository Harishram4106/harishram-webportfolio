"""Builds public/Harishram-B-Resume.pdf: a one-page, ATS-friendly résumé.

ATS rules followed: one column, standard section headings, real selectable text in a
standard font (Arial), no tables, images, icons or text boxes, dates written the same way
everywhere, and keywords spelled out in full (e.g. "Retrieval-Augmented Generation (RAG)").

Run:  pip install reportlab==4.4.10 && python3 scripts/build-resume.py [output.pdf] [--check]
"""
import sys
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Flowable, HRFlowable, Paragraph, SimpleDocTemplate, Spacer

OUT = next((a for a in sys.argv[1:] if not a.startswith("--")), "public/Harishram-B-Resume.pdf")
FONTS = "/System/Library/Fonts/Supplemental/"
for name, file in [("Arial", "Arial.ttf"), ("Arial-Bold", "Arial Bold.ttf"), ("Arial-Italic", "Arial Italic.ttf"), ("Arial-BoldItalic", "Arial Bold Italic.ttf")]:
    pdfmetrics.registerFont(TTFont(name, FONTS + file))
pdfmetrics.registerFontFamily("Arial", normal="Arial", bold="Arial-Bold", italic="Arial-Italic", boldItalic="Arial-BoldItalic")

INK, MUTED, RULE = HexColor("#111111"), HexColor("#444444"), HexColor("#999999")
SIZE, LEAD = 9, 10.6
style = lambda **kw: ParagraphStyle("s", **{"fontName": "Arial", "fontSize": SIZE, "leading": LEAD, "textColor": INK, **kw})
NAME = style(fontName="Arial-Bold", fontSize=19, leading=22)
HEADLINE = style(fontSize=10, leading=13)
CONTACT = style(fontSize=8.5, leading=11, textColor=MUTED)
HEAD = style(fontName="Arial-Bold", fontSize=10, leading=12, spaceBefore=5, keepWithNext=1)
BODY = style()
SUB = style(fontName="Arial-Italic", textColor=MUTED)
BULLET = style(leftIndent=10, bulletIndent=1, spaceBefore=0.8, bulletFontName="Arial")
PROJECT = style(spaceBefore=2.5)


class Row(Flowable):
    """One line: bold title on the left, date on the right (drawn as plain text, so ATS reads it in order)."""
    def __init__(self, left, right=""):
        super().__init__()
        self.left, self.right = left, right

    def wrap(self, width, height):
        self.width = width
        return width, LEAD + 1.5

    def draw(self):
        c = self.canv
        c.setFillColor(INK)
        c.setFont("Arial-Bold", SIZE + 0.3)
        c.drawString(0, 3.5, self.left)
        if self.right:
            c.setFont("Arial", SIZE)
            c.drawRightString(self.width, 3.5, self.right)


def section(title):
    return [Paragraph(title, HEAD), HRFlowable(width="100%", thickness=0.6, color=RULE, spaceBefore=1, spaceAfter=2.5)]


def bullets(*items):
    return [Paragraph(item, BULLET, bulletText="•") for item in items]


link = lambda url, text: f'<a href="{url}" color="#111111">{text}</a>'
story = [
    Paragraph("HARISHRAM BALAMURUGAN", NAME),
    Paragraph("AI/ML &amp; Full-Stack Developer | LLM Applications, RAG &amp; Agentic AI | AWS Certified AI &amp; Cloud Practitioner", HEADLINE),
    Paragraph(" | ".join([
        "Chennai, Tamil Nadu, India", "+91-6374989494",
        link("mailto:harishram.b06@gmail.com", "harishram.b06@gmail.com"),
        link("https://www.linkedin.com/in/harishram-balamurugan/", "linkedin.com/in/harishram-balamurugan"),
        link("https://github.com/Harishram4106", "github.com/Harishram4106"),
        link("https://harishram-webportfolio.vercel.app/", "harishram-webportfolio.vercel.app"),
    ]), CONTACT),

    *section("SUMMARY"),
    Paragraph("AI/ML and full-stack developer and pre-final-year B.E. Computer Science student with two AI internships (Flex, Skilleareum). "
              "Builds LLM apps, Retrieval-Augmented Generation (RAG) systems, agentic AI workflows and Python/FastAPI backends, "
              "focused on grounded answers, LLM security and reliability. AWS Certified AI Practitioner (1000/1000) and Cloud Practitioner (827/1000).", BODY),

    *section("EDUCATION"),
    Row("B.E. Computer Science Engineering", "Sep 2024 – 2028 (expected)"),
    Paragraph("Chennai Institute of Technology, Chennai, India | CGPA: 7.77/10", SUB),

    *section("TECHNICAL SKILLS"),
    Paragraph("<b>Languages:</b> Python, JavaScript, TypeScript, Java, SQL, Dart", BODY),
    Paragraph("<b>AI / ML:</b> Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), Generative AI, Agentic AI, Prompt Engineering, NLP, "
              "Model Context Protocol (MCP), Anthropic Claude, OpenAI API, AWS Bedrock, FAISS, Presidio, spaCy", BODY),
    Paragraph("<b>Backend &amp; Data:</b> FastAPI, Node.js, Express.js, REST APIs, Prisma, PostgreSQL, SQLite, MongoDB, Supabase, Firebase", BODY),
    Paragraph("<b>Frontend &amp; Mobile:</b> React.js, Next.js, Tailwind CSS, Flutter", BODY),
    Paragraph("<b>Cloud, Tools &amp; Web3:</b> AWS, Docker, Git, GitHub, Playwright, Solidity, Ethereum, Hardhat, ethers.js", BODY),

    *section("PROFESSIONAL EXPERIENCE"),
    Row("Software Development Intern (AI)", "Apr 2026 – May 2026"),
    Paragraph("Flex (Flextronics Technologies India Pvt. Ltd.), GBS IT Team | Chennai, India | On-site", SUB),
    *bullets("Built a Prompt Security Filter that detects and blocks unsafe, malicious or policy-violating prompts before they reach LLMs.",
             "Built an LLM classifier enhanced with Retrieval-Augmented Generation (RAG) for higher accuracy and contextual grounding.",
             "Developed an automated email responder and an AI-driven invoice data extractor to automate real business workflows."),
    Spacer(1, 3),
    Row("Artificial Intelligence Intern", "Nov 2025 – Dec 2025"),
    Paragraph("Skilleareum Inc (AI-driven learning platform) | Remote", SUB),
    *bullets("Built AI-assisted quiz and feedback generation and adaptive content personalization.",
             "Implemented gamification mechanics: XP, badges and progression tracking."),

    *section("PROJECTS"),
    Paragraph("<b>PromptShield – AI Security Gateway for LLMs</b> | <i>Python, FastAPI, Anthropic Claude, Microsoft Presidio, spaCy</i>", PROJECT),
    *bullets("Built a FastAPI gateway that screens prompts before the LLM and returns BLOCK, MASK or ALLOW with a risk score.",
             "Layered regex PII detection (Aadhaar, PAN, card numbers), Presidio + spaCy NER and Claude risk scoring, with API-key auth, rate limiting, "
             "JSONL audit logs, a 150-prompt labelled test set and 53 automated tests."),
    Paragraph("<b>Perpetua – Durable Workflow Engine</b> | <i>Python, FastAPI, PostgreSQL, Next.js, Docker</i>", PROJECT),
    *bullets("Built an event-sourced workflow engine: every step is an immutable event, so crashed runs never lose or repeat work.",
             "Cut median start-to-completion latency from about 1.5 s to 54 ms with Postgres LISTEN/NOTIFY dispatch; k6 load tests: 0% HTTP errors at "
             "1,000 concurrent users; 9,839 stranded workflows recovered in 6 minutes with no losses."),
    Paragraph("<b>InsightRAG – Document Q&amp;A with Citations</b> | <i>Python, Anthropic Claude, FAISS, BM25, React, TypeScript</i>", PROJECT),
    *bullets("Built a RAG system that answers questions over PDF, DOCX and TXT files with citations to the source passages.",
             "Fused BM25 and dense retrieval (reciprocal rank fusion), reranked 40 candidates to the top 5 with a cross-encoder, and re-queried with query expansion on weak results."),
    Paragraph("<b>Pulmira – COPD Observation Digital Twin (Digital Twin Challenge 2026)</b> | <i>React, TypeScript, FastAPI, SQLite, NumPy</i>", PROJECT),
    *bullets("Built a research prototype on public PhysioNet (BIDMC) recordings and synthetic patients, with monitoring rules, a scenario simulator and a 7-day change score.",
             "Reached 95.25% held-out accuracy on a next-day SpO2 forecast (synthetic data), against an 87.23% baseline."),
    Paragraph("<b>Also built:</b> Alfred (offline macOS voice assistant, Whisper + Ollama), Vantage (portfolio look-through analytics, Next.js), "
              "OutPace HQ (Slack-driven event marketing automation), AuthentiQ (AI document verification) and 16 more on GitHub.", BODY),

    *section("CERTIFICATIONS"),
    *bullets(f"<b>AWS Certified Cloud Practitioner (CLF-C02)</b>, Amazon Web Services | Score: 827/1000 | {link('https://www.credly.com/badges/3fd4597a-9560-4924-83ec-795a4408ca47/public_url', 'Verify on Credly')}",
             f"<b>AWS Certified AI Practitioner (AIF-C01)</b>, Amazon Web Services | Score: 1000/1000 | {link('https://www.credly.com/badges/0583dbe6-0332-4d15-aeec-1077866a6896/public_url', 'Verify on Credly')}",
             "<b>Also:</b> Anthropic Model Context Protocol (Introduction, Advanced) and Claude Code in Action; AWS Building Generative AI Applications using "
             "Amazon Bedrock; AICTE AI-ML Internship (Google Developers); IBM Introduction to AI (75 in total)"),

    *section("ACHIEVEMENTS"),
    *bullets("Jury Recommendation winner, Securities Market Techsprint at Global Fintech Fest, with a prize of INR 50,000.",
             "Finalist, DEFY'26 Hackathon (VIT Chennai), among 50 competing teams; Top 7 finish in RevengersHack.",
             "Built DHRW in 36 hours at HackXios 2k25 (IIIT Bhopal) and TrustPay in 24 hours at NXTGEN Hackathon (SRMIST).",
             "Solved 500+ problems on LeetCode, plus problems on CodeChef, Codeforces, SkillRack and HackerRank."),

    *section("LEADERSHIP &amp; LANGUAGES"),
    Paragraph("<b>Leadership:</b> Organised the non-technical events at the Takshashila cultural fest; volunteered at the Hackers technical event.", BODY),
    Paragraph("<b>Languages:</b> English (full professional proficiency), Tamil (native)", BODY),
]

doc = SimpleDocTemplate(OUT, pagesize=A4, leftMargin=12 * mm, rightMargin=12 * mm, topMargin=10 * mm, bottomMargin=9 * mm,
                        title="Harishram Balamurugan – Résumé", author="Harishram Balamurugan",
                        subject="AI/ML & Full-Stack Developer résumé",
                        keywords="AI, Machine Learning, LLM, RAG, Agentic AI, Python, FastAPI, React, AWS Certified Cloud Practitioner, AWS Certified AI Practitioner")
doc.build(story)
if "--check" in sys.argv:  # list wrapped paragraphs whose last line is under a third full (candidates to trim)
    for f in story:
        lines = getattr(getattr(f, "blPara", None), "lines", [])
        if len(lines) > 1:
            last = lines[-1]
            used = f.width - getattr(last, "extraSpace", last[0] if isinstance(last, tuple) else 0)
            if used < f.width / 3:
                print(f"{len(lines)} lines, last {used / f.width:.0%}: {f.getPlainText()[:70]}")
