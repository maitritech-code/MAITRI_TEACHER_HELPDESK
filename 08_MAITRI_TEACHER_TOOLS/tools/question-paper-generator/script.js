(function () {
  "use strict";

  const STORAGE_KEY = "maitri_qp_generator_v1";
  const { escHtml, showToast, saveLocal, loadLocal, clearLocal, showError, downloadJson } = window.MaitriUtils;

  const SAMPLE_STATE = {
    schoolName: "શ્રી નમૂના પ્રાથમિક શાળા (Demo School)",
    examTitle: "પ્રથમ સત્રાંત પરીક્ષા – ૨૦૨૬ (Sample Paper)",
    std: "ધોરણ ૭ (Std 7)",
    subject: "વિજ્ઞાન (Science)",
    examDate: "2026-10-15",
    duration: "૨ કલાક (2 Hours)",
    targetMarks: 20,
    instructions: "બધા પ્રશ્નો ફરજિયાત છે. જમણી બાજુ પ્રશ્નના ગુણ દર્શાવેલ છે.",
    viewMode: "paper",
    questions: [
      {
        id: 1,
        section: "વિભાગ - અ (Section A)",
        type: "MCQ",
        skill: "Knowledge",
        marks: 1,
        text: "લીલી વનસ્પતિ કઈ પ્રક્રિયા દ્વારા પોતાનો ખોરાક જાતે બનાવે છે?",
        options: "(A) શ્વસન | (B) પ્રકાશસંશ્લેષણ | (C) બાષ્પોત્સર્જન | (D) પાચન",
        answer: "(B) પ્રકાશસંશ્લેષણ"
      },
      {
        id: 2,
        section: "વિભાગ - અ (Section A)",
        type: "MCQ",
        skill: "Understanding",
        marks: 1,
        text: "માનવ શરીરનું સામાન્ય તાપમાન સેલ્સિયસમાં કેટલું હોય છે?",
        options: "(A) 35°C | (B) 37°C | (C) 39°C | (D) 98.6°C",
        answer: "(B) 37°C"
      },
      {
        id: 3,
        section: "વિભાગ - અ (Section A)",
        type: "FillBlank",
        skill: "Knowledge",
        marks: 1,
        text: "લીંબુના રસમાં _________ એસિડ હોય છે.",
        options: "",
        answer: "સાઇટ્રિક એસિડ (Citric Acid)"
      },
      {
        id: 4,
        section: "વિભાગ - અ (Section A)",
        type: "TrueFalse",
        skill: "Understanding",
        marks: 1,
        text: "લાલ લિટમસ પેપર એસિડમાં ભૂરા રંગનું બને છે. (ખરું / ખોટું)",
        options: "",
        answer: "ખોટું (એસિડ ભૂરા લિટમસને લાલ બનાવે છે)"
      },
      {
        id: 5,
        section: "વિભાગ - બ (Section B)",
        type: "Short",
        skill: "Understanding",
        marks: 3,
        text: "ઉષ્માવહન અને ઉષ્માનયન વચ્ચેનો તફાવત ઉદાહરણ સહિત લખો.",
        options: "",
        answer: "ઘન પદાર્થોમાં ઉષ્માનું પ્રસરણ ઉષ્માવહનથી અને પ્રવાહી/વાયુમાં ઉષ્માનયનથી થાય છે."
      },
      {
        id: 6,
        section: "વિભાગ - બ (Section B)",
        type: "Short",
        skill: "Application",
        marks: 3,
        text: "શિયાળામાં ઊનના કપડાં આપણને કેવી રીતે ગરમ રાખે છે?",
        options: "",
        answer: "ઊન ઉષ્માનું મંદવાહક છે અને તેના રેસા વચ્ચે હવા ભરાઈ રહે છે, જે શરીરની ગરમીને બહાર જતી અટકાવે છે."
      },
      {
        id: 7,
        section: "વિભાગ - ક (Section C)",
        type: "Long",
        skill: "Skill",
        marks: 5,
        text: "મનુષ્યના પાચનતંત્રના મુખ્ય અંગોના નામ લખી નાના આંતરડાનું કાર્ય સમજાવો.",
        options: "",
        answer: "મુખગુહા, અન્નનળી, જઠર, નાનું આંતરડું, મોટું આંતરડું; નાનું આંતરડું પાચન પૂર્ણ કરી પોષક તત્વોનું શોષણ કરે છે."
      },
      {
        id: 8,
        section: "વિભાગ - ક (Section C)",
        type: "Long",
        skill: "Application",
        marks: 5,
        text: "રાસાયણિક ફેરફાર એટલે શું? રોજિંદા જીવનના ચાર ઉદાહરણ આપી સમજાવો.",
        options: "",
        answer: "જે ફેરફારમાં નવો પદાર્થ બને તેને રાસાયણિક ફેરફાર કહે છે (દા.ત. લોખંડનું કટાવું, દૂધમાંથી દહીં બનવું, ખોરાકનું પાચન, કાગળનું સળગવું)."
      }
    ]
  };

  let state = loadLocal(STORAGE_KEY, null) || {
    schoolName: "",
    examTitle: "",
    std: "",
    subject: "",
    examDate: "",
    duration: "૨ કલાક",
    targetMarks: 50,
    instructions: "બધા પ્રશ્નો ફરજિયાત છે.",
    viewMode: "paper",
    questions: []
  };

  const els = {
    schoolName: document.getElementById("school-name"),
    examTitle: document.getElementById("exam-title"),
    std: document.getElementById("std"),
    subject: document.getElementById("subject"),
    examDate: document.getElementById("exam-date"),
    duration: document.getElementById("duration"),
    targetMarks: document.getElementById("target-marks"),
    instructions: document.getElementById("general-instructions"),
    qSection: document.getElementById("q-section"),
    qType: document.getElementById("q-type"),
    qSkill: document.getElementById("q-skill"),
    qMarks: document.getElementById("q-marks"),
    qText: document.getElementById("q-text"),
    qOptions: document.getElementById("q-options"),
    qAnswer: document.getElementById("q-answer"),
    qTbody: document.getElementById("q-tbody"),
    marksPill: document.getElementById("marks-status-pill"),
    a4Output: document.getElementById("a4-output")
  };

  function syncInputsFromState() {
    els.schoolName.value = state.schoolName || "";
    els.examTitle.value = state.examTitle || "";
    els.std.value = state.std || "";
    els.subject.value = state.subject || "";
    els.examDate.value = state.examDate || "";
    els.duration.value = state.duration || "";
    els.targetMarks.value = state.targetMarks || 50;
    els.instructions.value = state.instructions || "";
    document.querySelectorAll(".view-mode-btn").forEach(btn => {
      const active = btn.getAttribute("data-view") === state.viewMode;
      btn.classList.toggle("active", active);
      btn.classList.toggle("mt-btn-primary", active);
      btn.classList.toggle("mt-btn-outline", !active);
    });
  }

  function syncHeaderToState() {
    state.schoolName = els.schoolName.value.trim();
    state.examTitle = els.examTitle.value.trim();
    state.std = els.std.value.trim();
    state.subject = els.subject.value.trim();
    state.examDate = els.examDate.value;
    state.duration = els.duration.value.trim();
    state.targetMarks = Math.max(1, parseInt(els.targetMarks.value || "50", 10));
    state.instructions = els.instructions.value.trim();
    saveLocal(STORAGE_KEY, state);
    renderAll();
  }

  function validateHeader() {
    if (!state.schoolName || !state.examTitle || !state.std || !state.subject) {
      showError("qp-error", "કૃપા કરીને શાળાનું નામ, પરીક્ષાનું નામ, ધોરણ અને વિષય ભરો (Required fields: School, Exam, Standard, Subject).");
      return false;
    }
    showError("qp-error", "");
    return true;
  }

  function renderTable() {
    const total = state.questions.reduce((s, q) => s + Number(q.marks || 0), 0);
    els.marksPill.textContent = `Calculated: ${total} / ${state.targetMarks} Marks (${state.questions.length} Qs)`;
    els.marksPill.classList.remove("matched", "over");
    if (total === state.targetMarks && total > 0) els.marksPill.classList.add("matched");
    else if (total > state.targetMarks) els.marksPill.classList.add("over");

    if (!state.questions.length) {
      els.qTbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:#64748b;">હજુ કોઈ પ્રશ્ન ઉમેરેલ નથી. ઉપરથી પ્રશ્ન ઉમેરો અથવા "Load Sample" ક્લિક કરો.</td></tr>';
      return;
    }

    els.qTbody.innerHTML = state.questions.map((q, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td>${escHtml(q.section)}</td>
        <td>${escHtml(q.type)}</td>
        <td>${escHtml(q.skill)}</td>
        <td>${escHtml(q.text.slice(0, 80))}${q.text.length > 80 ? "…" : ""}</td>
        <td><strong>${q.marks}</strong></td>
        <td>
          <button class="mt-btn mt-btn-outline mt-btn-sm" data-move="up" data-idx="${idx}" type="button" title="Move Up">↑</button>
          <button class="mt-btn mt-btn-outline mt-btn-sm" data-move="down" data-idx="${idx}" type="button" title="Move Down">↓</button>
          <button class="mt-btn mt-btn-danger mt-btn-sm" data-del="${idx}" type="button" title="Delete">✕</button>
        </td>
      </tr>
    `).join("");
  }

  function renderPreview() {
    const totalMarks = state.questions.reduce((s, q) => s + Number(q.marks || 0), 0);
    const headerHtml = `
      <div class="qp-paper-header">
        <div class="qp-school">${escHtml(state.schoolName || "શાળાનું નામ (School Name)")}</div>
        <div class="qp-exam">${escHtml(state.examTitle || "પરીક્ષાનું નામ (Exam Title)")}</div>
        <div class="qp-meta-bar">
          <span>ધોરણ: ${escHtml(state.std || "—")}</span>
          <span>વિષય: ${escHtml(state.subject || "—")}</span>
          <span>તારીખ: ${escHtml(state.examDate || "—")}</span>
          <span>સમય: ${escHtml(state.duration || "—")}</span>
          <span>કુલ ગુણ: ${totalMarks}</span>
        </div>
      </div>
    `;

    if (state.viewMode === "blueprint") {
      const byType = {};
      const bySkill = {};
      const bySec = {};
      state.questions.forEach(q => {
        const m = Number(q.marks || 0);
        byType[q.type] = byType[q.type] || { count: 0, marks: 0 };
        byType[q.type].count += 1;
        byType[q.type].marks += m;
        bySkill[q.skill] = bySkill[q.skill] || { count: 0, marks: 0 };
        bySkill[q.skill].count += 1;
        bySkill[q.skill].marks += m;
        bySec[q.section] = bySec[q.section] || { count: 0, marks: 0 };
        bySec[q.section].count += 1;
        bySec[q.section].marks += m;
      });
      const pct = m => totalMarks ? ((m / totalMarks) * 100).toFixed(1) + "%" : "0%";
      els.a4Output.innerHTML = `
        ${headerHtml}
        <h3 style="text-align:center;margin:8px 0;">પરીક્ષા બ્લુપ્રિન્ટ (Exam Blueprint Summary)</h3>
        <h4>૧. હેતુ મુજબ ભારાંક (Objective-wise Weightage)</h4>
        <table class="qp-bp-table">
          <thead><tr><th>હેતુ (Objective)</th><th>પ્રશ્ન સંખ્યા</th><th>ગુણ</th><th>ટકાવારી (%)</th></tr></thead>
          <tbody>
            ${Object.entries(bySkill).map(([k, v]) => `<tr><td>${escHtml(k)}</td><td>${v.count}</td><td>${v.marks}</td><td>${pct(v.marks)}</td></tr>`).join("")}
            <tr><th>કુલ (Total)</th><th>${state.questions.length}</th><th>${totalMarks}</th><th>100%</th></tr>
          </tbody>
        </table>
        <h4 style="margin-top:14px;">૨. પ્રશ્ન પ્રકાર મુજબ ભારાંક (Question Type Weightage)</h4>
        <table class="qp-bp-table">
          <thead><tr><th>પ્રશ્ન પ્રકાર</th><th>પ્રશ્ન સંખ્યા</th><th>ગુણ</th><th>ટકાવારી (%)</th></tr></thead>
          <tbody>
            ${Object.entries(byType).map(([k, v]) => `<tr><td>${escHtml(k)}</td><td>${v.count}</td><td>${v.marks}</td><td>${pct(v.marks)}</td></tr>`).join("")}
          </tbody>
        </table>
        <h4 style="margin-top:14px;">૩. વિભાગ મુજબ ભારાંક (Section-wise Summary)</h4>
        <table class="qp-bp-table">
          <thead><tr><th>વિભાગ (Section)</th><th>પ્રશ્ન સંખ્યા</th><th>ગુણ</th></tr></thead>
          <tbody>
            ${Object.entries(bySec).map(([k, v]) => `<tr><td>${escHtml(k)}</td><td>${v.count}</td><td>${v.marks}</td></tr>`).join("")}
          </tbody>
        </table>
      `;
      return;
    }

    // Group questions by section in order of appearance
    const sections = [];
    const secMap = new Map();
    state.questions.forEach(q => {
      if (!secMap.has(q.section)) {
        const arr = [];
        secMap.set(q.section, arr);
        sections.push([q.section, arr]);
      }
      secMap.get(q.section).push(q);
    });

    let qNum = 0;
    const bodyHtml = sections.map(([secName, list]) => {
      const secMarks = list.reduce((s, q) => s + Number(q.marks || 0), 0);
      const qHtml = list.map(q => {
        qNum += 1;
        if (state.viewMode === "answer") {
          return `
            <div class="qp-q-item">
              <div class="qp-q-row">
                <div><strong>પ્ર.${qNum}.</strong> ${escHtml(q.text)}</div>
                <div class="qp-q-marks">[${q.marks}]</div>
              </div>
              <div style="margin-left:20px;color:#065f46;"><strong>જવાબ:</strong> ${escHtml(q.answer || "— (જવાબ દાખલ કરેલ નથી)")}</div>
            </div>
          `;
        }
        const opts = q.options ? q.options.split("|").map(o => o.trim()).filter(Boolean) : [];
        return `
          <div class="qp-q-item">
            <div class="qp-q-row">
              <div><strong>પ્ર.${qNum}.</strong> ${escHtml(q.text)}</div>
              <div class="qp-q-marks">[${q.marks}]</div>
            </div>
            ${opts.length ? `<div class="qp-options">${opts.map(o => `<div>${escHtml(o)}</div>`).join("")}</div>` : ""}
          </div>
        `;
      }).join("");
      return `
        <div class="qp-section-title">
          <span>${escHtml(secName)}</span>
          <span>ગુણ: ${secMarks}</span>
        </div>
        ${qHtml}
      `;
    }).join("");

    els.a4Output.innerHTML = `
      ${headerHtml}
      <div class="qp-instructions">${state.viewMode === "answer" ? "<strong>ઉત્તરવહી / Answer Key</strong> — " : "<strong>સૂચના:</strong> "}${escHtml(state.instructions || "")}</div>
      ${bodyHtml || '<p style="text-align:center;color:#64748b;margin-top:40px;">પ્રશ્નો ઉમેરવાથી અહીં A4 પ્રશ્નપત્ર તૈયાર દેખાશે.</p>'}
    `;
  }

  function renderAll() {
    renderTable();
    renderPreview();
  }

  // Event listeners
  ["schoolName", "examTitle", "std", "subject", "examDate", "duration", "targetMarks", "instructions"].forEach(k => {
    els[k].addEventListener("input", syncHeaderToState);
  });

  document.getElementById("btn-add-q").addEventListener("click", () => {
    const text = els.qText.value.trim();
    const marks = parseInt(els.qMarks.value || "0", 10);
    if (!text) {
      showError("qp-error", "પ્રશ્નનું લખાણ ખાલી હોઈ શકે નહીં (Please enter question text).");
      return;
    }
    if (!marks || marks < 1) {
      showError("qp-error", "ગુણ 1 કે તેથી વધુ હોવા જોઈએ (Marks must be >= 1).");
      return;
    }
    showError("qp-error", "");
    state.questions.push({
      id: Date.now(),
      section: els.qSection.value,
      type: els.qType.value,
      skill: els.qSkill.value,
      marks,
      text,
      options: els.qOptions.value.trim(),
      answer: els.qAnswer.value.trim()
    });
    els.qText.value = "";
    els.qOptions.value = "";
    els.qAnswer.value = "";
    saveLocal(STORAGE_KEY, state);
    renderAll();
    showToast("પ્રશ્ન ઉમેરાયો (Question added)");
  });

  els.qTbody.addEventListener("click", e => {
    const delBtn = e.target.closest("[data-del]");
    if (delBtn) {
      const idx = Number(delBtn.getAttribute("data-del"));
      state.questions.splice(idx, 1);
      saveLocal(STORAGE_KEY, state);
      renderAll();
      return;
    }
    const moveBtn = e.target.closest("[data-move]");
    if (moveBtn) {
      const idx = Number(moveBtn.getAttribute("data-idx"));
      const dir = moveBtn.getAttribute("data-move");
      const target = dir === "up" ? idx - 1 : idx + 1;
      if (target >= 0 && target < state.questions.length) {
        const tmp = state.questions[idx];
        state.questions[idx] = state.questions[target];
        state.questions[target] = tmp;
        saveLocal(STORAGE_KEY, state);
        renderAll();
      }
    }
  });

  document.querySelectorAll(".view-mode-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.viewMode = btn.getAttribute("data-view");
      saveLocal(STORAGE_KEY, state);
      syncInputsFromState();
      renderPreview();
    });
  });

  document.getElementById("btn-print").addEventListener("click", () => {
    if (!validateHeader()) return;
    window.print();
  });

  document.getElementById("btn-sample").addEventListener("click", () => {
    state = JSON.parse(JSON.stringify(SAMPLE_STATE));
    saveLocal(STORAGE_KEY, state);
    syncInputsFromState();
    renderAll();
    showError("qp-error", "");
    showToast("નમૂના પ્રશ્નપત્ર લોડ થયું (Sample loaded)");
  });

  document.getElementById("btn-reset").addEventListener("click", () => {
    clearLocal(STORAGE_KEY);
    state = {
      schoolName: "", examTitle: "", std: "", subject: "",
      examDate: "", duration: "૨ કલાક", targetMarks: 50,
      instructions: "બધા પ્રશ્નો ફરજિયાત છે.", viewMode: "paper", questions: []
    };
    syncInputsFromState();
    renderAll();
    showError("qp-error", "");
    showToast("બધો ડેટા સાફ થયો (Data cleared)");
  });

  document.getElementById("btn-export-json").addEventListener("click", () => {
    downloadJson("maitri-question-paper.json", state);
    showToast("JSON બેકઅપ ડાઉનલોડ થયું");
  });

  document.getElementById("file-import-json").addEventListener("change", e => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed.questions)) throw new Error("Invalid format");
        state = parsed;
        saveLocal(STORAGE_KEY, state);
        syncInputsFromState();
        renderAll();
        showToast("JSON પુનઃસ્થાપિત થયું (Restored)");
      } catch (err) {
        showError("qp-error", "અમાન્ય JSON ફાઇલ (Invalid backup file).");
      }
    };
    reader.readAsText(file);
  });

  document.getElementById("btn-export-xlsx").addEventListener("click", () => {
    if (!state.questions.length) {
      showError("qp-error", "XLSX માટે ઓછામાં ઓછો ૧ પ્રશ્ન ઉમેરો (Add at least 1 question).");
      return;
    }
    const qRows = [["No", "Section", "Type", "Objective", "Marks", "Question", "Options", "Answer Key"]];
    state.questions.forEach((q, i) => {
      qRows.push([i + 1, q.section, q.type, q.skill, Number(q.marks), q.text, q.options, q.answer]);
    });
    const metaRows = [
      ["Field", "Value"],
      ["School", state.schoolName],
      ["Exam", state.examTitle],
      ["Standard", state.std],
      ["Subject", state.subject],
      ["Date", state.examDate],
      ["Duration", state.duration],
      ["Target Marks", state.targetMarks],
      ["Actual Marks", state.questions.reduce((s, q) => s + Number(q.marks || 0), 0)]
    ];
    window.MaitriExport.exportXlsx("maitri-question-paper-blueprint.xlsx", [
      { name: "Blueprint_Summary", rows: metaRows },
      { name: "Questions", rows: qRows }
    ]);
    showToast("XLSX ફાઇલ ડાઉનલોડ થઈ");
  });

  syncInputsFromState();
  renderAll();
})();
