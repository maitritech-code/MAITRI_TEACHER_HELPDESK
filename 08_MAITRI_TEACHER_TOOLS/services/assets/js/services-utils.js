/**
 * Maitri Tech - Teacher Resources & Services Shared Utilities
 */
(function (global) {
  "use strict";

  function esc(val) {
    return String(val == null ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    let el = document.getElementById("sv-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "sv-toast";
      el.className = "sv-toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function showError(id, msg) {
    const el = document.getElementById(id);
    if (!el) return;
    if (msg) {
      el.textContent = msg;
      el.classList.add("visible");
    } else {
      el.textContent = "";
      el.classList.remove("visible");
    }
  }

  function exportCsv(filename, rows) {
    const lines = rows.map(r =>
      (r || []).map(c => {
        const s = String(c == null ? "" : c);
        return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
      }).join(",")
    );
    const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 500);
  }

  function renderHeader(titleGu, titleEn, basePrefix) {
    const mount = document.getElementById("sv-header-mount");
    if (!mount) return;
    const bp = basePrefix || "";
    mount.innerHTML = `
      <header class="sv-header no-print">
        <div class="sv-header-inner">
          <a class="sv-brand" href="${bp}index.html">
            <img src="${bp}assets/images/maitri-logo.svg" alt="Maitri Tech">
            <div>
              <div class="sv-brand-title">${esc(titleGu)}</div>
              <div class="sv-brand-sub">${esc(titleEn)} • Maitri Tech Services</div>
            </div>
          </a>
          <nav class="sv-nav" aria-label="Services navigation">
            <a class="sv-btn sv-btn-light sv-btn-sm" href="${bp}index.html">📚 Services Hub</a>
            <a class="sv-btn sv-btn-light sv-btn-sm" href="${bp}../index.html">🛠️ Public Tools</a>
            <a class="sv-btn sv-btn-light sv-btn-sm" href="${bp}../connect/index.html">🏛 Teacher Connect</a>
          </nav>
        </div>
      </header>
    `;
  }

  global.MaitriServices = { esc, showToast, showError, exportCsv, renderHeader };
})(window);
