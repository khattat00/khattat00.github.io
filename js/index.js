(function () {
  "use strict";

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }
  refreshIcons();

  const QUOTES = [
    {
      en: {
        text: "Having my daily study plan, C++ lab notes, and weekly streak in one calm workspace keeps me consistent even during finals.",
        name: "Youssef M.",
        role: "Computer Science Student"
      },
      ar: {
        text: "وجود خطة المذاكرة اليومية وملاحظات معمل البرمجة وسلسلة الالتزام في مكان واحد ساعدني على الاستمرار حتى في فترة الامتحانات.",
        name: "يوسف م.",
        role: "طالب علوم حاسب"
      }
    },
    {
      en: {
        text: "Breaking semester targets into daily tasks and earning XP with friends makes studying feel structured instead of overwhelming.",
        name: "Salma A.",
        role: "Software Engineering Student"
      },
      ar: {
        text: "تقسيم أهداف الفصل إلى مهام يومية، مع نقاط الخبرة ولوحة الأصدقاء، جعل المذاكرة منظمة وأقل إرهاقًا بكثير.",
        name: "سلمى أ.",
        role: "طالبة هندسة برمجيات"
      }
    },
    {
      en: {
        text: "No extra setup needed — I open the browser, check today's schedule, and jump straight into coding practice.",
        name: "Omar K.",
        role: "Information Systems Student"
      },
      ar: {
        text: "لا أحتاج إلى تثبيت أي برنامج؛ أفتح المتصفح، وأراجع جدول اليوم، وأبدأ التدريب البرمجي مباشرة.",
        name: "عمر ك.",
        role: "طالب نظم معلومات"
      }
    }
  ];

  const IDE_FILES = {
    cpp: {
      code:
        '<span class="ln">1</span><span class="kw">#include</span> &lt;iostream&gt;\n' +
        '<span class="ln">2</span><span class="kw">using namespace</span> std;\n' +
        '<span class="ln">3</span>\n' +
        '<span class="ln">4</span><span class="kw">int</span> main() {\n' +
        '<span class="ln">5</span>  cout &lt;&lt; <span class="str">"KHATAT Ready"</span>;\n' +
        '<span class="ln">6</span>  <span class="kw">return</span> 0;\n' +
        '<span class="ln">7</span>}',
      output: "Passed 4/4 test cases · 12ms"
    },
    md: {
      code:
        '<span class="ln">1</span><span class="kw">#</span> Binary Search Trees\n' +
        '<span class="ln">2</span><span class="cm">- Inorder traversal gives sorted order</span>\n' +
        '<span class="ln">3</span><span class="cm">- Search / Insert: O(log n) avg</span>\n' +
        '<span class="ln">4</span>\n' +
        '<span class="ln">5</span><span class="str">Status:</span> Ready for CS101 Lab Quiz',
      output: "Saved to Study Notes · Synced"
    },
    py: {
      code:
        '<span class="ln">1</span><span class="kw">def</span> bfs(graph, start):\n' +
        '<span class="ln">2</span>  visited = {start}\n' +
        '<span class="ln">3</span>  queue = [start]\n' +
        '<span class="ln">4</span>  <span class="kw">while</span> queue:\n' +
        '<span class="ln">5</span>    node = queue.pop(0)\n' +
        '<span class="ln">6</span>  <span class="kw">return</span> visited',
      output: "Graph traversal verified · 8ms"
    }
  };

  const STORY_CHAPTERS = [
    {
      icon: "compass",
      progress: "33%",
      en: {
        badge: "CHAPTER 01",
        metric: "5 Views · 100% Sync",
        title: "Clarity Before Action",
        caption: "Smart Planner aligns yearly goals with today's top priorities."
      },
      ar: {
        badge: "الفصل 01",
        metric: "5 طرق عرض · مزامنة 100%",
        title: "الوضوح قبل التنفيذ",
        caption: "المخطط الذكي يربط أهداف السنة بأولويات يومك."
      }
    },
    {
      icon: "code-2",
      progress: "66%",
      en: {
        badge: "CHAPTER 02",
        metric: "144+ Labs · Zero Setup",
        title: "Flow-State Coding & Notes",
        caption: "Run C++, Python, and Web practice right beside your lecture notes."
      },
      ar: {
        badge: "الفصل 02",
        metric: "أكثر من 144 معملًا · بدون إعداد",
        title: "البرمجة والملاحظات في تركيز واحد",
        caption: "تدرّب على C++ وPython وتطوير الويب بجانب ملاحظاتك مباشرة."
      }
    },
    {
      icon: "trending-up",
      progress: "100%",
      en: {
        badge: "CHAPTER 03",
        metric: "XP · Streaks · Ranks",
        title: "Momentum That Compounds",
        caption: "Turn daily consistency into streaks, levels, and friendly competition."
      },
      ar: {
        badge: "الفصل 03",
        metric: "نقاط خبرة · سلاسل التزام · ترتيب",
        title: "استمرارية تتراكم يومًا بعد يوم",
        caption: "حوّل التزامك اليومي إلى سلاسل إنجاز ومستويات، ونافس أصدقاءك بروح إيجابية."
      }
    }
  ];

  const I18N = {
    en: {
      pageTitle: "KHATAT | Plan, Code & Level Up",
      toggleLabel: "العربية",
      langToggleAria: "Switch language",
      themeToggleAria: "Toggle theme",
      motionToggleAria: "Toggle animations",
      menuToggleAria: "Toggle navigation menu",
      storyRailAria: "Page story progress",
      skipToContent: "Skip to main content",
      navAria: "Primary navigation",
      footerNavAria: "Footer navigation",
      previewTabsAria: "Workspace preview",
      prevQuoteAria: "Previous quote",
      nextQuoteAria: "Next quote",
      brandName: "KHATAT",
      navFeatures: "Features",
      navStory: "Journey",
      navWorkspace: "Workspace",
      navSteps: "How It Works",
      navFaq: "FAQ",
      railTop: "Overview",
      railFeatures: "Features",
      railStory: "Journey",
      railWorkspace: "Workspace",
      railSteps: "Steps",
      railStories: "Stories",
      railFaq: "FAQ",
      fastMode: "Fast Mode",
      login: "Login",
      learnMore: "Learn more",

      heroBadge: "Your All-In-One University Command Center",
      heroTitle: "Master Your Semester. Plan, Code & Level Up.",
      heroDesc:
        "Turn scattered lecture notes, coding labs, and deadlines into a calm daily rhythm—powered by smart planning, live progress streaks, and friendly competition.",
      heroCtaPrimary: "Start For Free",
      heroCtaSecondary: "Explore Journey",
      trustFree: "Free to start",
      trustSync: "Real-time sync",
      trustBilingual: "EN / AR",

      tabPlanner: "Planner",
      tabCode: "Code Hub",
      tabRanks: "Leaderboard",
      miniPlannerTitle: "Study Planner",
      miniPlannerSub: "Yearly to daily goals",
      rank2Name: "Salma A.",
      rank3Name: "Omar K.",
      rank1Meta: "LVL 9 · 14d Streak",
      rank2Meta: "LVL 8 · 11d Streak",
      rank3Meta: "LVL 8 · 9d Streak",

      metricsLead: "Empowering students to stay consistent every semester",
      stat1Lbl: "Daily Focus Rate",
      stat2Lbl: "Coding Resources",
      stat3Lbl: "Browser Ready",

      featPill: "Why Choose KHATAT",
      featHeading: "Core Platform Features",
      featSub: "Everything you need to turn study chaos into measurable momentum",
      feat1Title: "Goals & Daily Planner",
      feat1Desc:
        "Break yearly and monthly targets into clear weekly and daily tasks with automatic progress tracking.",
      feat2Title: "Browser Coding Space",
      feat2Desc:
        "Practice programming and keep your assignments, notes, and project files organized in one place.",
      feat3Title: "XP, Streaks & Shop",
      feat3Desc:
        "Earn XP and coins for consistency, unlock profile badges and themes, and compare rankings with friends.",
      feat4Desc:
        "Capture lecture summaries, code snippets, and revision checklists with instant search and sync.",

      storyPill: "Scrollytelling Journey",
      storyHeading: "Your Semester, Chapter by Chapter",
      storySub: "Scroll to watch how KHATAT transforms daily chaos into steady mastery",
      ch1Title: STORY_CHAPTERS[0].en.title,
      ch1Desc:
        "Map out your entire semester in minutes. Break heavy exams and lab deadlines into calm, bite-sized daily blocks so you always know what comes next.",
      ch1Caption: STORY_CHAPTERS[0].en.caption,
      ch2Title: STORY_CHAPTERS[1].en.title,
      ch2Desc:
        "Jump straight into C++, Python, or Web practice alongside your lecture summaries—zero tab-switching, zero setup friction, everything synced.",
      ch2Caption: STORY_CHAPTERS[1].en.caption,
      ch3Title: STORY_CHAPTERS[2].en.title,
      ch3Desc:
        "Every completed task fuels your streak, unlocks XP milestones and custom themes, and keeps you climbing the leaderboard with friends.",
      ch3Caption: STORY_CHAPTERS[2].en.caption,

      wsPill: "Workspace",
      wsHeading: "Inside Your Workspace",
      wsSub: "Today's Snapshot",
      orbitTitle: "All Study Tools Connected",
      orbitDesc: "Link your planner, code editor, notes, and XP milestones into one seamless flow.",
      snapTitle: "Track Progress in Real Time",
      snapDesc: "Click any task above to toggle completion and see your live XP update.",

      row1Title: "Data Structures Lab",
      row1Sub: "CS101 - High Priority",
      row1Status: "Completed",
      row2Title: "Calculus Problem Set",
      row2Sub: "MATH101 - Due Soon",
      row2Status: "In Progress",
      row3Title: "Weekly Consistency Streak",
      row3Sub: "12 Days Active - Level 7",
      row3Status: "+240 XP",

      wideTitle: "Built for Every Course & Coding Track",
      wideDesc: "Organize university lectures, lab sheets, and programming practice in one unified hub.",
      wideCta: "Open Workspace",
      trk1: "C++ & Algorithms",
      trk2: "Python & Data",
      trk3: "Web Development",
      trk4: "Math & Calculus",
      trk5: "Smart Notes",
      trk6: "Friend Leaderboards",

      stepsPill: "How It Works",
      stepsHeading: "Get Started in 3 Steps",
      stepsSub: "Simple flow from day one",
      sum1Title: "Clean Modular Structure",
      sum1Desc:
        "Each page is separated cleanly into HTML, CSS, and JavaScript so every feature stays easy to maintain.",
      sum2Title: "Privacy First",
      sum2Desc:
        "Control what appears on your profile and build steady study habits at your own pace.",
      chk3: "Bilingual EN / AR Support",
      chk4: "Instant Browser Access",

      step1Title: "Create Your Profile",
      step1Desc:
        "Set up your student account, pick your avatar and theme, and get your personal ID.",
      step2Title: "Organize Your Goals",
      step2Desc:
        "Add your courses, milestones, and daily study tasks into a clear schedule.",
      step3Title: "Stay Consistent",
      step3Desc:
        "Complete tasks, earn XP and coins, and track your growth week after week.",
      panelLabel: "Weekly XP Earned",
      panelSub: "12-Day Streak Active",

      testiPill: "Student Stories",
      testiHeading: "Built for Real Study Momentum",
      q1Text: QUOTES[0].en.text,
      q1Name: QUOTES[0].en.name,
      q1Role: QUOTES[0].en.role,

      faqPill: "FAQ",
      faqHeading: "Frequently Asked Questions",
      faqSub: "Quick answers",
      faq1Q: "Is the platform free to start?",
      faq1A:
        "Yes, you can start with the core planning and workspace features for free.",
      faq2Q: "Who is this platform built for?",
      faq2A:
        "It is designed for university students who want planning, coding, notes, and progress tracking in one place.",
      faq3Q: "Do I need to install extra tools to get started?",
      faq3A:
        "No, everything runs directly in your browser with a clean interface.",

      footerCopy: "KHATAT Platform",
      footerDash: "Login",
      footerFeat: "Features",
      footerFaq: "FAQ"
    },
    ar: {
      pageTitle: "KHATAT | خطّط وابرمج وارتقِ بمستواك",
      toggleLabel: "English",
      langToggleAria: "تغيير اللغة",
      themeToggleAria: "تبديل المظهر",
      motionToggleAria: "تبديل وضع الحركة",
      menuToggleAria: "فتح قائمة التنقل أو إغلاقها",
      storyRailAria: "تقدّم الصفحة",
      skipToContent: "الانتقال إلى المحتوى الرئيسي",
      navAria: "التنقل الرئيسي",
      footerNavAria: "روابط التذييل",
      previewTabsAria: "معاينة مساحة العمل",
      prevQuoteAria: "الشهادة السابقة",
      nextQuoteAria: "الشهادة التالية",
      brandName: "KHATAT",
      navFeatures: "المميزات",
      navStory: "الرحلة",
      navWorkspace: "مساحة العمل",
      navSteps: "خطوات البدء",
      navFaq: "الأسئلة الشائعة",
      railTop: "الرئيسية",
      railFeatures: "المميزات",
      railStory: "الرحلة",
      railWorkspace: "مساحة العمل",
      railSteps: "الخطوات",
      railStories: "آراء الطلاب",
      railFaq: "الأسئلة",
      fastMode: "الوضع السريع",
      login: "تسجيل الدخول",
      learnMore: "اعرف المزيد",
      heroBadge: "منصتك الجامعية الكاملة في مكان واحد",
      heroTitle: "نظّم فصلك الدراسي، وابرمج، وارتقِ خطوة بخطوة.",
      heroDesc: "حوّل المحاضرات المتفرقة ومعامل البرمجة ومواعيد التسليم إلى روتين يومي واضح، بتخطيط ذكي ومتابعة مستمرة للتقدّم، ومنافسة محفّزة مع زملائك.",
      heroCtaPrimary: "ابدأ مجانًا",
      heroCtaSecondary: "استكشف الرحلة",
      trustFree: "مجاني للبدء",
      trustSync: "مزامنة فورية",
      trustBilingual: "عربي / إنجليزي",
      tabPlanner: "المخطط",
      tabCode: "بيئة البرمجة",
      tabRanks: "لوحة الترتيب",
      miniPlannerTitle: "مخطط المذاكرة",
      miniPlannerSub: "من أهداف الفصل إلى مهام اليوم",
      rank2Name: "سلمى أ.",
      rank3Name: "عمر ك.",
      rank1Meta: "المستوى 9 · 14 يومًا متتاليًا",
      rank2Meta: "المستوى 8 · 11 يومًا متتاليًا",
      rank3Meta: "المستوى 8 · 9 أيام متتالية",
      metricsLead: "نساعد الطلاب على الاستمرار طوال الفصل الدراسي",
      stat1Lbl: "معدل التركيز اليومي",
      stat2Lbl: "موارد برمجية",
      stat3Lbl: "يعمل من المتصفح مباشرة",
      featPill: "لماذا KHATAT؟",
      featHeading: "أدوات تحوّل المذاكرة إلى تقدّم واضح",
      featSub: "كل ما تحتاجه في مكان واحد، لتنتقل من الفوضى إلى إنجاز قابل للقياس",
      feat1Title: "أهداف ومخطط يومي",
      feat1Desc: "قسّم أهدافك السنوية والشهرية إلى مهام أسبوعية ويومية، مع متابعة تلقائية لتقدّمك.",
      feat2Title: "بيئة برمجة داخل المتصفح",
      feat2Desc: "تدرّب على البرمجة، ونظّم واجباتك وملاحظاتك وملفات مشاريعك في مكان واحد.",
      feat3Title: "نقاط خبرة وسلاسل التزام",
      feat3Desc: "اكسب نقاط الخبرة والعملات مقابل استمرارك، وافتح المكافآت والثيمات، وقارن ترتيبك بأصدقائك.",
      feat4Desc: "احفظ ملخصات المحاضرات وأكواد البرمجة وقوائم المراجعة، مع بحث فوري ومزامنة مستمرة.",
      storyPill: "رحلة تفاعلية",
      storyHeading: "فصلك الدراسي، محطة بعد محطة",
      storySub: "مرّر الصفحة لتعرف كيف يحوّل KHATAT فوضى اليوم إلى إتقان ثابت",
      ch1Title: STORY_CHAPTERS[0].ar.title,
      ch1Desc: "ارسم خريطة الفصل الدراسي كله في دقائق. قسّم الامتحانات والمشاريع إلى مهام يومية صغيرة وواضحة، واعرف دائمًا ما الخطوة التالية.",
      ch1Caption: STORY_CHAPTERS[0].ar.caption,
      ch2Title: STORY_CHAPTERS[1].ar.title,
      ch2Desc: "ادخل مباشرة إلى تدريبات C++ وPython وتطوير الويب بجانب ملخصات محاضراتك، دون تنقّل بين التطبيقات ودون أي إعداد معقّد.",
      ch2Caption: STORY_CHAPTERS[1].ar.caption,
      ch3Title: STORY_CHAPTERS[2].ar.title,
      ch3Desc: "كل مهمة تنجزها تزيد سلسلة التزامك، وتفتح لك مستويات ومكافآت جديدة، وتدفعك للتقدّم في لوحة الترتيب مع أصدقائك.",
      ch3Caption: STORY_CHAPTERS[2].ar.caption,
      wsPill: "مساحة العمل",
      wsHeading: "كل تفاصيل يومك أمامك",
      wsSub: "ملخص اليوم",
      orbitTitle: "كل أدواتك مترابطة",
      orbitDesc: "اربط المخطط ومحرر الكود والملاحظات ونقاط الخبرة في تدفّق واحد متصل.",
      snapTitle: "تابع تقدّمك لحظة بلحظة",
      snapDesc: "اضغط على أي مهمة لتغيير حالتها، وشاهد نقاط الخبرة تتحدّث فورًا.",
      row1Title: "معمل هياكل البيانات",
      row1Sub: "CS101 · أولوية عالية",
      row1Status: "مكتمل",
      row2Title: "مجموعة مسائل التفاضل",
      row2Sub: "MATH101 · موعد التسليم قريب",
      row2Status: "قيد التنفيذ",
      row3Title: "سلسلة الالتزام الأسبوعية",
      row3Sub: "12 يومًا نشطًا · المستوى 7",
      row3Status: "⁦+240 XP⁩",
      wideTitle: "مساحة واحدة لكل موادك وتخصصاتك",
      wideDesc: "نظّم محاضراتك وملفاتك ومعامل البرمجة في مكان واحد تعود إليه في أي وقت.",
      wideCta: "ادخل مساحة العمل",
      trk1: "C++ والخوارزميات",
      trk2: "Python وتحليل البيانات",
      trk3: "تطوير الويب",
      trk4: "الرياضيات والتفاضل والتكامل",
      trk5: "الملاحظات الذكية",
      trk6: "لوحات ترتيب الأصدقاء",
      stepsPill: "كيف تبدأ",
      stepsHeading: "ابدأ في 3 خطوات بسيطة",
      stepsSub: "من أول يوم، الطريق واضح أمامك",
      sum1Title: "بنية منظّمة وسهلة الصيانة",
      sum1Desc: "كل صفحة مقسّمة بوضوح إلى HTML وCSS وJavaScript، لتبقى كل ميزة سهلة التطوير والتعديل.",
      sum2Title: "الخصوصية أولًا",
      sum2Desc: "تحكّم في المعلومات التي تظهر لزملائك، وابنِ عادات مذاكرة تناسب وقتك وإيقاعك.",
      chk3: "دعم كامل للعربية والإنجليزية",
      chk4: "يعمل مباشرة من المتصفح",
      step1Title: "أنشئ حسابك",
      step1Desc: "أكمل بياناتك، واختر صورتك والثيم المناسب لك، واحصل على هويتك الخاصة داخل المنصة.",
      step2Title: "نظّم موادك وأهدافك",
      step2Desc: "أضف موادك ومواعيدك ومهامك اليومية إلى جدول واضح تعرف منه ما تبدأ به.",
      step3Title: "حافظ على الاستمرار",
      step3Desc: "أنجز مهامك، واجمع نقاط الخبرة والعملات، وراجع تقدّمك كل أسبوع.",
      panelLabel: "نقاط الخبرة الأسبوعية",
      panelSub: "12 يومًا متتاليًا من الالتزام",
      testiPill: "آراء الطلاب",
      testiHeading: "مصمّم لتحقيق استمرارية حقيقية في المذاكرة",
      q1Text: QUOTES[0].ar.text,
      q1Name: QUOTES[0].ar.name,
      q1Role: QUOTES[0].ar.role,
      faqPill: "الأسئلة الشائعة",
      faqHeading: "أسئلة شائعة",
      faqSub: "إجابات سريعة",
      faq1Q: "هل البدء في المنصة مجاني؟",
      faq1A: "نعم، يمكنك البدء مجانًا باستخدام أدوات التخطيط ومساحة العمل الأساسية.",
      faq2Q: "لمن صُممت هذه المنصة؟",
      faq2A: "صُممت لطلاب الجامعات الذين يريدون تنظيم وقتهم ومذاكرتهم، والتدرّب على البرمجة، وحفظ ملاحظاتهم، ومتابعة تقدّمهم في مكان واحد.",
      faq3Q: "هل أحتاج إلى تثبيت برامج إضافية؟",
      faq3A: "لا، كل شيء يعمل مباشرة من المتصفح.",
      footerCopy: "منصة KHATAT",
      footerDash: "تسجيل الدخول",
      footerFeat: "المميزات",
      footerFaq: "الأسئلة الشائعة"
    }
  };

  let currentLang = "en";
  let quoteIndex = 0;
  let activeChapter = 0;
  let gsapCtx = null;
  let gsapMM = null;
  // Set once after load. Lets the hook below be called from code that runs before the scroll layer exists.
  let refreshScroll = () => {};

  // The hero headline plays its word-by-word intro once; later language switches must not replay it.
  window.setTimeout(() => document.documentElement.classList.add("intro-done"), 3200);

  const isReduced = () =>
    document.documentElement.getAttribute("data-motion") === "reduce" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ===================== WORD-BY-WORD HEADLINE SPLITTER ===================== */
  function splitHeadlinesIntoWords() {
    document.querySelectorAll(".split-words").forEach((el) => {
      const text = (el.textContent || "").trim();
      if (!text) return;
      const words = text.split(/\s+/);
      el.innerHTML = words
        .map(
          (w, i) =>
            `<span class="word-mask"><span class="word-inner" style="--i:${i}">${w
              .replace(/&/g, "&amp;")
              .replace(/</g, "&lt;")
              .replace(/>/g, "&gt;")}</span></span>`
        )
        .join(" ");
    });
  }

  /* ===================== SCROLLYTELLING 2.0 STAGE ===================== */
  const storyChapters = [...document.querySelectorAll(".story-chapter")];
  const stageBadge = document.getElementById("stageBadge");
  const stageDots = [...document.querySelectorAll(".s-dot")];
  const stageIconOrb = document.getElementById("stageIconOrb");
  const stageMetric = document.getElementById("stageMetric");
  const stageTitle = document.getElementById("stageTitle");
  const stageCaption = document.getElementById("stageCaption");
  const stageProgressFill = document.getElementById("stageProgressFill");
  const stageVisualBoxEl = document.querySelector(".stage-visual-box");

  // Write text only when it changes, so per-frame scroll updates don't touch the DOM needlessly.
  function setText(el, value) {
    if (el && el.textContent !== value) el.textContent = value;
  }

  function applyStageContent(item, copy, updateBarWidth) {
    setText(stageBadge, copy.badge);
    setText(stageMetric, copy.metric);
    setText(stageTitle, copy.title);
    setText(stageCaption, copy.caption);
    if (updateBarWidth !== false && stageProgressFill) {
      stageProgressFill.style.width = item.progress;
    }
    if (stageIconOrb) {
      stageIconOrb.dataset.init = "1";
      stageIconOrb.innerHTML = `<i data-lucide="${item.icon}" class="feat-ico" aria-hidden="true"></i>`;
      refreshIcons();
    }
  }

  function setStoryChapter(idx, updateBarWidth) {
    const safeIdx = Math.max(0, Math.min(STORY_CHAPTERS.length - 1, Number(idx) || 0));
    const changed = safeIdx !== activeChapter;
    activeChapter = safeIdx;
    const item = STORY_CHAPTERS[safeIdx];
    const copy = item[currentLang] || item.en;

    if (changed) {
      storyChapters.forEach((ch) => {
        ch.classList.toggle("is-active", Number(ch.getAttribute("data-chapter")) === safeIdx);
      });
      stageDots.forEach((dot) => {
        dot.classList.toggle("active", Number(dot.getAttribute("data-dot")) === safeIdx);
      });
    }

    if (changed && window.gsap && !isReduced()) {
      const stageParts = [stageIconOrb, stageBadge, stageMetric, stageTitle, stageCaption].filter(Boolean);
      window.gsap.killTweensOf(stageParts);
      window.gsap.to(stageParts, {
        x: -54,
        opacity: 0,
        duration: 0.2,
        ease: "power2.in",
        stagger: 0.02,
        force3D: false,
        onComplete: () => {
          applyStageContent(item, copy, updateBarWidth);
          window.gsap.fromTo(
            stageParts,
            { x: 64, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.45,
              ease: "power3.out",
              stagger: 0.055,
              force3D: false
            }
          );
        }
      });
    } else {
      applyStageContent(item, copy, updateBarWidth);
    }
  }

  /* ===================== THEME & MOTION TOGGLES ===================== */
  const themeToggle = document.getElementById("themeToggle");
  const motionToggle = document.getElementById("motionToggle");

  function syncThemeButton() {
    if (!themeToggle) return;
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    themeToggle.setAttribute("aria-pressed", String(isLight));
  }

  function applyTheme(theme) {
    const next = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("khatat_landing_theme", next);
    } catch (e) {}
    if (window.KHATAT_PREFS && typeof window.KHATAT_PREFS.save === "function") {
      window.KHATAT_PREFS.save({ theme: next });
    }
    syncThemeButton();
    if (typeof window.applyBrand === "function") window.applyBrand();
  }

  if (themeToggle) {
    syncThemeButton();
    themeToggle.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(cur === "dark" ? "light" : "dark");
    });
  }

  function syncMotionButton() {
    if (!motionToggle) return;
    const isFast = document.documentElement.getAttribute("data-motion") === "reduce";
    motionToggle.classList.toggle("is-fast", isFast);
    motionToggle.setAttribute("aria-pressed", String(isFast));
  }

  if (motionToggle) {
    syncMotionButton();
    motionToggle.addEventListener("click", () => {
      const isFast = document.documentElement.getAttribute("data-motion") === "reduce";
      const nextMotion = isFast ? "normal" : "reduce";
      if (nextMotion === "reduce") document.documentElement.setAttribute("data-motion", "reduce");
      else document.documentElement.removeAttribute("data-motion");

      if (window.KHATAT_PREFS && typeof window.KHATAT_PREFS.save === "function") {
        window.KHATAT_PREFS.save({ motion: nextMotion });
      }
      syncMotionButton();
      initCinematicScrollytelling();
      updateScroll();
    });
  }

  /* ===================== HERO TABS & INTERACTIVE PREVIEW ===================== */
  const tabBtns = document.querySelectorAll(".app-tab");
  const tabPanels = document.querySelectorAll(".app-panel");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab");
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      tabPanels.forEach((p) => {
        const match = p.getAttribute("data-panel") === target;
        p.classList.toggle("active", match);
        p.hidden = !match;
      });
    });
  });

  const heroScheduleStack = document.getElementById("heroScheduleStack");
  const heroRingFill = document.getElementById("heroRingFill");
  const heroRingPct = document.getElementById("heroRingPct");
  const heroChromeXp = document.getElementById("heroChromeXp");
  const heroSideXp = document.getElementById("heroSideXp");

  function syncHeroPlanner() {
    if (!heroScheduleStack) return;
    const rows = [...heroScheduleStack.querySelectorAll(".schedule-item")];
    const doneCount = rows.filter((r) => r.classList.contains("done")).length;
    const pct = Math.round((doneCount / Math.max(1, rows.length)) * 100);
    if (heroRingPct) heroRingPct.textContent = pct + "%";
    if (heroRingFill) {
      const circ = 113.1;
      heroRingFill.style.strokeDashoffset = String((circ * (1 - pct / 100)).toFixed(1));
    }
    let extra = 0;
    rows.forEach((r) => {
      if (r.classList.contains("done")) extra += Number(r.getAttribute("data-xp") || 0);
    });
    const total = 1120 + extra;
    if (heroChromeXp) {
      heroChromeXp.textContent = `LVL 7 · ${total.toLocaleString("en-US")} XP`;
    }
    if (heroSideXp) {
      heroSideXp.textContent = total.toLocaleString("en-US");
    }
  }

  if (heroScheduleStack) {
    syncHeroPlanner();
    heroScheduleStack.addEventListener("click", (e) => {
      const row = e.target.closest(".schedule-item");
      if (!row) return;
      const done = !row.classList.contains("done");
      row.classList.toggle("done", done);
      row.setAttribute("aria-pressed", String(done));
      const tag = row.querySelector(".sch-tag");
      const dict = I18N[currentLang] || I18N.en;
      if (tag && !tag.classList.contains("xp")) {
        tag.classList.toggle("done", done);
        tag.classList.toggle("pending", !done);
        tag.textContent = done ? dict.row1Status : dict.row2Status;
      }
      syncHeroPlanner();
    });
  }

  const ideFileList = document.getElementById("ideFileList");
  const ideCodeBox = document.getElementById("ideCodeBox");
  const ideOutputText = document.getElementById("ideOutputText");

  if (ideFileList && ideCodeBox) {
    ideFileList.addEventListener("click", (e) => {
      const btn = e.target.closest(".ide-file");
      if (!btn) return;
      const key = btn.getAttribute("data-file");
      const data = IDE_FILES[key];
      if (!data) return;
      ideFileList.querySelectorAll(".ide-file").forEach((b) => b.classList.toggle("active", b === btn));
      ideCodeBox.innerHTML = "<code>" + data.code + "</code>";
      if (ideOutputText) ideOutputText.textContent = data.output;
    });
  }

  /* ===================== INTERACTIVE TASKS ===================== */
  const taskContainer = document.getElementById("interactiveTasks");
  const liveXpBadge = document.getElementById("liveXpBadge");

  function syncInteractiveXp() {
    if (!taskContainer || !liveXpBadge) return;
    const base = 120;
    let earned = 0;
    taskContainer.querySelectorAll("button.snapshot-row").forEach((row) => {
      if (row.classList.contains("is-done")) {
        earned += Number(row.getAttribute("data-xp") || 0);
      }
    });
    const text = `+${base + earned} XP`;
    liveXpBadge.textContent = currentLang === "ar" ? `\u2066${text}\u2069` : text;
  }

  if (taskContainer) {
    taskContainer.addEventListener("click", (e) => {
      const row = e.target.closest("button.snapshot-row");
      if (!row) return;
      const done = !row.classList.contains("is-done");
      row.classList.toggle("is-done", done);
      row.setAttribute("aria-pressed", String(done));
      const tag = row.querySelector(".status-tag");
      const bar = row.querySelector(".bar");
      const barFill = row.querySelector(".bar i");
      const icoWrap = row.querySelector(".row-ico");
      const dict = I18N[currentLang] || I18N.en;
      if (tag) {
        tag.classList.toggle("done", done);
        tag.classList.toggle("pending", !done);
        tag.textContent = done ? dict.row1Status : dict.row2Status;
      }
      if (icoWrap) {
        icoWrap.classList.toggle("done", done);
        icoWrap.classList.toggle("pending", !done);
        icoWrap.innerHTML = done
          ? '<i data-lucide="check-circle-2" class="ui-ico" aria-hidden="true"></i>'
          : '<i data-lucide="clock" class="ui-ico" aria-hidden="true"></i>';
        refreshIcons();
      }
      if (bar) bar.classList.toggle("warm", !done);
      if (barFill) barFill.style.setProperty("--w", done ? "100%" : "55%");
      syncInteractiveXp();
    });
  }

  /* ===================== MINI CALENDAR ===================== */
  function renderCal(lang) {
    const grid = document.getElementById("calGrid");
    const title = document.getElementById("calTitle");
    if (!grid) return;

    const isAr = lang === "ar";
    const loc = isAr ? "ar-EG" : "en-US";
    const now = new Date();
    const y = now.getFullYear();
    const m = now.getMonth();

    if (title) {
      title.textContent = new Intl.DateTimeFormat(loc, { month: "long", year: "numeric" }).format(now);
    }

    const startDay = isAr ? 6 : 0;
    const first = (new Date(y, m, 1).getDay() - startDay + 7) % 7;
    const days = new Date(y, m + 1, 0).getDate();
    const ev = [3, 9, 15, 22, 27];
    const numFmt = new Intl.NumberFormat(loc);
    const dayFmt = new Intl.DateTimeFormat(loc, { weekday: "narrow" });

    let html = "";
    for (let i = 0; i < 7; i++) {
      html += "<b>" + dayFmt.format(new Date(2023, 0, 1 + ((startDay + i) % 7))) + "</b>";
    }
    for (let i = 0; i < first; i++) {
      html += "<span></span>";
    }
    for (let d = 1; d <= days; d++) {
      const cls = d === now.getDate() ? "today" : ev.includes(d) ? "ev" : "";
      html += `<span class="${cls}">${numFmt.format(d)}</span>`;
    }
    grid.innerHTML = html;
  }

  /* ===================== TESTIMONIALS ===================== */
  function renderQuote(lang) {
    const item = QUOTES[quoteIndex][lang] || QUOTES[quoteIndex].en;
    const qText = document.getElementById("quoteText");
    const qName = document.getElementById("quoteName");
    const qRole = document.getElementById("quoteRole");
    if (qText) qText.textContent = item.text;
    if (qName) qName.textContent = item.name;
    if (qRole) qRole.textContent = item.role;
  }

  const prevQuote = document.getElementById("prevQuote");
  const nextQuote = document.getElementById("nextQuote");
  if (prevQuote) {
    prevQuote.addEventListener("click", () => {
      quoteIndex = (quoteIndex - 1 + QUOTES.length) % QUOTES.length;
      renderQuote(currentLang);
    });
  }
  if (nextQuote) {
    nextQuote.addEventListener("click", () => {
      quoteIndex = (quoteIndex + 1) % QUOTES.length;
      renderQuote(currentLang);
    });
  }

  /* ===================== I18N ===================== */
  const langToggle = document.getElementById("langToggle");
  const langLabel = document.getElementById("langLabel");

  function getBrandName(lang) {
    if (window.SITE_BRAND && window.SITE_BRAND.name) {
      return window.SITE_BRAND.name[lang] || window.SITE_BRAND.name.en || "KHATAT";
    }
    return "KHATAT";
  }

  function applyLanguage(lang) {
    const dict = I18N[lang] || I18N.en;
    const isAr = lang === "ar";
    const brand = getBrandName(lang);

    document.documentElement.lang = isAr ? "ar" : "en";
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    document.title = dict.pageTitle.replace(/KHATAT/g, brand);

    if (langLabel) langLabel.textContent = dict.toggleLabel;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key].replace(/KHATAT/g, brand);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (dict[key]) el.setAttribute("aria-label", dict[key]);
    });

    splitHeadlinesIntoWords();
    renderCal(lang);
    renderQuote(lang);
    syncInteractiveXp();
    setStoryChapter(activeChapter);
    if (typeof window.applyBrand === "function") window.applyBrand();
    initCinematicScrollytelling();
    refreshScroll();

    try {
      localStorage.setItem("lang", lang);
    } catch (e) {}
    if (window.KHATAT_PREFS && typeof window.KHATAT_PREFS.save === "function") {
      window.KHATAT_PREFS.save({ lang: isAr ? "ar" : "en" });
    }
  }

  try {
    const saved = localStorage.getItem("lang");
    if (saved === "ar" || saved === "en") currentLang = saved;
  } catch (e) {}

  applyLanguage(currentLang);

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      currentLang = currentLang === "en" ? "ar" : "en";
      applyLanguage(currentLang);
    });
  }

  /* ===================== MOBILE NAV ===================== */
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const primaryNav = document.getElementById("primaryNav");

  function setMenuOpen(open) {
    if (!mobileMenuBtn || !primaryNav) return;
    primaryNav.classList.toggle("open", open);
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
  }

  if (mobileMenuBtn && primaryNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = mobileMenuBtn.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });

    primaryNav.addEventListener("click", (e) => {
      if (e.target.closest("a")) setMenuOpen(false);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    });
  }

  /* ===================== SCROLL REVEAL & COUNT-UP ===================== */
  const revealEls = document.querySelectorAll(".reveal");

  function animateCount(el) {
    const target = Number(el.getAttribute("data-count"));
    const suffix = el.getAttribute("data-suffix") || "";
    if (!target || isReduced()) return;
    const start = performance.now();
    const dur = 900;
    function tick(now) {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if ("IntersectionObserver" in window && !isReduced()) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.classList.add("in");
          en.target.querySelectorAll("[data-count]").forEach(animateCount);
          io.unobserve(en.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -4% 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  /* ===================== GSAP SCROLLTRIGGER CINEMATIC ENGINE ===================== */
  function initCinematicScrollytelling() {
    if (gsapCtx) {
      gsapCtx.revert();
      gsapCtx = null;
    }
    // gsap.context does not own matchMedia instances, so each rebuild (language switch,
    // Fast Mode toggle) would otherwise leave the previous desktop pin registered.
    if (gsapMM) {
      gsapMM.revert();
      gsapMM = null;
    }

    // Clear inline state written by the previous build (translate is set by hand,
    // so GSAP's revert does not restore it).
    document.querySelectorAll(".clip-reveal").forEach((el) => {
      el.classList.remove("is-scrubbed");
      el.style.translate = "";
      el.style.clipPath = "";
    });

    if (isReduced() || !window.gsap || !window.ScrollTrigger) {
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({ force3D: false });

    const mm = gsap.matchMedia();
    gsapMM = mm;

    gsapCtx = gsap.context(() => {
      // 1. Scroll-scrubbed typography. Each heading's words and subtitle are driven by
      //    how far the heading has travelled through the viewport, so the scroll
      //    position controls the reveal rather than a one-off timer.
      gsap.utils.toArray(".section-center-head, .split-left").forEach((head) => {
        const words = head.querySelectorAll(".word-inner");
        const sub = head.querySelector(".line-reveal");
        if (!words.length && !sub) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: head,
            start: "top 92%",
            end: "top 40%",
            scrub: 0.6
          }
        });

        if (words.length) {
          tl.fromTo(
            words,
            { yPercent: 115, opacity: 0.15 },
            { yPercent: 0, opacity: 1, duration: 0.6, ease: "none", stagger: 0.12 },
            0
          );
        }
        if (sub) {
          tl.fromTo(
            sub,
            { y: 18, opacity: 0.2 },
            { y: 0, opacity: 1, duration: 0.5, ease: "none" },
            0.3
          );
        }
      });

      // 2. Scroll-scrubbed clip reveals. Cards and panels open from a clipped window
      //    as they travel up the viewport. The final inset sits outside the box, so
      //    shadows and rounded corners are never cut off. GSAP owns only clip-path
      //    and the individual `translate` property, so hover transforms, parallax
      //    layers and CSS opacity fades keep working. Start and end values are
      //    explicit: a from() tween would capture the pre-reveal computed style and
      //    freeze the element at opacity 0.
      gsap.utils.toArray(".clip-reveal").forEach((el) => {
        el.classList.add("is-scrubbed");
        const drift = !el.classList.contains("parallax-layer");
        const applyDrift = (progress) => {
          if (drift) el.style.translate = `0px ${Math.round((1 - progress) * 34)}px`;
        };

        gsap.fromTo(
          el,
          { clipPath: "inset(3% 0% 3% 0% round 22px)" },
          {
            clipPath: "inset(-48px -48px -48px -48px round 22px)",
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              end: "top 48%",
              scrub: 0.6,
              onRefresh: (self) => applyDrift(self.progress),
              onUpdate: (self) => applyDrift(self.progress)
            }
          }
        );
      });

      // 3. Desktop-only scrubbed hero triptych separation & pinned Scrollytelling stage
      mm.add("(min-width: 901px)", () => {
        const heroCopy = document.getElementById("heroCopy");
        const heroCenterFrame = document.getElementById("heroCenterFrame");
        const stageLeft = document.querySelector(".stage-left");
        const stageRight = document.querySelector(".stage-right");

        if (heroCopy) {
          gsap.to(heroCopy, {
            y: -36,
            opacity: 0.3,
            ease: "none",
            scrollTrigger: {
              trigger: "#top",
              start: "top top",
              end: "bottom 35%",
              scrub: 0.6
            }
          });
        }

        if (heroCenterFrame) {
          gsap.to(heroCenterFrame, {
            y: -18,
            ease: "none",
            scrollTrigger: {
              trigger: "#heroStage",
              start: "top 80%",
              end: "bottom top",
              scrub: 0.6
            }
          });
        }

        if (stageLeft) {
          gsap.to(stageLeft, {
            x: -22,
            y: -36,
            ease: "none",
            scrollTrigger: {
              trigger: "#heroStage",
              start: "top 80%",
              end: "bottom top",
              scrub: 0.7
            }
          });
        }

        if (stageRight) {
          gsap.to(stageRight, {
            x: 22,
            y: -44,
            ease: "none",
            scrollTrigger: {
              trigger: "#heroStage",
              start: "top 80%",
              end: "bottom top",
              scrub: 0.7
            }
          });
        }

        // Pinned Scrollytelling 2.0 Journey (#story) — Enter from Right, Exit to Left
        const scrollySection = document.getElementById("story");
        const scrollyGrid = document.getElementById("scrollyGrid");
        if (scrollySection && scrollyGrid) {
          const scrollyPanels = scrollyGrid.querySelectorAll(".scrolly-chapters, .scrolly-sticky-wrap");
          gsap.fromTo(
            scrollyPanels,
            { x: 90, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              ease: "power2.out",
              stagger: 0.08,
              force3D: false,
              scrollTrigger: {
                trigger: scrollySection,
                start: "top 92%",
                end: "top 28%",
                scrub: 0.55
              }
            }
          );
          gsap.fromTo(
            scrollyPanels,
            { x: 0, opacity: 1 },
            {
              x: -90,
              opacity: 0,
              ease: "power2.in",
              stagger: 0.06,
              immediateRender: false,
              force3D: false,
              scrollTrigger: {
                trigger: scrollySection,
                start: "bottom 55%",
                end: "bottom 5%",
                scrub: 0.55
              }
            }
          );
        }

        if (scrollyGrid && storyChapters.length === 3) {
          ScrollTrigger.create({
            trigger: scrollyGrid,
            start: "top 112px",
            end: "+=780",
            pin: true,
            pinSpacing: true,
            scrub: 0.4,
            onUpdate: (self) => {
              const p = self.progress;
              const idx = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
              setStoryChapter(idx, false);
              if (stageProgressFill) {
                const w = `${Math.max(12, Math.round(p * 100))}%`;
                if (stageProgressFill.style.width !== w) stageProgressFill.style.width = w;
              }
            }
          });
        }

        // 3D page fold: each section container rolls in from slightly below and
        // tilted, so sections feel like layers stacked in depth. The pinned story
        // section is excluded because transforms on its ancestors break position: fixed.
        gsap.utils.toArray(".section-block:not(.scrolly-section) > .container").forEach((box) => {
          gsap.fromTo(
            box,
            { y: 40 },
            {
              y: 0,
              ease: "none",
              scrollTrigger: { trigger: box, start: "top 100%", end: "top 40%", scrub: 0.8 }
            }
          );
        });

        // Quote Box cinematic focus
        const quoteBox = document.querySelector(".quote-box");
        if (quoteBox) {
          gsap.fromTo(
            quoteBox,
            { opacity: 0.75 },
            {
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: quoteBox,
                start: "top 88%",
                end: "center 55%",
                scrub: 0.5
              }
            }
          );
        }
      });

      ScrollTrigger.refresh();
    });
  }

  /* ===================== SCROLLYTELLING OBSERVER & CLICKS (MOBILE + FALLBACK) ===================== */
  if (storyChapters.length) {
    storyChapters.forEach((ch) => {
      ch.addEventListener("click", () => {
        setStoryChapter(ch.getAttribute("data-chapter"));
      });
    });

    if ("IntersectionObserver" in window) {
      const storyIo = new IntersectionObserver(
        (entries) => {
          if (window.innerWidth >= 901 && window.ScrollTrigger && !isReduced()) return;
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (!visible) return;
          setStoryChapter(visible.target.getAttribute("data-chapter"));
        },
        { rootMargin: "-32% 0px -42% 0px", threshold: [0.25, 0.55, 0.85] }
      );
      storyChapters.forEach((ch) => storyIo.observe(ch));
    }
  }


  /* ===================== FULL-PAGE VIEWPORT PARALLAX, STORY RAIL & NAV ===================== */
  const topbar = document.getElementById("topbar");
  const scrollProgress = document.getElementById("scrollProgress");
  const storyRailFill = document.getElementById("storyRailFill");
  const parallaxEls = [...document.querySelectorAll(".parallax-layer[data-speed]")];
  const parallaxOffsets = new WeakMap();
  const railDots = [...document.querySelectorAll(".rail-dot")];
  const links = [...document.querySelectorAll(".nav-links a")];

  // Each control is paired with the section it points at. Active state is derived
  // from these pairs in document order rather than from two competing observers.
  function pairControls(controls, attr) {
    return controls
      .map((node) => {
        const target = node.getAttribute(attr) || "";
        const section = target.length > 1 && target.startsWith("#") ? document.querySelector(target) : null;
        return section ? { node, section } : null;
      })
      .filter(Boolean);
  }

  const railPairs = pairControls(railDots, "data-rail-target");
  const navPairs = pairControls(links, "href");
  const railSections = railPairs.map((p) => p.section);
  const navSections = navPairs.map((p) => p.section);

  const ambient = document.createElement("div");
  ambient.className = "ambient-depth";
  ambient.setAttribute("aria-hidden", "true");
  ambient.innerHTML = '<span class="amb-orb amb-a"></span><span class="amb-orb amb-b"></span>';
  document.body.prepend(ambient);

  let scrollRaf = 0;
  let lastScrolled = null;
  let lastProgress = "";
  let lastRailPct = -1;
  let activeRail = -2;
  let activeNav = -2;

  // Index of the last section whose top has crossed the probe line. Sections are in
  // document order, so the scan stops at the first one that is still below the line.
  function sectionIndexAt(sections, probe, atBottom) {
    if (atBottom) return sections.length - 1;
    let idx = -1;
    for (let i = 0; i < sections.length; i++) {
      if (sections[i].getBoundingClientRect().top > probe) break;
      idx = i;
    }
    return idx;
  }

  function setActiveRail(idx) {
    if (idx === activeRail) return;
    activeRail = idx;
    railPairs.forEach((p, i) => p.node.classList.toggle("active", i === idx));
  }

  function setActiveNav(idx) {
    if (idx === activeNav) return;
    activeNav = idx;
    navPairs.forEach((p, i) => {
      const on = i === idx;
      p.node.classList.toggle("active", on);
      if (on) p.node.setAttribute("aria-current", "location");
      else p.node.removeAttribute("aria-current");
    });
  }

  function setParallax(el, offset) {
    const value = Math.round(offset);
    if (parallaxOffsets.get(el) === value) return;
    parallaxOffsets.set(el, value);
    el.style.setProperty("--py", value + "px");
  }

  function updateScroll() {
    scrollRaf = 0;
    const y = window.scrollY;
    const vh = window.innerHeight || 800;
    const docH = document.documentElement.scrollHeight;

    const scrolled = y > 16;
    if (topbar && scrolled !== lastScrolled) {
      topbar.classList.toggle("scrolled", scrolled);
      lastScrolled = scrolled;
    }

    const ratio = Math.min(1, Math.max(0, y / Math.max(1, docH - vh)));
    const progress = ratio.toFixed(4);
    if (scrollProgress && progress !== lastProgress) {
      scrollProgress.style.transform = `scaleX(${progress})`;
      lastProgress = progress;
    }
    const railPct = Math.max(12, Math.round(ratio * 100));
    if (storyRailFill && railPct !== lastRailPct) {
      storyRailFill.style.height = `${railPct}%`;
      lastRailPct = railPct;
    }

    // A section becomes active when its top crosses a probe line 36% down the viewport
    // and stays active until the next one crosses. Deterministic, so neighbours cannot flicker.
    const probe = vh * 0.36;
    const atBottom = y + vh >= docH - 4;
    setActiveRail(sectionIndexAt(railSections, probe, atBottom));
    setActiveNav(sectionIndexAt(navSections, probe, atBottom));

    const noMotion = isReduced() || window.innerWidth < 768;
    if (ambient) ambient.style.setProperty("--amb-ratio", noMotion ? "0" : ratio.toFixed(4));
    parallaxEls.forEach((el) => {
      let offset = 0;
      if (!noMotion) {
        const speed = Number(el.getAttribute("data-speed") || 0);
        // getBoundingClientRect includes the translate applied on the previous frame.
        // Subtract it so the offset is measured from the layout position, not from itself.
        const previous = parallaxOffsets.get(el) || 0;
        const rect = el.getBoundingClientRect();
        const centerDelta = rect.top + rect.height / 2 - previous - vh / 2;
        offset = Math.max(-48, Math.min(48, centerDelta * speed));
      }
      setParallax(el, offset);
    });
  }

  function scheduleScroll() {
    if (!scrollRaf) scrollRaf = requestAnimationFrame(updateScroll);
  }
  refreshScroll = scheduleScroll;

  window.addEventListener("scroll", scheduleScroll, { passive: true });
  window.addEventListener("resize", scheduleScroll, { passive: true });
  window.addEventListener("load", scheduleScroll, { once: true });

  initCinematicScrollytelling();
  updateScroll();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      refreshScroll();
    });
  }
})();
