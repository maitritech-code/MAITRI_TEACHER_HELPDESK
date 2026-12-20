# New Features Implemented — Form Ecosystem, PDF/Image Studio & Official Feed Updates

**Date:** 2026-12-20  
**Target Directory:** `08_MAITRI_TEACHER_TOOLS/services/`

---

## 1. Guided Teacher, School & Parent Form Ecosystem (`services/parent-forms/`)
Upgraded from 8 templates to **15 searchable, category-filtered A4 guided forms** (Gujarati & English):
- **Student & Parent (10):** Admission Enquiry, Student Information Sheet, Parent Contact Card, PTM Notice, Consent Form, Admission Document Checklist, General Parent Application, **Leaving Certificate (LC) Request Application**, and **Scholarship Document Checklist**.
- **School Administration (3):** General School Notice, **School General Register (GR) Name/Surname/DOB Correction Application Draft**, **SMC / Staff Meeting Minutes Template**, and **School Stock / Cashbook Register Blank A4 Format**.
- **Teacher Service Drafts (2):** **Relieving Report & Charge Handover Draft**, and **Higher Pay Scale (12/24 Year) Document Checklist Draft**.
- **UX Enhancements:** Category filter pills, real-time template search input, interactive selection chips synchronized with `#pf-type`, live A4 preview, Print/Save PDF, and one-click Plain Text Copy.

## 2. Browser-Local PDF & Image Tools Studio (`services/pdf-image-tools/`)
Four zero-dependency, 100%-client-side document tools using HTML5 Canvas & CSS `@page`:
1. **Images → Multi-Page A4 PDF Builder:** Reorder images (Up/Down), rotate 90°, set page headers/captions, and export crisp multi-page PDFs via browser Print-to-PDF.
2. **Passport Photo A4 Cut-Sheet Maker:** Generate 6 (`3×2`), 12 (`4×3`), or 20 (`4×5`) standard `35×45mm` passport photos per A4 sheet with optional dotted cut guides + downloadable single `200×230px` JPG.
3. **Add Gujarati Text / Date / School Stamp to Photo:** Stamp two-line Gujarati Unicode school/event/date banners cleanly onto activity photos and download PNG.
4. **Auto Target-KB Compressor:** Automated binary-search JPEG compression + adaptive scaling to fit strict upload limits (`20 KB` signature, `50 KB` passport photo, `100 KB` ID scan, `200 KB` document, or custom KB).

## 3. Official News, Library & Portals Refresh (`services/data/`)
- **`news-circulars.js`:** Expanded from 47 -> **54** verified items (added Dec 18, 2026 VSB 4th Round cutoff PDF, 5 dated DPE GR PDFs verified `200 application/pdf`, DPE PTC portal, and COGENT Circular Repository) + `docType` metadata & Authority label rendering.
- **`portals-directory.js`:** Expanded from 8 -> **12** verified portals checked on `2026-12-20` (added DPE GR Library, Samagra Shiksha Gujarat, COGENT Circulars, and GSEB Teacher Registration).
- **`pdf-library.js`:** Expanded from 77 -> **80** catalogued resources.
