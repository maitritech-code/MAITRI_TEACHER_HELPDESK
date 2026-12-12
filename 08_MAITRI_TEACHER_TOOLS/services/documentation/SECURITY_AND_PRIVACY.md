# Security & Privacy Specification — Teacher Resources & Services

## Core Safeguards Enforced
1. **Zero Server-Side Student/Teacher Data Transmission:**
   - Parent & Admission Forms and School Letterhead Maker generate A4 layouts purely in browser memory and use native browser Print/Save-to-PDF.
   - Uploaded school logos in `letterhead-maker/` use browser `FileReader` in memory (`sessionLogoDataUrl`) and are discarded on reload or removal—never saved permanently to LocalStorage or uploaded externally.
2. **XSS & Output Encoding:**
   - All user-supplied values, LocalStorage strings, and catalog metadata rendered via `innerHTML` pass through `MaitriServices.esc()` (`& < > " '`).
3. **Browser-Local Draft Storage Disclosure:**
   - `mcq-quiz/` stores anonymous attempt summaries (`maitri_mcq_history_v1`).
   - `mdm-assistant/` stores aggregate daily meal counts (`maitri_mdm_assistant_v1`) without student PII.
   - Both provide explicit one-click Clear buttons and disclose local-only storage.
4. **Honest Government & Feature Boundaries:**
   - Zero official government seals, emblems, digital signatures, or claims of State approval.
   - News & Circulars states clearly it is a curated static feed, not live automated scraping.
   - MCQ Quiz does NOT fabricate a fake live leaderboard in LocalStorage.
   - MDM Assistant states clearly it is not an official PM POSHAN / Govt portal submission tool.
   - No API keys, passwords, Aadhaar fields, or external CDN trackers exist anywhere in `services/`.
