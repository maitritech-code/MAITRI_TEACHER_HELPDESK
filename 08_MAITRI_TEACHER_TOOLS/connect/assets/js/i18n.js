/**
 * Maitri Tech - Teacher Connect Multilingual Dictionary (Gujarati, Hindi, English)
 * Default language: Gujarati (gu)
 */
(function (global) {
  "use strict";

  const LANG_KEY = "maitri_connect_lang";

  const DICT = {
    gu: {
      brandName: "મૈત્રી ટેક – ટીચર કનેક્ટ",
      brandSub: "ગુજરાત સરકારી શાળા શિક્ષક કાર્યસ્થળ (પ્રોટોટાઇપ)",
      navDashboard: "ડેશબોર્ડ (Dashboard)",
      navProfile: "મારી પ્રોફાઇલ (Profile)",
      navSchool: "મારી શાળા (My School)",
      navDiary: "દૈનિક ડાયરી (My Diary)",
      navTasks: "મારા કાર્યો (My Tasks)",
      navDocuments: "દસ્તાવેજો (Documents)",
      navResources: "સંસાધનો (Resources)",
      navNotifications: "સૂચનાઓ (Notifications)",
      navSupport: "મદદ અને સપોર્ટ (Support)",
      navPublicTools: "પબ્લિક ટૂલ્સ (Public Tools)",
      protoBanner: "પ્રોટોટાઇપ નોંધ (DEMO PREVIEW): આ ફેઝ-૪ ફ્રન્ટએન્ડ ફાઉન્ડેશન છે. કોઈ બેકએન્ડ અથવા સત્તાવાર લોગિન સક્રિય નથી. અહીં દેખાતો બધો ડેટા માત્ર કાલ્પનિક DEMO છે અને તમારા બ્રાઉઝરમાં જ સચવાય છે.",
      btnPublicTools: "પબ્લિક ટૂલ્સ (મફત)",
      btnExitDemo: "કનેક્ટ હોમ",
      btnResetDemo: "DEMO રીસેટ",
      welcomePrefix: "સ્વાગત છે,",
      disclaimerText: "સ્વતંત્ર શૈક્ષણિક પહેલ: મૈત્રી ટેક – ટીચર હેલ્પડેસ્ક ગુજરાત સરકાર, GSEB, GCERT કે કોઈ સરકારી વિભાગનું સત્તાવાર પોર્ટલ નથી.",
      landingTitle: "ગુજરાતના સરકારી શાળા શિક્ષકો માટે ડિજિટલ કાર્યસ્થળ (Phase 4 Foundation)",
      landingSub: "શિક્ષક → શાળા → CRC → BRC → DEO → DPEO દ્રષ્ટિકોણ સાથે શિક્ષક સ્તરેથી શરૂ થતું સરળ, સુરક્ષિત અને બહુભાષી પ્લેટફોર્મ.",
      btnLogin: "શિક્ષક લોગિન (Preview)",
      btnRegister: "નવું રજીસ્ટ્રેશન (Preview)",
      btnOpenDemoWorkspace: "DEMO વર્કસ્પેસ જુઓ",
      btnOpenPublicTools: "લોગિન વગર પબ્લિક ટૂલ્સ વાપરો"
    },
    hi: {
      brandName: "मैत्री टेक – टीचर कनेक्ट",
      brandSub: "गुजरात सरकारी स्कूल शिक्षक कार्यक्षेत्र (प्रोटोटाइप)",
      navDashboard: "डैशबोर्ड (Dashboard)",
      navProfile: "मेरी प्रोफ़ाइल (Profile)",
      navSchool: "मेरा स्कूल (My School)",
      navDiary: "दैनिक डायरी (My Diary)",
      navTasks: "मेरे कार्य (My Tasks)",
      navDocuments: "दस्तावेज़ (Documents)",
      navResources: "संसाधन (Resources)",
      navNotifications: "सूचनाएँ (Notifications)",
      navSupport: "सहायता (Support)",
      navPublicTools: "पब्लिक टूल्स (Public Tools)",
      protoBanner: "प्रोटोटाइप सूचना (DEMO PREVIEW): यह फेज़-4 फ्रंटएंड फ़ाउंडेशन है। कोई बैकएंड या वास्तविक प्रमाणीकरण सक्रिय नहीं है। यहाँ दिखाया गया डेटा केवल काल्पनिक DEMO है और आपके ब्राउज़र में स्थानीय रूप से सहेजा जाता है।",
      btnPublicTools: "पब्लिक टूल्स (मुफ़्त)",
      btnExitDemo: "कनेक्ट होम",
      btnResetDemo: "DEMO रीसेट",
      welcomePrefix: "स्वागत है,",
      disclaimerText: "स्वतंत्र शैक्षिक पहल: मैत्री टेक – टीचर हेल्पडेस्क गुजरात सरकार, GSEB, GCERT या किसी सरकारी विभाग का आधिकारिक पोर्टल नहीं है।",
      landingTitle: "गुजरात के सरकारी स्कूल शिक्षकों के लिए डिजिटल कार्यक्षेत्र (Phase 4 Foundation)",
      landingSub: "शिक्षक → स्कूल → CRC → BRC → DEO → DPEO दृष्टिकोण के साथ शिक्षक स्तर से निर्मित सरल, सुरक्षित और बहुभाषी मंच।",
      btnLogin: "शिक्षक लॉगिन (Preview)",
      btnRegister: "नया पंजीकरण (Preview)",
      btnOpenDemoWorkspace: "DEMO कार्यक्षेत्र देखें",
      btnOpenPublicTools: "बिना लॉगिन पब्लिक टूल्स उपयोग करें"
    },
    en: {
      brandName: "Maitri Tech – Teacher Connect",
      brandSub: "Gujarat Govt School Teacher Workspace (Prototype)",
      navDashboard: "Dashboard",
      navProfile: "My Profile",
      navSchool: "My School",
      navDiary: "My Diary",
      navTasks: "My Tasks",
      navDocuments: "My Documents",
      navResources: "My Resources",
      navNotifications: "My Notifications",
      navSupport: "Help & Support",
      navPublicTools: "Public Teacher Tools",
      protoBanner: "PROTOTYPE NOTICE (DEMO PREVIEW): This is the Phase 4 frontend foundation. No backend authentication is active. All records shown are fictional DEMO data stored locally in your browser only.",
      btnPublicTools: "Public Tools (Free)",
      btnExitDemo: "Connect Home",
      btnResetDemo: "Reset DEMO",
      welcomePrefix: "Welcome,",
      disclaimerText: "Independent Educational Initiative: Maitri Tech – Teacher Helpdesk is NOT an official Government of Gujarat, GSEB, GCERT, or government portal.",
      landingTitle: "Personal Digital Workspace for Gujarat Government School Teachers (Phase 4 Foundation)",
      landingSub: "Built from the individual teacher level upwards: Teacher → School → CRC → BRC → DEO → DPEO.",
      btnLogin: "Teacher Login (Preview)",
      btnRegister: "Teacher Registration (Preview)",
      btnOpenDemoWorkspace: "Preview DEMO Workspace",
      btnOpenPublicTools: "Use Public Tools Without Login"
    }
  };

  function getLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return DICT[saved] ? saved : "gu";
    } catch (e) {
      return "gu";
    }
  }

  function setLang(lang) {
    const valid = DICT[lang] ? lang : "gu";
    try { localStorage.setItem(LANG_KEY, valid); } catch (e) {}
    applyI18n(valid);
    document.dispatchEvent(new CustomEvent("maitri-lang-change", { detail: { lang: valid } }));
  }

  function t(key) {
    const lang = getLang();
    return (DICT[lang] && DICT[lang][key]) || DICT.en[key] || key;
  }

  function applyI18n(lang) {
    const active = lang || getLang();
    document.documentElement.lang = active;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.getAttribute("data-i18n");
      if (DICT[active] && DICT[active][k]) {
        el.textContent = DICT[active][k];
      }
    });
    const sel = document.getElementById("cn-lang-select");
    if (sel && sel.value !== active) sel.value = active;
  }

  global.MaitriConnectI18n = { getLang, setLang, t, applyI18n, DICT };
})(window);
