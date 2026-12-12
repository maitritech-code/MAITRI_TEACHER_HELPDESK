# Future Backend Requirements — Maitri Tech Services Expansion

While all current tools in `08_MAITRI_TEACHER_TOOLS/services/` operate reliably as static browser tools, several advanced ecosystem features are intentionally deferred until an authenticated backend and database are provisioned:

| Feature | Current Static Implementation | Required Future Backend Capabilities |
| :--- | :--- | :--- |
| **Multi-User MCQ Leaderboard** | Honest Practice-First mode + local attempt history only; Preview card shown | Authenticated teacher sessions, server-side answer key grading, anti-tamper score verification, district/subject leaderboard queries |
| **Live Circular & GR Aggregation** | Curated static catalog (`news-circulars.js`) updated manually with verified HTTP-200 official links | Scheduled RSS/API/authorized feed worker, link health monitor, admin editorial moderation queue, push/email notification alerts |
| **Shared Study Material Repository** | Outbound links to original sources (`pdf-library.js`) | Content licensing metadata store, checksummed public-domain/CC asset storage, moderation workflow |
| **Persistent School / MDM Records** | Browser-local drafts (`localStorage`) + manual CSV export | Role-based access (`Teacher -> Principal -> CRC/BRC/DEO`), audit logs, encrypted DB backup, explicit DPDP/privacy consent |
| **Institutional Letterhead & Form Assets** | Memory-only logo preview for current session | Authorized school-scoped object storage with principal approval & role permissions |
