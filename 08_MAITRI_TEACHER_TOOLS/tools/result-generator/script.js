(function () {
  "use strict";

  const STORAGE_KEY = "maitri_result_gen_v1";
  const { escHtml, showToast, saveLocal, loadLocal, clearLocal, showError } = window.MaitriUtils;

  const SAMPLE_STATE = {
    schoolName: "શ્રી નમૂના પ્રાથમિક શાળા (Demo School)",
    examName: "પ્રથમ સત્રાંત પરીક્ષા – ૨૦૨૬ (Sample)",
    std: "ધોરણ ૭ (અ)",
    teacherName: "શ્રી રાજેશભાઈ પટેલ (Demo)",
    viewMode: "register",
    filterStuId: "ALL",
    subjects: [
      { id: "s1", name: "ગુજરાતી", max: 100, pass: 35 },
      { id: "s2", name: "ગણિત", max: 100, pass: 35 },
      { id: "s3", name: "વિજ્ઞાન", max: 100, pass: 35 },
      { id: "s4", name: "અંગ્રેજી", max: 100, pass: 35 },
      { id: "s5", name: "સા. વિજ્ઞાન", max: 100, pass: 35 }
    ],
    students: [
      { id: 1, roll: "1", name: "આરવ મહેતા (Sample)", marks: { s1: 86, s2: 92, s3: 89, s4: 78, s5: 84 } },
      { id: 2, roll: "2", name: "દિયા પટેલ (Sample)", marks: { s1: 91, s2: 88, s3: 94, s4: 85, s5: 90 } },
      { id: 3, roll: "3", name: "કબીર જોશી (Sample)", marks: { s1: 68, s2: 72, s3: 64, s4: 60, s5: 71 } },
      { id: 4, roll: "4", name: "મીરા ઠાકોર (Sample)", marks: { s1: 54, s2: 31, s3: 48, s4: 45, s5: 52 } },
      { id: 5, roll: "5", name: "રુદ્ર સોલંકી (Sample)", marks: { s1: 77, s2: 80, s3: 75, s4: 72, s5: 79 } }
    ]
  };

  let state = loadLocal(STORAGE_KEY, null) || {
    schoolName: "",
    examName: "",
    std: "",
    teacherName: "",
    viewMode: "register",
    filterStuId: "ALL",
    subjects: [
      { id: "s1", name: "ગુજરાતી", max: 100, pass: 35 },
      { id: "s2", name: "ગણિત", max: 100, pass: 35 },
      { id: "s3", name: "વિજ્ઞાન", max: 100, pass: 35 }
    ],
    students: []
  };

  const els = {
    school: document.getElementById("res-school"),
    exam: document.getElementById("res-exam"),
    std: document.getElementById("res-std"),
    teacher: document.getElementById("res-teacher"),
    subName: document.getElementById("sub-name"),
    subMax: document.getElementById("sub-max"),
    subPass: document.getElementById("sub-pass"),
    subChips: document.getElementById("sub-chips"),
    newRoll: document.getElementById("new-roll"),
    newName: document.getElementById("new-name"),
    thead: document.getElementById("marks-thead"),
    tbody: document.getElementById("marks-tbody"),
    statsBar: document.getElementById("res-stats-bar"),
    stuFilter: document.getElementById("res-stu-filter"),
    a4: document.getElementById("res-a4")
  };

  function calcGrade(pct, passedAll) {
    if (!passedAll) return "F (સુધારણા)";
    if (pct >= 91) return "A1";
    if (pct >= 81) return "A2";
    if (pct >= 71) return "B1";
    if (pct >= 61) return "B2";
    if (pct >= 51) return "C1";
    if (pct >= 41) return "C2";
    return "D";
  }

  function computeResults() {
    const maxTotal = state.subjects.reduce((s, sub) => s + Number(sub.max || 0), 0);
    const computed = state.students.map(stu => {
      let obtained = 0;
      let passedAll = state.subjects.length > 0;
      let failedSubs = [];
      state.subjects.forEach(sub => {
        const raw = stu.marks && stu.marks[sub.id] !== undefined && stu.marks[sub.id] !== "" ? Number(stu.marks[sub.id]) : 0;
        const val = Number.isFinite(raw) ? raw : 0;
        obtained += val;
        if (val < Number(sub.pass || 0)) {
          passedAll = false;
          failedSubs.push(sub.name);
        }
      });
      const pct = maxTotal > 0 ? (obtained / maxTotal) * 100 : 0;
      return {
        ...stu,
        obtained,
        maxTotal,
        pct,
        passedAll,
        failedSubs,
        grade: calcGrade(pct, passedAll),
        status: passedAll ? "PASS" : "NEEDS IMPROVEMENT"
      };
    });

    // Compute rank among passing students (ties share rank)
    const passing = [...computed].filter(c => c.passedAll).sort((a, b) => b.obtained - a.obtained);
    let lastScore = null;
    let lastRank = 0;
    passing.forEach((c, idx) => {
      if (c.obtained !== lastScore) {
        lastRank = idx + 1;
        lastScore = c.obtained;
      }
      c.rank = lastRank;
    });
    const rankMap = new Map(passing.map(p => [p.id, p.rank]));
    computed.forEach(c => { c.rank = rankMap.get(c.id) || "—"; });
    return computed;
  }

  function syncInputs() {
    els.school.value = state.schoolName || "";
    els.exam.value = state.examName || "";
    els.std.value = state.std || "";
    els.teacher.value = state.teacherName || "";
    document.querySelectorAll(".res-view-btn").forEach(b => {
      const active = b.getAttribute("data-view") === state.viewMode;
      b.classList.toggle("active", active);
      b.classList.toggle("mt-btn-primary", active);
      b.classList.toggle("mt-btn-outline", !active);
    });
    els.stuFilter.style.display = state.viewMode === "marksheets" ? "inline-block" : "none";
  }

  function renderChips() {
    els.subChips.innerHTML = state.subjects.map((sub, idx) => `
      <span class="res-chip">
        ${escHtml(sub.name)} (${sub.pass}/${sub.max})
        <button type="button" data-del-sub="${idx}" title="Remove subject">×</button>
      </span>
    `).join("");
  }

  function renderTableAndStats() {
    const rows = computeResults();
    const passCount = rows.filter(r => r.passedAll).length;
    const avgPct = rows.length ? (rows.reduce((s, r) => s + r.pct, 0) / rows.length).toFixed(1) : "0.0";
    const highest = rows.length ? Math.max(...rows.map(r => r.obtained)) : 0;
    els.statsBar.innerHTML = `
      <span class="res-stat-pill">કુલ વિદ્યાર્થી: ${rows.length}</span>
      <span class="res-stat-pill">પાસ (Pass): ${passCount}</span>
      <span class="res-stat-pill">પરિણામ (%): ${rows.length ? ((passCount / rows.length) * 100).toFixed(1) : "0.0"}%</span>
      <span class="res-stat-pill">વર્ગ સરેરાશ: ${avgPct}%</span>
      <span class="res-stat-pill">સૌથી વધુ ગુણ: ${highest}</span>
    `;

    els.thead.innerHTML = `<tr>
      <th>રોલ</th>
      <th>વિદ્યાર્થીનું નામ</th>
      ${state.subjects.map(s => `<th>${escHtml(s.name)}<br><small>(/${s.max})</small></th>`).join("")}
      <th>કુલ</th>
      <th>%</th>
      <th>ગ્રેડ</th>
      <th>ક્રમ</th>
      <th>સ્થિતિ</th>
      <th>Del</th>
    </tr>`;

    if (!rows.length) {
      els.tbody.innerHTML = `<tr><td colspan="${state.subjects.length + 8}" style="text-align:center;color:#64748b;">વિદ્યાર્થી ઉમેરો અથવા "Load Fictional Sample" ક્લિક કરો.</td></tr>`;
    } else {
      els.tbody.innerHTML = rows.map(r => `
        <tr>
          <td>${escHtml(r.roll)}</td>
          <td><strong>${escHtml(r.name)}</strong></td>
          ${state.subjects.map(s => {
            const val = r.marks && r.marks[s.id] !== undefined ? r.marks[s.id] : 0;
            const invalid = val > s.max || val < 0;
            return `<td><input class="mark-input ${invalid ? "invalid" : ""}" type="number" min="0" max="${s.max}" data-stu="${r.id}" data-sub="${s.id}" value="${val}"></td>`;
          }).join("")}
          <td><strong>${r.obtained}/${r.maxTotal}</strong></td>
          <td>${r.pct.toFixed(1)}%</td>
          <td><strong>${r.grade}</strong></td>
          <td>${r.rank}</td>
          <td style="color:${r.passedAll ? "#047857" : "#b91c1c"};font-weight:700;">${r.passedAll ? "PASS" : "IMPROVE"}</td>
          <td><button class="mt-btn mt-btn-danger mt-btn-sm" data-del-stu="${r.id}" type="button">✕</button></td>
        </tr>
      `).join("");
    }

    // Update student filter dropdown
    els.stuFilter.innerHTML = '<option value="ALL">બધી માર્કશીટ (All Students)</option>' +
      rows.map(r => `<option value="${r.id}">${escHtml(r.roll)} - ${escHtml(r.name)}</option>`).join("");
    if ([...els.stuFilter.options].some(o => o.value === String(state.filterStuId))) {
      els.stuFilter.value = String(state.filterStuId);
    } else {
      state.filterStuId = "ALL";
    }
  }

  function renderPreview() {
    const rows = computeResults();
    const header = `
      <div style="text-align:center;border-bottom:2px solid #0f3d5e;padding-bottom:6px;margin-bottom:10px;">
        <div style="font-size:14pt;font-weight:700;">${escHtml(state.schoolName || "શાળાનું નામ (School Name)")}</div>
        <div style="font-size:11pt;font-weight:700;">${escHtml(state.examName || "પરીક્ષા પરિણામ પત્રક")}</div>
        <div style="font-size:9.5pt;">ધોરણ: ${escHtml(state.std || "—")} &nbsp;|&nbsp; વર્ગ શિક્ષક: ${escHtml(state.teacherName || "—")}</div>
      </div>
    `;

    if (state.viewMode === "marksheets") {
      const list = state.filterStuId === "ALL" ? rows : rows.filter(r => String(r.id) === String(state.filterStuId));
      els.a4.innerHTML = list.map(r => `
        <div class="marksheet-card">
          ${header}
          <div style="display:flex;justify-content:space-between;margin:6px 0;font-size:10.5pt;">
            <span><strong>વિદ્યાર્થીનું નામ:</strong> ${escHtml(r.name)}</span>
            <span><strong>રોલ નંબર:</strong> ${escHtml(r.roll)}</span>
          </div>
          <table class="res-print-table">
            <thead><tr><th>વિષય (Subject)</th><th>મહત્તમ ગુણ</th><th>પાસ ગુણ</th><th>મેળવેલ ગુણ</th><th>પરિણામ</th></tr></thead>
            <tbody>
              ${state.subjects.map(s => {
                const m = r.marks && r.marks[s.id] !== undefined ? Number(r.marks[s.id]) : 0;
                const ok = m >= Number(s.pass || 0);
                return `<tr>
                  <td style="text-align:left;">${escHtml(s.name)}</td>
                  <td>${s.max}</td>
                  <td>${s.pass}</td>
                  <td><strong>${m}</strong></td>
                  <td style="color:${ok ? "#065f46" : "#991b1b"};">${ok ? "Pass" : "Needs Help"}</td>
                </tr>`;
              }).join("")}
              <tr>
                <th style="text-align:left;">કુલ (Total)</th>
                <th>${r.maxTotal}</th>
                <th>—</th>
                <th>${r.obtained}</th>
                <th>${r.pct.toFixed(2)}% | ગ્રેડ: ${r.grade} | ક્રમ: ${r.rank}</th>
              </tr>
            </tbody>
          </table>
          <div style="margin-top:8px;font-size:9.5pt;"><strong>અભિપ્રાય / પરિણામ:</strong> ${r.passedAll ? "ઉત્તીર્ણ (PASS)" : `સુધારણા જરૂરી (${escHtml(r.failedSubs.join(", "))})`}</div>
          <div class="marksheet-sign-row">
            <span>વાલીની સહી</span>
            <span>વર્ગ શિક્ષકની સહી</span>
            <span>આચાર્યની સહી</span>
          </div>
        </div>
      `).join("") || '<p style="text-align:center;color:#64748b;">માર્કશીટ જોવા માટે વિદ્યાર્થીઓ ઉમેરો.</p>';
      return;
    }

    // Consolidated Result Register
    els.a4.innerHTML = `
      ${header}
      <table class="res-print-table">
        <thead>
          <tr>
            <th>રોલ</th>
            <th style="text-align:left;">વિદ્યાર્થીનું નામ</th>
            ${state.subjects.map(s => `<th>${escHtml(s.name)}<br>(${s.max})</th>`).join("")}
            <th>કુલ (${rows[0] ? rows[0].maxTotal : 0})</th>
            <th>ટકા (%)</th>
            <th>ગ્રેડ</th>
            <th>ક્રમ</th>
            <th>પરિણામ</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map(r => `<tr>
            <td>${escHtml(r.roll)}</td>
            <td style="text-align:left;">${escHtml(r.name)}</td>
            ${state.subjects.map(s => {
              const m = r.marks && r.marks[s.id] !== undefined ? Number(r.marks[s.id]) : 0;
              return `<td style="${m < s.pass ? "color:#991b1b;font-weight:700;" : ""}">${m}</td>`;
            }).join("")}
            <td><strong>${r.obtained}</strong></td>
            <td>${r.pct.toFixed(1)}%</td>
            <td>${r.grade}</td>
            <td>${r.rank}</td>
            <td>${r.passedAll ? "PASS" : "IMPROVE"}</td>
          </tr>`).join("")}
        </tbody>
      </table>
      <div class="marksheet-sign-row" style="margin-top:36px;">
        <span>વર્ગ શિક્ષકની સહી</span>
        <span>આચાર્યની સહી</span>
      </div>
    `;
  }

  function renderAll() {
    renderChips();
    renderTableAndStats();
    renderPreview();
  }

  // Event bindings
  const syncMeta = () => {
    state.schoolName = els.school.value.trim();
    state.examName = els.exam.value.trim();
    state.std = els.std.value.trim();
    state.teacherName = els.teacher.value.trim();
    saveLocal(STORAGE_KEY, state);
    renderPreview();
  };
  ["school", "exam", "std", "teacher"].forEach(k => els[k].addEventListener("input", syncMeta));

  document.getElementById("btn-add-sub").addEventListener("click", () => {
    const name = els.subName.value.trim();
    const max = parseInt(els.subMax.value || "0", 10);
    const pass = parseInt(els.subPass.value || "0", 10);
    if (!name || max < 1 || pass < 0 || pass > max) {
      showError("res-error", "વિષયનું નામ, મહત્તમ ગુણ (>0) અને પાસ ગુણ (0..max) યોગ્ય ભરો.");
      return;
    }
    showError("res-error", "");
    state.subjects.push({ id: "s_" + Date.now(), name, max, pass });
    els.subName.value = "";
    saveLocal(STORAGE_KEY, state);
    renderAll();
  });

  els.subChips.addEventListener("click", e => {
    const btn = e.target.closest("[data-del-sub]");
    if (!btn) return;
    if (state.subjects.length <= 1) {
      showError("res-error", "ઓછામાં ઓછો ૧ વિષય રાખવો જરૂરી છે.");
      return;
    }
    state.subjects.splice(Number(btn.getAttribute("data-del-sub")), 1);
    saveLocal(STORAGE_KEY, state);
    renderAll();
  });

  document.getElementById("btn-add-stu").addEventListener("click", () => {
    const roll = els.newRoll.value.trim() || String(state.students.length + 1);
    const name = els.newName.value.trim();
    if (!name) {
      showError("res-error", "વિદ્યાર્થીનું નામ લખો (Please enter student name).");
      return;
    }
    showError("res-error", "");
    const marks = {};
    state.subjects.forEach(s => { marks[s.id] = 0; });
    state.students.push({ id: Date.now(), roll, name, marks });
    els.newRoll.value = "";
    els.newName.value = "";
    saveLocal(STORAGE_KEY, state);
    renderAll();
  });

  els.tbody.addEventListener("input", e => {
    const inp = e.target.closest(".mark-input");
    if (!inp) return;
    const stuId = Number(inp.getAttribute("data-stu"));
    const subId = inp.getAttribute("data-sub");
    const sub = state.subjects.find(s => s.id === subId);
    const val = Number(inp.value || 0);
    const stu = state.students.find(s => s.id === stuId);
    if (!stu) return;
    if (sub && (val > sub.max || val < 0)) {
      inp.classList.add("invalid");
      showError("res-error", `${sub.name} ના ગુણ 0 થી ${sub.max} વચ્ચે હોવા જોઈએ.`);
    } else {
      inp.classList.remove("invalid");
      showError("res-error", "");
    }
    stu.marks[subId] = val;
    saveLocal(STORAGE_KEY, state);
    // Update computed cells without recreating input focus
    renderPreview();
    const rows = computeResults();
    const r = rows.find(x => x.id === stuId);
    if (r) {
      const tr = inp.closest("tr");
      const tds = tr.querySelectorAll("td");
      const offset = 2 + state.subjects.length;
      tds[offset].innerHTML = `<strong>${r.obtained}/${r.maxTotal}</strong>`;
      tds[offset + 1].textContent = `${r.pct.toFixed(1)}%`;
      tds[offset + 2].innerHTML = `<strong>${r.grade}</strong>`;
      tds[offset + 3].textContent = String(r.rank);
      tds[offset + 4].textContent = r.passedAll ? "PASS" : "IMPROVE";
      tds[offset + 4].style.color = r.passedAll ? "#047857" : "#b91c1c";
    }
  });

  els.tbody.addEventListener("click", e => {
    const btn = e.target.closest("[data-del-stu]");
    if (!btn) return;
    const stuId = Number(btn.getAttribute("data-del-stu"));
    state.students = state.students.filter(s => s.id !== stuId);
    saveLocal(STORAGE_KEY, state);
    renderAll();
  });

  document.querySelectorAll(".res-view-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.viewMode = btn.getAttribute("data-view");
      saveLocal(STORAGE_KEY, state);
      syncInputs();
      renderPreview();
    });
  });

  els.stuFilter.addEventListener("change", () => {
    state.filterStuId = els.stuFilter.value;
    renderPreview();
  });

  document.getElementById("btn-print").addEventListener("click", () => window.print());

  document.getElementById("btn-sample").addEventListener("click", () => {
    state = JSON.parse(JSON.stringify(SAMPLE_STATE));
    saveLocal(STORAGE_KEY, state);
    syncInputs();
    renderAll();
    showError("res-error", "");
    showToast("નમૂના પરિણામ ડેટા લોડ થયો (Fictional sample data)");
  });

  document.getElementById("btn-reset").addEventListener("click", () => {
    clearLocal(STORAGE_KEY);
    state = {
      schoolName: "", examName: "", std: "", teacherName: "",
      viewMode: "register", filterStuId: "ALL",
      subjects: [
        { id: "s1", name: "ગુજરાતી", max: 100, pass: 35 },
        { id: "s2", name: "ગણિત", max: 100, pass: 35 },
        { id: "s3", name: "વિજ્ઞાન", max: 100, pass: 35 }
      ],
      students: []
    };
    syncInputs();
    renderAll();
    showError("res-error", "");
    showToast("બધો ડેટા સાફ થયો");
  });

  function buildExportTable() {
    const rows = computeResults();
    const out = [["Roll No", "Student Name", ...state.subjects.map(s => `${s.name} (/${s.max})`), "Total Obtained", "Max Total", "Percentage", "Grade", "Rank", "Status"]];
    rows.forEach(r => {
      out.push([
        r.roll,
        r.name,
        ...state.subjects.map(s => Number(r.marks[s.id] || 0)),
        r.obtained,
        r.maxTotal,
        Number(r.pct.toFixed(2)),
        r.grade,
        r.rank,
        r.status
      ]);
    });
    return out;
  }

  document.getElementById("btn-export-xlsx").addEventListener("click", () => {
    if (!state.students.length) { showError("res-error", "ઓછામાં ઓછો ૧ વિદ્યાર્થી ઉમેરો."); return; }
    window.MaitriExport.exportXlsx("maitri-exam-results.xlsx", [{ name: "Exam_Results", rows: buildExportTable() }]);
    showToast("XLSX ફાઇલ ડાઉનલોડ થઈ");
  });

  document.getElementById("btn-export-csv").addEventListener("click", () => {
    if (!state.students.length) { showError("res-error", "ઓછામાં ઓછો ૧ વિદ્યાર્થી ઉમેરો."); return; }
    window.MaitriExport.exportCsv("maitri-exam-results.csv", buildExportTable());
    showToast("CSV ફાઇલ ડાઉનલોડ થઈ");
  });

  syncInputs();
  renderAll();
})();
