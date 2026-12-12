# Deployment Report & Configuration — Maitri Tech Services

**Project:** Maitri Tech – Teacher Helpdesk  
**Repository:** `https://github.com/maitritech-code/MAITRI_TEACHER_HELPDESK`  
**Production Branch:** `main`  
**Production URL:** `https://maitriteacherhelpdesk.vercel.app`

## Preserved Vercel Configuration
Root `vercel.json` remains unchanged:
```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "buildCommand": null,
  "outputDirectory": "08_MAITRI_TEACHER_TOOLS"
}
```
- **Framework Preset:** Other (Static HTML/CSS/Vanilla JS)
- **Root Directory:** `.` (Vercel reads root `vercel.json` and publishes `08_MAITRI_TEACHER_TOOLS/`)
- **Build Command:** None (`null`)
- **Output Directory:** `08_MAITRI_TEACHER_TOOLS`
- **Environment Variables:** None required

## Files Included in Public Release Scope
- `README.md` (updated feature summary & folder structure)
- `08_MAITRI_TEACHER_TOOLS/index.html` (Services quick-links integrated safely)
- `08_MAITRI_TEACHER_TOOLS/assets/css/maitri-core.css` & `dashboard.css` (`320px` overflow fix)
- `08_MAITRI_TEACHER_TOOLS/tools/patrak-a-assistant/` (summary bar, empty-export error check, responsive span fix)
- `08_MAITRI_TEACHER_TOOLS/connect/teacher/resources.html` (link to Teacher Services Hub)
- `08_MAITRI_TEACHER_TOOLS/services/` (all 7 services, Official Portals Directory, shared assets, data catalogs, and documentation)

## Protected Exclusions Confirmed Untouched & Unstaged
- `01_SOURCE_WEBSITES/` (SHA-256 `9/9` verified intact)
- `02_MASTER_DATABASE/` through `07_RESEARCH_SHIKSHAN_SAGAR/`
- `09_WORKING_COPIES/`, `10_TEMPORARY_FILES/`, `11_PROJECT_REPORTS/` (excluded via `.gitignore` or kept untracked locally)
- Zero credentials, `.env` files, passwords, Aadhaar fields, or Shikshan Sagar data staged.

## Post-Push Live Verification Checklist
Once pushed to `origin main`, live production routes under `https://maitriteacherhelpdesk.vercel.app/` (`/`, `/services/`, `/services/news-circulars/`, `/services/mcq-quiz/`, `/services/pdf-library/`, `/services/mdm-assistant/`, `/services/parent-forms/`, `/services/letterhead-maker/`, `/services/portals/`, `/tools/patrak-a-assistant/`, all remaining 5 tools, and `/connect/`) are verified via headless browser checks for HTTP 200 status, zero console/network errors, and desktop/mobile layout integrity.
