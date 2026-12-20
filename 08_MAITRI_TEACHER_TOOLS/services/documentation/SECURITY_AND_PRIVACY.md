# Security & Privacy Specification — Maitri Tech Services & Form Ecosystem

**Updated:** 2026-12-20

## Core Safeguards Enforced
1. **Zero Server-Side Document or Personal Data Transmission:**
   - Guided Teacher, School & Parent Forms (`services/parent-forms/`), School Letterhead Maker (`services/letterhead-maker/`), and PDF & Image Tools Studio (`services/pdf-image-tools/`) process 100% locally in browser memory via Canvas, FileReader, and native Print-to-PDF.
   - Uploaded school logos, passport photographs, stamped event photos, and scanned pages are kept strictly in temporary browser memory and are NEVER uploaded to a server or persisted in `localStorage`.
2. **No Prohibited Personal Fields or Fake Verification:**
   - Zero Aadhaar number fields, zero government portal credential inputs, zero passwords stored in `localStorage`, and zero hardcoded API keys or third-party tracking scripts.
3. **XSS & Output Encoding:**
   - All user inputs, `localStorage` data, and catalog fields rendered via DOM strings pass through `MaitriServices.esc()` (`& < > " '`).
4. **Browser-Local Draft Storage Disclosure:**
   - `mcq-quiz/` (`maitri_mcq_history_v1`) and `mdm-assistant/` (`maitri_mdm_assistant_v1`) store aggregate non-PII drafts locally in the user's browser with explicit one-click clear actions.
5. **Honest Independent Draft & Authority Boundaries:**
   - Zero official government seals, emblems, or digital signatures.
   - Guided school/teacher application formats explicitly disclose they are **independent draft formats** requiring School Principal / SMC / concerned authority review before official submission.
   - Official circular feeds display issuing authority, document type, exact verified source link, and check date (`2026-12-20`).
   - Live multi-user MCQ leaderboard and centralized document storage remain intentionally deferred pending secure backend infrastructure (`BACKEND_REQUIREMENTS.md`).
