/**
 * Maitri Tech Shared UI, Storage, Validation, and Printing Utilities
 */
(function (global) {
  "use strict";

  function escHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    let el = document.getElementById("mt-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "mt-toast";
      el.className = "mt-toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function saveLocal(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      return true;
    } catch (e) {
      return false;
    }
  }

  function loadLocal(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function clearLocal(key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {}
  }

  function showError(containerId, msg) {
    const el = document.getElementById(containerId);
    if (!el) return;
    if (msg) {
      el.textContent = msg;
      el.classList.add("visible");
    } else {
      el.textContent = "";
      el.classList.remove("visible");
    }
  }

  function initTabs(containerSelector) {
    const root = document.querySelector(containerSelector || "body");
    if (!root) return;
    const tabs = root.querySelectorAll(".mt-tab[data-tab]");
    tabs.forEach(btn => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-tab");
        tabs.forEach(b => b.classList.toggle("active", b === btn));
        root.querySelectorAll(".mt-tab-panel").forEach(panel => {
          panel.classList.toggle("active", panel.id === target);
        });
      });
    });
  }

  function downloadJson(filename, obj) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json;charset=utf-8" });
    if (global.MaitriExport) {
      global.MaitriExport.triggerDownload(blob, filename);
    }
  }

  global.MaitriUtils = {
    escHtml,
    showToast,
    saveLocal,
    loadLocal,
    clearLocal,
    showError,
    initTabs,
    downloadJson
  };
})(window);
