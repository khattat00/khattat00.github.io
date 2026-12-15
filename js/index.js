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
        text: "وجود خطة المذاكرة اليومية وملاحظات معمل البرمجة وأيام الالتزام المتتالية في مكان واحد ساعدني أحافظ على انتظامي حتى وقت الامتحانات.",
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
        text: "تقسيم أهداف الترم إلى مهام يومية مع نقاط الخبرة ولوحة الأصدقاء جعل المذاكرة منظمة وأسهل بكثير.",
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
        text: "لا أحتاج لأي برامج إضافية؛ أفتح المتصفح وأتابع جدول اليوم وأبدأ التدريب البرمجي فورًا.",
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
        metric: "\u20665\u2069 طرق عرض · مزامنة \u2066100%\u2069",
        title: "وضوح قبل ما تبدأ",
        caption: "المخطط الذكي يربط أهداف السنة بأهم أولويات يومك."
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
        metric: "\u2066144+\u2069 معمل · بدون تثبيت",
        title: "برمجة وملاحظات بتركيز كامل",
        caption: "تدرّب على C++ وPython وتطوير الويب جنب ملخصات محاضراتك مباشرة."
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
        title: "استمرارية تتضاعف كل يوم",
        caption: "حوّل التزامك اليومي إلى سلاسل إنجاز ومستويات ومنافسة مع أصحابك."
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
      pageTitle: "KHATAT | رتّب دراستك، وركّز، واتقدّم",
      toggleLabel: "English",
      langToggleAria: "تغيير اللغة",
      themeToggleAria: "تغيير المظهر",
      motionToggleAria: "تبديل وضع الحركة السريع",
      menuToggleAria: "فتح أو إغلاق قائمة التنقل",
      storyRailAria: "تقدّم قصة الصفحة",
      skipToContent: "انتقل إلى المحتوى الرئيسي",
      navAria: "القائمة",
      footerNavAria: "روابط التذييل",
      previewTabsAria: "معاينة مساحة العمل",
      prevQuoteAria: "الاقتباس السابق",
      nextQuoteAria: "الاقتباس التالي",
      brandName: "KHATAT",
      navFeatures: "المميزات",
      navStory: "الرحلة",
      navWorkspace: "مساحة العمل",
      navSteps: "كيف تبدأ",
      navFaq: "الأسئلة الشائعة",
      railTop: "البداية",
      railFeatures: "المميزات",
      railStory: "الرحلة",
      railWorkspace: "مساحة العمل",
      railSteps: "الخطوات",
      railStories: "التجارب",
      railFaq: "الأسئلة",
      fastMode: "الوضع السريع",
      login: "تسجيل الدخول",
      learnMore: "اعرف المزيد",

      heroBadge: "مركز قيادة حياتك الجامعية في مكان واحد",
      heroTitle: "نظّم ترمك بذكاء… خطّط، برمج، وتقدّم كل يوم.",
      heroDesc:
        "حوّل المحاضرات المتفرقة ومعامل البرمجة ومواعيد التسليم إلى روتين يومي هادئ وواضح—مع تخطيط ذكي، وسلاسل التزام حية، ومنافسة تحفّزك مع أصحابك.",
      heroCtaPrimary: "ابدأ مجانًا",
      heroCtaSecondary: "اكتشف الرحلة",
      trustFree: "مجاني للبداية",
      trustSync: "مزامنة فورية",
      trustBilingual: "عربي / إنجليزي",

      tabPlanner: "المخطط",
      tabCode: "البرمجة",
      tabRanks: "الترتيب",
      miniPlannerTitle: "مخطط المذاكرة",
      miniPlannerSub: "من أهداف السنة لمهام النهارده",
      rank2Name: "سلمى أ.",
      rank3Name: "عمر ك.",
      rank1Meta: "المستوى 9 · التزام 14 يوم",
      rank2Meta: "المستوى 8 · التزام 11 يوم",
      rank3Meta: "المستوى 8 · التزام 9 أيام",

      metricsLead: "خلّي تنظيمك عادة، وتقدّمك حاجة تقدر تشوفها",
      stat1Lbl: "تركيزك اليومي",
      stat2Lbl: "مصدرًا برمجيًا",
      stat3Lbl: "يعمل من المتصفح",

      featPill: "ليه خطّاط؟",
      featHeading: "كل اللي تحتاجه علشان تذاكر بنظام",
      featSub: "كل أدواتك في مساحة واحدة تحوّل التشتت إلى إنجاز ملموس",
      feat1Title: "خطط واضحة من الكبير للصغير",
      feat1Desc:
        "حوّل أهدافك الكبيرة لمهام أسبوعية ويومية واضحة، وتابع اللي أنجزته خطوة بخطوة.",
      feat2Title: "اتدرّب على البرمجة من مكانك",
      feat2Desc:
        "جرّب الأكواد واشتغل على تدريباتك، وخلي ملاحظاتك ومصادرك البرمجية مرتبة وسهل ترجع لها.",
      feat3Title: "إنجازك ليه قيمة",
      feat3Desc:
        "كل مهمة تكمّلها وكل جلسة تركيز تنجزها بتقرّبك من هدفك. اجمع نقاط الخبرة والعملات، وافتح مكافآت جديدة، وشارك تقدّمك مع أصحابك.",
      feat4Desc:
        "احفظ ملخصات المحاضرات، وأهم الأكواد، وقوائم المراجعة مع بحث فوري ومزامنة مستمرة.",

      storyPill: "رحلة التقدّم التفاعلية",
      storyHeading: "ترمك الدراسي، فصل ورا فصل",
      storySub: "اسحب لتحت وشوف إزاي KHATAT بيحوّل فوضى اليوم لإنجاز ثابت",
      ch1Title: STORY_CHAPTERS[0].ar.title,
      ch1Desc:
        "ارسم خريطة ترمك كله في دقائق. قسّم الامتحانات الثقيلة ومعامل البرمجة لمهام يومية بسيطة وواضحة تخليك دايمًا عارف خطوتك الجاية.",
      ch1Caption: STORY_CHAPTERS[0].ar.caption,
      ch2Title: STORY_CHAPTERS[1].ar.title,
      ch2Desc:
        "ادخل مباشرة في تدريبات C++ أو Python أو الويب جنب ملخصات محاضراتك—من غير تشتيت بين التبويبات ولا تثبيت برامج إضافية.",
      ch2Caption: STORY_CHAPTERS[1].ar.caption,
      ch3Title: STORY_CHAPTERS[2].ar.title,
      ch3Desc:
        "كل مهمة بتخلصها بتزوّد سلسلة التزامك، وتفتح لك مستويات وثيمات جديدة، وتخلّيك تتقدّم في الترتيب مع أصحابك.",
      ch3Caption: STORY_CHAPTERS[2].ar.caption,

      wsPill: "مساحة العمل",
      wsHeading: "كل تفاصيل يومك قدامك",
      wsSub: "ملخص يومك",
      orbitTitle: "كل حاجة مترتبة ومتصلة",
      orbitDesc: "خطط لمهامك، واشتغل على الكود، وسجّل ملاحظاتك، وتابع إنجازك من نفس المكان.",
      snapTitle: "شوف تقدّمك بوضوح",
      snapDesc: "جرّب إكمال أي مهمة وشوف إزاي بيتحدّث تقدّمك ونقاط خبرتك.",

      row1Title: "معمل هياكل البيانات",
      row1Sub: "CS101 - أولوية عالية",
      row1Status: "مكتمل",
      row2Title: "شيت مسائل التفاضل",
      row2Sub: "MATH101 - قريب التسليم",
      row2Status: "قيد التنفيذ",
      row3Title: "أيام الالتزام المتتالية الأسبوعية",
      row3Sub: "12 يوم نشط - المستوى 7",
      row3Status: "\u2066+240 XP\u2069",

      wideTitle: "مساحة واحدة لكل موادك واهتماماتك",
      wideDesc: "رتّب محاضراتك، وشيتاتك، وتدريبات البرمجة في مكان واحد تقدر ترجع له في أي وقت.",
      wideCta: "ادخل مساحة العمل",
      trk1: "C++ والخوارزميات",
      trk2: "Python والبيانات",
      trk3: "تطوير الويب",
      trk4: "الرياضيات والتفاضل",
      trk5: "الملاحظات الذكية",
      trk6: "ترتيب الأصدقاء",

      stepsPill: "كيف تبدأ",
      stepsHeading: "ابدأ في 3 خطوات بسيطة",
      stepsSub: "جهّز مساحتك وابدأ على طول",
      sum1Title: "كل حاجة في مكانها",
      sum1Desc:
        "كل جزء من المنصة منظم بشكل واضح، علشان التجربة تفضل سهلة وسريعة في الاستخدام والتطوير.",
      sum2Title: "الخصوصية أولًا",
      sum2Desc:
        "اختار المعلومات اللي تظهر للآخرين، وابنِ روتين مذاكرة يناسب وقتك وطريقتك.",
      chk3: "دعم كامل للعربية والإنجليزية",
      chk4: "استخدمها مباشرة من المتصفح",

      step1Title: "جهّز حسابك الشخصي",
      step1Desc:
        "كمّل بياناتك، واختار صورتك والثيم اللي يناسبك، وابدأ تكوّن مساحتك الخاصة.",
      step2Title: "رتّب موادك وحدد أهدافك",
      step2Desc:
        "اجمع موادك ومواعيدك ومهامك اليومية في خطة واضحة تعرف منها تبدأ بإيه.",
      step3Title: "خليك مستمر وشوف تقدّمك",
      step3Desc:
        "كمّل مهامك، واجمع نقاط الخبرة والعملات، وارجع كل أسبوع وشوف وصلت لفين.",
      panelLabel: "نقاط خبرتك الأسبوعية",
      panelSub: "12 يوم من الاستمرارية",

      testiPill: "تجارب الطلاب",
      testiHeading: "علشان تقدر تكمل، مش تبدأ وبس",
      q1Text: QUOTES[0].ar.text,
      q1Name: QUOTES[0].ar.name,
      q1Role: QUOTES[0].ar.role,

      faqPill: "الأسئلة الشائعة",
      faqHeading: "الأسئلة الشائعة",
      faqSub: "إجابات سريعة",
      faq1Q: "هل البدء في المنصة مجاني؟",
      faq1A:
        "أيوه، تقدر تبدأ مجانًا وتستخدم أدوات التخطيط ومساحة العمل الأساسية من غير اشتراك.",
      faq2Q: "لمن صُممت هذه المنصة؟",
      faq2A:
        "خطّاط معمول لطلاب الجامعات اللي عايزين ينظموا وقتهم ومذاكرتهم، ويتدرّبوا على البرمجة، ويحفظوا ملاحظاتهم، ويتابعوا تقدّمهم من مكان واحد.",
      faq3Q: "هل أحتاج لتثبيت برامج إضافية للبدء؟",
      faq3A:
        "لأ، مش محتاج تثبّت برامج. افتح المنصة من المتصفح وابدأ استخدام أدواتك مباشرة.",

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
          (w) =>
            `<span class="word-mask"><span class="word-inner">${w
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

  function setStoryChapter(idx, updateBarWidth) {
    const safeIdx = Math.max(0, Math.min(STORY_CHAPTERS.length - 1, Number(idx) || 0));
    const changed = safeIdx !== activeChapter;
    activeChapter = safeIdx;
    const item = STORY_CHAPTERS[safeIdx];
    const copy = item[currentLang] || item.en;

    storyChapters.forEach((ch) => {
      ch.classList.toggle("is-active", Number(ch.getAttribute("data-chapter")) === safeIdx);
    });
    stageDots.forEach((dot) => {
      dot.classList.toggle("active", Number(dot.getAttribute("data-dot")) === safeIdx);
    });

    if (stageBadge) stageBadge.textContent = copy.badge;
    if (stageMetric) stageMetric.textContent = copy.metric;
    if (stageTitle) stageTitle.textContent = copy.title;
    if (stageCaption) stageCaption.textContent = copy.caption;
    if (changed && window.gsap && !isReduced()) {
      const visualBox = document.querySelector(".stage-visual-box");
      if (visualBox) {
        window.gsap.fromTo(
          visualBox,
          { opacity: 0.35, y: 10 },
          { opacity: 1, y: 0, duration: 0.45, ease: "power2.out", overwrite: "auto" }
        );
      }
    }
    if (updateBarWidth !== false && stageProgressFill) {
      stageProgressFill.style.width = item.progress;
    }
    if (stageIconOrb && (changed || !stageIconOrb.dataset.init)) {
      stageIconOrb.dataset.init = "1";
      stageIconOrb.innerHTML = `<i data-lucide="${item.icon}" class="feat-ico" aria-hidden="true"></i>`;
      refreshIcons();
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

    const mm = gsap.matchMedia();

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
          if (drift) el.style.translate = `0px ${((1 - progress) * 34).toFixed(1)}px`;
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
            scale: 0.97,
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
            scale: 1.03,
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

        // Pinned Scrollytelling 2.0 Journey (#story)
        const scrollyGrid = document.getElementById("scrollyGrid");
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
                stageProgressFill.style.width = `${Math.max(12, Math.round(p * 100))}%`;
              }
              if (stageVisualBoxEl) {
                const ry = ((p - 0.5) * 16).toFixed(2);
                const rx = (Math.sin(p * Math.PI) * -5).toFixed(2);
                stageVisualBoxEl.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`;
              }
              if (stageIconOrb) {
                const rot = Math.round((p - 0.5) * 14);
                const scl = 1 + Math.sin(p * Math.PI) * 0.08;
                stageIconOrb.style.transform = `scale(${scl.toFixed(3)}) rotate(${rot}deg)`;
              }
            }
          });
        }

        // 3D depth: hero triptych tilts back in space as you leave the hero.
        const heroTriptych = document.getElementById("heroStage");
        if (heroTriptych) {
          gsap.fromTo(
            heroTriptych,
            { rotateX: 0, rotateY: 0, z: 0 },
            {
              rotateX: 12,
              rotateY: -6,
              z: -120,
              ease: "none",
              scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: 0.8 }
            }
          );
        }

        // 3D page fold: each section container rolls in from slightly below and
        // tilted, so sections feel like layers stacked in depth. The pinned story
        // section is excluded because transforms on its ancestors break position: fixed.
        gsap.utils.toArray(".section-block:not(.scrolly-section) > .container").forEach((box) => {
          gsap.fromTo(
            box,
            { rotateX: 8, y: 70, transformOrigin: "50% 0%" },
            {
              rotateX: 0,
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
            { scale: 0.94, opacity: 0.75 },
            {
              scale: 1,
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


  /* ===================== THREE.JS SCROLL SCENE (HERO) ===================== */
  function initScene3D() {
    const canvas = document.getElementById("scene3d");
    const THREE = window.THREE;
    const hero = document.getElementById("top");
    if (!canvas || !THREE || !hero || isReduced()) {
      if (canvas) canvas.style.display = "none";
      return;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch (err) {
      canvas.style.display = "none";
      return;
    }

    const isMobile = window.innerWidth < 768;
    const canFine = window.matchMedia("(pointer: fine)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    // Lights: key light, two coloured accents for the cobalt / teal palette.
    scene.add(new THREE.AmbientLight(0xffffff, 0.35));
    const key = new THREE.DirectionalLight(0xffffff, 1.1);
    key.position.set(3, 4, 5);
    scene.add(key);
    const accentBlue = new THREE.PointLight(0x3b5bff, 60, 20);
    accentBlue.position.set(-3, -1.5, 3);
    scene.add(accentBlue);
    const accentTeal = new THREE.PointLight(0x2dd4bf, 45, 20);
    accentTeal.position.set(3.5, 1.5, 2);
    scene.add(accentTeal);

    // Core object: glossy torus knot with a faint wireframe shell.
    const core = new THREE.Group();
    scene.add(core);
    const knotGeo = new THREE.TorusKnotGeometry(1.05, 0.32, isMobile ? 160 : 260, 32);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0x2d4bff,
      metalness: 0.35,
      roughness: 0.18,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      emissive: 0x0a196e,
      emissiveIntensity: 0.35
    });
    const knot = new THREE.Mesh(knotGeo, knotMat);
    core.add(knot);
    const shellMat = new THREE.MeshBasicMaterial({ color: 0x93c5fd, wireframe: true, transparent: true, opacity: 0.12 });
    const shell = new THREE.Mesh(new THREE.TorusKnotGeometry(1.2, 0.36, 120, 16), shellMat);
    core.add(shell);

    // Orbit rings around the core.
    const rings = [];
    [[1.9, 0x60a5fa, 0.5], [2.35, 0x2dd4bf, 0.35], [2.8, 0x93c5fd, 0.22]].forEach(([r, c, o], i) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.008, 8, 160),
        new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o })
      );
      ring.rotation.x = Math.PI / 2.4 + i * 0.35;
      ring.rotation.y = i * 0.6;
      scene.add(ring);
      rings.push(ring);
    });

    // Particle field for depth.
    const count = isMobile ? 260 : 620;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.2 + Math.random() * 5.5;
      const t = Math.random() * Math.PI * 2;
      const u = Math.random() * 2 - 1;
      const s = Math.sqrt(1 - u * u);
      pos[i * 3] = r * s * Math.cos(t);
      pos[i * 3 + 1] = r * u;
      pos[i * 3 + 2] = r * s * Math.sin(t);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const particles = new THREE.Points(
      particleGeo,
      new THREE.PointsMaterial({ color: 0x93c5fd, size: 0.035, transparent: true, opacity: 0.6, depthWrite: false })
    );
    scene.add(particles);

    // Placement: right of the copy on desktop, above it on mobile.
    if (isMobile) {
      core.position.set(0, 1.6, 0);
    } else {
      core.position.set(2.7, 0.5, 0);
    }
    rings.forEach((r) => r.position.copy(core.position));
    particles.position.copy(core.position).multiplyScalar(0.25);

    const colorA = new THREE.Color(0x2d4bff);
    const colorB = new THREE.Color(0x2dd4bf);
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let smooth = 0;
    let visible = true;
    let running = false;
    let raf = 0;
    const clock = new THREE.Clock();

    function resize() {
      const w = canvas.clientWidth || 1;
      const h = canvas.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }

    function progress() {
      const span = Math.max(1, hero.offsetHeight * 0.9);
      return Math.min(1, Math.max(0, window.scrollY / span));
    }

    function frame() {
      raf = 0;
      if (!visible) { running = false; return; }
      const t = clock.getElapsedTime();
      const target = progress();
      smooth += (target - smooth) * 0.08;
      const p = smooth;

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      core.rotation.x = t * 0.12 + p * 1.4 + pointer.y * 0.25;
      core.rotation.y = t * 0.18 + p * 2.6 + pointer.x * 0.35;
      const s = 0.6 - p * 0.18;
      core.scale.setScalar(s);
      shell.rotation.z = -t * 0.08;

      rings.forEach((r, i) => {
        r.rotation.z = t * (0.06 + i * 0.03) + p * (1 + i);
      });
      particles.rotation.y = t * 0.02 + p * 0.6;

      knotMat.color.lerpColors(colorA, colorB, p * 0.85);
      knotMat.emissiveIntensity = 0.3 + p * 0.25;
      camera.position.z = 7.2 + p * 2.4;
      camera.position.y = -p * 0.6;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
      running = true;
    }

    function start() {
      if (!running && visible) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    }

    const io = "IntersectionObserver" in window
      ? new IntersectionObserver((entries) => {
          visible = entries[0].isIntersecting;
          if (visible) start();
        }, { threshold: 0 })
      : null;
    if (io) io.observe(hero);

    if (canFine && !isMobile) {
      window.addEventListener("pointermove", (e) => {
        pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
        pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
      }, { passive: true });
    }

    let resizeTimer = 0;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 120);
    }, { passive: true });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) visible = false;
      else { visible = true; start(); }
    });

    resize();
    start();
    canvas.classList.add("is-ready");
  }

  /* ===================== FULL-PAGE VIEWPORT PARALLAX, STORY RAIL & NAV ===================== */
  const topbar = document.getElementById("topbar");
  const scrollProgress = document.getElementById("scrollProgress");
  const storyRailFill = document.getElementById("storyRailFill");
  const railDots = [...document.querySelectorAll(".rail-dot")];
  const parallaxEls = [...document.querySelectorAll(".parallax-layer[data-speed]")];
  const links = [...document.querySelectorAll(".nav-links a")];

  const railSections = railDots
    .map((dot) => {
      const target = dot.getAttribute("data-rail-target") || "";
      return target.startsWith("#") ? document.querySelector(target) : null;
    })
    .filter(Boolean);

  const navSections = links
    .map((a) => {
      const href = a.getAttribute("href") || "";
      return href.startsWith("#") && href.length > 1 ? document.querySelector(href) : null;
    })
    .filter(Boolean);

  const ambient = document.createElement("div");
  ambient.className = "ambient-depth";
  ambient.setAttribute("aria-hidden", "true");
  ambient.innerHTML = '<span class="amb-orb amb-a"></span><span class="amb-orb amb-b"></span>';
  document.body.prepend(ambient);

  let scrollRaf = 0;
  function updateScroll() {
    scrollRaf = 0;
    const y = window.scrollY;
    const vh = window.innerHeight || 800;
    if (topbar) topbar.classList.toggle("scrolled", y > 16);

    const max = Math.max(1, document.documentElement.scrollHeight - vh);
    const ratio = Math.min(1, Math.max(0, y / max));
    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${ratio})`;
    }
    if (storyRailFill) {
      storyRailFill.style.height = `${Math.max(12, Math.round(ratio * 100))}%`;
    }

    const noMotion = isReduced() || window.innerWidth < 768;
    if (ambient) {
      ambient.style.setProperty("--amb-ratio", noMotion ? "0" : ratio.toFixed(4));
    }
    parallaxEls.forEach((el) => {
      if (noMotion) {
        el.style.setProperty("--py", "0px");
        return;
      }
      const speed = Number(el.getAttribute("data-speed") || 0);
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -180 || rect.top > vh + 180) return;
      const centerDelta = rect.top + rect.height / 2 - vh / 2;
      const offset = Math.max(-48, Math.min(48, centerDelta * speed));
      el.style.setProperty("--py", offset.toFixed(1) + "px");
    });
  }

  window.addEventListener("scroll", () => {
    if (!scrollRaf) scrollRaf = requestAnimationFrame(updateScroll);
  }, { passive: true });
  window.addEventListener("resize", () => {
    if (!scrollRaf) scrollRaf = requestAnimationFrame(updateScroll);
  }, { passive: true });

  if ("IntersectionObserver" in window && navSections.length) {
    const navIo = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const activeId = "#" + visible.target.id;
        links.forEach((link) => {
          const active = link.getAttribute("href") === activeId;
          link.classList.toggle("active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      },
      { rootMargin: "-22% 0px -58% 0px", threshold: [0, 0.2, 0.5] }
    );
    navSections.forEach((s) => navIo.observe(s));
  }

  if ("IntersectionObserver" in window && railSections.length) {
    const railIo = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const activeId = "#" + visible.target.id;
        railDots.forEach((dot) => {
          dot.classList.toggle("active", dot.getAttribute("data-rail-target") === activeId);
        });
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.35, 0.65] }
    );
    railSections.forEach((s) => railIo.observe(s));
  }

  initCinematicScrollytelling();
  updateScroll();
  initScene3D();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    });
  }
})();
