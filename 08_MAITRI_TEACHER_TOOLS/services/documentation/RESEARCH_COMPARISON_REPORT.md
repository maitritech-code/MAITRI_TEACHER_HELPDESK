# Research Comparison Report — GujaratForms.com, Peer Platforms & Gujarat Official Portals

**Research Date:** 2026-12-20  
**Project:** Maitri Tech – Teacher Helpdesk

---

## 1. Detailed Study of `gujaratforms.com`

Inspected live via Chromium Playwright across `/`, `/tools`, `/tools/letter-pad-maker`, `/about`, `/faq`, `/privacy-policy`, `/terms-conditions`, `/disclaimer`, `/smart-learning`, and `/login` (`HTTP 200` on 2026-12-20):

| Aspect | Observed on GujaratForms.com | Maitri Tech Approach |
| :--- | :--- | :--- |
| **Access & Pricing** | Independent private platform (*Hopestone Consultancy*). Form PDF downloads ("Create PDF -> `/login`") require user registration and paid plans per FAQ/Terms. | **100% Free Forever, Zero Login, Zero Server Uploads** for all tools, forms, and PDF/Image utilities. |
| **Guided Form Library** | Searchable catalog with badges (`NEW`, `TRENDING`), including *"શાળા જનરલ રજીસ્ટર નામ અટક જન્મ તારીખ વિગેરે સુધારવાની અરજી"*. | Expanded `services/parent-forms/` to **15 searchable, category-filtered guided templates** (Student/Parent, School Admin including School GR Correction Draft, and Teacher Service Checklists). |
| **Letter Pad Maker** | Dedicated `/tools/letter-pad-maker` with live A4 preview, organization toggles, and PDF download. | Maitri Tech already provides `tools/document-utilities/` + `services/letterhead-maker/` (strictly session-memory logo preview + UDISE code). Preserved without duplication. |
| **Document & Image Tools (`/tools`)** | Lists 21 utilities (PDF Merge, Compress, Page Organizer, Images-to-PDF, Watermark, Header/Footer, Passport Photo Maker, Signature Resizer, Add Text to Image, Area Converter, Cash Denomination, Family Tree, QR Code, Age/EMI). | Avoided citizen/real-estate revenue calculators outside teacher scope; built zero-upload **PDF & Image Studio** (`services/pdf-image-tools/`) focused on Multi-Page Images-to-PDF, Passport Photo A4 Sheet (6/12/20), Gujarati Text/Date Photo Stamp, and Auto Target-KB Compressor alongside existing Photo/Signature Pixel Resizer. |
| **Learning & Quizzes** | `/smart-learning` requires loading / account interaction. | Maitri Tech provides free browser-local Gujarati/Hindi/English MCQ practice (`services/mcq-quiz/`) with instant feedback & zero login. |

---

## 2. Similar Websites & Official Gujarat Portals Researched (2026-12-20)

| # | Platform Name & URL | Status on 2026-12-20 | Type | Purpose & Relevant Content | Maitri Tech Decision |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **DPE Gujarat** (`https://dpegujarat.in/` & `/gr.aspx`) | HTTP `200` | Official Govt | Primary education links, D.El.Ed. PTC, Vidyasahayak links, & **37 official GR PDFs (`1996`–`10-09-2025`)**. | Added `/gr.aspx`, `ptc.dpegujarat.in/`, and top GR PDFs to Circulars & Portals Directory. |
| 2 | **Vidyasahayak Portal** (`https://vsb.dpegujarat.in/`) | HTTP `200` | Official Govt | Primary teacher recruitment merit/vacancies; **new Dec 18, 2026 `4th_Round_cuttoff.pdf`**. | Added `18/12/2026` 4th Round cutoff PDF directly to `news-circulars.js`. |
| 3 | **Seva Samadhan Portal** (`https://ssp.ssgujarat.org/`) | HTTP `200` | Official Govt | Service manuals & GR PDFs (`1998` Vidyasahayak, `12/24` year HPS GRs). | Retained direct links; linked 12/24 yr HPS guidance safely in Form Library. |
| 4 | **GSEB Service** (`https://gsebeservice.com/` & `teacherreg.gseb.org/`) | HTTP `200` | Official Govt | SSC/HSC circulars, blueprints, Hall Tickets, and Official Secondary Teacher Registration. | Added `teacherreg.gseb.org/` to Official Portals Directory. |
| 5 | **SEB Exam** (`https://sebexam.org/`) | HTTP `200` | Official Govt | TET-I 2027, HTAT SCE 2026 result/key, NMMS 2026–27 papers & keys. | Verified existing links still live; kept in Circulars & Portals Directory. |
| 6 | **Samagra Shiksha Gujarat** (`https://samagrashiksha.ssagujarat.org/`) | HTTP `200` | Official Govt | GCSE initiatives, BALA, Green Schools, inclusive education, & eResources. | Added to Official Portals Directory & PDF Study Library (`lib-079`). |
| 7 | **COGENT Circulars** (`https://gujgov.edu.in/cogent/circular`) | HTTP `200` | Official Govt | Higher & Technical Education circular/GR search portal. | Added to Official Portals Directory (`p-cogent`) and News (`nc-u06`). |
| 8 | **Online Attendance Gujarat** (`https://schoolattendancegujarat.in/`) | HTTP `200` | Official Govt | Official daily school online attendance portal. | Retained link in Portals Directory (updated checked date). |
| 9 | **RTE Gujarat Portal** (`https://rte.orpgujarat.com/Home/`) | HTTP `503` | Official Govt | 25% RTE Admission Portal (still in maintenance mode on 2026-12-20). | Updated status transparently (`Maintenance Mode on 2026-12-20 (HTTP 503)`). |
| 10 | **DIKSHA** (`https://diksha.gov.in/`) | HTTP `200` (`/gj/` timed out in Playwright) | Official Govt | Energized QR textbooks & NISHTHA modules. | Retained root `https://diksha.gov.in/` (confirmed HTTP `200`). |
| 11 | **GujaratGR.in** (`https://gujaratgr.in/`) | HTTP `200` | Independent (has Shop) | GR blog folder, commercial eBooks, 8th Pay / Pension / Tax calculators. | External reference only — Maitri Tech avoids unverified future 8th Pay / statutory tax calculators without official govt slabs. |
| 12 | **Kheda Head Teacher Blog** (`https://khedaheadteacher1.blogspot.com/p/forms.html`) | HTTP `200` | Independent Blog | Primary head-teacher forms: Excel cashbook, charge tables, scholarship receipt, exam permission letter. | Inspired Cashbook/Stock register & Charge Handover templates; added curated blog reference (`lib-080`). |
| 13 | **Education Gujarat** (`https://educationgujarat.com/`) | HTTP `200` | Independent Site | Gujarati education activities, brochure & circular pages. | Evaluated; official circular authorities already linked directly. |
| 14 | **Sarvatragnanm, Atul Jadav, DBZala** | HTTP `200` | Independent Archives | Teaching aids, GSEB guides, education circulars/magazines. | Retained attribution & external links cleanly without rehosting copyrighted files. |
