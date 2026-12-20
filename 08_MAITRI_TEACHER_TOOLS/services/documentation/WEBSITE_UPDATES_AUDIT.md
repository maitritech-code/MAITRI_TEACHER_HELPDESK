# Website Updates & Feature Audit Report (2026-12-20)

**Baseline Audited:** Commit `0fde573f6733e2d99f01b591928f8fab2c4b6a5c` on `main` (`pre-deploy` backup intact at `a1a9201`).

---

## 1. Existing Feature Audit Summary

| Component | Audit Findings | Action Taken |
| :--- | :--- | :--- |
| **Core 6 Tools (`tools/`)** | All 6 tools functioning (`7/7` QA tests, `28/28` regression). `tools/document-utilities/` handles single-image resizing cleanly but lacked multi-page PDF printing sheet, passport grid layout, Gujarati photo stamping, and automated target-KB compression. | Preserved `tools/` untouched to safeguard existing exports & UX; built complementary `services/pdf-image-tools/` studio. |
| **Teacher Connect (`connect/`)** | `15` routes across `5` viewports passing; honest prototype labels active. | Preserved untouched cleanly. |
| **Parent & Admission Forms (`services/parent-forms/`)** | Had flat dropdown of `8` templates only; missing teacher-service & school-admin drafts discovered in research (GR correction, LC request, SMC minutes, stock/cashbook register, relieving/charge report, 12/24 yr HPS checklist, scholarship checklist) plus search/category filtering. | Expanded in-place to **15 guided templates** with live search, category filter chips, Gujarati/English toggle, A4 Print/PDF, and Plain-Text Copy. |
| **News & Circulars (`services/news-circulars/`)** | Missing latest **Dec 18, 2026** VSB 4th Round Cutoff PDF, **DPE GR Library (`gr.aspx`)** dated PDFs (`10-09-2025.pdf` etc.), and COGENT / PTC portal notices; UI lacked explicit Document Type badge and Authority label prefix. | Upgraded to **54 verified entries**, added Issuing Authority & Document Type badges cleanly. |
| **Official Portals (`services/portals/`)** | Checked date still showed `2026-12-12`; missing verified **DPE GR Library**, **Samagra Shiksha Gujarat**, **COGENT**, and **GSEB Teacher Registration** portals. | Refreshed `checkedDate` to `2026-12-20` (confirming RTE Gujarat still HTTP 503 maintenance) and added 4 live HTTP-200 portals (**12 total**). |
| **Study Material Library (`services/pdf-library/`)** | Missing official **Samagra Shiksha**, **DPE GR Archive**, and **Kheda Head Teacher School Forms** reference entries. | Expanded cleanly from 77 to **80 curated items** (zero duplicate URLs). |
| **Sub-portal candidate check (`tt.dpegujarat.in`)** | Returned HTTP `404` when probed on 2026-12-20. | Intentionally **excluded** so no broken link enters production. |
