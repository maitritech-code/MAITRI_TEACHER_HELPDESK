# Teacher Connect – Security & Privacy Plan

## Phase 4 Security Controls (Implemented)
1. **Zero Fake Authentication:** Client JavaScript never validates passwords or issues fake authenticated sessions (`AuthServiceAdapter.getSession()` always returns `authenticated: false`).
2. **No Passwords in LocalStorage:** Login/register forms clear password fields on submit and never persist passwords or tokens.
3. **No Aadhaar or Government Credentials:** Registration and profile forms do not request Aadhaar numbers, UDISE admin passwords, or government portal credentials.
4. **Strict XSS Output Escaping:** Dynamic user-entered strings rendered in Diary, Tasks, Profile, and Dashboard are escaped through `MaitriConnectApp.esc()`.
5. **No Secrets or External CDNs:** Zero API keys, zero analytics trackers, and zero external CDN scripts/styles.
6. **Honest Non-Affiliation & Verification Labels:** Every demo record is labeled `DEMO`, and profile data is labeled `User-Entered DEMO (Not Officially Verified)`.

## Known Phase 4 Security Limitations
- Because no backend exists yet, browser `LocalStorage` (`maitri_connect_demo_v1`) is unauthenticated local storage on the user's device; anyone with physical access to that browser profile can inspect or clear `LocalStorage`.
- Unauthenticated visitors can preview the static `DEMO` workspace UI, which contains **only fictional `DEMO` data** and zero private records.

## Mandatory Phase 5 Server-Side Security Requirements
- **Authentication:** Server-issued `HttpOnly`, `Secure`, `SameSite=Lax` sessions (or short-lived tokens) with Argon2id/bcrypt password hashing and rate-limited login/OTP endpoints.
- **Server-Side Authorization & Ownership:** Every API query for `Diaries`, `Tasks`, `TeacherProfiles`, and `SupportRequests` must enforce `WHERE user_id = session.userId` on the server—never trusting client-sent IDs or role flags.
- **Hierarchical RBAC Boundaries (`Teacher → School → CRC → BRC → DEO → DPEO`):** Scope privileges must be explicitly granted via verified `RoleAssignments` by authorized administrators, never self-assigned during registration.
- **Audit Logging & Privacy:** Immutable `AuditLogs` for role changes, verification approvals, and data exports; explicit user consent, privacy notice, and self-service account export/deletion endpoints.
