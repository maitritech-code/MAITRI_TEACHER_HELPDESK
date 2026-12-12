/**
 * Maitri Tech - Teacher Connect Workspace Dashboard Renderer
 */
(function (global) {
  "use strict";

  function renderDashboard() {
    const app = global.MaitriConnectApp;
    const i18n = global.MaitriConnectI18n;
    if (!app) return;

    const st = app.loadState();
    const prof = st.profile || {};
    const diary = st.diary || [];
    const tasks = st.tasks || [];
    const notifs = st.notifications || [];
    const activity = st.activity || [];
    const pendingTasks = tasks.filter(t => t.status !== "Completed");
    const completedTasks = tasks.filter(t => t.status === "Completed");
    const compPct = app.calcProfileCompletion(prof);
    const esc = app.esc;

    // A. Welcome
    document.getElementById("dash-welcome-name").textContent = prof.fullName || "શિક્ષકશ્રી (DEMO)";
    document.getElementById("dash-welcome-meta").textContent =
      `${prof.designation || ""} • ${prof.schoolName || ""} • ${prof.district || ""}`;

    // B. Today's overview KPIs
    document.getElementById("kpi-diary").textContent = String(diary.length);
    document.getElementById("kpi-pending").textContent = String(pendingTasks.length);
    document.getElementById("kpi-done").textContent = String(completedTasks.length);
    document.getElementById("kpi-profile").textContent = `${compPct}%`;

    // C. Daily Teaching Diary preview
    const diaryBox = document.getElementById("dash-diary-list");
    diaryBox.innerHTML = diary.slice(0, 3).map(d => `
      <div class="cn-list-item">
        <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <strong>${esc(d.subject)} — ${esc(d.std)}</strong>
          <span class="cn-badge cn-badge-navy">${esc(d.date)} • ${esc(d.status)}</span>
        </div>
        <div style="font-size:0.88rem;margin-top:4px;">${esc(d.topic)}</div>
      </div>
    `).join("") || '<div style="color:var(--cn-muted);font-size:0.88rem;">No diary entries yet.</div>';

    // D. Pending Tasks preview
    const taskBox = document.getElementById("dash-tasks-list");
    taskBox.innerHTML = pendingTasks.slice(0, 4).map(t => `
      <div class="cn-list-item">
        <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <strong>${esc(t.title)}</strong>
          <span class="cn-badge ${t.priority === "High" ? "cn-badge-danger" : "cn-badge-gold"}">${esc(t.priority)} • Due ${esc(t.dueDate)}</span>
        </div>
      </div>
    `).join("") || '<div style="color:var(--cn-muted);font-size:0.88rem;">All tasks completed!</div>';

    // E. Upcoming Reminders / Notifications
    const remBox = document.getElementById("dash-reminders-list");
    remBox.innerHTML = notifs.slice(0, 3).map(n => `
      <div class="cn-list-item">
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <strong>${esc(n.title)}</strong>
          <span class="cn-badge cn-badge-muted">${esc(n.date)}</span>
        </div>
        <div style="font-size:0.84rem;color:var(--cn-muted);margin-top:3px;">${esc(n.body)}</div>
      </div>
    `).join("");

    // G. Recent Personal Activity
    const actBox = document.getElementById("dash-activity-list");
    actBox.innerHTML = activity.slice(0, 4).map(a => `
      <div class="cn-list-item">
        <span class="cn-badge cn-badge-navy">${esc(a.time)}</span>
        <span style="margin-left:8px;font-size:0.88rem;">${esc(a.text)}</span>
      </div>
    `).join("");

    // H. My School Information (DEMO)
    const schBox = document.getElementById("dash-school-info");
    schBox.innerHTML = `
      <table class="cn-table">
        <tbody>
          <tr><th>School Name</th><td>${esc(prof.schoolName)}</td></tr>
          <tr><th>School Type</th><td>${esc(prof.schoolType)}</td></tr>
          <tr><th>District / Taluka</th><td>${esc(prof.district)} / ${esc(prof.taluka)}</td></tr>
          <tr><th>Cluster (CRC)</th><td>${esc(prof.clusterCrc)}</td></tr>
          <tr><th>School Code</th><td>${esc(prof.schoolCode)} <span class="cn-badge cn-badge-gold">Unverified DEMO</span></td></tr>
        </tbody>
      </table>
    `;

    if (i18n) i18n.applyI18n();
  }

  document.addEventListener("DOMContentLoaded", renderDashboard);
  document.addEventListener("maitri-lang-change", renderDashboard);
})(window);
