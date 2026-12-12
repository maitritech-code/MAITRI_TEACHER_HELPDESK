/**
 * Maitri Tech - Teacher Connect Core State & Honest Prototype Auth Interface
 * Security Rule: Never stores passwords, never implements fake client-side login verification.
 */
(function (global) {
  "use strict";

  const STORAGE_KEY = "maitri_connect_demo_v1";

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    let el = document.getElementById("cn-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "cn-toast";
      el.className = "cn-toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function cloneDemo() {
    return JSON.parse(JSON.stringify(global.MaitriConnectDemoData || {}));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDemo();
      const parsed = JSON.parse(raw);
      return { ...cloneDemo(), ...parsed };
    } catch (e) {
      return cloneDemo();
    }
  }

  function saveState(st) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
      return true;
    } catch (e) {
      return false;
    }
  }

  function resetDemoState() {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    return cloneDemo();
  }

  /**
   * Future Backend Auth Interface Stub.
   * Explicitly returns unauthenticated prototype status so client JS never fakes auth.
   */
  const AuthServiceAdapter = {
    isBackendConfigured: false,
    getSession() {
      return {
        authenticated: false,
        mode: "FRONTEND_PROTOTYPE",
        userId: null,
        role: "GUEST_DEMO_PREVIEW",
        verified: false
      };
    },
    submitLoginPreview() {
      return {
        ok: false,
        code: "BACKEND_NOT_CONFIGURED",
        message: "Prototype Mode: Backend authentication server is not connected yet. No credentials were sent or stored. You may explore the fictional DEMO workspace or use all 6 Public Tools without login."
      };
    },
    submitRegisterPreview() {
      return {
        ok: false,
        code: "BACKEND_NOT_CONFIGURED",
        message: "Prototype Mode: Account registration requires a verified server backend (planned for Phase 5). No password or personal account was created or stored."
      };
    },
    submitPasswordResetPreview() {
      return {
        ok: false,
        code: "BACKEND_NOT_CONFIGURED",
        message: "Prototype Mode: Password recovery requires backend email/OTP service (not configured in Phase 4)."
      };
    }
  };

  function calcProfileCompletion(p) {
    const fields = ["fullName", "designation", "subjectFocus", "district", "taluka", "schoolName", "contactEmail", "preferredLang"];
    const filled = fields.filter(f => p && String(p[f] || "").trim().length > 0).length;
    return Math.round((filled / fields.length) * 100);
  }

  global.MaitriConnectApp = {
    esc,
    showToast,
    loadState,
    saveState,
    resetDemoState,
    AuthServiceAdapter,
    calcProfileCompletion
  };
})(window);
