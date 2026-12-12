# Architecture — Maitri Tech Teacher Resources & Services

## Static Deployment Isolation
All public website files remain strictly inside `08_MAITRI_TEACHER_TOOLS/`, matching the root `vercel.json`:
```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "buildCommand": null,
  "outputDirectory": "08_MAITRI_TEACHER_TOOLS"
}
```
No build step, npm dependency, backend server, or external CDN is required.

## Directory Layout
```
08_MAITRI_TEACHER_TOOLS/
├── index.html                  # Main dashboard (6 core tools + Services & Connect cards)
├── assets/                     # Core styles, offline XLSX helper (unchanged core export)
├── tools/                      # Original 6 tools (Patrak-A enhanced safely)
├── connect/                    # Phase 4 Teacher Connect UI foundation
└── services/                   # Phase 5 Teacher Resources & Services
    ├── index.html              # Services Hub
    ├── assets/
    │   ├── css/services.css    # 320px-safe responsive & @media print A4 stylesheet
    │   ├── js/services-utils.js# Shared XSS escaping, toast, CSV BOM export, header mount
    │   └── images/maitri-logo.svg
    ├── data/
    │   ├── news-circulars.js   # window.MAITRI_NEWS_CIRCULARS (47 curated items)
    │   ├── pdf-library.js      # window.MAITRI_STUDY_LIBRARY (77 curated items)
    │   ├── mcq-bank.js         # window.MAITRI_MCQ_BANK (16 verified GU/HI/EN items)
    │   └── portals-directory.js# window.MAITRI_OFFICIAL_PORTALS (8 verified portals)
    ├── news-circulars/index.html
    ├── mcq-quiz/index.html
    ├── pdf-library/index.html
    ├── mdm-assistant/index.html
    ├── parent-forms/index.html
    ├── letterhead-maker/index.html
    ├── portals/index.html
    └── documentation/
```

## Updating Curated Data Feeds Safely
1. Re-run live link verification scripts or manually inspect official portals (`dpegujarat.in`, `gsebeservice.com`, `sebexam.org`, `ssp.ssgujarat.org`, `vsb.dpegujarat.in`).
2. Update entries inside `services/data/news-circulars.js`, `pdf-library.js`, or `portals-directory.js` with exact verified URLs and `checkedDate`.
3. Never commit unverified dates, broken PDFs labeled available, or third-party rehosted files without copyright authorization.
