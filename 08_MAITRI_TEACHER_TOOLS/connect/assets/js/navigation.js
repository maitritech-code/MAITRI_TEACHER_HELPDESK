/**
 * Maitri Tech - Teacher Connect Navigation & Shared Shell Renderer
 */
(function (global) {
  "use strict";

  function bindLangSelector() {
    const sel = document.getElementById("cn-lang-select");
    if (!sel || !global.MaitriConnectI18n) return;
    sel.value = global.MaitriConnectI18n.getLang();
    sel.addEventListener("change", () => {
      global.MaitriConnectI18n.setLang(sel.value);
    });
  }

  function renderPublicHeader(basePrefix) {
    const host = document.getElementById("cn-pub-header-mount");
    if (!host) return;
    const bp = basePrefix || "";
    host.innerHTML = `
      <header class="cn-pub-header">
        <div class="cn-pub-header-inner">
          <a class="cn-brand" href="${bp}index.html">
            <img src="${bp}assets/images/maitri-logo.svg" alt="Maitri Tech Logo">
            <div>
              <div class="cn-brand-name" data-i18n="brandName">Maitri Tech – Teacher Connect</div>
              <div class="cn-brand-tag" data-i18n="brandSub">Gujarat Govt School Teacher Workspace (Prototype)</div>
            </div>
          </a>
          <nav class="cn-pub-nav" aria-label="Connect navigation">
            <a class="cn-btn cn-btn-outline cn-btn-sm" href="${bp}../index.html" data-i18n="btnPublicTools">Public Tools (Free)</a>
            <a class="cn-btn cn-btn-outline cn-btn-sm" href="${bp}teacher/dashboard.html">DEMO Workspace</a>
            <a class="cn-btn cn-btn-outline cn-btn-sm" href="${bp}auth/login.html">Login</a>
            <a class="cn-btn cn-btn-primary cn-btn-sm" href="${bp}auth/register.html">Register</a>
            <a class="cn-btn cn-btn-outline cn-btn-sm" href="${bp}support/index.html">Support</a>
            <select id="cn-lang-select" class="cn-lang-select" aria-label="Interface Language">
              <option value="gu">ગુજરાતી</option>
              <option value="hi">हिन्दी</option>
              <option value="en">English</option>
            </select>
          </nav>
        </div>
      </header>
    `;
    bindLangSelector();
    if (global.MaitriConnectI18n) global.MaitriConnectI18n.applyI18n();
  }

  function renderWorkspaceShell(activeKey, depthToConnect) {
    const d = depthToConnect || "../";
    const appRoot = document.getElementById("cn-workspace-app");
    if (!appRoot) return;

    const st = global.MaitriConnectApp ? global.MaitriConnectApp.loadState() : { notifications: [], profile: {} };
    const unreadCount = (st.notifications || []).filter(n => n.unread).length;
    const teacherPath = d + "teacher/";

    const links = [
      { key: "dashboard", icon: "🏠", href: teacherPath + "dashboard.html", i18n: "navDashboard", label: "Dashboard" },
      { key: "profile", icon: "👤", href: teacherPath + "profile.html", i18n: "navProfile", label: "My Profile" },
      { key: "school", icon: "🏫", href: teacherPath + "profile.html#school", i18n: "navSchool", label: "My School" },
      { key: "diary", icon: "📓", href: teacherPath + "diary.html", i18n: "navDiary", label: "My Diary" },
      { key: "tasks", icon: "✅", href: teacherPath + "tasks.html", i18n: "navTasks", label: "My Tasks" },
      { key: "documents", icon: "📄", href: teacherPath + "documents.html", i18n: "navDocuments", label: "My Documents" },
      { key: "resources", icon: "📚", href: teacherPath + "resources.html", i18n: "navResources", label: "My Resources" },
      { key: "notifications", icon: "🔔", href: teacherPath + "notifications.html", i18n: "navNotifications", label: "My Notifications", badge: unreadCount },
      { divider: true },
      { key: "support", icon: "💬", href: d + "support/index.html", i18n: "navSupport", label: "Help & Support" },
      { key: "public-tools", icon: "🛠️", href: d + "../index.html", i18n: "navPublicTools", label: "Public Teacher Tools" }
    ];

    const navHtml = links.map(item => {
      if (item.divider) return '<div class="cn-nav-divider"></div>';
      const active = item.key === activeKey ? "active" : "";
      const badge = item.badge ? `<span class="cn-badge cn-badge-gold" style="margin-left:auto;">${item.badge}</span>` : "";
      return `<a class="cn-nav-link ${active}" href="${item.href}"><span>${item.icon}</span><span data-i18n="${item.i18n}">${item.label}</span>${badge}</a>`;
    }).join("");

    // Preserve existing page main content placed inside #cn-page-body
    const bodyEl = document.getElementById("cn-page-body");
    const pageHtml = bodyEl ? bodyEl.innerHTML : "";

    appRoot.innerHTML = `
      <div class="cn-app">
        <div id="cn-backdrop" class="cn-backdrop"></div>
        <aside id="cn-sidebar" class="cn-sidebar" aria-label="Teacher Workspace Navigation">
          <div class="cn-sidebar-brand">
            <img src="${d}assets/images/maitri-logo.svg" alt="Maitri Tech">
            <div>
              <div class="cn-brand-name" style="font-size:0.95rem;" data-i18n="brandName">Maitri Tech – Teacher Connect</div>
              <div class="cn-brand-tag"><span class="cn-badge cn-badge-gold">DEMO PREVIEW</span></div>
            </div>
          </div>
          <nav class="cn-sidebar-nav">${navHtml}</nav>
        </aside>

        <div class="cn-main-wrap">
          <header class="cn-topbar">
            <div class="cn-topbar-left">
              <button id="cn-menu-toggle" class="cn-menu-toggle" type="button" aria-label="Toggle navigation menu">☰</button>
              <div>
                <div style="font-weight:700;color:var(--cn-navy);font-size:0.98rem;">Teacher Connect Workspace</div>
                <div style="font-size:0.75rem;color:var(--cn-muted);">Unauthenticated Frontend Prototype (DEMO Mode)</div>
              </div>
            </div>
            <div class="cn-topbar-right">
              <select id="cn-lang-select" class="cn-lang-select" aria-label="Interface Language">
                <option value="gu">ગુજરાતી</option>
                <option value="hi">हिन्दी</option>
                <option value="en">English</option>
              </select>
              <a class="cn-btn cn-btn-outline cn-btn-sm" href="${teacherPath}notifications.html">🔔 ${unreadCount}</a>
              <a class="cn-btn cn-btn-outline cn-btn-sm" href="${teacherPath}profile.html">👤 DEMO Profile</a>
              <button id="cn-btn-reset-demo" class="cn-btn cn-btn-gold cn-btn-sm" type="button" data-i18n="btnResetDemo">Reset DEMO</button>
              <a class="cn-btn cn-btn-outline cn-btn-sm" href="${d}index.html" data-i18n="btnExitDemo">Connect Home</a>
            </div>
          </header>

          <main class="cn-content">
            <div class="cn-banner cn-banner-proto">
              <span>⚠️</span>
              <div><strong data-i18n="protoBanner">PROTOTYPE NOTICE (DEMO PREVIEW): This is the Phase 4 frontend foundation. No backend authentication is active. All records shown are fictional DEMO data stored locally in your browser only.</strong></div>
            </div>
            <div id="cn-page-body">${pageHtml}</div>
          </main>

          <footer class="cn-footer">
            <div data-i18n="disclaimerText">Independent Educational Initiative: Maitri Tech – Teacher Helpdesk is NOT an official Government of Gujarat, GSEB, GCERT, or government portal.</div>
          </footer>
        </div>
      </div>
    `;

    // Sidebar mobile drawer behavior
    const sidebar = document.getElementById("cn-sidebar");
    const backdrop = document.getElementById("cn-backdrop");
    const toggleBtn = document.getElementById("cn-menu-toggle");
    const closeDrawer = () => {
      sidebar.classList.remove("open");
      backdrop.classList.remove("open");
    };
    toggleBtn?.addEventListener("click", () => {
      sidebar.classList.toggle("open");
      backdrop.classList.toggle("open");
    });
    backdrop?.addEventListener("click", closeDrawer);

    document.getElementById("cn-btn-reset-demo")?.addEventListener("click", () => {
      if (global.MaitriConnectApp) {
        global.MaitriConnectApp.resetDemoState();
        global.MaitriConnectApp.showToast("DEMO data reset to defaults");
        setTimeout(() => global.location.reload(), 300);
      }
    });

    bindLangSelector();
    if (global.MaitriConnectI18n) global.MaitriConnectI18n.applyI18n();
  }

  global.MaitriConnectNav = { renderPublicHeader, renderWorkspaceShell };
})(window);
