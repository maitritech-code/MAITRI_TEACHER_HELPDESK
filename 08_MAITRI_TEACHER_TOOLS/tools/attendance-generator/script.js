(function () {
  "use strict";

  const STORAGE_KEY = "maitri_attendance_leave_v1";
  const { escHtml, showToast, saveLocal, loadLocal, clearLocal, showError, initTabs } = window.MaitriUtils;
  const CYCLE = ["P", "A", "L", "H"];

  function daysInMonth(ym) {
    const [y, m] = (ym || "2026-12").split("-").map(Number);
    return new Date(y, m, 0).getDate();
  }

  function isSunday(ym, day) {
    const [y, m] = (ym || "2026-12").split("-").map(Number);
    return new Date(y, m - 1, day).getDay() === 0;
  }

  function buildSampleData() {
    const ym = "2026-12";
    const totalDays = daysInMonth(ym);
    const holidays = [];
    for (let d = 1; d <= totalDays; d++) {
      if (isSunday(ym, d)) holidays.push(d);
    }
    const members = [
      { id: 1, roll: "1", name: "આરવ મહેતા (Sample)", gender: "B", att: {} },
      { id: 2, roll: "2", name: "દિયા પટેલ (Sample)", gender: "G", att: {} },
      { id: 3, roll: "3", name: "કબીર જોશી (Sample)", gender: "B", att: {} },
      { id: 4, roll: "4", name: "મીરા ઠાકોર (Sample)", gender: "G", att: {} },
      { id: 5, roll: "5", name: "રુદ્ર સોલંકી (Sample)", gender: "B", att: {} }
    ];
    members.forEach((m, idx) => {
      for (let d = 1; d <= totalDays; d++) {
        if (holidays.includes(d)) m.att[d] = "H";
        else if ((d + idx) % 11 === 0) m.att[d] = "A";
        else m.att[d] = "P";
      }
    });
    return {
      schoolName: "શ્રી નમૂના પ્રાથમિક શાળા (Demo School)",
      mode: "student",
      className: "ધોરણ ૬ (અ)",
      month: ym,
      holidays,
      members,
      leave: {
        lang: "gu",
        type: "પરચુરણ રજા (CL)",
        teacher: "શ્રી રાજેશભાઈ પટેલ (Demo)",
        desig: "મદદનીશ શિક્ષક",
        school: "શ્રી નમૂના પ્રાથમિક શાળા, તા. ગાંધીનગર",
        toAuth: "આચાર્યશ્રી, શ્રી નમૂના પ્રાથમિક શાળા",
        fromDate: "2026-12-14",
        toDate: "2026-12-15",
        days: 2,
        charge: "શ્રીમતી મીરાબેન શાહ (Demo)",
        reason: "અંગત કૌટુંબિક સામાજિક પ્રસંગ હોવાથી રજા મંજૂર કરવા વિનંતી."
      }
    };
  }

  let state = loadLocal(STORAGE_KEY, null) || {
    schoolName: "",
    mode: "student",
    className: "",
    month: "2026-12",
    holidays: [],
    members: [],
    leave: {
      lang: "gu",
      type: "પરચુરણ રજા (CL)",
      teacher: "",
      desig: "મદદનીશ શિક્ષક (Assistant Teacher)",
      school: "",
      toAuth: "આચાર્યશ્રી / તાલુકા પ્રાથમિક શિક્ષણાધિકારીશ્રી",
      fromDate: "",
      toDate: "",
      days: 1,
      charge: "",
      reason: ""
    }
  };

  function ensureSundaysIfEmpty() {
    if (!state.holidays.length && state.month) {
      const n = daysInMonth(state.month);
      for (let d = 1; d <= n; d++) {
        if (isSunday(state.month, d)) state.holidays.push(d);
      }
    }
  }
  ensureSundaysIfEmpty();

  const els = {
    school: document.getElementById("att-school"),
    mode: document.getElementById("att-mode"),
    cls: document.getElementById("att-class"),
    month: document.getElementById("att-month"),
    newRoll: document.getElementById("att-new-roll"),
    newName: document.getElementById("att-new-name"),
    newGender: document.getElementById("att-new-gender"),
    bulkDay: document.getElementById("att-bulk-day"),
    pills: document.getElementById("att-summary-pills"),
    editTable: document.getElementById("att-edit-table"),
    a4: document.getElementById("att-a4"),
    lvLang: document.getElementById("lv-lang"),
    lvType: document.getElementById("lv-type"),
    lvTeacher: document.getElementById("lv-teacher"),
    lvDesig: document.getElementById("lv-desig"),
    lvSchool: document.getElementById("lv-school"),
    lvToAuth: document.getElementById("lv-to-auth"),
    lvFrom: document.getElementById("lv-from"),
    lvTo: document.getElementById("lv-to"),
    lvDays: document.getElementById("lv-days"),
    lvCharge: document.getElementById("lv-charge"),
    lvReason: document.getElementById("lv-reason"),
    lvA4: document.getElementById("lv-a4")
  };

  function syncInputs() {
    els.school.value = state.schoolName || "";
    els.mode.value = state.mode || "student";
    els.cls.value = state.className || "";
    els.month.value = state.month || "2026-12";
    const nDays = daysInMonth(state.month);
    els.bulkDay.innerHTML = Array.from({ length: nDays }, (_, i) => {
      const d = i + 1;
      const sun = isSunday(state.month, d) ? " (Sun)" : "";
      return `<option value="${d}">Day ${d}${sun}</option>`;
    }).join("");

    const lv = state.leave;
    els.lvLang.value = lv.lang || "gu";
    els.lvType.value = lv.type || "પરચુરણ રજા (CL)";
    els.lvTeacher.value = lv.teacher || "";
    els.lvDesig.value = lv.desig || "";
    els.lvSchool.value = lv.school || "";
    els.lvToAuth.value = lv.toAuth || "";
    els.lvFrom.value = lv.fromDate || "";
    els.lvTo.value = lv.toDate || "";
    els.lvDays.value = lv.days || 1;
    els.lvCharge.value = lv.charge || "";
    els.lvReason.value = lv.reason || "";
  }

  function computeMemberStats(m, nDays) {
    let p = 0, a = 0, l = 0, workDays = 0;
    for (let d = 1; d <= nDays; d++) {
      const st = m.att[d] || (state.holidays.includes(d) ? "H" : "P");
      if (st !== "H") workDays += 1;
      if (st === "P") p += 1;
      else if (st === "A") a += 1;
      else if (st === "L") l += 1;
    }
    const pct = workDays > 0 ? ((p / workDays) * 100).toFixed(1) : "0.0";
    return { p, a, l, workDays, pct };
  }

  function renderRegister() {
    const nDays = daysInMonth(state.month);
    const boys = state.members.filter(m => m.gender === "B").length;
    const girls = state.members.filter(m => m.gender === "G").length;
    let totalP = 0, totalW = 0;
    state.members.forEach(m => {
      const st = computeMemberStats(m, nDays);
      totalP += st.p;
      totalW += st.workDays;
    });
    const avgPct = totalW > 0 ? ((totalP / totalW) * 100).toFixed(1) : "0.0";
    const workingDays = nDays - state.holidays.filter(d => d >= 1 && d <= nDays).length;

    els.pills.innerHTML = `
      <span class="att-pill">કુલ સભ્યો: ${state.members.length} (કુમાર: ${boys}, કન્યા: ${girls})</span>
      <span class="att-pill">કાર્યદિવસો: ${workingDays} / ${nDays}</span>
      <span class="att-pill">સરેરાશ હાજરી: ${avgPct}%</span>
    `;

    let thead = `<thead><tr><th>ક્રમ</th><th>નામ</th><th>B/G</th>`;
    for (let d = 1; d <= nDays; d++) {
      thead += `<th title="${isSunday(state.month, d) ? "Sunday" : ""}">${d}</th>`;
    }
    thead += `<th>P</th><th>A</th><th>%</th><th>Del</th></tr></thead>`;

    let tbody = "";
    if (!state.members.length) {
      tbody = `<tbody><tr><td colspan="${nDays + 7}" style="text-align:center;color:#64748b;">વિદ્યાર્થી/શિક્ષક ઉમેરો અથવા "Load Fictional Sample" ક્લિક કરો.</td></tr></tbody>`;
    } else {
      tbody = "<tbody>" + state.members.map(m => {
        const st = computeMemberStats(m, nDays);
        let cells = "";
        for (let d = 1; d <= nDays; d++) {
          const val = m.att[d] || (state.holidays.includes(d) ? "H" : "P");
          cells += `<td><button type="button" class="att-cell-btn att-${val}" data-mid="${m.id}" data-day="${d}">${val}</button></td>`;
        }
        return `<tr>
          <td>${escHtml(m.roll)}</td>
          <td style="text-align:left;white-space:nowrap;"><strong>${escHtml(m.name)}</strong></td>
          <td>${escHtml(m.gender)}</td>
          ${cells}
          <td><strong>${st.p}</strong></td>
          <td>${st.a}</td>
          <td>${st.pct}%</td>
          <td><button class="mt-btn mt-btn-danger mt-btn-sm" data-del-m="${m.id}" type="button">✕</button></td>
        </tr>`;
      }).join("") + "</tbody>";
    }
    els.editTable.innerHTML = thead + tbody;

    // A4 Landscape Preview
    const titleText = state.mode === "teacher" ? "શિક્ષક માસિક હાજરી પત્રક (Teacher Attendance Muster)" : "વિદ્યાર્થી માસિક હાજરી પત્રક (Student Attendance Register)";
    let pHead = `<tr><th>ક્રમ</th><th style="text-align:left;">નામ</th><th>જાતિ</th>`;
    for (let d = 1; d <= nDays; d++) pHead += `<th>${d}</th>`;
    pHead += `<th>કુલ હાજર</th><th>ગેરહાજર</th><th>%</th></tr>`;

    const pBody = state.members.map(m => {
      const st = computeMemberStats(m, nDays);
      let cs = "";
      for (let d = 1; d <= nDays; d++) {
        const val = m.att[d] || (state.holidays.includes(d) ? "H" : "P");
        cs += `<td class="${val === "H" ? "att-H" : ""}">${val}</td>`;
      }
      return `<tr><td>${escHtml(m.roll)}</td><td style="text-align:left;">${escHtml(m.name)}</td><td>${escHtml(m.gender)}</td>${cs}<td><strong>${st.p}</strong></td><td>${st.a}</td><td>${st.pct}%</td></tr>`;
    }).join("");

    els.a4.innerHTML = `
      <div style="text-align:center;border-bottom:2px solid #0f3d5e;padding-bottom:6px;margin-bottom:8px;">
        <div style="font-size:13pt;font-weight:700;">${escHtml(state.schoolName || "શાળાનું નામ")}</div>
        <div style="font-size:10.5pt;font-weight:700;">${titleText}</div>
        <div style="font-size:9pt;">ધોરણ/વિભાગ: ${escHtml(state.className || "—")} &nbsp;|&nbsp; માસ: ${escHtml(state.month)} &nbsp;|&nbsp; કાર્યદિવસો: ${workingDays} &nbsp;|&nbsp; સરેરાશ હાજરી: ${avgPct}%</div>
      </div>
      <table class="att-print-table"><thead>${pHead}</thead><tbody>${pBody}</tbody></table>
      <div style="display:flex;justify-content:space-between;margin-top:26px;font-size:9pt;font-weight:600;">
        <span>સંકેત: P = હાજર, A = ગેરહાજર, L = રજા, H = જાહેર/રવિવાર રજા</span>
        <span>વર્ગ શિક્ષકની સહી &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; આચાર્યની સહી</span>
      </div>
    `;
  }

  function renderLeave() {
    const lv = state.leave;
    if (lv.lang === "en") {
      els.lvA4.innerHTML = `
        <div class="lv-doc">
          <div class="lv-doc-title">TEACHER LEAVE APPLICATION &amp; JOINING REPORT</div>
          <div style="text-align:right;">Date: ${new Date().toISOString().slice(0, 10)}</div>
          <p><strong>To,</strong><br>${escHtml(lv.toAuth || "The Principal")}<br>${escHtml(lv.school || "School Name")}</p>
          <p><strong>Subject:</strong> Application for <strong>${escHtml(lv.type)}</strong> for <strong>${lv.days} day(s)</strong>.</p>
          <p>Respected Sir/Madam,</p>
          <p>I, <strong>${escHtml(lv.teacher || "Teacher Name")}</strong> (${escHtml(lv.desig || "Teacher")}), serving at <strong>${escHtml(lv.school || "School Name")}</strong>, respectfully request permission for <strong>${escHtml(lv.type)}</strong> from <strong>${escHtml(lv.fromDate || "—")}</strong> to <strong>${escHtml(lv.toDate || "—")}</strong> (${lv.days} day(s)) due to: <em>${escHtml(lv.reason || "Personal reason")}</em>.</p>
          ${lv.charge ? `<p>During my absence, class charge has been coordinated with: <strong>${escHtml(lv.charge)}</strong>.</p>` : ""}
          <p>Kindly grant my leave and oblige.</p>
          <div class="lv-sign-box">
            <span>Recommended / Sanctioned By:<br><br>______________________<br>Principal / Competent Authority</span>
            <span>Yours faithfully,<br><br>______________________<br>${escHtml(lv.teacher || "Applicant Signature")}</span>
          </div>
          <div class="lv-joining-box">
            <strong>JOINING REPORT (હાજર થવા અંગેનો રિપોર્ટ):</strong><br>
            I hereby report back for duty on date ______________ (Morning/Afternoon) after availing ${lv.days} day(s) of ${escHtml(lv.type)}.<br><br>
            <div style="display:flex;justify-content:space-between;"><span>Counter-signature (Principal)</span><span>Teacher Signature</span></div>
          </div>
        </div>
      `;
    } else {
      els.lvA4.innerHTML = `
        <div class="lv-doc">
          <div class="lv-doc-title">શિક્ષક રજા અરજી અને હાજર રિપોર્ટ</div>
          <div style="text-align:right;">તારીખ: ${new Date().toISOString().slice(0, 10)}</div>
          <p><strong>પ્રતિ,</strong><br>${escHtml(lv.toAuth || "આચાર્યશ્રી")}<br>${escHtml(lv.school || "શાળાનું નામ")}</p>
          <p><strong>વિષય:</strong> ${escHtml(lv.type)} મંજૂર કરવા બાબત (કુલ દિવસ: ${lv.days}).</p>
          <p>સવિનય જય ભારત સહ જણાવવાનું કે,</p>
          <p>હું નીચે સહી કરનાર <strong>${escHtml(lv.teacher || "શિક્ષકનું નામ")}</strong> (${escHtml(lv.desig || "શિક્ષક")}), <strong>${escHtml(lv.school || "શાળાનું નામ")}</strong> ખાતે ફરજ બજાવું છું. મને <em>${escHtml(lv.reason || "અંગત કારણસર")}</em> હોવાથી તા. <strong>${escHtml(lv.fromDate || "—")}</strong> થી તા. <strong>${escHtml(lv.toDate || "—")}</strong> સુધી કુલ <strong>${lv.days}</strong> દિવસની <strong>${escHtml(lv.type)}</strong> પર જવાની જરૂરિયાત ઉભી થયેલ છે.</p>
          ${lv.charge ? `<p>મારી ગેરહાજરી દરમિયાન શાળા/વર્ગ કાર્યની વૈકલ્પિક વ્યવસ્થા <strong>${escHtml(lv.charge)}</strong> ને સોંપવામાં આવેલ છે.</p>` : ""}
          <p>તો મારી આ રજા મંજૂર કરવા વિનંતી છે.</p>
          <div class="lv-sign-box">
            <span>મંજૂર કરનાર અધિકારી / આચાર્યની સહી<br><br>__________________________</span>
            <span>આપનો વિશ્વાસુ,<br><br>__________________________<br>${escHtml(lv.teacher || "અરજદારની સહી")}</span>
          </div>
          <div class="lv-joining-box">
            <strong>ફરજ પર હાજર થવા અંગેનો રિપોર્ટ (Joining Report):</strong><br>
            ઉપરોક્ત રજા ભોગવીને આજ રોજ તા. ______________ ના રોજ સવારે/બપોરે શાળામાં ફરજ પર હાજર થયેલ છું.<br><br>
            <div style="display:flex;justify-content:space-between;"><span>આચાર્યશ્રીની સહી</span><span>હાજર થનાર શિક્ષકની સહી</span></div>
          </div>
        </div>
      `;
    }
  }

  function renderAll() {
    renderRegister();
    renderLeave();
  }

  // Register events
  ["school", "mode", "cls", "month"].forEach(k => {
    els[k].addEventListener("change", () => {
      state.schoolName = els.school.value.trim();
      state.mode = els.mode.value;
      state.className = els.cls.value.trim();
      if (state.month !== els.month.value) {
        state.month = els.month.value;
        state.holidays = [];
        ensureSundaysIfEmpty();
      }
      saveLocal(STORAGE_KEY, state);
      syncInputs();
      renderRegister();
    });
  });

  document.getElementById("btn-att-add").addEventListener("click", () => {
    const roll = els.newRoll.value.trim() || String(state.members.length + 1);
    const name = els.newName.value.trim();
    if (!name) {
      showError("att-error", "કૃપા કરીને નામ લખો (Please enter name).");
      return;
    }
    showError("att-error", "");
    const nDays = daysInMonth(state.month);
    const att = {};
    for (let d = 1; d <= nDays; d++) {
      att[d] = state.holidays.includes(d) ? "H" : "P";
    }
    state.members.push({ id: Date.now(), roll, name, gender: els.newGender.value, att });
    els.newRoll.value = "";
    els.newName.value = "";
    saveLocal(STORAGE_KEY, state);
    renderRegister();
  });

  els.editTable.addEventListener("click", e => {
    const btn = e.target.closest(".att-cell-btn");
    if (btn) {
      const mid = Number(btn.getAttribute("data-mid"));
      const day = Number(btn.getAttribute("data-day"));
      const m = state.members.find(x => x.id === mid);
      if (!m) return;
      const cur = m.att[day] || "P";
      m.att[day] = CYCLE[(CYCLE.indexOf(cur) + 1) % CYCLE.length];
      saveLocal(STORAGE_KEY, state);
      renderRegister();
      return;
    }
    const del = e.target.closest("[data-del-m]");
    if (del) {
      const mid = Number(del.getAttribute("data-del-m"));
      state.members = state.members.filter(x => x.id !== mid);
      saveLocal(STORAGE_KEY, state);
      renderRegister();
    }
  });

  document.getElementById("btn-bulk-present").addEventListener("click", () => {
    const day = Number(els.bulkDay.value);
    state.holidays = state.holidays.filter(d => d !== day);
    state.members.forEach(m => { m.att[day] = "P"; });
    saveLocal(STORAGE_KEY, state);
    renderRegister();
    showToast(`Day ${day}: All marked Present (P)`);
  });

  document.getElementById("btn-bulk-holiday").addEventListener("click", () => {
    const day = Number(els.bulkDay.value);
    if (state.holidays.includes(day)) {
      state.holidays = state.holidays.filter(d => d !== day);
      state.members.forEach(m => { m.att[day] = "P"; });
    } else {
      state.holidays.push(day);
      state.members.forEach(m => { m.att[day] = "H"; });
    }
    saveLocal(STORAGE_KEY, state);
    renderRegister();
  });

  // Leave form events
  function syncLeave() {
    const lv = state.leave;
    lv.lang = els.lvLang.value;
    lv.type = els.lvType.value;
    lv.teacher = els.lvTeacher.value.trim();
    lv.desig = els.lvDesig.value.trim();
    lv.school = els.lvSchool.value.trim();
    lv.toAuth = els.lvToAuth.value.trim();
    lv.fromDate = els.lvFrom.value;
    lv.toDate = els.lvTo.value;
    lv.charge = els.lvCharge.value.trim();
    lv.reason = els.lvReason.value.trim();
    if (lv.fromDate && lv.toDate) {
      const d1 = new Date(lv.fromDate);
      const d2 = new Date(lv.toDate);
      if (d2 < d1) {
        showError("lv-error", "પૂર્ણ તારીખ શરૂ તારીખ કરતાં પહેલાં ન હોઈ શકે (To Date must be >= From Date).");
      } else {
        showError("lv-error", "");
        lv.days = Math.round((d2 - d1) / 86400000) + 1;
        els.lvDays.value = lv.days;
      }
    } else {
      lv.days = Number(els.lvDays.value || 1);
    }
    saveLocal(STORAGE_KEY, state);
    renderLeave();
  }

  ["lvLang", "lvType", "lvTeacher", "lvDesig", "lvSchool", "lvToAuth", "lvFrom", "lvTo", "lvCharge", "lvReason"].forEach(k => {
    els[k].addEventListener("input", syncLeave);
    els[k].addEventListener("change", syncLeave);
  });
  els.lvDays.addEventListener("input", () => {
    state.leave.days = Number(els.lvDays.value || 1);
    saveLocal(STORAGE_KEY, state);
    renderLeave();
  });

  document.getElementById("btn-att-print").addEventListener("click", () => window.print());
  document.getElementById("btn-lv-print").addEventListener("click", () => {
    if (!state.leave.teacher || !state.leave.reason) {
      showError("lv-error", "કૃપા કરીને શિક્ષકનું નામ અને રજાનું કારણ ભરો.");
      return;
    }
    showError("lv-error", "");
    window.print();
  });

  function buildAttExport() {
    const nDays = daysInMonth(state.month);
    const rows = [["Roll", "Name", "Gender", ...Array.from({ length: nDays }, (_, i) => `D${i + 1}`), "Present", "Absent", "WorkingDays", "Pct"]];
    state.members.forEach(m => {
      const st = computeMemberStats(m, nDays);
      rows.push([
        m.roll, m.name, m.gender,
        ...Array.from({ length: nDays }, (_, i) => m.att[i + 1] || "P"),
        st.p, st.a, st.workDays, Number(st.pct)
      ]);
    });
    return rows;
  }

  document.getElementById("btn-att-xlsx").addEventListener("click", () => {
    if (!state.members.length) return;
    window.MaitriExport.exportXlsx(`maitri-attendance-${state.month}.xlsx`, [{ name: "Attendance", rows: buildAttExport() }]);
    showToast("XLSX ડાઉનલોડ થયું");
  });

  document.getElementById("btn-att-csv").addEventListener("click", () => {
    if (!state.members.length) return;
    window.MaitriExport.exportCsv(`maitri-attendance-${state.month}.csv`, buildAttExport());
    showToast("CSV ડાઉનલોડ થયું");
  });

  document.getElementById("btn-sample").addEventListener("click", () => {
    state = buildSampleData();
    saveLocal(STORAGE_KEY, state);
    syncInputs();
    renderAll();
    showToast("નમૂના હાજરી અને રજા ડેટા લોડ થયો");
  });

  document.getElementById("btn-reset").addEventListener("click", () => {
    clearLocal(STORAGE_KEY);
    state = {
      schoolName: "", mode: "student", className: "", month: "2026-12", holidays: [], members: [],
      leave: { lang: "gu", type: "પરચુરણ રજા (CL)", teacher: "", desig: "મદદનીશ શિક્ષક", school: "", toAuth: "આચાર્યશ્રી", fromDate: "", toDate: "", days: 1, charge: "", reason: "" }
    };
    ensureSundaysIfEmpty();
    syncInputs();
    renderAll();
    showToast("બધો ડેટા સાફ થયો");
  });

  initTabs();
  syncInputs();
  renderAll();
})();
