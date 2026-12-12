# Teacher Connect – Proposed Backend Requirements (Phase 5+)

> **Note:** Backend technology remains configurable until separately approved. The data entities below are **proposed application entities** for Maitri Tech – Teacher Connect and do **not** represent integration with any official Government of Gujarat database.

## Core Functional Requirements
1. **Authentication & Account Recovery:** Verified registration, email/OTP verification, secure password reset, session revocation.
2. **Server-Side Validation & Authorization:** Input sanitization, strict ownership checks, and hierarchical RBAC (`Teacher`, `SchoolAdmin`, `CRC`, `BRC`, `DEO`, `DPEO`).
3. **Verification Workflow:** Manual or institutional verification workflow before marking a `TeacherProfile` or `TeacherSchoolAssignment` as verified.
4. **Data Lifecycle:** Automated encrypted backups, teacher-initiated JSON/CSV data export, and full account deletion workflow.
5. **Privacy & Consent:** Versioned privacy policy acceptance tracking on `Users`.

## Proposed Data Entities (12 Entities)
1. **`Users`**: `id`, `email_or_phone`, `password_hash`, `is_active`, `consent_version`, `consent_at`, `created_at`, `last_login_at`
2. **`TeacherProfiles`**: `id`, `user_id` (FK), `full_name`, `designation`, `subject_focus`, `preferred_lang`, `verification_status` (`unverified`/`pending`/`verified`), `updated_at`
3. **`Districts`**: `id`, `name_gu`, `name_en`, `code`
4. **`Talukas`**: `id`, `district_id` (FK), `name_gu`, `name_en`, `code`
5. **`Schools`**: `id`, `taluka_id` (FK), `school_name`, `school_type`, `reference_code`, `verification_status`
6. **`TeacherSchoolAssignments`**: `id`, `teacher_profile_id` (FK), `school_id` (FK), `role_in_school`, `start_date`, `end_date`, `is_primary`, `verified_by_user_id`
7. **`Diaries`**: `id`, `user_id` (FK), `school_id` (FK nullable), `entry_date`, `standard`, `subject`, `topic`, `activities`, `notes`, `status` (`draft`/`saved`), `updated_at`
8. **`Tasks`**: `id`, `user_id` (FK), `title`, `description`, `due_date`, `priority`, `status` (`pending`/`completed`), `updated_at`
9. **`Notifications`**: `id`, `target_user_id` / `scope_type`, `title`, `body`, `category`, `is_read`, `created_at`
10. **`SupportRequests`**: `id`, `user_id` (FK nullable), `contact_name`, `topic`, `message`, `status`, `created_at`
11. **`RoleAssignments`**: `id`, `user_id` (FK), `role_name` (`Teacher`/`Principal`/`CRC`/`BRC`/`DEO`/`DPEO`), `scope_entity_type`, `scope_entity_id`, `granted_by`, `granted_at`, `revoked_at`
12. **`AuditLogs`**: `id`, `actor_user_id`, `action`, `target_entity`, `target_id`, `ip_hash`, `metadata_json`, `created_at`
