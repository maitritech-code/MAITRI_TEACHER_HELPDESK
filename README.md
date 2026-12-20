# MAITRI TECH – TEACHER HELPDESK

A free, offline-capable, browser-based suite of digital utilities for **Gujarat school teachers, principals, and educational coordinators**.

---

## Purpose & Audience

**Maitri Tech – Teacher Helpdesk** provides practical, easy-to-use classroom and school-administration tools in one lightweight static web application — with **zero login, zero fees, and zero server uploads**.

- **Intended Users:** Gujarat Primary, Secondary, and Higher Secondary Teachers (Government & Private Schools), School Principals, and Educational Coordinators.
- **Languages Supported:** Gujarati (`ગુજરાતી`), Hindi (`हिन्दी`), and English.

---

## Available Tools (`08_MAITRI_TEACHER_TOOLS/`)

1. **Teacher Helpdesk Dashboard (`index.html`)**
   - Bilingual keyword search, category filtering, mobile-responsive layout, and quick links to official education portals.
2. **Question Paper & Exam Blueprint Generator (`tools/question-paper-generator/`)**
   - Multi-section paper builder (MCQ, Fill-in-Blank, True/False, Short, Long) with cognitive objective tags, live marks total validator, Answer Key mode, Exam Blueprint summary, JSON backup/restore, `.xlsx` export, and A4 Print/PDF.
3. **Smart Timetable & Teacher Workload Generator (`tools/timetable-generator/`)**
   - 5-step guided setup with automatic teacher clash detection, Class-wise & Teacher-wise views, weekly workload summary, and `.xlsx` / `.csv` / A4 Landscape Print export.
4. **Exam Result & Marksheet Generator (`tools/result-generator/`)**
   - Configurable subjects, max/passing marks, live totals, percentages, grades, tie-aware ranks, consolidated register, individual printable marksheets, and `.xlsx` / `.csv` export.
5. **Monthly Attendance Register & Leave Report Suite (`tools/attendance-generator/`)**
   - Student/Teacher monthly attendance grid (`P/A/L/H`) with automatic Sunday marking & `.xlsx`/`.csv` export, plus bilingual Gujarati/English Teacher Leave Application & Joining Report generator.
6. **Patrak-A & Formative Assessment Assistant (`tools/patrak-a-assistant/`)**
   - Customizable Learning Outcomes (*Adhyayan Nishpatti*) matrix with mastery counts, percentage summaries, `.xlsx`/`.csv` export, and A4 Landscape print.
7. **School Administration & Document Utilities (`tools/document-utilities/`)**
   - School Letterhead & Notice Maker, SVG/PNG School Logo Creator, Client-side Photo & Signature Resizer, Printable School Certificate Maker, and Gujarati Numeral/Text Helper.
8. **Teacher Resources & Services (`services/`)**
   - **Education News & Circulars (`services/news-circulars/`)**: Curated catalog of 54 verified HTTP-200 official Gujarat circulars/GRs/notices (DPE, VSB, SEB, GSEB, Seva Samadhan, COGENT) with search and filters.
   - **MCQ Quiz & Teacher Practice (`services/mcq-quiz/`)**: Multilingual (`GU`/`HI`/`EN`) practice quiz bank with timer, immediate explanations, Retry Incorrect mode, and local score history.
   - **Digital Study Material / PDF Library (`services/pdf-library/`)**: 80 curated resource links filtered by standard, subject, medium, type, year, and availability.
   - **MDM Calculation Assistant (`services/mdm-assistant/`)**: Daily mid-day meal served counter, monthly average & totals summary, CSV export, and printable register.
   - **Guided Teacher, School & Parent Forms (`services/parent-forms/`)**: 15 searchable, category-filtered Gujarati & English printable A4 draft templates (Student/Parent, School GR Correction, SMC Minutes, Stock Register, Charge Handover, 12/24 Yr HPS Checklist).
   - **School Letterhead Maker (`services/letterhead-maker/`)**: Custom A4 school letterhead with in-memory session-only logo upload.
   - **PDF & Image Tools Studio (`services/pdf-image-tools/`)**: Browser-local Multi-Page Images-to-PDF, Passport Photo A4 Cut-Sheet (6/12/20 copies), Gujarati Photo Caption Stamp, and Target-KB Image Compressor.
   - **Official Portal Directory (`services/portals/`)**: Direct verified links to 12 Gujarat & National portals (DPE, DPE GR Library, VSB, Samagra Shiksha, COGENT, GSEB, GSEB Teacher Reg, SEB, Seva Samadhan, Online Attendance, RTE Gujarat, DIKSHA).

---

## Technology Stack

- **Frontend:** Pure HTML5, CSS3, and Vanilla JavaScript (ES6+)
- **Dependencies:** Zero external runtime or CDN dependencies (offline-ready)
- **Spreadsheets:** Custom zero-dependency client-side OOXML `.xlsx` & UTF-8 BOM `.csv` generator (`assets/js/maitri-xlsx.js`)
- **PDF Output:** Native browser `@page` A4 print stylesheets (`Print → Save as PDF`) for accurate Gujarati & Devanagari Unicode shaping

---

## Folder Structure (Repository)

```text
MAITRI_TEACHER_HELPDESK/
├── README.md
├── .gitignore
├── 08_MAITRI_TEACHER_TOOLS/          # Deployable static website root
│   ├── index.html                    # Main Teacher Helpdesk Dashboard
│   ├── assets/
│   │   ├── css/                      # Shared core & dashboard stylesheets
│   │   ├── images/                   # Maitri Tech SVG logo
│   │   └── js/                       # Shared UI helpers & offline XLSX/CSV exporter
│   ├── tools/                        # 6 independent tool modules
│   │   ├── question-paper-generator/
│   │   ├── timetable-generator/
│   │   ├── result-generator/
│   │   ├── attendance-generator/
│   │   ├── patrak-a-assistant/
│   │   └── document-utilities/
│   ├── connect/                      # Phase 4: Teacher Connect frontend foundation (DEMO preview)
│   ├── services/                     # Phase 5: Teacher Resources, Circulars, MCQ, Library, MDM, Forms, Portals
│   └── documentation/                # Tool features, testing & limitations docs
└── 11_PROJECT_REPORTS/               # GitHub release readiness report
```

---

## How to Run Locally

Because the website uses pure static HTML/CSS/JavaScript, no build step or package installation is required.

Option 1 — Serve with Python (recommended):
```bash
cd 08_MAITRI_TEACHER_TOOLS
python -m http.server 8080
```
Then open `http://localhost:8080/` in Chrome, Edge, or Firefox.

Option 2 — Serve with Node.js:
```bash
npx serve 08_MAITRI_TEACHER_TOOLS
```

---

## Privacy & Local Data Storage

- **100% Client-Side Processing:** Student names, marks, attendance logs, and uploaded images stay strictly inside your browser and are never transmitted to any external server.
- **LocalStorage Persistence:** Tool inputs auto-save locally in browser `LocalStorage` so accidental refreshes do not lose work. Use the **Reset** button on any tool to clear stored data on shared school computers.
- **Sample Data:** Built-in *Load Sample* buttons populate strictly fictional demo records (`Demo School`, `Sample`) for testing.

---

## Known Limitations

- **Print-to-PDF:** Relies on your browser's *Print → Save as PDF* dialog (enable *Background graphics* for shaded headers).
- **School-Configurable Formats:** Grading scales and Patrak-A learning outcomes are editable templates; teachers should verify and enter their current official school/GCERT/GSEB rules.
- **Deferred Features:** Statewide live quizzes, video streaming, and statutory Income Tax / Form 10-E / Pay-Matrix calculators are not included to avoid backend dependencies or outdated tax/salary slabs.

See [08_MAITRI_TEACHER_TOOLS/documentation/TOOL_LIMITATIONS.md](08_MAITRI_TEACHER_TOOLS/documentation/TOOL_LIMITATIONS.md) for full details.

---

## Disclaimer & Attribution

- Maitri Tech – Teacher Helpdesk is an **independent, free educational initiative** and is **not affiliated with, endorsed by, or certified by** the Government of Gujarat, GSEB, GCERT, SEB, or any government department.
- Always verify official circulars, exam rules, and government resolutions directly on official government portals (`gsebeservice.com`, `sebexam.org`, `vsb.dpegujarat.in`, `diksha.gov.in`).
- All source code and templates in `08_MAITRI_TEACHER_TOOLS/` are original Maitri Tech implementations.

---

## Future Vercel Deployment Settings (Reference Only)

This repository includes a root `vercel.json` configured for zero-build static hosting (`"buildCommand": null`, `"outputDirectory": "08_MAITRI_TEACHER_TOOLS"`), so Vercel serves `08_MAITRI_TEACHER_TOOLS/index.html` at `/` automatically even with default repository-root settings.

Recommended Vercel Project Settings:
- **Framework Preset:** `Other` (Static Site)
- **Root Directory:** `.` (default with `vercel.json`) or `08_MAITRI_TEACHER_TOOLS`
- **Build Command:** *(leave empty / None)*
- **Output Directory:** `08_MAITRI_TEACHER_TOOLS` (already set in `vercel.json`, or `.` if Root Directory is `08_MAITRI_TEACHER_TOOLS`)
- **Install Command:** *(leave empty / None)*
- **Environment Variables:** None required
