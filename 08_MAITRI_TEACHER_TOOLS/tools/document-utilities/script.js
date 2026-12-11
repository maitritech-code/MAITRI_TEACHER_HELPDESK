(function () {
  "use strict";

  const STORAGE_KEY = "maitri_doc_utils_v1";
  const { escHtml, showToast, saveLocal, loadLocal, clearLocal, showError, initTabs } = window.MaitriUtils;

  const SAMPLE = {
    lh: {
      school: "શ્રી નમૂના પ્રાથમિક શાળા (Demo School)",
      sub: "તા. ગાંધીનગર, જિ. ગાંધીનગર",
      contact: "ઈમેલ: demo.school@example.com | ફોન: (૦૭૯) ૦૦૦૦-૦૦૦૦",
      ref: "જા.નં./૨૦૨૬-૨૭/૧૦૪",
      date: "2026-12-11",
      sign: "આચાર્યશ્રી",
      subject: "વાલી મીટિંગ (PTM) અંગેની જરૂરી સૂચના",
      to: "સર્વ વાલીશ્રીઓ અને વિદ્યાર્થીઓ જોગ",
      body: "આથી સર્વ વાલીશ્રીઓને જણાવવાનું કે આગામી શનિવાર તા. ૧૯/૧૨/૨૦૨૬ ના રોજ સવારે ૦૯:૩૦ કલાકે શાળામાં પ્રથમ સત્રની પ્રગતિ અંગે વાલી મીટિંગનું આયોજન કરવામાં આવેલ છે.\n\nસર્વ વાલીશ્રીઓને સમયસર ઉપસ્થિત રહેવા વિનંતી છે."
    },
    cert: {
      school: "શ્રી નમૂના પ્રાથમિક શાળા (Demo School)",
      title: "પ્રશસ્તિ પ્રમાણપત્ર (Certificate of Merit)",
      student: "દિયા પટેલ (Sample)",
      std: "ધોરણ ૭",
      event: "શાળા કક્ષા વિજ્ઞાન પ્રદર્શન – ૨૦૨૬",
      rank: "પ્રથમ સ્થાન (1st Position)",
      date: "2026-12-11",
      sign: "આચાર્યશ્રી"
    }
  };

  let state = loadLocal(STORAGE_KEY, null) || {
    lh: { school: "", sub: "", contact: "", ref: "", date: "", sign: "આચાર્યશ્રી", subject: "", to: "", body: "" },
    cert: { school: "", title: "પ્રશસ્તિ પ્રમાણપત્ર (Certificate of Merit)", student: "", std: "", event: "", rank: "પ્રથમ સ્થાન (1st Position)", date: "", sign: "આચાર્યશ્રી" }
  };

  // --- TAB 1: LETTERHEAD ---
  const lhEls = {
    school: document.getElementById("lh-school"),
    sub: document.getElementById("lh-sub"),
    contact: document.getElementById("lh-contact"),
    ref: document.getElementById("lh-ref"),
    date: document.getElementById("lh-date"),
    sign: document.getElementById("lh-sign"),
    subject: document.getElementById("lh-subject"),
    to: document.getElementById("lh-to"),
    body: document.getElementById("lh-body"),
    a4: document.getElementById("lh-a4")
  };

  function renderLetterhead() {
    const d = state.lh;
    lhEls.a4.innerHTML = `
      <div class="lh-header-box">
        <div class="lh-school-title">${escHtml(d.school || "શાળાનું નામ (School Name)")}</div>
        <div style="font-size:10.5pt;font-weight:600;">${escHtml(d.sub || "")}</div>
        <div style="font-size:9pt;color:#334155;">${escHtml(d.contact || "")}</div>
      </div>
      <div class="lh-meta-row">
        <span>ક્રમાંક / Ref: ${escHtml(d.ref || "__________")}</span>
        <span>તારીખ: ${escHtml(d.date || "__________")}</span>
      </div>
      ${d.to ? `<div style="margin-bottom:10px;font-weight:600;">પ્રતિ, ${escHtml(d.to)}</div>` : ""}
      <div style="margin-bottom:14px;font-size:11.5pt;"><strong>વિષય:</strong> ${escHtml(d.subject || "—")}</div>
      <div class="lh-body-doc">${escHtml(d.body || "")}</div>
      <div style="text-align:right;margin-top:36px;font-weight:700;">
        ______________________<br>${escHtml(d.sign || "આચાર્યશ્રી")}<br>${escHtml(d.school || "")}
      </div>
    `;
  }

  Object.keys(lhEls).forEach(k => {
    if (k === "a4") return;
    lhEls[k].value = state.lh[k] || "";
    lhEls[k].addEventListener("input", () => {
      state.lh[k] = lhEls[k].value;
      saveLocal(STORAGE_KEY, state);
      renderLetterhead();
    });
  });

  document.getElementById("btn-lh-print").addEventListener("click", () => window.print());

  // --- TAB 2: SCHOOL LOGO MAKER ---
  const lgEls = {
    name: document.getElementById("lg-name"),
    motto: document.getElementById("lg-motto"),
    year: document.getElementById("lg-year"),
    shape: document.getElementById("lg-shape"),
    c1: document.getElementById("lg-color1"),
    c2: document.getElementById("lg-color2"),
    wrap: document.getElementById("lg-svg-wrap")
  };

  function buildLogoSvg() {
    const name = escHtml(lgEls.name.value.trim() || "SHREE SCHOOL");
    const motto = escHtml(lgEls.motto.value.trim() || "KNOWLEDGE IS POWER");
    const yr = escHtml(lgEls.year.value.trim() || "ESTD");
    const c1 = lgEls.c1.value;
    const c2 = lgEls.c2.value;
    const isShield = lgEls.shape.value === "shield";

    const frame = isShield
      ? `<path d="M130 16 L232 48 V128 C232 192 130 242 130 242 C130 242 28 192 28 128 V48 Z" fill="#ffffff" stroke="${c1}" stroke-width="8"/>
         <path d="M130 28 L220 56 V126 C220 182 130 226 130 226 C130 226 40 182 40 126 V56 Z" fill="none" stroke="${c2}" stroke-width="3"/>`
      : `<circle cx="130" cy="130" r="118" fill="#ffffff" stroke="${c1}" stroke-width="8"/>
         <circle cx="130" cy="130" r="106" fill="none" stroke="${c2}" stroke-width="3"/>`;

    return `<svg id="maitri-gen-logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 260" width="240" height="240">
      ${frame}
      <path d="M76 135 Q103 118 130 135 Q157 118 184 135 V165 Q157 148 130 165 Q103 148 76 165 Z" fill="${c2}" opacity="0.2" stroke="${c1}" stroke-width="3"/>
      <line x1="130" y1="135" x2="130" y2="165" stroke="${c1}" stroke-width="2.5"/>
      <circle cx="130" cy="100" r="14" fill="${c2}"/>
      <text x="130" y="74" text-anchor="middle" font-size="13" font-weight="700" fill="${c1}" font-family="Noto Sans Gujarati, sans-serif">${name.slice(0, 26)}</text>
      <text x="130" y="190" text-anchor="middle" font-size="11" font-weight="700" fill="${c2}" font-family="Noto Sans Gujarati, sans-serif">${motto.slice(0, 28)}</text>
      <text x="130" y="210" text-anchor="middle" font-size="10" font-weight="700" fill="${c1}">${yr}</text>
    </svg>`;
  }

  function renderLogo() {
    lgEls.wrap.innerHTML = buildLogoSvg();
  }
  ["name", "motto", "year", "shape", "c1", "c2"].forEach(k => lgEls[k].addEventListener("input", renderLogo));

  document.getElementById("btn-logo-svg").addEventListener("click", () => {
    const blob = new Blob([buildLogoSvg()], { type: "image/svg+xml;charset=utf-8" });
    window.MaitriExport.triggerDownload(blob, "school-logo.svg");
    showToast("SVG લોગો ડાઉનલોડ થયો");
  });

  document.getElementById("btn-logo-png").addEventListener("click", () => {
    const svgText = buildLogoSvg();
    const img = new Image();
    const svgBlob = new Blob([svgText], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = 520; c.height = 520;
      const ctx = c.getContext("2d");
      ctx.drawImage(img, 0, 0, 520, 520);
      URL.revokeObjectURL(url);
      c.toBlob(b => {
        window.MaitriExport.triggerDownload(b, "school-logo.png");
        showToast("PNG લોગો ડાઉનલોડ થયો");
      }, "image/png");
    };
    img.src = url;
  });

  // --- TAB 3: IMAGE & SIGNATURE RESIZER ---
  const rsEls = {
    file: document.getElementById("rs-file"),
    preset: document.getElementById("rs-preset"),
    w: document.getElementById("rs-w"),
    h: document.getElementById("rs-h"),
    q: document.getElementById("rs-q"),
    fmt: document.getElementById("rs-fmt"),
    canvas: document.getElementById("rs-canvas"),
    info: document.getElementById("rs-info"),
    dlBtn: document.getElementById("btn-rs-download")
  };
  let loadedImg = null;
  let resizedBlob = null;

  rsEls.preset.addEventListener("change", () => {
    const v = rsEls.preset.value;
    if (v !== "custom") {
      const [w, h] = v.split("x").map(Number);
      rsEls.w.value = w;
      rsEls.h.value = h;
    }
  });

  rsEls.file.addEventListener("change", e => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        loadedImg = img;
        showError("rs-error", "");
        processResize();
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(f);
  });

  function processResize() {
    if (!loadedImg) {
      showError("rs-error", "પહેલાં ફોટો અથવા સહીની ફાઇલ પસંદ કરો.");
      return;
    }
    showError("rs-error", "");
    const w = Math.max(20, Math.min(4000, parseInt(rsEls.w.value || "200", 10)));
    const h = Math.max(20, Math.min(4000, parseInt(rsEls.h.value || "230", 10)));
    const q = Math.max(0.1, Math.min(1, parseFloat(rsEls.q.value || "0.85")));
    const fmt = rsEls.fmt.value;

    rsEls.canvas.width = w;
    rsEls.canvas.height = h;
    const ctx = rsEls.canvas.getContext("2d");
    if (fmt === "image/jpeg") {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, w, h);
    } else {
      ctx.clearRect(0, 0, w, h);
    }
    ctx.drawImage(loadedImg, 0, 0, w, h);
    rsEls.canvas.toBlob(blob => {
      resizedBlob = blob;
      rsEls.dlBtn.disabled = !blob;
      if (blob) {
        rsEls.info.textContent = `Output: ${w}×${h}px • ${(blob.size / 1024).toFixed(1)} KB`;
      }
    }, fmt, q);
  }

  document.getElementById("btn-rs-process").addEventListener("click", processResize);
  rsEls.dlBtn.addEventListener("click", () => {
    if (!resizedBlob) return;
    const ext = rsEls.fmt.value === "image/png" ? "png" : "jpg";
    window.MaitriExport.triggerDownload(resizedBlob, `resized-${rsEls.w.value}x${rsEls.h.value}.${ext}`);
  });

  // --- TAB 4: CERTIFICATE ---
  const ctEls = {
    school: document.getElementById("ct-school"),
    title: document.getElementById("ct-title"),
    student: document.getElementById("ct-student"),
    std: document.getElementById("ct-std"),
    event: document.getElementById("ct-event"),
    rank: document.getElementById("ct-rank"),
    date: document.getElementById("ct-date"),
    sign: document.getElementById("ct-sign"),
    a4: document.getElementById("ct-a4")
  };

  function renderCert() {
    const c = state.cert;
    ctEls.a4.innerHTML = `
      <div class="cert-frame">
        <div>
          <div style="font-size:15pt;font-weight:700;color:#0f3d5e;">${escHtml(c.school || "શાળાનું નામ (School Name)")}</div>
          <div class="cert-heading">${escHtml(c.title || "પ્રશસ્તિ પ્રમાણપત્ર")}</div>
        </div>
        <div style="font-size:13pt;line-height:1.9;">
          આથી પ્રમાણિત કરવામાં આવે છે કે<br>
          <div class="cert-name">${escHtml(c.student || "વિદ્યાર્થીનું નામ")}</div><br>
          ધોરણ: <strong>${escHtml(c.std || "—")}</strong> એ શાળા દ્વારા આયોજિત<br>
          <strong>“${escHtml(c.event || "પ્રવૃત્તિ / સ્પર્ધા")}”</strong> માં ઉત્કૃષ્ટ દેખાવ કરી<br>
          <strong>${escHtml(c.rank || "ભાગીદારી")}</strong> પ્રાપ્ત કરેલ છે.
        </div>
        <div style="display:flex;justify-content:space-between;padding:0 24px;font-size:11pt;font-weight:600;">
          <span>તારીખ: ${escHtml(c.date || "__________")}</span>
          <span>______________________<br>${escHtml(c.sign || "આચાર્યશ્રી")}</span>
        </div>
      </div>
    `;
  }

  Object.keys(ctEls).forEach(k => {
    if (k === "a4") return;
    ctEls[k].value = state.cert[k] || "";
    ctEls[k].addEventListener("input", () => {
      state.cert[k] = ctEls[k].value;
      saveLocal(STORAGE_KEY, state);
      renderCert();
    });
  });

  document.getElementById("btn-ct-print").addEventListener("click", () => window.print());

  // --- TAB 5: GUJARATI TEXT & DIGITS ---
  const gujText = document.getElementById("guj-text");
  const gujStats = document.getElementById("guj-stats");
  const EN_DIGITS = "0123456789";
  const GU_DIGITS = "૦૧૨૩૪૫૬૭૮૯";

  function updateGujStats() {
    const t = gujText.value;
    const words = t.trim() ? t.trim().split(/\s+/).length : 0;
    const chars = t.length;
    const lines = t ? t.split(/\r?\n/).length : 0;
    gujStats.textContent = `શબ્દો (Words): ${words} | અક્ષરો (Chars): ${chars} | લીટીઓ (Lines): ${lines}`;
  }
  gujText.addEventListener("input", updateGujStats);
  document.getElementById("btn-to-guj-num").addEventListener("click", () => {
    gujText.value = gujText.value.replace(/[0-9]/g, d => GU_DIGITS[EN_DIGITS.indexOf(d)]);
    updateGujStats();
  });
  document.getElementById("btn-to-eng-num").addEventListener("click", () => {
    gujText.value = gujText.value.replace(/[૦-૯]/g, d => EN_DIGITS[GU_DIGITS.indexOf(d)]);
    updateGujStats();
  });
  document.getElementById("btn-clean-ws").addEventListener("click", () => {
    gujText.value = gujText.value.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
    updateGujStats();
  });
  document.getElementById("btn-copy-guj").addEventListener("click", () => {
    navigator.clipboard?.writeText(gujText.value);
    showToast("લખાણ કોપી થયું");
  });

  // Sample & Reset
  document.getElementById("btn-sample").addEventListener("click", () => {
    state = JSON.parse(JSON.stringify(SAMPLE));
    saveLocal(STORAGE_KEY, state);
    Object.keys(lhEls).forEach(k => { if (k !== "a4") lhEls[k].value = state.lh[k] || ""; });
    Object.keys(ctEls).forEach(k => { if (k !== "a4") ctEls[k].value = state.cert[k] || ""; });
    renderLetterhead();
    renderCert();
    showToast("નમૂના ડેટા લોડ થયો");
  });

  document.getElementById("btn-reset").addEventListener("click", () => {
    clearLocal(STORAGE_KEY);
    state = {
      lh: { school: "", sub: "", contact: "", ref: "", date: "", sign: "આચાર્યશ્રી", subject: "", to: "", body: "" },
      cert: { school: "", title: "પ્રશસ્તિ પ્રમાણપત્ર (Certificate of Merit)", student: "", std: "", event: "", rank: "પ્રથમ સ્થાન (1st Position)", date: "", sign: "આચાર્યશ્રી" }
    };
    Object.keys(lhEls).forEach(k => { if (k !== "a4") lhEls[k].value = state.lh[k] || ""; });
    Object.keys(ctEls).forEach(k => { if (k !== "a4") ctEls[k].value = state.cert[k] || ""; });
    renderLetterhead();
    renderCert();
    showToast("બધો ડેટા સાફ થયો");
  });

  initTabs();
  renderLetterhead();
  renderLogo();
  renderCert();
  updateGujStats();
})();
