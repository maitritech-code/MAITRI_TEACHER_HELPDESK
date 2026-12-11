(function () {
  "use strict";

  const STORAGE_KEY = "maitri_timetable_v1";
  const DAY_NAMES = ["સોમવાર (Mon)", "મંગળવાર (Tue)", "બુધવાર (Wed)", "ગુરુવાર (Thu)", "શુક્રવાર (Fri)", "શનિવાર (Sat)"];
  const { escHtml, showToast, saveLocal, loadLocal, clearLocal, showError } = window.MaitriUtils;

  const SAMPLE_STATE = {
    schoolName: "શ્રી નમૂના પ્રાથમિક શાળા (Demo School)",
    academicYear: "2026-27",
    daysCount: 6,
    periodsPerDay: 8,
    satPeriods: 5,
    recessAfter: 4,
    classes: ["ધોરણ ૬", "ધોરણ ૭", "ધોરણ ૮"],
    allocations: [
      { id: 1, className: "ધોરણ ૬", subject: "ગુજરાતી", teacher: "મીરાબેન (Demo)", quota: 8 },
      { id: 2, className: "ધોરણ ૬", subject: "ગણિત", teacher: "રાજેશભાઈ (Demo)", quota: 8 },
      { id: 3, className: "ધોરણ ૬", subject: "વિજ્ઞાન", teacher: "કેતનભાઈ (Demo)", quota: 7 },
      { id: 4, className: "ધોરણ ૬", subject: "અંગ્રેજી", teacher: "હેતલબેન (Demo)", quota: 7 },
      { id: 5, className: "ધોરણ ૬", subject: "સા. વિજ્ઞાન", teacher: "પ્રવીણભાઈ (Demo)", quota: 7 },
      { id: 6, className: "ધોરણ ૬", subject: "હિન્દી/સંસ્કૃત", teacher: "મીરાબેન (Demo)", quota: 6 },
      { id: 7, className: "ધોરણ ૭", subject: "ગણિત", teacher: "રાજેશભાઈ (Demo)", quota: 8 },
      { id: 8, className: "ધોરણ ૭", subject: "વિજ્ઞાન", teacher: "કેતનભાઈ (Demo)", quota: 8 },
      { id: 9, className: "ધોરણ ૭", subject: "ગુજરાતી", teacher: "મીરાબેન (Demo)", quota: 8 },
      { id: 10, className: "ધોરણ ૭", subject: "અંગ્રેજી", teacher: "હેતલબેન (Demo)", quota: 7 },
      { id: 11, className: "ધોરણ ૭", subject: "સા. વિજ્ઞાન", teacher: "પ્રવીણભાઈ (Demo)", quota: 7 },
      { id: 12, className: "ધોરણ ૮", subject: "વિજ્ઞાન", teacher: "કેતનભાઈ (Demo)", quota: 8 },
      { id: 13, className: "ધોરણ ૮", subject: "ગણિત", teacher: "રાજેશભાઈ (Demo)", quota: 8 },
      { id: 14, className: "ધોરણ ૮", subject: "અંગ્રેજી", teacher: "હેતલબેન (Demo)", quota: 8 },
      { id: 15, className: "ધોરણ ૮", subject: "સા. વિજ્ઞાન", teacher: "પ્રવીણભાઈ (Demo)", quota: 8 },
      { id: 16, className: "ધોરણ ૮", subject: "ગુજરાતી", teacher: "મીરાબેન (Demo)", quota: 7 }
    ],
    schedule: {}, // schedule[className][dayIdx][periodIdx] = { subject, teacher }
    viewMode: "class",
    filterKey: "ALL"
  };

  let state = loadLocal(STORAGE_KEY, null) || {
    schoolName: "",
    academicYear: "2026-27",
    daysCount: 6,
    periodsPerDay: 8,
    satPeriods: 5,
    recessAfter: 4,
    classes: ["ધોરણ ૬", "ધોરણ ૭", "ધોરણ ૮"],
    allocations: [],
    schedule: {},
    viewMode: "class",
    filterKey: "ALL"
  };

  const els = {
    school: document.getElementById("tt-school"),
    year: document.getElementById("tt-year"),
    days: document.getElementById("tt-days"),
    periods: document.getElementById("tt-periods"),
    satPeriods: document.getElementById("tt-sat-periods"),
    recess: document.getElementById("tt-recess"),
    classes: document.getElementById("tt-classes"),
    alClass: document.getElementById("al-class"),
    alSubject: document.getElementById("al-subject"),
    alTeacher: document.getElementById("al-teacher"),
    alQuota: document.getElementById("al-quota"),
    allocTbody: document.getElementById("alloc-tbody"),
    clashBadge: document.getElementById("tt-clash-badge"),
    filterSelect: document.getElementById("tt-filter-select"),
    a4: document.getElementById("tt-a4")
  };

  function getMaxPeriodsForDay(dIdx) {
    if (dIdx === 5 && state.daysCount === 6) {
      return Math.min(state.periodsPerDay, state.satPeriods);
    }
    return state.periodsPerDay;
  }

  function syncInputs() {
    els.school.value = state.schoolName || "";
    els.year.value = state.academicYear || "2026-27";
    els.days.value = String(state.daysCount || 6);
    els.periods.value = String(state.periodsPerDay || 8);
    els.satPeriods.value = String(state.satPeriods || 5);
    els.recess.value = String(state.recessAfter != null ? state.recessAfter : 4);
    els.classes.value = (state.classes || []).join(", ");

    els.alClass.innerHTML = (state.classes || []).map(c => `<option value="${escHtml(c)}">${escHtml(c)}</option>`).join("");
    document.querySelectorAll(".tt-view-btn").forEach(b => {
      const active = b.getAttribute("data-view") === state.viewMode;
      b.classList.toggle("active", active);
      b.classList.toggle("mt-btn-primary", active);
      b.classList.toggle("mt-btn-outline", !active);
    });
  }

  function detectClashes() {
    const clashes = new Set(); // key: `${day}-${period}-${teacher}`
    const slotTeachers = {};
    for (const cls of state.classes) {
      const grid = state.schedule[cls] || {};
      for (let d = 0; d < state.daysCount; d++) {
        const dayRow = grid[d] || {};
        for (let p = 0; p < getMaxPeriodsForDay(d); p++) {
          const cell = dayRow[p];
          if (cell && cell.teacher) {
            const k = `${d}-${p}-${cell.teacher}`;
            slotTeachers[k] = (slotTeachers[k] || 0) + 1;
            if (slotTeachers[k] > 1) clashes.add(k);
          }
        }
      }
    }
    return clashes;
  }

  function generateClashFreeSchedule() {
    if (!state.classes.length || !state.allocations.length) {
      showError("tt-error", "કૃપા કરીને ઓછામાં ઓછો ૧ વર્ગ અને ૧ શિક્ષક ફાળવણી ઉમેરો.");
      return;
    }
    showError("tt-error", "");

    const sched = {};
    state.classes.forEach(c => { sched[c] = {}; });

    // Track teacher busy[teacher][day][period]
    const busy = {};
    const isBusy = (t, d, p) => Boolean(busy[t] && busy[t][d] && busy[t][d][p]);
    const markBusy = (t, d, p) => {
      busy[t] = busy[t] || {};
      busy[t][d] = busy[t][d] || {};
      busy[t][d][p] = true;
    };

    // Build all candidate slots per class in round-robin day order for balanced spread
    const sortedAllocs = [...state.allocations].sort((a, b) => b.quota - a.quota);
    let unplaced = 0;

    for (const alloc of sortedAllocs) {
      if (!sched[alloc.className]) continue;
      let remaining = Number(alloc.quota || 0);
      // Track how many times this subject appears on each day for this class
      const daySubjCount = Array(state.daysCount).fill(0);

      // Pass 1: at most 1 period/day, spreading across days
      for (let round = 0; round < 3 && remaining > 0; round++) {
        const maxPerDay = round === 0 ? 1 : (round === 1 ? 2 : 8);
        for (let p = 0; p < state.periodsPerDay && remaining > 0; p++) {
          for (let d = 0; d < state.daysCount && remaining > 0; d++) {
            if (p >= getMaxPeriodsForDay(d)) continue;
            if (daySubjCount[d] >= maxPerDay) continue;
            if (sched[alloc.className][d] && sched[alloc.className][d][p]) continue;
            if (isBusy(alloc.teacher, d, p)) continue;

            sched[alloc.className][d] = sched[alloc.className][d] || {};
            sched[alloc.className][d][p] = { subject: alloc.subject, teacher: alloc.teacher };
            markBusy(alloc.teacher, d, p);
            daySubjCount[d] += 1;
            remaining -= 1;
          }
        }
      }
      if (remaining > 0) unplaced += remaining;
    }

    state.schedule = sched;
    saveLocal(STORAGE_KEY, state);
    renderAll();
    if (unplaced > 0) {
      showError("tt-error", `નોંધ: ${unplaced} તાસ શિક્ષકની ઉપલબ્ધતા/કુલ તાસ મર્યાદાને કારણે મૂકી શકાયા નથી. તાસ સંખ્યા ચકાસો.`);
    } else {
      showToast("ક્લેશ-ફ્રી ટાઇમટેબલ તૈયાર થયું! (0 conflicts)");
    }
  }

  function renderAllocTable() {
    if (!state.allocations.length) {
      els.allocTbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:#64748b;">કોઈ ફાળવણી ઉમેરેલ નથી. "Load Sample" અથવા ઉપરથી ઉમેરો.</td></tr>';
      return;
    }
    els.allocTbody.innerHTML = state.allocations.map((a, idx) => `
      <tr>
        <td>${escHtml(a.className)}</td>
        <td>${escHtml(a.subject)}</td>
        <td>${escHtml(a.teacher)}</td>
        <td><strong>${a.quota}</strong></td>
        <td><button class="mt-btn mt-btn-danger mt-btn-sm" data-del-alloc="${idx}" type="button">✕</button></td>
      </tr>
    `).join("");
  }

  function updateFilterOptions() {
    const teachers = [...new Set(state.allocations.map(a => a.teacher).filter(Boolean))];
    let opts = '<option value="ALL">બધા દર્શાવો (Show All)</option>';
    if (state.viewMode === "class") {
      opts += state.classes.map(c => `<option value="${escHtml(c)}">${escHtml(c)}</option>`).join("");
    } else if (state.viewMode === "teacher") {
      opts += teachers.map(t => `<option value="${escHtml(t)}">${escHtml(t)}</option>`).join("");
    }
    els.filterSelect.innerHTML = opts;
    if ([...els.filterSelect.options].some(o => o.value === state.filterKey)) {
      els.filterSelect.value = state.filterKey;
    } else {
      state.filterKey = "ALL";
      els.filterSelect.value = "ALL";
    }
    els.filterSelect.style.display = state.viewMode === "workload" ? "none" : "inline-block";
  }

  function renderPreview() {
    const clashes = detectClashes();
    els.clashBadge.textContent = clashes.size === 0 ? "✓ 0 Clashes" : `⚠ ${clashes.size} Clash(es) Detected`;
    els.clashBadge.className = clashes.size === 0 ? "tt-badge-ok" : "tt-badge-clash";

    const header = `
      <div style="text-align:center;border-bottom:2px solid #0f3d5e;padding-bottom:6px;margin-bottom:10px;">
        <div style="font-size:14pt;font-weight:700;">${escHtml(state.schoolName || "શાળાનું નામ (School Name)")}</div>
        <div style="font-size:10.5pt;font-weight:600;">શાળા સમયપત્રક (Timetable) • વર્ષ: ${escHtml(state.academicYear || "")}</div>
      </div>
    `;

    if (state.viewMode === "workload") {
      const map = {};
      state.allocations.forEach(a => {
        map[a.teacher] = map[a.teacher] || { planned: 0, scheduled: 0, subjects: new Set(), classes: new Set() };
        map[a.teacher].planned += Number(a.quota || 0);
        map[a.teacher].subjects.add(a.subject);
        map[a.teacher].classes.add(a.className);
      });
      for (const cls of state.classes) {
        const g = state.schedule[cls] || {};
        for (let d = 0; d < state.daysCount; d++) {
          for (let p = 0; p < getMaxPeriodsForDay(d); p++) {
            const c = g[d] && g[d][p];
            if (c && c.teacher && map[c.teacher]) map[c.teacher].scheduled += 1;
          }
        }
      }
      const rows = Object.entries(map).map(([t, v]) => `
        <tr>
          <td><strong>${escHtml(t)}</strong></td>
          <td>${escHtml([...v.classes].join(", "))}</td>
          <td>${escHtml([...v.subjects].join(", "))}</td>
          <td>${v.planned}</td>
          <td>${v.scheduled}</td>
        </tr>
      `).join("");
      els.a4.innerHTML = `${header}<h4 style="margin:6px 0;">શિક્ષક કાર્યભાર સારાંશ (Teacher Weekly Workload)</h4>
        <table class="tt-grid-table">
          <thead><tr><th>શિક્ષક</th><th>ધોરણ</th><th>વિષય</th><th>આયોજિત તાસ</th><th>ગોઠવાયેલ તાસ</th></tr></thead>
          <tbody>${rows || '<tr><td colspan="5">કોઈ ડેટા નથી</td></tr>'}</tbody>
        </table>`;
      return;
    }

    if (state.viewMode === "teacher") {
      const teachers = [...new Set(state.allocations.map(a => a.teacher).filter(Boolean))];
      const showList = state.filterKey === "ALL" ? teachers : teachers.filter(t => t === state.filterKey);
      const blocks = showList.map(tchr => {
        let pHeaders = "";
        for (let p = 0; p < state.periodsPerDay; p++) {
          if (state.recessAfter > 0 && p === state.recessAfter) pHeaders += `<th class="tt-recess-col">RECESS</th>`;
          pHeaders += `<th>તાસ ${p + 1}</th>`;
        }
        let bodyRows = "";
        for (let d = 0; d < state.daysCount; d++) {
          const maxP = getMaxPeriodsForDay(d);
          let tds = `<td style="font-weight:700;">${DAY_NAMES[d]}</td>`;
          for (let p = 0; p < state.periodsPerDay; p++) {
            if (state.recessAfter > 0 && p === state.recessAfter) {
              if (d === 0) tds += `<td class="tt-recess-col" rowspan="${state.daysCount}">વિરામ / RECESS</td>`;
            }
            if (p >= maxP) {
              tds += `<td style="background:#f1f5f9;color:#94a3b8;">—</td>`;
            } else {
              const matches = [];
              for (const cls of state.classes) {
                const c = state.schedule[cls] && state.schedule[cls][d] && state.schedule[cls][d][p];
                if (c && c.teacher === tchr) matches.push(`${cls}: ${c.subject}`);
              }
              const clash = matches.length > 1;
              tds += `<td class="${clash ? "tt-cell-clash" : ""}">${matches.length ? escHtml(matches.join(" | ")) : '<span style="color:#94a3b8;">Free</span>'}</td>`;
            }
          }
          bodyRows += `<tr>${tds}</tr>`;
        }
        return `<div style="margin-bottom:16px;page-break-inside:avoid;">
          <h4 style="margin:6px 0;">👨‍🏫 શિક્ષક: ${escHtml(tchr)}</h4>
          <table class="tt-grid-table"><thead><tr><th>વાર / તાસ</th>${pHeaders}</tr></thead><tbody>${bodyRows}</tbody></table>
        </div>`;
      }).join("");
      els.a4.innerHTML = header + (blocks || '<p style="text-align:center;color:#64748b;">પહેલાં ઓટો ટાઇમટેબલ બનાવો.</p>');
      return;
    }

    // Class-wise view (with inline manual editor dropdown)
    const showClasses = state.filterKey === "ALL" ? state.classes : state.classes.filter(c => c === state.filterKey);
    const blocks = showClasses.map(cls => {
      const clsAllocs = state.allocations.filter(a => a.className === cls);
      let pHeaders = "";
      for (let p = 0; p < state.periodsPerDay; p++) {
        if (state.recessAfter > 0 && p === state.recessAfter) pHeaders += `<th class="tt-recess-col">RECESS</th>`;
        pHeaders += `<th>તાસ ${p + 1}</th>`;
      }
      let bodyRows = "";
      for (let d = 0; d < state.daysCount; d++) {
        const maxP = getMaxPeriodsForDay(d);
        let tds = `<td style="font-weight:700;">${DAY_NAMES[d]}</td>`;
        for (let p = 0; p < state.periodsPerDay; p++) {
          if (state.recessAfter > 0 && p === state.recessAfter) {
            if (d === 0) tds += `<td class="tt-recess-col" rowspan="${state.daysCount}">વિરામ / RECESS</td>`;
          }
          if (p >= maxP) {
            tds += `<td style="background:#f1f5f9;color:#94a3b8;">—</td>`;
          } else {
            const cell = state.schedule[cls] && state.schedule[cls][d] && state.schedule[cls][d][p];
            const isClash = cell && clashes.has(`${d}-${p}-${cell.teacher}`);
            const optList = `<option value="">-- ખાલી --</option>` + clsAllocs.map(a => {
              const val = JSON.stringify({ subject: a.subject, teacher: a.teacher });
              const sel = cell && cell.subject === a.subject && cell.teacher === a.teacher ? "selected" : "";
              return `<option value='${escHtml(val)}' ${sel}>${escHtml(a.subject)} (${escHtml(a.teacher)})</option>`;
            }).join("");
            tds += `<td class="${isClash ? "tt-cell-clash" : ""}">
              <div class="tt-cell-subj">${cell ? escHtml(cell.subject) : "—"}</div>
              <div class="tt-cell-tchr">${cell ? escHtml(cell.teacher) : ""}</div>
              <select class="tt-cell-select" data-cls="${escHtml(cls)}" data-d="${d}" data-p="${p}">${optList}</select>
            </td>`;
          }
        }
        bodyRows += `<tr>${tds}</tr>`;
      }
      return `<div style="margin-bottom:18px;page-break-inside:avoid;">
        <h4 style="margin:6px 0;">🏫 ${escHtml(cls)} નું સમયપત્રક</h4>
        <table class="tt-grid-table"><thead><tr><th>વાર / તાસ</th>${pHeaders}</tr></thead><tbody>${bodyRows}</tbody></table>
      </div>`;
    }).join("");
    els.a4.innerHTML = header + (blocks || '<p style="text-align:center;color:#64748b;">ફાળવણી ઉમેરીને "ઓટો ટાઇમટેબલ બનાવો" પર ક્લિક કરો.</p>');
  }

  function renderAll() {
    renderAllocTable();
    updateFilterOptions();
    renderPreview();
  }

  // Events
  const syncSettings = () => {
    state.schoolName = els.school.value.trim();
    state.academicYear = els.year.value.trim();
    state.daysCount = Number(els.days.value);
    state.periodsPerDay = Number(els.periods.value);
    state.satPeriods = Number(els.satPeriods.value);
    state.recessAfter = Number(els.recess.value);
    state.classes = els.classes.value.split(",").map(s => s.trim()).filter(Boolean);
    saveLocal(STORAGE_KEY, state);
    syncInputs();
    renderAll();
  };

  ["school", "year", "days", "periods", "satPeriods", "recess", "classes"].forEach(k => {
    els[k].addEventListener("change", syncSettings);
  });

  document.getElementById("btn-add-alloc").addEventListener("click", () => {
    const className = els.alClass.value;
    const subject = els.alSubject.value.trim();
    const teacher = els.alTeacher.value.trim();
    const quota = parseInt(els.alQuota.value || "0", 10);
    if (!className || !subject || !teacher || quota < 1) {
      showError("tt-error", "ધોરણ, વિષય, શિક્ષક અને તાસ સંખ્યા યોગ્ય રીતે ભરો.");
      return;
    }
    showError("tt-error", "");
    state.allocations.push({ id: Date.now(), className, subject, teacher, quota });
    els.alSubject.value = "";
    saveLocal(STORAGE_KEY, state);
    renderAll();
    showToast("ફાળવણી ઉમેરાઈ");
  });

  els.allocTbody.addEventListener("click", e => {
    const btn = e.target.closest("[data-del-alloc]");
    if (!btn) return;
    state.allocations.splice(Number(btn.getAttribute("data-del-alloc")), 1);
    saveLocal(STORAGE_KEY, state);
    renderAll();
  });

  els.a4.addEventListener("change", e => {
    const sel = e.target.closest(".tt-cell-select");
    if (!sel) return;
    const cls = sel.getAttribute("data-cls");
    const d = Number(sel.getAttribute("data-d"));
    const p = Number(sel.getAttribute("data-p"));
    state.schedule[cls] = state.schedule[cls] || {};
    state.schedule[cls][d] = state.schedule[cls][d] || {};
    if (sel.value) {
      state.schedule[cls][d][p] = JSON.parse(sel.value);
    } else {
      delete state.schedule[cls][d][p];
    }
    saveLocal(STORAGE_KEY, state);
    renderPreview();
  });

  document.getElementById("btn-generate").addEventListener("click", generateClashFreeSchedule);

  document.querySelectorAll(".tt-view-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.viewMode = btn.getAttribute("data-view");
      state.filterKey = "ALL";
      saveLocal(STORAGE_KEY, state);
      syncInputs();
      renderAll();
    });
  });

  els.filterSelect.addEventListener("change", () => {
    state.filterKey = els.filterSelect.value;
    renderPreview();
  });

  document.getElementById("btn-print").addEventListener("click", () => window.print());

  document.getElementById("btn-sample").addEventListener("click", () => {
    state = JSON.parse(JSON.stringify(SAMPLE_STATE));
    syncInputs();
    generateClashFreeSchedule();
    showToast("નમૂના ડેટા અને ક્લેશ-ફ્રી ટાઇમટેબલ લોડ થયું");
  });

  document.getElementById("btn-reset").addEventListener("click", () => {
    clearLocal(STORAGE_KEY);
    state = {
      schoolName: "", academicYear: "2026-27", daysCount: 6, periodsPerDay: 8,
      satPeriods: 5, recessAfter: 4, classes: ["ધોરણ ૬", "ધોરણ ૭", "ધોરણ ૮"],
      allocations: [], schedule: {}, viewMode: "class", filterKey: "ALL"
    };
    syncInputs();
    renderAll();
    showError("tt-error", "");
    showToast("ડેટા સાફ થયો");
  });

  function buildExportRows() {
    const sheets = [];
    state.classes.forEach(cls => {
      const rows = [["Day / Period", ...Array.from({ length: state.periodsPerDay }, (_, i) => `P${i + 1}`)]];
      for (let d = 0; d < state.daysCount; d++) {
        const r = [DAY_NAMES[d]];
        for (let p = 0; p < state.periodsPerDay; p++) {
          const cell = state.schedule[cls] && state.schedule[cls][d] && state.schedule[cls][d][p];
          r.push(cell ? `${cell.subject} (${cell.teacher})` : "-");
        }
        rows.push(r);
      }
      sheets.push({ name: cls, rows });
    });
    return sheets;
  }

  document.getElementById("btn-export-xlsx").addEventListener("click", () => {
    if (!state.classes.length) return;
    window.MaitriExport.exportXlsx("maitri-timetable.xlsx", buildExportRows());
    showToast("XLSX ફાઇલ ડાઉનલોડ થઈ");
  });

  document.getElementById("btn-export-csv").addEventListener("click", () => {
    const flat = [["Class", "Day", ...Array.from({ length: state.periodsPerDay }, (_, i) => `P${i + 1}`)]];
    buildExportRows().forEach(s => {
      s.rows.slice(1).forEach(r => flat.push([s.name, ...r]));
    });
    window.MaitriExport.exportCsv("maitri-timetable.csv", flat);
    showToast("CSV ફાઇલ ડાઉનલોડ થઈ");
  });

  syncInputs();
  renderAll();
})();
