/**
 * Maitri Tech - Teacher Connect Fictional DEMO Data
 * IMPORTANT: Every record here is explicitly fictional (DEMO) for UI preview only.
 * Contains zero real teacher names, zero real school codes, zero Aadhaar or credentials.
 */
(function (global) {
  "use strict";

  const DEMO_DATA = {
    profile: {
      fullName: "શ્રી રમેશભાઈ પટેલ (DEMO)",
      designation: "મદદનીશ શિક્ષક / Assistant Teacher (DEMO)",
      subjectFocus: "ગણિત અને વિજ્ઞાન (Std 6-8)",
      district: "ગાંધીનગર (DEMO District)",
      taluka: "ગાંધીનગર તાલુકો (DEMO Taluka)",
      clusterCrc: "સેક્ટર-૨૧ સીઆરસી (DEMO CRC)",
      schoolName: "શ્રી આદર્શ નમૂના પ્રાથમિક શાળા (DEMO)",
      schoolCode: "DEMO-CODE-0000 (Unverified Placeholder)",
      schoolType: "Government Primary School (Std 1–8)",
      contactEmail: "demo.teacher@example.com",
      contactPhone: "+91 90000 00000 (DEMO)",
      preferredLang: "gu",
      verificationStatus: "UNVERIFIED_DEMO"
    },
    diary: [
      {
        id: "d-demo-1",
        date: "2026-12-12",
        subject: "ગણિત (Mathematics)",
        std: "ધોરણ ૭",
        topic: "અપૂર્ણાંક અને દશાંશ સંખ્યાઓ (DEMO Entry)",
        activities: "ચાર્ટ કાર્ડ પ્રવૃત્તિ અને બોર્ડ પર ૨૦ દાખલાનો અભ્યાસ.",
        notes: "DEMO: વિદ્યાર્થીઓને દશાંશ સ્થાનકિંમત અંગે વધારાના ઉદાહરણ આપ્યા.",
        status: "Saved (DEMO)"
      },
      {
        id: "d-demo-2",
        date: "2026-12-11",
        subject: "વિજ્ઞાન (Science)",
        std: "ધોરણ ૮",
        topic: "પ્રકાશ: પરાવર્તનના નિયમો (DEMO Entry)",
        activities: "સમતલ અરીસા અને ટોર્ચ વડે પ્રયોગ નિદર્શન.",
        notes: "DEMO: પ્રયોગનો સારાંશ નોટબુકમાં લખાવ્યો.",
        status: "Saved (DEMO)"
      },
      {
        id: "d-demo-3",
        date: "2026-12-10",
        subject: "ગુજરાતી (Gujarati)",
        std: "ધોરણ ૬",
        topic: "અર્થગ્રહણ અને શબ્દભંડોળ (DEMO Entry)",
        activities: "જૂથ વાંચન અને ફકરા આધારિત પ્રશ્નોત્તરી.",
        notes: "DEMO: ડ્રાફ્ટ નોંધ.",
        status: "Draft (DEMO)"
      }
    ],
    tasks: [
      {
        id: "t-demo-1",
        title: "ધોરણ ૭ વિજ્ઞાન એકમ કસોટી પેપર તૈયાર કરવું (DEMO)",
        description: "પ્રશ્નપત્ર જનરેટર ટૂલ દ્વારા ૨૫ ગુણનું પ્રશ્નપત્ર અને ઉત્તરવહી તૈયાર કરવી.",
        dueDate: "2026-12-15",
        priority: "High",
        status: "Pending"
      },
      {
        id: "t-demo-2",
        title: "માસિક હાજરી પત્રક સારાંશ ચકાસવો (DEMO)",
        description: "નવેમ્બર-ડિસેમ્બર વર્ગ હાજરી ટકાવારીની ગણતરી કરવી.",
        dueDate: "2026-12-18",
        priority: "Medium",
        status: "Pending"
      },
      {
        id: "t-demo-3",
        title: "પત્રક-અ અધ્યયન નિષ્પત્તિ યાદી અપડેટ (DEMO)",
        description: "પ્રથમ સત્રની અધ્યયન નિષ્પત્તિઓ પત્રક-અ સહાયકમાં ઉમેરવી.",
        dueDate: "2026-12-10",
        priority: "Low",
        status: "Completed"
      }
    ],
    notifications: [
      {
        id: "n-demo-1",
        title: "DEMO Notice: Welcome to Teacher Connect Phase 4 Prototype",
        date: "2026-12-12",
        category: "System Preview",
        body: "This workspace demonstrates planned personal tools for Gujarat government teachers. Backend authentication and live school verification are scheduled for Phase 5.",
        unread: true
      },
      {
        id: "n-demo-2",
        title: "DEMO Reminder: Public Tools Work Without Login",
        date: "2026-12-11",
        category: "Tools Tip",
        body: "You can open Question Paper Generator, Timetable Maker, Result Calculator, Attendance Register, Patrak-A, and Document Utilities anytime without creating an account.",
        unread: false
      }
    ],
    activity: [
      { time: "Today • DEMO", text: "Opened Teacher Connect Prototype Dashboard" },
      { time: "Dec 11 • DEMO", text: "Updated Science Std 8 Lesson Diary Draft" },
      { time: "Dec 10 • DEMO", text: "Completed Patrak-A outcome checklist task" }
    ],
    resources: [
      { title: "GSEB Official Website (gsebeservice.com)", category: "Official Board", url: "https://www.gsebeservice.com/", note: "Official SSC/HSC circulars & exam schedules" },
      { title: "SEB Gujarat Exam Portal (sebexam.org)", category: "Official Exam Board", url: "https://www.sebexam.org/", note: "TET, TAT, NMMS, PSE official notifications" },
      { title: "Vidyasahayak Recruitment Portal", category: "Official Recruitment", url: "https://vsb.dpegujarat.in/", note: "Official primary teacher recruitment updates" },
      { title: "DIKSHA Digital Textbooks & Training", category: "Digital Learning", url: "https://diksha.gov.in/", note: "Official NCERT/GCERT e-textbooks and teacher courses" }
    ]
  };

  global.MaitriConnectDemoData = DEMO_DATA;
})(window);
