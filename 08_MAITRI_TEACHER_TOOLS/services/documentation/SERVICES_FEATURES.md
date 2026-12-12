# Maitri Tech – Teacher Resources & Services Features

**Location:** `08_MAITRI_TEACHER_TOOLS/services/`

## Implemented Services (Static Browser-First Architecture)

### Service 1 — Gujarat Education News & Circulars (`services/news-circulars/`)
- **Catalog:** 47 verified circulars/documents across DPE Gujarat, Seva Samadhan Portal, VSB Gujarat, GSEB, and SEB Gujarat (HTTP 200 checked 2026-12-12).
- **Controls:** Search by title/source/description, filter by Category, Official Source, and Year/Date, plus Reset.
- **Transparency Notice:** Explicitly labeled as a curated static feed (NOT automated live scraping) with direct links to original source PDFs and source portals.

### Service 2 — MCQ Quiz & Teacher Practice (`services/mcq-quiz/`)
- **Bank:** 16 verified sample MCQs across Gujarati (`gu`: 8), Hindi (`hi`: 4), and English (`en`: 4).
- **Features:** Language filter, subject category filter, difficulty selector (`Easy` / `Medium` / `Hard`), randomize question order toggle, optional countdown timer (Unlimited / 2m / 5m / 10m), immediate feedback with explanations, **Retry Incorrect Questions**, final answer review, and LocalStorage score history (`maitri_mcq_history_v1`).
- **Honest Leaderboard Policy:** Displays a clearly labeled **Future Backend Preview** card rather than fabricating multi-user LocalStorage rankings.

### Service 3 — Digital Study Material / PDF Library (`services/pdf-library/`)
- **Catalog:** 77 curated educational resource items mapped to GSEB, SEB, DPE, DIKSHA, and original research blog references.
- **Filters:** Text search, Standard, Subject, Medium, Resource Type, Year, and "Hide unavailable items" toggle.
- **Copyright & Status:** Direct links to original sources only; two archived 2015–2016 links are transparently marked `Unavailable at Source`.

### Service 4 — MDM Record & Calculation Assistant (`services/mdm-assistant/`)
- **Purpose:** Daily mid-day meal served counts helper for Std 1–5 and Std 6–8 (explicitly separated from student/teacher attendance tools).
- **Capabilities:** Monthly enrollment setup, daily entry validation (negative counts and over-enrolled counts rejected), automatic monthly totals and daily meal average, local fictional demo data, A4 print layout, and UTF-8 BOM CSV export.

### Service 5 — Parent & Admission Forms (`services/parent-forms/`)
- **Templates:** 8 client-side A4 printable templates (Admission Enquiry, Student Info, Parent Contact, PTM Notice, Consent Form, Document Checklist, School Notice, General Parent Application) in Gujarati and English.
- **Features:** School header inputs, live preview, browser A4 print/PDF, RTE Gujarat Portal reference link, and zero server storage. Includes notice requiring School Authority / Principal review before official use.

### Service 6 — School Letterhead Maker (`services/letterhead-maker/`)
- **Capabilities:** School name, 11-digit UDISE, address, phone/email, Gujarati/English label mode, date & Ref. No., custom footer, editable body, and in-memory-only optional school logo upload (`FileReader`, <= 3 MB, never stored permanently in LocalStorage or on any server).

### Service 7 — Enhanced Patrak-A Assistant (`tools/patrak-a-assistant/`)
- **Enhancements:** Live class-level mastery summary (`✓ / ~ / ✗` totals and `%`), explicit validation errors on empty XLSX/CSV export clicks, and `320px`-safe form layout (`pa-span-2` scoped to desktop `>= 640px`).

### Official Portal Directory (`services/portals/`)
- Directory of 8 verified Gujarat & National education portals (DPE, VSB, Online Attendance, RTE Gujarat, Seva Samadhan, GSEB, SEB, DIKSHA) showing Purpose, Teacher Use, Direct URL, Checked Date (`2026-12-12`), and verified status.
