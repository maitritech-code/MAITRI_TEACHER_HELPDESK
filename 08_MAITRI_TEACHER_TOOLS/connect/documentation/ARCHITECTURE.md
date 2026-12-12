# Teacher Connect – Architecture (`08_MAITRI_TEACHER_TOOLS/connect/`)

## Overview
Phase 4 extends **Maitri Tech – Teacher Helpdesk** inside the existing Vercel static output directory (`08_MAITRI_TEACHER_TOOLS/`) without altering `vercel.json`, `buildCommand: null`, or the 6 public zero-login tools.

## Directory & Route Map (Vercel Static Hosting)
- `/index.html` → Original Public Teacher Tools Dashboard (6 tools + Teacher Connect navigation link)
- `/connect/` (`connect/index.html`) → Public Teacher Connect landing page
- `/connect/auth/login.html` → Login prototype UI (no real auth, no local password storage)
- `/connect/auth/register.html` → Teacher registration intake prototype UI
- `/connect/auth/forgot-password.html` → Password recovery prototype UI
- `/connect/teacher/` (`index.html` → `dashboard.html`) → Personal workspace dashboard (DEMO mode)
- `/connect/teacher/profile.html` → Teacher & School profile editor (`#school` anchor)
- `/connect/teacher/diary.html` → Daily Teaching Diary (CRUD + draft/saved + search/filter)
- `/connect/teacher/tasks.html` → Personal Task Manager (CRUD + priority/status + summary)
- `/connect/teacher/documents.html` → Relative shortcuts to existing Public Tools (no duplicate generators)
- `/connect/teacher/resources.html` → Official Gujarat/India education portal links
- `/connect/teacher/notifications.html` → DEMO notifications preview
- `/connect/support/` (`connect/support/index.html`) → FAQ & prototype support form

## Frontend Modules
- `assets/css/{connect-core.css,connect-dashboard.css,connect-responsive.css}`: Modular SaaS styling (white/light surface, navy primary, gold accents, responsive mobile drawer).
- `assets/js/i18n.js`: Gujarati (`gu` default), Hindi (`hi`), and English (`en`) translation dictionary and live switcher.
- `assets/js/demo-data.js`: Strictly fictional `DEMO`-labeled seed records.
- `assets/js/connect-app.js`: LocalStorage demo persistence (`maitri_connect_demo_v1`) + honest `AuthServiceAdapter` stub returning `BACKEND_NOT_CONFIGURED`.
- `assets/js/navigation.js`: Shared public navbar and 10-link workspace sidebar renderer.
- `assets/js/dashboard.js`: Workspace dashboard widgets and KPI renderer.

## Upward Hierarchy Roadmap
`Teacher → School → CRC → BRC → DEO → DPEO` — Phase 4 builds the individual **Teacher** UI layer first; higher administrative scopes depend on Phase 5 server-side RBAC and verification workflows.
