(function () {
  "use strict";

  const STORAGE_KEY = "maitri_patrak_a_v1";
  const LEVELS = [
    { code: "✓", cls: "pa-ACH", label: "સિદ્ધ (Achieved)" },
    { code: "~", cls: "pa-DEV", label: "પ્રયત્નશીલ (Developing)" },
    { code: "✗", cls: "pa-SUP", label: "મદદ જરૂરી (Needs Support)" }
  ];
  const { escHtml, showToast, saveLocal, loadLocal, clearLocal, showError } = window.MaitriUtils;

  const SAMPLE_STATE = {
    schoolName: "શ્રી નમૂના પ્રાથમિક શાળા (Demo School)",
    std: "ધોરણ ૫",
    subject: "ગુજરાતી",
    term: "પ્રથમ સત્ર 2026-27",
    outcomes: [
      { id: "lo1", code: "LO-1", desc: "સાંભળેલી વાર્તા કે પ્રસંગનું પોતાના શબ્દોમાં વર્ણન કરે છે." },
      { id: "lo2", code: "LO-2", desc: "અજાણ્યો ફકરો સમજપૂર્વક વાંચી પ્રશ્નોના જવાબ આપે છે." },
      { id: "lo3", code: "LO-3", desc: "જોડણીની શુદ્ધતા સાથે ૫-૭ વાક્યોનો સ્વતંત્ર ફકરો લખે છે." },
      { id: "lo4", code: "LO-4", desc: "શબ્દકોશના ક્રમ મુજબ શબ્દો ગોઠવે છે અને સમાનાર્થી શબ્દો ઓળખે છે." }
    ],
    students: [
      { id: 1, roll: "1", name: "આરવ મહેતા (Sample)", ratings: { lo1: "✓", lo2: "✓", lo3: "✓", lo4: "✓" } },
      { id: 2, roll: "2", name: "દિયા પટેલ (Sample)", ratings: { lo1: "✓", lo2: "✓", lo3: "~", lo4: "✓" } },
      { id: 3, roll: "3", name: "કબીર જોશી (Sample)", ratings: { lo1: "✓", lo2: "~", lo3: "~", lo4: "✗" } },
      { id: 4, roll: "4", name: "મીરા ઠાકોર (Sample)", ratings: { lo1: "~", lo2: "✗", lo3: "✗", lo4: "~" } }
    ]
  };

  let state = loadLocal(STORAGE_KEY, null) || {
    schoolName: "",
    std: "",
    subject: "",
    term: "પ્રથમ સત્ર 2026-27",
    outcomes: [],
    students: []
  };

  const els = {
    school: document.getElementById("pa-school"),
    std: document.getElementById("pa-std"),
    subject: document.getElementById("pa-subject"),
    term: document.getElementById("pa-term"),
    loCode: document.getElementById("lo-code"),
    loDesc: document.getElementById("lo-desc"),
    loList: document.getElementById("lo-list"),
    stuRoll: document.getElementById("pa-stu-roll"),
    stuName: document.getElementById("pa-stu-name"),
    editTable: document.getElementById("pa-edit-table"),
    a4: document.getElementById("pa-a4")
  };

  function syncInputs() {
    els.school.value = state.schoolName || "";
    els.std.value = state.std || "";
    els.subject.value = state.subject || "";
    els.term.value = state.term || "પ્રથમ સત્ર 2026-27";
  }

  function levelObj(code) {
    return LEVELS.find(l => l.code === code) || LEVELS[0];
  }

  function renderOutcomes() {
    if (!state.outcomes.length) {
      els.loList.innerHTML = '<div style="color:#64748b;font-size:0.86rem;">હજુ કોઈ અધ્યયન નિષ્પત્તિ ઉમેરેલ નથી.</div>';
      return;
    }
    els.loList.innerHTML = state.outcomes.map((o, i) => `
      <div class="pa-lo-item">
        <div><strong>${escHtml(o.code)}:</strong> ${escHtml(o.desc)}</div>
        <button class="mt-btn mt-btn-danger mt-btn-sm" data-del-lo="${i}" type="button">✕</button>
      </div>
    `).join("");
  }

  function renderMatrixAndA4() {
    const los = state.outcomes;
    const stus = state.students;

    let head = `<thead><tr><th>રોલ</th><th>વિદ્યાર્થીનું નામ</th>` +
      los.map(o => `<th title="${escHtml(o.desc)}">${escHtml(o.code)}</th>`).join("") +
      `<th>સિદ્ધ (✓)</th><th>Del</th></tr></thead>`;

    let body = "";
    if (!stus.length || !los.length) {
      body = `<tbody><tr><td colspan="${los.length + 4}" style="text-align:center;color:#64748b;">વિદ્યાર્થીઓ અને અધ્યયન નિષ્પત્તિઓ ઉમેરો અથવા "Load Fictional Sample" ક્લિક કરો.</td></tr></tbody>`;
    } else {
      body = "<tbody>" + stus.map(s => {
        let achieved = 0;
        const cells = los.map(o => {
          const val = (s.ratings && s.ratings[o.id]) || "✓";
          if (val === "✓") achieved += 1;
          const lv = levelObj(val);
          return `<td><button type="button" class="pa-cell-btn ${lv.cls}" data-sid="${s.id}" data-oid="${o.id}">${val}</button></td>`;
        }).join("");
        return `<tr>
          <td>${escHtml(s.roll)}</td>
          <td style="text-align:left;"><strong>${escHtml(s.name)}</strong></td>
          ${cells}
          <td><strong>${achieved}/${los.length}</strong></td>
          <td><button class="mt-btn mt-btn-danger mt-btn-sm" data-del-stu="${s.id}" type="button">✕</button></td>
        </tr>`;
      }).join("") + "</tbody>";
    }
    els.editTable.innerHTML = head + body;

    const sumBar = document.getElementById("pa-summary-bar");
    if (sumBar) {
      let cOk = 0, cMid = 0, cHelp = 0;
      stus.forEach(s => los.forEach(o => {
        const v = (s.ratings && s.ratings[o.id]) || "✓";
        if (v === "✓") cOk += 1;
        else if (v === "~") cMid += 1;
        else cHelp += 1;
      }));
      const totalCells = stus.length * los.length;
      const pctOk = totalCells ? ((cOk / totalCells) * 100).toFixed(1) : "0.0";
      sumBar.innerHTML = `
        <span class="mt-badge mt-badge-lang">વિદ્યાર્થી: ${stus.length} | નિષ્પત્તિ: ${los.length}</span>
        <span class="mt-badge mt-badge-free">✓ સિદ્ધ: ${cOk} (${pctOk}%)</span>
        <span class="mt-badge" style="background:#fef3c7;color:#92400e;">~ પ્રયત્નશીલ: ${cMid}</span>
        <span class="mt-badge" style="background:#fee2e2;color:#b91c1c;">✗ મદદ જરૂરી: ${cHelp}</span>
      `;
    }

    // A4 Printable Matrix + LO Legend + Outcome-wise Mastery Summary
    const loSummary = los.map(o => {
      const ach = stus.filter(s => ((s.ratings && s.ratings[o.id]) || "✓") === "✓").length;
      const pct = stus.length ? ((ach / stus.length) * 100).toFixed(0) : "0";
      return { ...o, ach, pct };
    });

    els.a4.innerHTML = `
      <div style="text-align:center;border-bottom:2px solid #0f3d5e;padding-bottom:6px;margin-bottom:8px;">
        <div style="font-size:13.5pt;font-weight:700;">${escHtml(state.schoolName || "શાળાનું નામ (School Name)")}</div>
        <div style="font-size:11pt;font-weight:700;">રચનાત્મક મૂલ્યાંકન પત્રક (Patrak-A Helper)</div>
        <div style="font-size:9.5pt;">ધોરણ: ${escHtml(state.std || "—")} &nbsp;|&nbsp; વિષય: ${escHtml(state.subject || "—")} &nbsp;|&nbsp; સત્ર: ${escHtml(state.term || "—")}</div>
      </div>

      <table class="pa-print-table">
        <thead>
          <tr>
            <th>ક્રમ/રોલ</th>
            <th style="text-align:left;">વિદ્યાર્થીનું નામ</th>
            ${los.map(o => `<th>${escHtml(o.code)}</th>`).join("")}
            <th>કુલ સિદ્ધ</th>
          </tr>
        </thead>
        <tbody>
          ${stus.map(s => {
            const ach = los.filter(o => ((s.ratings && s.ratings[o.id]) || "✓") === "✓").length;
            return `<tr>
              <td>${escHtml(s.roll)}</td>
              <td style="text-align:left;">${escHtml(s.name)}</td>
              ${los.map(o => `<td>${escHtml((s.ratings && s.ratings[o.id]) || "✓")}</td>`).join("")}
              <td><strong>${ach}/${los.length}</strong></td>
            </tr>`;
          }).join("")}
          <tr>
            <th colspan="2" style="text-align:left;">નિષ્પત્તિ સિદ્ધિ સંખ્યા (%)</th>
            ${loSummary.map(o => `<th>${o.ach}/${stus.length} (${o.pct}%)</th>`).join("")}
            <th>—</th>
          </tr>
        </tbody>
      </table>

      <div style="margin-top:10px;font-size:8.5pt;">
        <strong>અધ્યયન નિષ્પત્તિ યાદી (Learning Outcomes):</strong>
        <ul style="margin:4px 0 6px 18px;padding:0;">
          ${los.map(o => `<li><strong>${escHtml(o.code)}:</strong> ${escHtml(o.desc)}</li>`).join("")}
        </ul>
        <div><strong>સંકેત:</strong> ✓ = સિદ્ધ (Achieved), ~ = પ્રયત્નશીલ (Developing), ✗ = વધારાની મદદ જરૂરી (Needs Support)</div>
      </div>
      <div style="display:flex;justify-content:space-between;margin-top:26px;font-size:9pt;font-weight:600;">
        <span>વિષય શિક્ષકની સહી</span>
        <span>આચાર્યશ્રીની સહી</span>
      </div>
    `;
  }

  function renderAll() {
    renderOutcomes();
    renderMatrixAndA4();
  }

  ["school", "std", "subject", "term"].forEach(k => {
    els[k].addEventListener("input", () => {
      state.schoolName = els.school.value.trim();
      state.std = els.std.value.trim();
      state.subject = els.subject.value.trim();
      state.term = els.term.value.trim();
      saveLocal(STORAGE_KEY, state);
      renderMatrixAndA4();
    });
  });

  document.getElementById("btn-add-lo").addEventListener("click", () => {
    const code = els.loCode.value.trim() || `LO-${state.outcomes.length + 1}`;
    const desc = els.loDesc.value.trim();
    if (!desc) {
      showError("pa-error", "કૃપા કરીને અધ્યયન નિષ્પત્તિનું વર્ણન લખો.");
      return;
    }
    showError("pa-error", "");
    const id = "lo_" + Date.now();
    state.outcomes.push({ id, code, desc });
    state.students.forEach(s => { s.ratings[id] = "✓"; });
    els.loCode.value = "";
    els.loDesc.value = "";
    saveLocal(STORAGE_KEY, state);
    renderAll();
  });

  els.loList.addEventListener("click", e => {
    const btn = e.target.closest("[data-del-lo]");
    if (!btn) return;
    state.outcomes.splice(Number(btn.getAttribute("data-del-lo")), 1);
    saveLocal(STORAGE_KEY, state);
    renderAll();
  });

  document.getElementById("btn-add-stu").addEventListener("click", () => {
    const roll = els.stuRoll.value.trim() || String(state.students.length + 1);
    const name = els.stuName.value.trim();
    if (!name) {
      showError("pa-error", "વિદ્યાર્થીનું નામ લખો.");
      return;
    }
    showError("pa-error", "");
    const ratings = {};
    state.outcomes.forEach(o => { ratings[o.id] = "✓"; });
    state.students.push({ id: Date.now(), roll, name, ratings });
    els.stuRoll.value = "";
    els.stuName.value = "";
    saveLocal(STORAGE_KEY, state);
    renderAll();
  });

  els.editTable.addEventListener("click", e => {
    const btn = e.target.closest(".pa-cell-btn");
    if (btn) {
      const sid = Number(btn.getAttribute("data-sid"));
      const oid = btn.getAttribute("data-oid");
      const stu = state.students.find(s => s.id === sid);
      if (!stu) return;
      const cur = stu.ratings[oid] || "✓";
      const idx = LEVELS.findIndex(l => l.code === cur);
      stu.ratings[oid] = LEVELS[(idx + 1) % LEVELS.length].code;
      saveLocal(STORAGE_KEY, state);
      renderMatrixAndA4();
      return;
    }
    const del = e.target.closest("[data-del-stu]");
    if (del) {
      const sid = Number(del.getAttribute("data-del-stu"));
      state.students = state.students.filter(s => s.id !== sid);
      saveLocal(STORAGE_KEY, state);
      renderMatrixAndA4();
    }
  });

  function buildExportRows() {
    const rows = [["Roll", "Student Name", ...state.outcomes.map(o => o.code), "Total Achieved"]];
    state.students.forEach(s => {
      const ach = state.outcomes.filter(o => ((s.ratings && s.ratings[o.id]) || "✓") === "✓").length;
      rows.push([
        s.roll, s.name,
        ...state.outcomes.map(o => (s.ratings && s.ratings[o.id]) || "✓"),
        `${ach}/${state.outcomes.length}`
      ]);
    });
    return rows;
  }

  document.getElementById("btn-pa-xlsx").addEventListener("click", () => {
    if (!state.students.length || !state.outcomes.length) {
      showError("pa-error", "એક્સપોર્ટ કરતા પહેલા ઓછામાં ઓછા એક વિદ્યાર્થી અને એક નિષ્પત્તિ ઉમેરો (અથવા નમૂના ડેટા લોડ કરો).");
      return;
    }
    showError("pa-error", "");
    const loSheet = [["Code", "Learning Outcome Description"], ...state.outcomes.map(o => [o.code, o.desc])];
    window.MaitriExport.exportXlsx("maitri-patrak-a.xlsx", [
      { name: "Patrak_A_Matrix", rows: buildExportRows() },
      { name: "Learning_Outcomes", rows: loSheet }
    ]);
    showToast("XLSX ડાઉનલોડ થયું");
  });

  document.getElementById("btn-pa-csv").addEventListener("click", () => {
    if (!state.students.length || !state.outcomes.length) {
      showError("pa-error", "CSV એક્સપોર્ટ કરતા પહેલા ઓછામાં ઓછા એક વિદ્યાર્થી અને એક નિષ્પત્તિ ઉમેરો.");
      return;
    }
    showError("pa-error", "");
    window.MaitriExport.exportCsv("maitri-patrak-a.csv", buildExportRows());
    showToast("CSV ડાઉનલોડ થયું");
  });

  document.getElementById("btn-pa-print").addEventListener("click", () => window.print());

  document.getElementById("btn-sample").addEventListener("click", () => {
    state = JSON.parse(JSON.stringify(SAMPLE_STATE));
    saveLocal(STORAGE_KEY, state);
    syncInputs();
    renderAll();
    showToast("નમૂના પત્રક-અ ડેટા લોડ થયો");
  });

  document.getElementById("btn-reset").addEventListener("click", () => {
    clearLocal(STORAGE_KEY);
    state = { schoolName: "", std: "", subject: "", term: "પ્રથમ સત્ર 2026-27", outcomes: [], students: [] };
    syncInputs();
    renderAll();
    showToast("ડેટા સાફ થયો");
  });

  syncInputs();
  renderAll();
})();
