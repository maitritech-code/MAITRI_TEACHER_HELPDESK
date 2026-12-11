# Maitri Tech Teacher Tools – Feature Reference

All tools are 100% free, zero-login, offline-capable HTML5/CSS3/Vanilla JS utilities located in `08_MAITRI_TEACHER_TOOLS/`, with Gujarati Unicode support, LocalStorage persistence, A4 Print/PDF formatting, and zero-dependency client-side `.xlsx` / `.csv` export (`assets/js/maitri-xlsx.js`).

## Dashboard (`index.html`)
- Real-time bilingual keyword search across tools
- Category filtering (`All Tools`, `Examination`, `School Admin`, `Gujarat Tools`, `Documents`)
- Responsive desktop & mobile card layout
- Curated external links to official Gujarat education portals (`gsebeservice.com`, `sebexam.org`, `vsb.dpegujarat.in`, `diksha.gov.in`) and Stage 1 reference sites

## 1. Question Paper & Exam Blueprint Generator (`tools/question-paper-generator/`)
- Exam header metadata (School, Exam Title, Standard, Subject, Date, Duration, Target Marks, Instructions)
- Question builder supporting Section (A/B/C/D), Question Type (MCQ, Fill in Blank, True/False, Short, Long), Cognitive Objective (Knowledge, Understanding, Application, Skill), Marks, Options, and Answer Key
- Live marks sum validator pill (`Calculated / Target Marks`)
- Up/Down reordering, deletion, JSON Backup & Restore, and `.xlsx` export (`Blueprint_Summary` + `Questions` sheets)
- 3 A4 Print/PDF modes: **Question Paper**, **Answer Key**, **Exam Blueprint Summary**

## 2. Smart Timetable & Teacher Workload Generator (`tools/timetable-generator/`)
- Configurable School Name, Academic Year, Working Days (5 or 6), Periods/Day (6–8), Saturday half-day periods (e.g., 45-period primary structure), and Recess slot
- Teacher & Subject weekly quota allocation builder
- Automated Clash-Free Scheduler preventing teacher double-booking across classes
- Inline manual cell editing with live red clash-detection alert
- 3 A4 Landscape Print/PDF views: **Class-wise**, **Teacher-wise**, **Teacher Weekly Workload**, plus `.xlsx` and `.csv` export

## 3. Exam Result & Marksheet Generator (`tools/result-generator/`)
- Configurable subjects with per-subject Maximum Marks and Passing Marks
- Live entry grid with validation (`0 <= marks <= max`), automatic Total, Percentage (%), Grade (`A1`–`D` / `F`), Pass/Needs Improvement status, and Class Rank (tie-aware)
- Class statistics bar (Total Students, Pass Count, Pass %, Class Average, Highest Score)
- 2 A4 Print/PDF views: **Consolidated Result Register** and **Individual Printable Marksheets** (all or single student), plus `.xlsx` and `.csv` export

## 4. Attendance Register & Leave Report Suite (`tools/attendance-generator/`)
- **Tab 1 – Monthly Attendance Register:** Student or Teacher muster mode, automatic days-in-month & Sunday holiday detection, Boys/Girls counts, clickable `P / A / L / H` status toggle, bulk "Mark Day All Present" and "Toggle Holiday", working-day and % calculations, A4 Landscape Print, `.xlsx` & `.csv` export
- **Tab 2 – Teacher Leave Report & Application:** Bilingual Gujarati/English leave application + Joining Report (`CL / EL / ML / HPL / On Duty`) with automatic inclusive day-count calculation and date validation

## 5. Patrak-A & Formative Assessment Assistant (`tools/patrak-a-assistant/`)
- Customizable Learning Outcomes (*Adhyayan Nishpatti* code + description) entered directly by the teacher
- Student-by-outcome matrix cycling `✓` (Achieved), `~` (Developing), `✗` (Needs Support)
- Automatic student mastery counts and outcome-wise mastery % in A4 Landscape Print + 2-sheet `.xlsx` & `.csv` export

## 6. School Administration & Document Utilities (`tools/document-utilities/`)
- **Letterhead & Notice Maker:** A4 printable school letterhead & notice/circular formatter
- **School Logo Maker:** Customizable Circular Seal or Academic Shield vector logo with instant `.svg` and `.png` download
- **Photo & Signature Resizer:** Client-side HTML5 Canvas image resizer with Passport (`200×230 px`), Signature (`140×60 px`), Square (`300×300 px`), and Custom presets + JPEG/PNG output size indicator
- **Printable Certificate Maker:** A4 Landscape school activity/merit certificate generator
- **Gujarati Text & Numeral Helper:** Word/char/line counter, `0-9 ↔ ૦-૯` numeral converter, whitespace cleaner, clipboard copy
