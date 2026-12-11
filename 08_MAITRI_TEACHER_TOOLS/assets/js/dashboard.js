(function () {
  "use strict";

  const TOOLS = [
    {
      id: "qp-gen",
      icon: "📝",
      category: "exam",
      titleGu: "પ્રશ્નપત્ર અને બ્લુપ્રિન્ટ જનરેટર",
      titleEn: "Question Paper & Exam Blueprint Generator",
      desc: "Build formatted question papers with MCQ/Short/Long sections, automatic marks total check, simultaneous Answer Key, and Objective/Type Blueprint + XLSX export.",
      langs: ["ગુજરાતી", "हिन्दी", "English"],
      url: "tools/question-paper-generator/index.html",
      keywords: "question paper exam blueprint mcq answer key pdf xlsx gseb test"
    },
    {
      id: "tt-gen",
      icon: "📅",
      category: "admin",
      titleGu: "સ્માર્ટ ટાઇમટેબલ અને વર્કલોડ મેકર",
      titleEn: "Smart Timetable & Teacher Workload Generator",
      desc: "5-step clash-free school timetable builder (45-period or custom). Generates Class-wise, Teacher-wise, and Weekly Workload views with A4 PDF & XLSX export.",
      langs: ["ગુજરાતી", "English"],
      url: "tools/timetable-generator/index.html",
      keywords: "timetable schedule period workload teacher clash class samaypatrak"
    },
    {
      id: "res-gen",
      icon: "📊",
      category: "exam",
      titleGu: "પરીક્ષા પરિણામ અને માર્કશીટ જનરેટર",
      titleEn: "Exam Result Calculator & Marksheet Generator",
      desc: "Compute totals, percentages, grades, pass/improvement status, and ranks for Term 1/Term 2/Ekam Kasoti. Print consolidated registers or individual student marksheets.",
      langs: ["ગુજરાતી", "English"],
      url: "tools/result-generator/index.html",
      keywords: "result marksheet parinam patrak ekam kasoti grade rank percentage xlsx"
    },
    {
      id: "att-gen",
      icon: "✅",
      category: "admin",
      titleGu: "હાજરી પત્રક અને શિક્ષક રજા રિપોર્ટ",
      titleEn: "Monthly Attendance Register & Leave Report Suite",
      desc: "Track student or teacher monthly attendance (P/A/L/H) with Sunday auto-marking & XLSX export, plus Gujarati/English Teacher Leave Application & Joining Report.",
      langs: ["ગુજરાતી", "English"],
      url: "tools/attendance-generator/index.html",
      keywords: "attendance hajri muster leave report raja arji joining cl el ml"
    },
    {
      id: "patrak-a",
      icon: "📋",
      category: "gujarat",
      titleGu: "પત્રક-અ અને અધ્યયન નિષ્પત્તિ સહાયક",
      titleEn: "Patrak-A & Formative Assessment Assistant",
      desc: "Customizable primary school Patrak-A matrix for tracking student achievement across teacher-entered GCERT learning outcomes, with mastery % and A4 Landscape print.",
      langs: ["ગુજરાતી", "English"],
      url: "tools/patrak-a-assistant/index.html",
      keywords: "patrak a adhyayan nishpatti learning outcomes formative assessment primary"
    },
    {
      id: "doc-utils",
      icon: "🛠️",
      category: "docs",
      titleGu: "શાળા વહીવટ અને દસ્તાવેજ સાધનો",
      titleEn: "Letterhead, Logo Maker, Photo/Sign Resizer & Certificates",
      desc: "All-in-one utility: School Letterhead & Notice Maker, SVG/PNG School Logo Creator, Passport Photo & Signature Resizer, Printable Certificate Maker, and Gujarati Digit Converter.",
      langs: ["ગુજરાતી", "हिन्दी", "English"],
      url: "tools/document-utilities/index.html",
      keywords: "letterhead notice logo maker svg png photo signature resizer certificate gujarati digits unicode pdf"
    }
  ];

  const grid = document.getElementById("tools-grid");
  const emptyBox = document.getElementById("dash-empty");
  const searchInput = document.getElementById("dash-search");
  let activeCat = "all";

  function render() {
    const q = (searchInput.value || "").trim().toLowerCase();
    const filtered = TOOLS.filter(t => {
      const catOk = activeCat === "all" || t.category === activeCat;
      const hay = `${t.titleGu} ${t.titleEn} ${t.desc} ${t.keywords}`.toLowerCase();
      const qOk = !q || hay.includes(q);
      return catOk && qOk;
    });

    if (!filtered.length) {
      grid.innerHTML = "";
      emptyBox.style.display = "block";
      return;
    }
    emptyBox.style.display = "none";
    grid.innerHTML = filtered.map(t => `
      <article class="tool-card">
        <div>
          <div class="tool-icon">${t.icon}</div>
          <h2 class="tool-title-gu">${t.titleGu}</h2>
          <div class="tool-title-en">${t.titleEn}</div>
          <p class="tool-desc">${t.desc}</p>
          <div class="tool-tags">
            <span class="mt-badge mt-badge-free">Free • Offline</span>
            ${t.langs.map(l => `<span class="mt-badge mt-badge-lang">${l}</span>`).join("")}
          </div>
        </div>
        <a class="mt-btn mt-btn-primary" href="${t.url}">સાધન ખોલો (Open Tool) →</a>
      </article>
    `).join("");
  }

  searchInput.addEventListener("input", render);
  document.querySelectorAll(".dash-cat-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCat = btn.getAttribute("data-cat");
      document.querySelectorAll(".dash-cat-btn").forEach(b => b.classList.toggle("active", b === btn));
      render();
    });
  });

  render();
})();
