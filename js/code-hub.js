/* KHATAT — code-hub.js */
(function () {
  'use strict';


  let lang = (document.documentElement.lang === 'en') ? 'en' : 'ar';
  try {
    const sv = localStorage.getItem('lang');
    if (sv === 'ar' || sv === 'en') lang = sv;
  } catch (e) {}

  const D = {
    en: {
      'nav.main': 'Main Menu', 'nav.dashboard': 'Dashboard', 'nav.notes': 'Notes',
      'nav.code': 'Coding Space', 'nav.profile': 'Profile', 'nav.community': 'Community',
      'nav.friends': 'Friends', 'nav.leaderboards': 'Leaderboards', 'nav.shop': 'Shop',
      'nav.collapse': 'Collapse', 'nav.settings': 'Settings', 'nav.logout': 'Sign out',
      'hero.pill': 'Coding Space · 12 Programming Tracks',
      'hero.title': 'Code Lab & Learning Resources',
      'hero.desc': 'Your complete guide for each language: instant online compilers with no login, plus top Arabic & English channels and official docs.',
      'searchPh': 'Search a language, channel, or editor…',
      'empty.title': 'No matching results',
      'empty.sub': 'Try a language like Python or C++, or a channel like Elzero or Traversy.',
      'copyBtn': 'Copy Link', 'copied': 'Copied link for ', 'allLangs': 'All Languages',
      'st.editor': 'Live Editors', 'st.ar_chan': 'Arabic Channels', 'st.en_chan': 'English Channels',
      'st.site': 'Learning Sites', 'st.langs': 'Tracks', 'results': 'results',
      'tab.all': 'All', 'tab.editor': 'Code Editors', 'tab.ar_chan': 'Arabic Channels',
      'tab.en_chan': 'English Channels', 'tab.site': 'Learning Sites',
      'type.editor': 'Live Editor', 'btn.editor': 'Open Editor',
      'type.ar_chan': 'Arabic Channel', 'btn.ar_chan': 'Open Channel',
      'type.en_chan': 'English Channel', 'btn.en_chan': 'Open Channel',
      'type.site': 'Learning Site', 'btn.site': 'Visit Site'
    },
    ar: {
      'nav.main': 'القائمة', 'nav.dashboard': 'الرئيسية', 'nav.notes': 'الملاحظات',
      'nav.code': 'مساحة البرمجة', 'nav.profile': 'ملفي الشخصي', 'nav.community': 'المجتمع',
      'nav.friends': 'الأصدقاء', 'nav.leaderboards': 'لوحة المتصدرين', 'nav.shop': 'المتجر',
      'nav.collapse': 'تصغير القائمة', 'nav.settings': 'الإعدادات', 'nav.logout': 'تسجيل الخروج',
      'hero.pill': 'مساحة البرمجة · مصادر وأدوات لأكثر من 12 مسار برمجي',
      'hero.title': 'محررات الأكواد ومصادر التعلّم',
      'hero.desc': 'كل اللي يساعدك تتعلم أي لغة في مكان واحد: محررات تشتغل مباشرة، وقنوات عربية وأجنبية، ومراجع رسمية ترجع لها وقت ما تحتاج.',
      'searchPh': 'دور على لغة برمجة أو قناة أو محرر…',
      'empty.title': 'ملقيناش نتائج مطابقة',
      'empty.sub': 'جرّب تكتب اسم لغة زي Python أو C++، أو اسم قناة زي الزيرو أو Traversy.',
      'copyBtn': 'نسخ الرابط', 'copied': 'اتنسخ الرابط: ', 'allLangs': 'كل اللغات',
      'st.editor': 'محرر مباشر', 'st.ar_chan': 'قناة عربية', 'st.en_chan': 'قناة أجنبية',
      'st.site': 'موقع تعليمي', 'st.langs': 'لغة برمجة', 'results': 'نتائج',
      'tab.all': 'الكل', 'tab.editor': 'محررات الأكواد', 'tab.ar_chan': 'قنوات عربية',
      'tab.en_chan': 'قنوات أجنبية', 'tab.site': 'مواقع تعليمية',
      'type.editor': 'محرر مباشر', 'btn.editor': 'فتح المحرر',
      'type.ar_chan': 'قناة عربية', 'btn.ar_chan': 'فتح القناة',
      'type.en_chan': 'قناة أجنبية', 'btn.en_chan': 'فتح القناة',
      'type.site': 'موقع تعليمي', 'btn.site': 'زيارة الموقع'
    }
  };
  const tr = k => (D[lang] && D[lang][k]) || D.ar[k] || k;

const ICONS = {
  code:'<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  play:'<rect x="2" y="5" width="20" height="14" rx="3"/><polygon points="10 9.5 15 12 10 14.5 10 9.5"/>',
  book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  out:'<path d="M7 17 17 7M8 7h9v9"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/>',
  moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>'
};

const TYPES = {
  editor:{label:'محرر مباشر', btn:'فتح المحرر', ic:'code', icCls:'', badgeCls:''},
  ar_chan:{label:'قناة عربية', btn:'فتح القناة', ic:'play', icCls:'g', badgeCls:'b-o'},
  en_chan:{label:'قناة أجنبية', btn:'فتح القناة', ic:'play', icCls:'o', badgeCls:'b-r'},
  site:{label:'موقع تعليمي', btn:'زيارة الموقع', ic:'book', icCls:'m', badgeCls:'b-g'}
};

const TABS = [
  ['all','الكل'],
  ['editor','محررات الأكواد'],
  ['ar_chan','قنوات عربية'],
  ['en_chan','قنوات أجنبية'],
  ['site','مواقع تعليمية']
];

const HUB_DATA = [
  {
    id: 'web',
    tab: 'HTML / CSS / JS',
    title: 'تطوير الواجهات (Frontend)',
    tag: 'HTML / CSS / JS',
    tagClass: 'b-o',
    items: [
      { type: 'editor', name: 'CodePen', domain: 'codepen.io/pen', url: 'https://codepen.io/pen/', tag: 'معاينة فورية', desc: 'يفتح صفحة مشروع فارغة مباشرة بدون حساب، مثالي لتجربة تصميمات CSS والأنيميشن وواجهات الويب التفاعلية.', keywords: 'html css js frontend animation' },
      { type: 'editor', name: 'JSFiddle', domain: 'jsfiddle.net', url: 'https://jsfiddle.net/', tag: 'خفيف وسريع', desc: 'يقسّم مساحة العمل إلى 4 نوافذ واضحة (HTML / CSS / JS / النتيجة) مع إمكانية استدعاء أي مكتبة بضغطة واحدة.', keywords: 'html css js libraries cdn' },
      { type: 'editor', name: 'JS Bin', domain: 'jsbin.com', url: 'https://jsbin.com/?html,css,js,output', tag: 'Console مدمج', desc: 'أسرع محرر بسيط لاختبار أكواد JavaScript والتعامل مع الـ DOM مع تبويب Console جاهز بدون أي تشتيت.', keywords: 'javascript dom console es6' },
      { type: 'ar_chan', name: 'Elzero Web School (الزيرو)', domain: 'youtube.com/@ElzeroWebSchool', url: 'https://www.youtube.com/@ElzeroWebSchool', tag: 'مسار متكامل', desc: 'المرجع العربي الأشهر لتعلم HTML و CSS و JavaScript من الصفر مع تطبيقات عملية ومسارات دراسة منظمة.', keywords: 'الزيرو أسامة الزيرو elzero html css js' },
      { type: 'ar_chan', name: 'Abdelrahman Gamal', domain: 'youtube.com/@AbdelrahmanGamal', url: 'https://www.youtube.com/@AbdelrahmanGamal', tag: 'شرح مبسط', desc: 'شروحات مرتبة وسهلة لمسار تطوير الواجهات الأمامية وبناء مواقع متجاوبة خطوة بخطوة.', keywords: 'عبدالرحمن جمال frontend html css' },
      { type: 'ar_chan', name: 'أكاديمية ترميز (Tarmeez)', domain: 'youtube.com/@Tarmeez', url: 'https://www.youtube.com/@Tarmeez', tag: 'مشاريع ويب', desc: 'شروحات حديثة في JavaScript والـ APIs وتطوير تطبيقات الويب التفاعلية بأسلوب عملي.', keywords: 'ترميز tarmeez javascript api' },
      { type: 'en_chan', name: 'Traversy Media', domain: 'youtube.com/@TraversyMedia', url: 'https://www.youtube.com/@TraversyMedia', tag: 'Crash Courses', desc: 'من أقوى القنوات الأجنبية في تطوير الويب الحديث ومشاريع HTML/CSS/JS العملية.', keywords: 'traversy media web development' },
      { type: 'en_chan', name: 'Kevin Powell', domain: 'youtube.com/@KevinPowell', url: 'https://www.youtube.com/@KevinPowell', tag: 'خبير CSS', desc: 'أفضل قناة لفهم أسرار CSS و Flexbox و Grid والتصميم المتجاوب باحترافية عالية.', keywords: 'kevin powell css grid flexbox' },
      { type: 'en_chan', name: 'Web Dev Simplified', domain: 'youtube.com/@WebDevSimplified', url: 'https://www.youtube.com/@WebDevSimplified', tag: 'مفاهيم JS', desc: 'تبسيط مفاهيم JavaScript الحديثة والـ DOM والـ Closures بأمثلة قصيرة ومركزة.', keywords: 'web dev simplified javascript' },
      { type: 'site', name: 'MDN Web Docs', domain: 'developer.mozilla.org', url: 'https://developer.mozilla.org/', tag: 'التوثيق الرسمي', desc: 'المرجع الأدق من Mozilla لكل وسوم HTML وخصائص CSS ودوال JavaScript القياسية.', keywords: 'mdn mozilla docs reference' },
      { type: 'site', name: 'W3Schools', domain: 'w3schools.com', url: 'https://www.w3schools.com/', tag: 'أمثلة تفاعلية', desc: 'شروحات سريعة ومباشرة مع محرر مدمج لتجربة كل مثال أثناء القراءة.', keywords: 'w3schools tutorials examples' },
      { type: 'site', name: 'freeCodeCamp', domain: 'freecodecamp.org', url: 'https://www.freecodecamp.org/', tag: 'منهج مجاني', desc: 'تدريب عملي تفاعلي لبناء مشاريع الويب المتجاوبة وخوارزميات JavaScript.', keywords: 'freecodecamp responsive web design' }
    ]
  },
  {
    id: 'python',
    tab: 'Python',
    title: 'بايثون (Python 3)',
    tag: 'PYTHON 3',
    tagClass: '',
    items: [
      { type: 'editor', name: 'Programiz Python', domain: 'programiz.com', url: 'https://www.programiz.com/python-programming/online-compiler/', tag: 'واجهة نظيفة', desc: 'محرر Python 3 سريع وبسيط، يدعم الإدخال التفاعلي <code>input()</code> في الشاشة مباشرة بدون إعدادات مسبقة.', keywords: 'python 3 input script' },
      { type: 'editor', name: 'OnlineGDB Python', domain: 'onlinegdb.com', url: 'https://www.onlinegdb.com/online_python_compiler', tag: 'Debugger', desc: 'ممتاز لتتبع الكود خطوة بخطوة واكتشاف الأخطاء (Debugging) مع دعم كامل للملفات والمدخلات المتعددة.', keywords: 'python debugger gdb' },
      { type: 'editor', name: 'OneCompiler Python', domain: 'onecompiler.com/python', url: 'https://onecompiler.com/python', tag: 'تنفيذ فوري', desc: 'بيئة سريعة لتجربة السكربتات والخوارزميات مع خانة مخصصة لـ <code>STDIN</code> ونتيجة فورية في نفس الشاشة.', keywords: 'python stdin algorithms' },
      { type: 'ar_chan', name: 'Codezilla (كودزيلا)', domain: 'youtube.com/@Codezilla', url: 'https://www.youtube.com/@Codezilla', tag: 'الأشهر بالعربي', desc: 'كورس بايثون متكامل من الصفر حتى البرمجة الكائنية (OOP) وبناء المشاريع بأسلوب ممتع.', keywords: 'كودزيلا إسلام محفوظ python oop' },
      { type: 'ar_chan', name: 'Elzero Web School (Python)', domain: 'youtube.com/@ElzeroWebSchool', url: 'https://www.youtube.com/@ElzeroWebSchool', tag: 'Mastering Python', desc: 'سلسلة شاملة تغطي أساسيات بايثون وهياكل البيانات والتعامل مع الملفات وقواعد البيانات.', keywords: 'الزيرو بايثون mastering python' },
      { type: 'ar_chan', name: 'OctuCode', domain: 'youtube.com/@OctuCode', url: 'https://www.youtube.com/@OctuCode', tag: 'مسار تفاعلي', desc: 'منهج مرتب لتعلم بايثون من البداية خطوة بخطوة مع تطبيقات وتمارين مستمرة.', keywords: 'octucode python من الصفر' },
      { type: 'en_chan', name: 'Corey Schafer', domain: 'youtube.com/@coreyms', url: 'https://www.youtube.com/@coreyms', tag: 'شروحات عميقة', desc: 'أوضح وأعمق شروحات بايثون على يوتيوب (أساسيات، OOP، Decorators، وملفات).', keywords: 'corey schafer python oop' },
      { type: 'en_chan', name: 'Programming with Mosh', domain: 'youtube.com/@programmingwithmosh', url: 'https://www.youtube.com/@programmingwithmosh', tag: 'كورس مكثف', desc: 'كورسات بايثون منظمة بأسلوب بصري احترافي وسريع الفهم للمبتدئين.', keywords: 'mosh python tutorial' },
      { type: 'en_chan', name: 'Tech With Tim', domain: 'youtube.com/@TechWithTim', url: 'https://www.youtube.com/@TechWithTim', tag: 'مشاريع تطبيقية', desc: 'بناء مشاريع بايثون حقيقية وأتمتة وتطبيقات عملية.', keywords: 'tech with tim python projects' },
      { type: 'site', name: 'Real Python', domain: 'realpython.com', url: 'https://realpython.com/', tag: 'مقالات متقدمة', desc: 'مكتبة ضخمة من الدروس العملية والمشروحة بعمق لكل مستويات بايثون.', keywords: 'real python tutorials' },
      { type: 'site', name: 'Python Official Docs', domain: 'docs.python.org/3', url: 'https://docs.python.org/3/', tag: 'التوثيق الرسمي', desc: 'المرجع الرسمي للغة Python 3 ودليل المكتبات القياسية.', keywords: 'python documentation official' },
      { type: 'site', name: 'Programiz Python Guide', domain: 'programiz.com/python-programming', url: 'https://www.programiz.com/python-programming', tag: 'منهج مرتب', desc: 'دروس مقسمة خطوة بخطوة مع أمثلة واضحة وسهلة التطبيق.', keywords: 'programiz python guide' }
    ]
  },
  {
    id: 'cpp',
    tab: 'C++',
    title: 'سي بلس بلس (C++)',
    tag: 'C++ / GCC',
    tagClass: 'b-g',
    items: [
      { type: 'editor', name: 'Programiz C++', domain: 'programiz.com', url: 'https://www.programiz.com/cpp-programming/online-compiler/', tag: 'سريع وبسيط', desc: 'مترجم C++ مباشر بدون أي تعقيد، مناسب لحل شيتات الكلية وتجربة الـ Loops والـ Arrays بسرعة.', keywords: 'cpp c++ gcc university' },
      { type: 'editor', name: 'OnlineGDB C++', domain: 'onlinegdb.com', url: 'https://www.onlinegdb.com/online_c++_compiler', tag: 'الأفضل للـ Debug', desc: 'يدعم تتبع المتغيرات خطوة بخطوة (Breakpoints) وأوامر <code>cin</code> و <code>cout</code> بشكل تفاعلي كامل بدون تسجيل.', keywords: 'cpp c++ debugger breakpoints' },
      { type: 'editor', name: 'OneCompiler C++', domain: 'onecompiler.com/cpp', url: 'https://onecompiler.com/cpp', tag: 'C++17 / C++20', desc: 'مترجم حديث يدعم معايير C++ الحديثة وملفات متعددة في نفس المشروع مع تنفيذ سريع جداً.', keywords: 'cpp c++17 c++20 stl' },
      { type: 'ar_chan', name: 'Adel Nasim (عادل نسيم)', domain: 'youtube.com/@AdelNasim', url: 'https://www.youtube.com/@AdelNasim', tag: 'المرجع الجامعي', desc: 'من أفضل القنوات العربية لشرح أساسيات C++ والـ OOP وهياكل البيانات لطلاب الحاسبات.', keywords: 'عادل نسيم adel nasim c++ oop data structures' },
      { type: 'ar_chan', name: 'Mohamed El Desouki (الدسوقي)', domain: 'youtube.com/@mohamedeldesouki', url: 'https://www.youtube.com/@mohamedeldesouki', tag: 'شرح أكاديمي', desc: 'شرح واضح ومفصل لمقررات البرمجة بلغة C++ والبرمجة الكائنية خطوة بخطوة.', keywords: 'محمد الدسوقي desouki c++' },
      { type: 'ar_chan', name: 'Elzero Web School (C++)', domain: 'youtube.com/@ElzeroWebSchool', url: 'https://www.youtube.com/@ElzeroWebSchool', tag: 'تأسيس وحل مسائل', desc: 'كورس أساسيات C++ مع تطبيقات لتقوية المنطق البرمجي والتأسيس السليم.', keywords: 'الزيرو c++ elzero' },
      { type: 'en_chan', name: 'The Cherno', domain: 'youtube.com/@TheCherno', url: 'https://www.youtube.com/@TheCherno', tag: 'احتراف C++', desc: 'أعمق سلسلة لفهم لغة C++ من الداخل وإدارة الذاكرة والأداء العالي.', keywords: 'the cherno cpp memory' },
      { type: 'en_chan', name: 'freeCodeCamp (C++)', domain: 'youtube.com/@freecodecamp', url: 'https://www.youtube.com/@freecodecamp', tag: 'كورس شامل', desc: 'كورسات C++ كاملة تمتد لساعات من الأساسيات حتى المواضيع المتقدمة.', keywords: 'freecodecamp cpp full course' },
      { type: 'en_chan', name: 'Bro Code', domain: 'youtube.com/@BroCodez', url: 'https://www.youtube.com/@BroCodez', tag: 'سريع ومباشر', desc: 'شرح سريع وواضح لقواعد C++ والمصفوفات والمؤشرات بدون إطالة.', keywords: 'bro code cpp' },
      { type: 'site', name: 'LearnCpp.com', domain: 'learncpp.com', url: 'https://www.learncpp.com/', tag: 'الأفضل عالمياً', desc: 'أقوى موقع مجاني لتعلم لغة C++ الحديثة من الصفر إلى الاحتراف.', keywords: 'learncpp modern c++' },
      { type: 'site', name: 'cppreference', domain: 'en.cppreference.com', url: 'https://en.cppreference.com/', tag: 'المرجع القياسي', desc: 'التوثيق التقني الشامل لكل دوال ومكتبات C++ القياسية والـ STL.', keywords: 'cppreference stl docs' },
      { type: 'site', name: 'GeeksforGeeks C++', domain: 'geeksforgeeks.org/c-plus-plus', url: 'https://www.geeksforgeeks.org/c-plus-plus/', tag: 'خوارزميات وأمثلة', desc: 'شروحات وأمثلة محلولة على الخوارزميات وهياكل البيانات بلغة C++.', keywords: 'geeksforgeeks cpp algorithms' }
    ]
  },
  {
    id: 'c',
    tab: 'C',
    title: 'لغة سي (C Language)',
    tag: 'C / GCC',
    tagClass: 'b-n',
    items: [
      { type: 'editor', name: 'Programiz C', domain: 'programiz.com', url: 'https://www.programiz.com/c-programming/online-compiler/', tag: 'مباشر وسريع', desc: 'مترجم لغة C القياسية لتجربة المؤشرات (Pointers) والدوال وأوامر <code>printf / scanf</code> مباشرة.', keywords: 'c language gcc pointers scanf' },
      { type: 'editor', name: 'OnlineGDB C', domain: 'onlinegdb.com', url: 'https://www.onlinegdb.com/online_c_compiler', tag: 'Memory Debug', desc: 'الأفضل لتتبع الذاكرة والـ Pointers خطوة بخطوة واكتشاف أخطاء Segmentation Fault.', keywords: 'c gdb debugger memory' },
      { type: 'editor', name: 'OneCompiler C', domain: 'onecompiler.com/c', url: 'https://onecompiler.com/c', tag: 'GCC حديث', desc: 'بيئة نظيفة وسريعة لتنفيذ برامج C مع دعم كامل للمكتبات القياسية وخانة مستقلة للمدخلات.', keywords: 'c compiler stdin' },
      { type: 'ar_chan', name: 'Programming Advices (أبو هدهود)', domain: 'youtube.com/@ProgrammingAdvices', url: 'https://www.youtube.com/@ProgrammingAdvices', tag: 'تأسيس عميق', desc: 'منهج تأسيسي قوي في المنطق البرمجي والخوارزميات والعمل مع الذاكرة ولغات C/C++.', keywords: 'أبو هدهود programming advices c' },
      { type: 'ar_chan', name: 'Korsat X Parmaga', domain: 'youtube.com/@KorsatXParmaga', url: 'https://www.youtube.com/@KorsatXParmaga', tag: 'شرح مبسط', desc: 'دروس واضحة في أساسيات لغة C والمصفوفات والـ Pointers للمبتدئين.', keywords: 'كورسات في البرمجة c language' },
      { type: 'ar_chan', name: 'Hassouna Academy', domain: 'youtube.com/@HassounaAcademy', url: 'https://www.youtube.com/@HassounaAcademy', tag: 'شروحات عربية', desc: 'سلسلة شاملة لشرح قواعد لغة C والتعامل مع الدوال والملفات بالعربية.', keywords: 'حسونة أكاديمي c language' },
      { type: 'en_chan', name: 'Neso Academy', domain: 'youtube.com/@nesoacademy', url: 'https://www.youtube.com/@nesoacademy', tag: 'شرح أكاديمي', desc: 'أفضل سلسلة أكاديمية لفهم لغة C والـ Pointers والذاكرة والـ Recursion بالتفصيل.', keywords: 'neso academy c programming' },
      { type: 'en_chan', name: 'CS50 (Harvard)', domain: 'youtube.com/@cs50', url: 'https://www.youtube.com/@cs50', tag: 'جامعة هارفارد', desc: 'محاضرات علوم الحاسب الشهيرة من هارفارد لتعلم التفكير البرمجي ولغة C من الجذور.', keywords: 'cs50 harvard c programming' },
      { type: 'en_chan', name: 'Portfolio Courses', domain: 'youtube.com/@PortfolioCourses', url: 'https://www.youtube.com/@PortfolioCourses', tag: 'أمثلة مركزة', desc: 'مئات الفيديوهات القصيرة التي تشرح كل دالة ومفهوم في لغة C بمثال عملي واضح.', keywords: 'portfolio courses c language' },
      { type: 'site', name: 'CS50x Course Portal', domain: 'cs50.harvard.edu/x', url: 'https://cs50.harvard.edu/x/', tag: 'منهج هارفارد', desc: 'الموقع الرسمي لمساق CS50 مع مسائل ومختبرات تطبيقية في لغة C.', keywords: 'cs50 harvard portal' },
      { type: 'site', name: 'Learn-C.org', domain: 'learn-c.org', url: 'https://www.learn-c.org/', tag: 'تدريب تفاعلي', desc: 'دروس تفاعلية قصيرة تتيح لك كتابة وتشغيل كود C مباشرة داخل المتصفح.', keywords: 'learn-c interactive' },
      { type: 'site', name: 'Programiz C Guide', domain: 'programiz.com/c-programming', url: 'https://www.programiz.com/c-programming', tag: 'دليل المبتدئين', desc: 'مرجع منظم يغطي أساسيات C والمؤشرات والهياكل (Structs) بأمثلة سهلة.', keywords: 'programiz c guide' }
    ]
  },
  {
    id: 'java',
    tab: 'Java',
    title: 'جافا (Java)',
    tag: 'JDK / JVM',
    tagClass: 'b-o',
    items: [
      { type: 'editor', name: 'Programiz Java', domain: 'programiz.com', url: 'https://www.programiz.com/java-programming/online-compiler/', tag: 'جاهز فورًاً', desc: 'يشغّل كلاسات Java وأوامر <code>Scanner</code> مباشرة بدون الحاجة لتثبيت JDK ثقيل على الجهاز.', keywords: 'java jdk scanner oop' },
      { type: 'editor', name: 'OnlineGDB Java', domain: 'onlinegdb.com', url: 'https://www.onlinegdb.com/online_java_compiler', tag: 'Debugger', desc: 'يدعم إنشاء أكثر من ملف Java في نفس المشروع مع أداة تتبع الأخطاء (Breakpoints).', keywords: 'java multi file debugger' },
      { type: 'editor', name: 'OneCompiler Java', domain: 'onecompiler.com/java', url: 'https://onecompiler.com/java', tag: 'Java 17+', desc: 'مترجم Java حديث وسريع الاستجابة مناسب لاختبار الخوارزميات والـ Collections.', keywords: 'java 17 collections' },
      { type: 'ar_chan', name: 'Adel Nasim (Java)', domain: 'youtube.com/@AdelNasim', url: 'https://www.youtube.com/@AdelNasim', tag: 'الأساسيات و OOP', desc: 'شرح ممتاز لأساسيات Java والبرمجة الكائنية (OOP) لطلاب الجامعات والمبتدئين.', keywords: 'عادل نسيم java oop' },
      { type: 'ar_chan', name: 'Mohamed El Desouki (Java)', domain: 'youtube.com/@mohamedeldesouki', url: 'https://www.youtube.com/@mohamedeldesouki', tag: 'منهج متكامل', desc: 'سلسلة شاملة تغطي Java SE و OOP والواجهات الرسومية وقواعد البيانات.', keywords: 'محمد الدسوقي java' },
      { type: 'ar_chan', name: 'Abdullah Eid (عبدالله عيد)', domain: 'youtube.com/@AbdullahEid', url: 'https://www.youtube.com/@AbdullahEid', tag: 'تأسيس Java', desc: 'من أوائل وأوضح الشروحات العربية لفهم مفاهيم Java و OOP من الجذور.', keywords: 'عبدالله عيد java' },
      { type: 'en_chan', name: 'Amigoscode', domain: 'youtube.com/@Amigoscode', url: 'https://www.youtube.com/@Amigoscode', tag: 'Java & Spring', desc: 'أفضل قناة لتعلم Java الحديثة والـ Streams والآنتقال لتطوير الباك إند بـ Spring Boot.', keywords: 'amigoscode java spring boot' },
      { type: 'en_chan', name: 'Telusko', domain: 'youtube.com/@Telusko', url: 'https://www.youtube.com/@Telusko', tag: 'شروحات شاملة', desc: 'تغطية كاملة لأساسيات Java و JVM والـ Multithreading بأسلوب بسيط وعملي.', keywords: 'telusko java jvm' },
      { type: 'en_chan', name: 'Bro Code (Java)', domain: 'youtube.com/@BroCodez', url: 'https://www.youtube.com/@BroCodez', tag: 'سريع وعملي', desc: 'كورس Java مكثف يشرح كل أساسيات اللغة وتطبيقاتها في وقت قياسي.', keywords: 'bro code java' },
      { type: 'site', name: 'Dev.java (Oracle)', domain: 'dev.java/learn', url: 'https://dev.java/learn/', tag: 'الموقع الرسمي', desc: 'المنصة التعليمية الرسمية من Oracle لتعلم لغة Java الحديثة خطوة بخطوة.', keywords: 'dev.java oracle official' },
      { type: 'site', name: 'Baeldung', domain: 'baeldung.com', url: 'https://www.baeldung.com/', tag: 'مقالات احترافية', desc: 'المرجع الأول لمطوري Java في شرح المكتبات والـ Streams والأداء.', keywords: 'baeldung java guides' },
      { type: 'site', name: 'W3Schools Java', domain: 'w3schools.com/java', url: 'https://www.w3schools.com/java/', tag: 'دروس سريعة', desc: 'أمثلة مبسطة لتعلم قواعد Java والـ Classes والمصفوفات بسرعة.', keywords: 'w3schools java' }
    ]
  },
  {
    id: 'csharp',
    tab: 'C#',
    title: 'سي شارب (C# / .NET)',
    tag: 'C# / .NET',
    tagClass: '',
    items: [
      { type: 'editor', name: '.NET Fiddle', domain: 'dotnetfiddle.net', url: 'https://dotnetfiddle.net/', tag: 'الأشهر للـ .NET', desc: 'أقوى محرر أونلاين للغة C#، يدعم إضافة حزم NuGet واختيار إصدار .NET مباشرة بدون تسجيل.', keywords: 'csharp c# dotnet nuget' },
      { type: 'editor', name: 'Programiz C#', domain: 'programiz.com', url: 'https://www.programiz.com/csharp-programming/online-compiler/', tag: 'بسيط وسريع', desc: 'واجهة خفيفة لتجربة أساسيات C# والـ LINQ وأوامر <code>Console.ReadLine()</code> فورًاً.', keywords: 'csharp c# console linq' },
      { type: 'editor', name: 'OneCompiler C#', domain: 'onecompiler.com/csharp', url: 'https://onecompiler.com/csharp', tag: 'تنفيذ فوري', desc: 'مترجم Mono / .NET سريع لتجربة الكلاسات والبرمجة الكائنية في ثوانٍ.', keywords: 'csharp c# oop' },
      { type: 'ar_chan', name: 'Hassouna Academy (C#)', domain: 'youtube.com/@HassounaAcademy', url: 'https://www.youtube.com/@HassounaAcademy', tag: 'موسوعة C#', desc: 'أضخم سلسلة عربية لتعلم لغة C# من الصفر حتى بناء تطبيقات سطح المكتب وقواعد البيانات.', keywords: 'حسونة أكاديمي c# سي شارب' },
      { type: 'ar_chan', name: 'Mohamed El Desouki (C#)', domain: 'youtube.com/@mohamedeldesouki', url: 'https://www.youtube.com/@mohamedeldesouki', tag: 'أساسيات C#', desc: 'شرح منظم لأساسيات لغة C# والبرمجة الكائنية بأسلوب واضح ومناسب للمبتدئين.', keywords: 'محمد الدسوقي c#' },
      { type: 'ar_chan', name: 'Programming Advices (C#)', domain: 'youtube.com/@ProgrammingAdvices', url: 'https://www.youtube.com/@ProgrammingAdvices', tag: 'تطوير .NET', desc: 'تطبيقات عملية على C# و .NET والربط مع قواعد البيانات SQL Server.', keywords: 'أبو هدهود c# .net' },
      { type: 'en_chan', name: 'IAmTimCorey', domain: 'youtube.com/@IAmTimCorey', url: 'https://www.youtube.com/@IAmTimCorey', tag: 'خبير C#/.NET', desc: 'أقوى قناة أجنبية لتعلم C# و .NET بمستوى احترافي وأفضل ممارسات سوق العمل.', keywords: 'tim corey c# dotnet' },
      { type: 'en_chan', name: 'Nick Chapsas', domain: 'youtube.com/@NickChapsas', url: 'https://www.youtube.com/@NickChapsas', tag: 'C# الحديث', desc: 'متابعة أحدث ميزات C# وتحسين الأداء وتقنيات .NET المتقدمة.', keywords: 'nick chapsas c# performance' },
      { type: 'en_chan', name: 'Programming with Mosh (C#)', domain: 'youtube.com/@programmingwithmosh', url: 'https://www.youtube.com/@programmingwithmosh', tag: 'منهج مرتب', desc: 'سلسلة منظمة تغطي أساسيات C# والـ OOP والمواضيع المتقدمة بوضوح.', keywords: 'mosh c# tutorial' },
      { type: 'site', name: 'Microsoft Learn C#', domain: 'learn.microsoft.com', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/', tag: 'التوثيق الرسمي', desc: 'المنصة الرسمية من مايكروسوفت لتعلم C# و .NET مع مسارات تفاعلية مجانية.', keywords: 'microsoft learn csharp docs' },
      { type: 'site', name: 'C# Station / TutorialsTeacher', domain: 'tutorialsteacher.com/csharp', url: 'https://www.tutorialsteacher.com/csharp', tag: 'شروحات مبسطة', desc: 'دروس مقسمة بوضوح تغطي C# و LINQ و Async/Await بأمثلة عملية.', keywords: 'tutorialsteacher csharp linq' },
      { type: 'site', name: 'W3Schools C#', domain: 'w3schools.com/cs', url: 'https://www.w3schools.com/cs/', tag: 'مرجع سريع', desc: 'دروس قصيرة وأمثلة قابلة للتشغيل لتعلم قواعد لغة C# بسرعة.', keywords: 'w3schools csharp' }
    ]
  },
  {
    id: 'typescript',
    tab: 'TypeScript',
    title: 'تايب سكربت (TypeScript)',
    tag: 'TS / TYPES',
    tagClass: '',
    items: [
      { type: 'editor', name: 'TS Playground', domain: 'typescriptlang.org/play', url: 'https://www.typescriptlang.org/play', tag: 'الموقع الرسمي', desc: 'المحرر الرسمي من مايكروسوفت؛ يعرض الكود المترجم إلى JavaScript لحظياً مع فحص الأنواع (Types).', keywords: 'typescript official playground types' },
      { type: 'editor', name: 'Programiz TypeScript', domain: 'programiz.com', url: 'https://www.programiz.com/typescript/online-compiler/', tag: 'تشغيل مباشر', desc: 'يكتب ويشغّل كود TypeScript في خطوة واحدة مع عرض المخرجات مباشرة في الـ Console.', keywords: 'typescript compiler run' },
      { type: 'editor', name: 'OneCompiler TS', domain: 'onecompiler.com/typescript', url: 'https://onecompiler.com/typescript', tag: 'سريع وخفيف', desc: 'بيئة سريعة لتجربة الـ Interfaces والـ Generics بدون إعداد ملفات tsconfig.', keywords: 'typescript interfaces generics' },
      { type: 'ar_chan', name: 'Elzero Web School (TypeScript)', domain: 'youtube.com/@ElzeroWebSchool', url: 'https://www.youtube.com/@ElzeroWebSchool', tag: 'كورس كامل', desc: 'كورس عربي شامل يشرح TypeScript من البداية حتى الـ Generics وإعدادات المترجم.', keywords: 'الزيرو typescript تايب سكربت' },
      { type: 'ar_chan', name: 'أكاديمية ترميز (TS)', domain: 'youtube.com/@Tarmeez', url: 'https://www.youtube.com/@Tarmeez', tag: 'تطبيق عملي', desc: 'شرح فوائد TypeScript وكيفية دمجها في مشاريع الويب الحديثة.', keywords: 'ترميز typescript' },
      { type: 'ar_chan', name: 'غريب الشيخ (Gharieb)', domain: 'youtube.com/@GhariebElshaikh', url: 'https://www.youtube.com/@GhariebElshaikh', tag: 'مسار Frontend', desc: 'دروس وتوجيهات عملية لاستخدام TypeScript في بناء تطبيقات الويب الاحترافية.', keywords: 'غريب الشيخ typescript' },
      { type: 'en_chan', name: 'Matt Pocock (Total TS)', domain: 'youtube.com/@mattpocockuk', url: 'https://www.youtube.com/@mattpocockuk', tag: 'أقوى خبير TS', desc: 'أفضل قناة عالمياً لاحتراف أسرار TypeScript والـ Generics والـ Utility Types.', keywords: 'matt pocock total typescript' },
      { type: 'en_chan', name: 'Traversy Media (TS)', domain: 'youtube.com/@TraversyMedia', url: 'https://www.youtube.com/@TraversyMedia', tag: 'Crash Course', desc: 'شرح مكثف وعملي لأساسيات TypeScript وكيفية استخدامها في المشاريع الحقيقية.', keywords: 'traversy media typescript' },
      { type: 'en_chan', name: 'Fireship', domain: 'youtube.com/@Fireship', url: 'https://www.youtube.com/@Fireship', tag: 'ملخصات سريعة', desc: 'شروحات سريعة ومكثفة لمفاهيم TypeScript الحديثة في دقائق معدودة.', keywords: 'fireship typescript' },
      { type: 'site', name: 'TypeScript Handbook', domain: 'typescriptlang.org/docs', url: 'https://www.typescriptlang.org/docs/', tag: 'التوثيق الرسمي', desc: 'الكتيّب الرسمي من مايكروسوفت لفهم نظام الأنواع في TypeScript بالكامل.', keywords: 'typescript handbook official docs' },
      { type: 'site', name: 'Total TypeScript Tutorials', domain: 'totaltypescript.com/tutorials', url: 'https://www.totaltypescript.com/tutorials', tag: 'تدريبات مجانية', desc: 'تمارين تفاعلية مجانية لحل مشاكل الأنواع الواقعية في TypeScript.', keywords: 'total typescript tutorials' },
      { type: 'site', name: 'Type Challenges', domain: 'github.com/type-challenges', url: 'https://github.com/type-challenges/type-challenges', tag: 'تحديات برمجية', desc: 'مجموعة تحديات متدرجة لاختبار وتقوية مستواك في كتابة الأنواع المتقدمة.', keywords: 'type challenges github' }
    ]
  },
  {
    id: 'sql',
    tab: 'SQL',
    title: 'قواعد البيانات (SQL)',
    tag: 'SQL / DB',
    tagClass: 'b-g',
    items: [
      { type: 'editor', name: 'Programiz SQL Editor', domain: 'programiz.com/sql', url: 'https://www.programiz.com/sql/online-compiler/', tag: 'جداول جاهزة', desc: 'يفتح بجداول جاهزة (Customers, Orders) لتجربة استعلامات <code>SELECT</code> و <code>JOIN</code> فورًاً.', keywords: 'sql select join database tables' },
      { type: 'editor', name: 'SQLite Online', domain: 'sqliteonline.com', url: 'https://sqliteonline.com/', tag: 'SQLite / Postgres', desc: 'بيئة قواعد بيانات متكاملة في المتصفح تدعم SQLite و PostgreSQL و MariaDB بدون تثبيت.', keywords: 'sqlite postgresql mariadb sql' },
      { type: 'editor', name: 'OneCompiler MySQL', domain: 'onecompiler.com/mysql', url: 'https://onecompiler.com/mysql', tag: 'MySQL', desc: 'ممتاز لإنشاء الجداول وتجربة أوامر MySQL و Triggers والاستعلامات المعقدة.', keywords: 'mysql queries database' },
      { type: 'ar_chan', name: 'Mohamed El Desouki (Database)', domain: 'youtube.com/@mohamedeldesouki', url: 'https://www.youtube.com/@mohamedeldesouki', tag: 'الأشهر في SQL', desc: 'أقوى سلسلة عربية لتعلم تصميم قواعد البيانات ولغة SQL و ERD من الصفر.', keywords: 'محمد الدسوقي sql database erd' },
      { type: 'ar_chan', name: 'Elzero Web School (MySQL)', domain: 'youtube.com/@ElzeroWebSchool', url: 'https://www.youtube.com/@ElzeroWebSchool', tag: 'كورس MySQL', desc: 'شرح عملي لأوامر MySQL والاستعلامات والربط بين الجداول.', keywords: 'الزيرو mysql sql' },
      { type: 'ar_chan', name: 'Hassouna Academy (SQL)', domain: 'youtube.com/@HassounaAcademy', url: 'https://www.youtube.com/@HassounaAcademy', tag: 'SQL Server', desc: 'شروحات تفصيلية للتعامل مع SQL Server وكتابة الاستعلامات والإجراءات المخزنة.', keywords: 'حسونة أكاديمي sql server' },
      { type: 'en_chan', name: 'Alex The Analyst', domain: 'youtube.com/@AlexTheAnalyst', url: 'https://www.youtube.com/@AlexTheAnalyst', tag: 'تحليل البيانات', desc: 'شروحات ممتازة لاستخدام SQL في تحليل البيانات من الأساسيات حتى الاستعلامات المتقدمة.', keywords: 'alex the analyst sql data' },
      { type: 'en_chan', name: 'Programming with Mosh (SQL)', domain: 'youtube.com/@programmingwithmosh', url: 'https://www.youtube.com/@programmingwithmosh', tag: 'MySQL شامل', desc: 'كورس MySQL منظم يغطي Joins و Views و Stored Procedures بأمثلة واقعية.', keywords: 'mosh sql mysql' },
      { type: 'en_chan', name: 'freeCodeCamp (SQL)', domain: 'youtube.com/@freecodecamp', url: 'https://www.youtube.com/@freecodecamp', tag: 'كورس متكامل', desc: 'دورات شاملة في تصميم قواعد البيانات العلائقية ولغة SQL.', keywords: 'freecodecamp sql database' },
      { type: 'site', name: 'SQLBolt', domain: 'sqlbolt.com', url: 'https://sqlbolt.com/', tag: 'تدريب تفاعلي', desc: 'أفضل موقع تفاعلي لتعلم كتابة استعلامات SQL عبر تمارين فورية داخل المتصفح.', keywords: 'sqlbolt interactive lessons' },
      { type: 'site', name: 'SQLZoo', domain: 'sqlzoo.net', url: 'https://sqlzoo.net/', tag: 'تمارين عملية', desc: 'اختبارات وتحديات متدرجة لإتقان أوامر SELECT و JOIN و GROUP BY.', keywords: 'sqlzoo practice' },
      { type: 'site', name: 'Mode SQL Tutorial', domain: 'mode.com/sql-tutorial', url: 'https://mode.com/sql-tutorial/', tag: 'مستوى متقدم', desc: 'دروس قوية في استخدام SQL لتحليل البيانات و Window Functions.', keywords: 'mode sql tutorial window functions' }
    ]
  },
  {
    id: 'php',
    tab: 'PHP',
    title: 'بي إتش بي (PHP 8)',
    tag: 'PHP / BACKEND',
    tagClass: '',
    items: [
      { type: 'editor', name: 'Programiz PHP', domain: 'programiz.com', url: 'https://www.programiz.com/php/online-compiler/', tag: 'PHP 8', desc: 'مفسّر PHP مباشر لتجربة المصفوفات والدوال ومعالجة النصوص بدون الحاجة لتشغيل XAMPP.', keywords: 'php 8 backend arrays' },
      { type: 'editor', name: 'OnlineGDB PHP', domain: 'onlinegdb.com', url: 'https://www.onlinegdb.com/online_php_compiler', tag: 'Debugger', desc: 'يدعم تتبع تنفيذ سكربتات PHP خطوة بخطوة وفحص المتغيرات أثناء التشغيل.', keywords: 'php debugger gdb' },
      { type: 'editor', name: 'OneCompiler PHP', domain: 'onecompiler.com/php', url: 'https://onecompiler.com/php', tag: 'تنفيذ سريع', desc: 'بيئة سريعة لاختبار أكواد PHP الحديثة وعرض النتيجة النصية أو HTML فورًاً.', keywords: 'php compiler fast' },
      { type: 'ar_chan', name: 'Elzero Web School (PHP)', domain: 'youtube.com/@ElzeroWebSchool', url: 'https://www.youtube.com/@ElzeroWebSchool', tag: 'الأقوى في PHP', desc: 'أشمل كورس عربي لتعلم PHP 8 من الصفر حتى بناء تطبيقات كاملة متصلة بـ MySQL.', keywords: 'الزيرو php 8 elzero' },
      { type: 'ar_chan', name: 'Abdullah Eid (PHP)', domain: 'youtube.com/@AbdullahEid', url: 'https://www.youtube.com/@AbdullahEid', tag: 'أساسيات PHP', desc: 'شرح تأسيسي واضح لقواعد PHP والتعامل مع النماذج والجلسات.', keywords: 'عبدالله عيد php' },
      { type: 'ar_chan', name: 'Hassouna Academy (PHP)', domain: 'youtube.com/@HassounaAcademy', url: 'https://www.youtube.com/@HassounaAcademy', tag: 'تطبيقات ويب', desc: 'دروس عملية لبناء صفحات ديناميكية والربط مع قواعد البيانات بلغة PHP.', keywords: 'حسونة أكاديمي php' },
      { type: 'en_chan', name: 'Program With Gio', domain: 'youtube.com/@ProgramWithGio', url: 'https://www.youtube.com/@ProgramWithGio', tag: 'PHP 8 الاحترافي', desc: 'أفضل سلسلة أجنبية لتعلم PHP 8 الحديثة و OOP وأفضل ممارسات الأمان والأداء.', keywords: 'program with gio php 8' },
      { type: 'en_chan', name: 'Traversy Media (PHP)', domain: 'youtube.com/@TraversyMedia', url: 'https://www.youtube.com/@TraversyMedia', tag: 'مشاريع عملية', desc: 'شروحات واضحة لبناء تطبيقات CRUD و APIs باستخدام PHP و MySQL.', keywords: 'traversy media php' },
      { type: 'en_chan', name: 'Laracasts (YouTube)', domain: 'youtube.com/@LaracastsOfficial', url: 'https://www.youtube.com/@LaracastsOfficial', tag: 'PHP & Laravel', desc: 'دروس احترافية في كتابة كود PHP نظيف والآنتقال لإطار العمل Laravel.', keywords: 'laracasts php laravel' },
      { type: 'site', name: 'PHP Manual (Official)', domain: 'php.net/manual/en', url: 'https://www.php.net/manual/en/', tag: 'التوثيق الرسمي', desc: 'الدليل الرسمي للغة PHP بكل دوالها وأمثلة استخدامها.', keywords: 'php.net manual official' },
      { type: 'site', name: 'PHP The Right Way', domain: 'phptherightway.com', url: 'https://phptherightway.com/', tag: 'أفضل الممارسات', desc: 'دليل مرجعي يجمع أحدث معايير كتابة كود PHP آمن واحترافي.', keywords: 'php the right way best practices' },
      { type: 'site', name: 'W3Schools PHP', domain: 'w3schools.com/php', url: 'https://www.w3schools.com/php/', tag: 'مرجع سريع', desc: 'شروحات سريعة لأساسيات PHP والتعامل مع النماذج والملفات.', keywords: 'w3schools php' }
    ]
  },
  {
    id: 'go',
    tab: 'Go (Golang)',
    title: 'لغة جو (Go / Golang)',
    tag: 'GOLANG',
    tagClass: 'b-g',
    items: [
      { type: 'editor', name: 'The Go Playground', domain: 'go.dev/play', url: 'https://go.dev/play/', tag: 'الموقع الرسمي', desc: 'البيئة الرسمية من فريق Go؛ تدعم تنسيق الكود تلقائياً (gofmt) وتشغيل الـ Goroutines.', keywords: 'go golang official goroutines' },
      { type: 'editor', name: 'Programiz Go', domain: 'programiz.com', url: 'https://www.programiz.com/golang/online-compiler/', tag: 'واجهة نظيفة', desc: 'محرر Go بسيط وسريع لتجربة أساسيات اللغة والـ Slices والـ Structs بدون إعداد.', keywords: 'go golang structs slices' },
      { type: 'editor', name: 'OneCompiler Go', domain: 'onecompiler.com/go', url: 'https://onecompiler.com/go', tag: 'تنفيذ فوري', desc: 'مترجم Golang سريع يدعم الإدخال القياسي وتعدد الملفات في نفس الجلسة.', keywords: 'go golang compiler' },
      { type: 'ar_chan', name: 'Metwally Labs (محمد متولي)', domain: 'youtube.com/@MetwallyLabs', url: 'https://www.youtube.com/@MetwallyLabs', tag: 'أنظمة و Backend', desc: 'محتوى عربي متميز في هندسة البرمجيات والأنظمة الموزعة ولغة Go.', keywords: 'محمد متولي metwally labs go golang' },
      { type: 'ar_chan', name: 'TheNewBaghdad (Go)', domain: 'youtube.com/@TheNewBaghdad', url: 'https://www.youtube.com/@TheNewBaghdad', tag: 'شرح عربي', desc: 'شروحات مبسطة لأساسيات البرمجة ولغة Go وبناء الخدمات السريعة.', keywords: 'حسين الربيعي thenewbaghdad go' },
      { type: 'ar_chan', name: 'Yehia Tech (يحيى تك)', domain: 'youtube.com/@YehiaTech', url: 'https://www.youtube.com/@YehiaTech', tag: 'تطوير الباك إند', desc: 'مقارنات وشروحات عملية حول مسارات الباك إند وتقنيات مثل Go.', keywords: 'يحيى تك yehia tech go' },
      { type: 'en_chan', name: 'TechWorld with Nana (Go)', domain: 'youtube.com/@TechWorldwithNana', url: 'https://www.youtube.com/@TechWorldwithNana', tag: 'كورس شامل', desc: 'شرح واضح ومنظم لأساسيات لغة Go وبناء تطبيقات سريعة من الصفر.', keywords: 'techworld with nana golang' },
      { type: 'en_chan', name: 'Dreams of Code', domain: 'youtube.com/@DreamsofCode', url: 'https://www.youtube.com/@DreamsofCode', tag: 'مشاريع حديثة', desc: 'بناء أدوات CLI وخدمات ويب عالية الأداء باستخدام لغة Go.', keywords: 'dreams of code golang' },
      { type: 'en_chan', name: 'freeCodeCamp (Golang)', domain: 'youtube.com/@freecodecamp', url: 'https://www.youtube.com/@freecodecamp', tag: 'دورة كاملة', desc: 'كورسات متكاملة في لغة Go والـ Concurrency وبناء APIs.', keywords: 'freecodecamp golang' },
      { type: 'site', name: 'A Tour of Go', domain: 'go.dev/tour', url: 'https://go.dev/tour/', tag: 'التدريب الرسمي', desc: 'الجولة التفاعلية الرسمية من جوجل لتعلم كل أساسيات لغة Go خطوة بخطوة.', keywords: 'tour of go official' },
      { type: 'site', name: 'Go by Example', domain: 'gobyexample.com', url: 'https://gobyexample.com/', tag: 'أمثلة عملية', desc: 'موسوعة مركزة تشرح كل ميزة في لغة Go عبر كود عملي مشروح سطراً بسطر.', keywords: 'go by example' },
      { type: 'site', name: 'Effective Go', domain: 'go.dev/doc/effective_go', url: 'https://go.dev/doc/effective_go', tag: 'دليل الاحتراف', desc: 'الدليل الرسمي لكتابة كود Go نظيف وسريع وفق فلسفة اللغة.', keywords: 'effective go docs' }
    ]
  },
  {
    id: 'rust',
    tab: 'Rust',
    title: 'راست (Rust)',
    tag: 'RUST / CARGO',
    tagClass: 'b-r',
    items: [
      { type: 'editor', name: 'Rust Playground', domain: 'play.rust-lang.org', url: 'https://play.rust-lang.org/', tag: 'الموقع الرسمي', desc: 'المحرر الرسمي للغة Rust؛ يدعم أشهر 100 مكتبة (Crates) وأدوات Clippy و Rustfmt.', keywords: 'rust official crates cargo clippy' },
      { type: 'editor', name: 'Programiz Rust', domain: 'programiz.com', url: 'https://www.programiz.com/rust/online-compiler/', tag: 'سريع ومباشر', desc: 'ممتاز لتجربة قواعد الملكية (Ownership & Borrowing) في Rust بسرعة ووضوح.', keywords: 'rust ownership borrowing' },
      { type: 'editor', name: 'OneCompiler Rust', domain: 'onecompiler.com/rust', url: 'https://onecompiler.com/rust', tag: 'rustc حديث', desc: 'مترجم Rust سريع لتجربة الخوارزميات وهياكل البيانات بدون تثبيت Toolchain.', keywords: 'rust compiler fast' },
      { type: 'ar_chan', name: 'Metwally Labs (Rust)', domain: 'youtube.com/@MetwallyLabs', url: 'https://www.youtube.com/@MetwallyLabs', tag: 'هندسة الأنظمة', desc: 'مناقشات وشروحات عميقة حول برمجة الأنظمة والأداء العالي ولغة Rust.', keywords: 'محمد متولي rust systems' },
      { type: 'ar_chan', name: 'OctuCode (مفاهيم الأنظمة)', domain: 'youtube.com/@OctuCode', url: 'https://www.youtube.com/@OctuCode', tag: 'تأسيس برمجي', desc: 'شروحات تساعدك على فهم إدارة الذاكرة والمفاهيم الأساسية قبل التعمق في Rust.', keywords: 'octucode memory rust' },
      { type: 'ar_chan', name: 'Programming Advices (Memory)', domain: 'youtube.com/@ProgrammingAdvices', url: 'https://www.youtube.com/@ProgrammingAdvices', tag: 'فهم الذاكرة', desc: 'تأسيس قوي في كيفية عمل الذاكرة والمؤشرات، وهو الأساس الأهم لإتقان Rust.', keywords: 'أبو هدهود memory pointers' },
      { type: 'en_chan', name: "Let's Get Rusty", domain: 'youtube.com/@letsgetrusty', url: 'https://www.youtube.com/@letsgetrusty', tag: 'الأشهر في Rust', desc: 'أفضل قناة متخصصة في شرح كتاب Rust الرسمي ومفاهيم Ownership و Lifetimes.', keywords: 'lets get rusty rust book' },
      { type: 'en_chan', name: 'No Boilerplate', domain: 'youtube.com/@NoBoilerplate', url: 'https://www.youtube.com/@NoBoilerplate', tag: 'سريع وملهم', desc: 'فيديوهات مركزة وسريعة الإيقاع تشرح قوة Rust ولماذا يعتمد عليها كبار المهندسين.', keywords: 'no boilerplate rust' },
      { type: 'en_chan', name: 'freeCodeCamp (Rust)', domain: 'youtube.com/@freecodecamp', url: 'https://www.youtube.com/@freecodecamp', tag: 'كورس كامل', desc: 'دورة شاملة تغطي لغة Rust من الصفر حتى بناء مشاريع حقيقية.', keywords: 'freecodecamp rust course' },
      { type: 'site', name: 'The Rust Programming Book', domain: 'doc.rust-lang.org/book', url: 'https://doc.rust-lang.org/book/', tag: 'الكتاب الرسمي', desc: 'المرجع الرسمي الأهم لتعلم لغة Rust من البداية حتى المواضيع المتقدمة.', keywords: 'rust book official' },
      { type: 'site', name: 'Rust By Example', domain: 'doc.rust-lang.org/rust-by-example', url: 'https://doc.rust-lang.org/rust-by-example/', tag: 'أمثلة قابلة للتشغيل', desc: 'مجموعة أمثلة تفاعلية تشرح كل مفاهيم Rust مع إمكانية تشغيل الكود في الصفحة.', keywords: 'rust by example' },
      { type: 'site', name: 'Rustlings', domain: 'rustlings.cool', url: 'https://rustlings.cool/', tag: 'تمارين إصلاح الكود', desc: 'تمارين صغيرة ممتعة تعلّمك قراءة وإصلاح أخطاء مترجم Rust عملياً.', keywords: 'rustlings exercises' }
    ]
  },
  {
    id: 'kotlin',
    tab: 'Kotlin',
    title: 'كوتلن (Kotlin)',
    tag: 'KOTLIN / JVM',
    tagClass: 'b-o',
    items: [
      { type: 'editor', name: 'Kotlin Playground', domain: 'play.kotlinlang.org', url: 'https://play.kotlinlang.org/', tag: 'JetBrains الرسمي', desc: 'المترجم الرسمي من JetBrains؛ يدعم اختيار إصدار Kotlin وتشغيل الكود على JVM أو JS.', keywords: 'kotlin jetbrains android official' },
      { type: 'editor', name: 'Programiz Kotlin', domain: 'programiz.com', url: 'https://www.programiz.com/kotlin-programming/online-compiler/', tag: 'واجهة نظيفة', desc: 'محرر خفيف لتجربة دوال Kotlin والـ Null Safety والـ Data Classes بسرعة.', keywords: 'kotlin null safety data class' },
      { type: 'editor', name: 'OneCompiler Kotlin', domain: 'onecompiler.com/kotlin', url: 'https://onecompiler.com/kotlin', tag: 'تنفيذ فوري', desc: 'بيئة سريعة لتجربة أكواد Kotlin وحل المسائل البرمجية بدون Android Studio.', keywords: 'kotlin compiler fast' },
      { type: 'ar_chan', name: 'TheNewBaghdad (Kotlin)', domain: 'youtube.com/@TheNewBaghdad', url: 'https://www.youtube.com/@TheNewBaghdad', tag: 'أندرويد وكوتلن', desc: 'من أوائل وأشمل الكورسات العربية لتعلم لغة Kotlin وتطوير تطبيقات الأندرويد.', keywords: 'حسين الربيعي kotlin android' },
      { type: 'ar_chan', name: 'Hassouna Academy (Kotlin)', domain: 'youtube.com/@HassounaAcademy', url: 'https://www.youtube.com/@HassounaAcademy', tag: 'أساسيات Kotlin', desc: 'شرح منظم لقواعد لغة Kotlin والبرمجة الكائنية خطوة بخطوة.', keywords: 'حسونة أكاديمي kotlin' },
      { type: 'ar_chan', name: 'Ahmed Azzam (Android)', domain: 'youtube.com/@AhmedAzzamCS', url: 'https://www.youtube.com/@AhmedAzzamCS', tag: 'تطبيقات عملية', desc: 'شروحات حديثة في لغة Kotlin وتطوير تطبيقات الأندرويد بـ Jetpack Compose.', keywords: 'أحمد عزام kotlin compose' },
      { type: 'en_chan', name: 'Philipp Lackner', domain: 'youtube.com/@PhilippLackner', url: 'https://www.youtube.com/@PhilippLackner', tag: 'أقوى قناة أندرويد', desc: 'أفضل قناة لتعلم Kotlin الحديثة و Coroutines وتطوير تطبيقات أندرويد احترافية.', keywords: 'philipp lackner kotlin android' },
      { type: 'en_chan', name: 'Stevdza-San', domain: 'youtube.com/@StevdzaSan', url: 'https://www.youtube.com/@StevdzaSan', tag: 'Jetpack Compose', desc: 'شروحات بصرية واضحة لتطوير واجهات الأندرويد الحديثة بلغة Kotlin.', keywords: 'stevdza-san kotlin compose' },
      { type: 'en_chan', name: 'Kotlin by JetBrains', domain: 'youtube.com/@Kotlin', url: 'https://www.youtube.com/@Kotlin', tag: 'القناة الرسمية', desc: 'القناة الرسمية للغة Kotlin من JetBrains لمتابعة التحديثات والدروس المتقدمة.', keywords: 'kotlin jetbrains official channel' },
      { type: 'site', name: 'Kotlin Official Docs', domain: 'kotlinlang.org/docs', url: 'https://kotlinlang.org/docs/home.html', tag: 'التوثيق الرسمي', desc: 'المرجع الرسمي من JetBrains لكل ميزات Kotlin و Coroutines و Multiplatform.', keywords: 'kotlinlang docs official' },
      { type: 'site', name: 'Android Developers Courses', domain: 'developer.android.com/courses', url: 'https://developer.android.com/courses', tag: 'مسار جوجل الرسمي', desc: 'دورات مجانية رسمية من جوجل لتعلم Kotlin وبناء تطبيقات أندرويد من الصفر.', keywords: 'android developers kotlin courses' },
      { type: 'site', name: 'Kotlin Koans', domain: 'play.kotlinlang.org/koans', url: 'https://play.kotlinlang.org/koans', tag: 'تمارين تفاعلية', desc: 'سلسلة تحديات تفاعلية قصيرة لإتقان صياغة لغة Kotlin بسرعة.', keywords: 'kotlin koans interactive' }
    ]
  },
  {
    id: 'dart',
    tab: 'Dart',
    title: 'دارت (Dart)',
    tag: 'DART / FLUTTER',
    tagClass: '',
    items: [
      { type: 'editor', name: 'DartPad', domain: 'dartpad.dev', url: 'https://dartpad.dev/', tag: 'Google الرسمي', desc: 'المحرر الرسمي من جوجل لتجربة لغة Dart وواجهات Flutter مباشرة في المتصفح بدون تسجيل.', keywords: 'dart flutter google dartpad' },
      { type: 'editor', name: 'OneCompiler Dart', domain: 'onecompiler.com/dart', url: 'https://onecompiler.com/dart', tag: 'Dart SDK', desc: 'مترجم Dart سريع لتجربة الـ Futures والـ Streams ومنطق التطبيقات في ثوانٍ.', keywords: 'dart sdk async future' },
      { type: 'editor', name: 'Paiza.IO Dart', domain: 'paiza.io', url: 'https://paiza.io/en/projects/new?language=dart', tag: 'ملفات متعددة', desc: 'محرر سحابي يفتح مشروع Dart جاهز للتشغيل فورًاً مع دعم المدخلات وتعدد الملفات.', keywords: 'dart paiza online editor' },
      { type: 'ar_chan', name: 'Wael abo hamza (وائل أبو حمزة)', domain: 'youtube.com/@WaelaboHamza', url: 'https://www.youtube.com/@WaelaboHamza', tag: 'الأشهر في Flutter', desc: 'شروحات تفصيلية وعملية لتعلم Dart و Flutter وبناء تطبيقات كاملة متصلة بالباك إند.', keywords: 'وائل أبو حمزة dart flutter' },
      { type: 'ar_chan', name: 'Hassouna Academy (Dart)', domain: 'youtube.com/@HassounaAcademy', url: 'https://www.youtube.com/@HassounaAcademy', tag: 'تأسيس Dart', desc: 'كورس عربي يغطي أساسيات لغة Dart والبرمجة الكائنية قبل الدخول في Flutter.', keywords: 'حسونة أكاديمي dart' },
      { type: 'ar_chan', name: 'TheNewBaghdad (Dart/Flutter)', domain: 'youtube.com/@TheNewBaghdad', url: 'https://www.youtube.com/@TheNewBaghdad', tag: 'مسار الموبايل', desc: 'سلسلة مبسطة لتعلم لغة Dart وبناء تطبيقات الموبايل متعددة المنصات.', keywords: 'حسين الربيعي dart flutter' },
      { type: 'en_chan', name: 'Flutter Official Channel', domain: 'youtube.com/@flutterdev', url: 'https://www.youtube.com/@flutterdev', tag: 'القناة الرسمية', desc: 'القناة الرسمية من فريق Dart & Flutter لشرح الأدوات والـ Widgets بأسلوب بصري رائع.', keywords: 'flutter official dart channel' },
      { type: 'en_chan', name: 'Rivaan Ranawat', domain: 'youtube.com/@RivaanRanawat', url: 'https://www.youtube.com/@RivaanRanawat', tag: 'مشاريع كاملة', desc: 'بناء تطبيقات متكاملة باستخدام Dart و Flutter مع إدارة الحالة والـ APIs.', keywords: 'rivaan ranawat dart flutter' },
      { type: 'en_chan', name: 'Reso Coder', domain: 'youtube.com/@ResoCoder', url: 'https://www.youtube.com/@ResoCoder', tag: 'معمارية الكود', desc: 'شروحات متقدمة في هندسة تطبيقات Dart & Flutter وكتابة كود نظيف قابل للتوسع.', keywords: 'reso coder dart clean architecture' },
      { type: 'site', name: 'Dart Official Tutorials', domain: 'dart.dev/tutorials', url: 'https://dart.dev/tutorials', tag: 'التوثيق الرسمي', desc: 'المرجع الرسمي من جوجل لتعلم أساسيات Dart والبرمجة غير المتزامنة (Async).', keywords: 'dart.dev official tutorials' },
      { type: 'site', name: 'Flutter Documentation', domain: 'docs.flutter.dev', url: 'https://docs.flutter.dev/', tag: 'دليل Flutter', desc: 'المستندات الرسمية الشاملة لبناء واجهات الموبايل والويب بلغة Dart.', keywords: 'flutter docs official' },
      { type: 'site', name: 'pub.dev (Dart Packages)', domain: 'pub.dev', url: 'https://pub.dev/', tag: 'مكتبات Dart', desc: 'المستودع الرسمي لجميع حزم ومكتبات Dart و Flutter الجاهزة للاستخدام.', keywords: 'pub.dev packages dart' }
    ]
  }
];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)');
const EASE = 'cubic-bezier(.22,1,.36,1)';
const norm = s => s.toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');
const noun = n => (n >= 3 && n <= 10) ? 'نتائج' : 'نتيجة';

/* Motion helpers */
const fx = {
  in(el, delay = 0) {
    el.classList.remove('pre');
    if (RM.matches) return Promise.resolve();
    return el.animate([{opacity:0, transform:'translateY(16px)'},{opacity:1, transform:'none'}],
      {duration:560, delay, easing:EASE, fill:'backwards'}).finished.catch(() => {});
  },
  out(el) {
    if (RM.matches) return Promise.resolve();
    return el.animate([{opacity:1, transform:'none'},{opacity:0, transform:'translateY(-8px) scale(.98)'}],
      {duration:220, easing:'cubic-bezier(.4,0,1,1)', fill:'forwards'}).finished.catch(() => {});
  }
};
const cancelFx = el => el.getAnimations().forEach(a => a.cancel());

let type = 'all', cat = 'all', token = 0;
const ALL = HUB_DATA.flatMap(s => s.items);

/* Build UI */
function build() {
  const n = t => ALL.filter(i => i.type === t).length;

  $('#stats').innerHTML = [
    [n('editor'), tr('st.editor')],
    [n('ar_chan'), tr('st.ar_chan')],
    [n('en_chan'), tr('st.en_chan')],
    [n('site'), tr('st.site')],
    [HUB_DATA.length, tr('st.langs')]
  ].map(([v,l]) => `<div><dd class="num-tab" data-n="${v}">${v}</dd><dt>${l}</dt></div>`).join('');

  const indEl = $('#ind');
  $('#tabs').innerHTML = '';
  if (indEl) $('#tabs').appendChild(indEl);
  $('#tabs').insertAdjacentHTML('beforeend', TABS.map(([k]) =>
    `<button data-type="${k}" aria-pressed="${k===type}">${tr('tab.'+k)}<span class="cnt">${k==='all'?ALL.length:n(k)}</span></button>`).join(''));

  $('#chips').innerHTML = `<button data-cat="all" aria-pressed="${cat==='all'}">${tr('allLangs')}<span class="cnt">${ALL.length}</span></button>` +
    HUB_DATA.map(s => `<button data-cat="${s.id}" aria-pressed="false">${s.tab}<span class="cnt">${s.items.length}</span></button>`).join('');

  $('#sections').innerHTML = HUB_DATA.map(sec => `
    <section class="sec" data-sec="${sec.id}">
      <div class="sec-head">
        <h2>${sec.title}</h2>
        <span class="badge mono ${sec.tagClass || ''}">${sec.tag}</span>
        <span class="sec-n"><b>${sec.items.length}</b> ${noun(sec.items.length)}</span>
      </div>
      <div class="grid">${sec.items.map(it => {
        const m = TYPES[it.type];
        const text = norm([sec.id, sec.tab, m.label, it.name, it.domain, it.tag, it.keywords, it.desc.replace(/<[^>]+>/g,'')].join(' '));
        return `<article class="card" data-type="${it.type}" data-s="${text}">
          <div class="card-top">
            <span class="ic ${m.icCls}"><svg class="ico" viewBox="0 0 24 24">${ICONS[m.ic]}</svg></span>
            <div><h3>${it.name}</h3><div class="url">${it.domain}</div></div>
          </div>
          <div class="meta"><span class="badge ${m.badgeCls}">${tr('type.' + it.type)}</span><span class="badge b-n">${it.tag}</span></div>
          <p class="desc">${it.desc}</p>
          <div class="acts">
            <a class="btn btn-p" href="${it.url}" target="_blank" rel="noopener noreferrer"><span>${tr('btn.' + it.type)}</span><svg class="ico" viewBox="0 0 24 24">${ICONS.out}</svg></a>
            <button class="btn" data-copy="${it.url}" data-name="${it.name.replace(/"/g,'&quot;')}">${tr('copyBtn')}</button>
          </div>
        </article>`;
      }).join('')}</div>
    </section>`).join('');
}

/* Sliding indicator */
function moveInd(animate) {
  const b = $('#tabs [aria-pressed="true"]'), ind = $('#ind');
  ind.style.width = b.offsetWidth + 'px';
  ind.style.transform = `translateX(${b.offsetLeft}px)`;
  if (animate) ind.classList.add('ready');
}

/* Filtering with out / in / reflow animations */
async function applyFilters() {
  const t = ++token;
  const q = norm($('#q').value.trim());
  const items = [], plan = [];

  $$('.sec').forEach(sec => {
    const wasSec = !sec.hidden;
    const head = $('.sec-head', sec);
    let n = 0;
    const cards = $$('.card', sec).map(el => {
      cancelFx(el);
      const was = wasSec && !el.hidden;
      const will = (cat === 'all' || cat === sec.dataset.sec) && (type === 'all' || el.dataset.type === type) && (!q || el.dataset.s.includes(q));
      if (will) n++;
      return {el, was, will};
    });
    cancelFx(head);
    items.push({el:head, was:wasSec, will:n > 0}, ...cards);
    plan.push({sec, show:n > 0, n});
  });

  const stay = items.filter(i => i.was && i.will);
  const leave = items.filter(i => i.was && !i.will);
  const enter = items.filter(i => !i.was && i.will);
  const empty = $('#empty');
  const willEmpty = !stay.length && !enter.length;
  const before = new Map(stay.map(i => [i.el, i.el.getBoundingClientRect()]));

  const outs = leave.map(i => fx.out(i.el));
  if (!willEmpty && !empty.hidden) outs.push(fx.out(empty));
  await Promise.all(outs);
  if (t !== token) return;

  plan.forEach(p => {
    p.sec.hidden = !p.show;
    $('.sec-n', p.sec).innerHTML = `<b>${p.n}</b> ${noun(p.n)}`;
  });
  items.forEach(i => { if (i.el.classList.contains('card')) i.el.hidden = !i.will; });
  leave.forEach(i => cancelFx(i.el));

  if (willEmpty) { if (empty.hidden) { empty.hidden = false; fx.in(empty); } }
  else { cancelFx(empty); empty.hidden = true; }

  if (!RM.matches) stay.forEach(i => {
    const a = before.get(i.el), b = i.el.getBoundingClientRect();
    const dx = a.left - b.left, dy = a.top - b.top;
    if (dx || dy) i.el.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}], {duration:520, easing:EASE});
  });
  enter.forEach((i, k) => fx.in(i.el, 70 + Math.min(k, 12) * 40));
}

/* Events */
$('#tabs').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  type = b.dataset.type;
  $$('#tabs button').forEach(x => x.setAttribute('aria-pressed', x === b));
  moveInd(true); applyFilters();
});
$('#chips').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  cat = b.dataset.cat;
  $$('#chips button').forEach(x => x.setAttribute('aria-pressed', x === b));
  applyFilters();
});

const qInput = $('#q'), qClear = $('#qClear'), qKbd = $('#qKbd');
let st;
function syncSearchUI() {
  const has = qInput.value.trim().length > 0;
  qClear.hidden = !has;
  qKbd.hidden = has;
}
qInput.addEventListener('input', () => {
  syncSearchUI();
  clearTimeout(st);
  st = setTimeout(applyFilters, 140);
});
qClear.addEventListener('click', () => {
  qInput.value = '';
  syncSearchUI();
  applyFilters();
  qInput.focus();
});

document.addEventListener('keydown', e => {
  if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
    e.preventDefault();
    qInput.focus();
  } else if (e.key === 'Escape' && document.activeElement === qInput) {
    if (qInput.value) {
      qInput.value = '';
      syncSearchUI();
      applyFilters();
    } else {
      qInput.blur();
    }
  }
});

/* Copy + Dashboard Toast + Button Ripple */
let tt;
function toast(msg) {
  const el = $('#toast');
  $('#toastMsg').textContent = msg;
  el.classList.add('show');
  clearTimeout(tt);
  tt = setTimeout(() => el.classList.remove('show'), 2400);
}

document.addEventListener('click', async e => {
  const btn = e.target.closest('.btn');
  if (btn && !RM.matches) {
    const r = btn.getBoundingClientRect();
    const rip = document.createElement('span');
    rip.className = 'rip';
    rip.style.left = (e.clientX - r.left) + 'px';
    rip.style.top = (e.clientY - r.top) + 'px';
    btn.appendChild(rip);
    rip.addEventListener('animationend', () => rip.remove(), {once:true});
  }

  const b = e.target.closest('[data-copy]'); if (!b) return;
  try { await navigator.clipboard.writeText(b.dataset.copy); }
  catch (_) {
    const ta = document.createElement('textarea'); ta.value = b.dataset.copy; ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (__) {} ta.remove();
  }
  toast(tr('copied') + b.dataset.name);
});

/* Theme */
function themeIcon(animate) {
  const ic = $('#theme-ico'), dark = document.documentElement.dataset.theme === 'dark';
  ic.innerHTML = dark ? ICONS.sun : ICONS.moon;
  if (animate && !RM.matches) ic.animate([{opacity:0, transform:'rotate(-70deg) scale(.6)'},{opacity:1, transform:'none'}], {duration:450, easing:EASE});
}
$('#theme').addEventListener('click', () => {
  const r = document.documentElement, next = r.dataset.theme === 'dark' ? 'light' : 'dark';
  r.classList.add('tx'); r.dataset.theme = next;
  try { localStorage.setItem('theme', next); localStorage.setItem('db_theme', next); } catch (_) {}
  themeIcon(true); setTimeout(() => r.classList.remove('tx'), 450);
});

/* Nav & Scroll Progress Bar */
const nav = $('#nav'), sp = $('#sp');
function onScroll() {
  nav.classList.toggle('scrolled', scrollY > 8);
  const maxScroll = document.documentElement.scrollHeight - innerHeight;
  const progress = maxScroll > 0 ? Math.min(scrollY / maxScroll, 1) : 0;
  sp.style.transform = `scaleX(${progress})`;
}
addEventListener('scroll', onScroll, {passive:true});
addEventListener('resize', onScroll, {passive:true});
onScroll();

/* Dashboard Pointer Spotlight & Custom Saffron Cursor */
function initDashboardMotion() {
  if (RM.matches || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const cursor = document.createElement('div');
  cursor.className = 'cur';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.innerHTML = '<svg width="20" height="24" viewBox="0 0 20 24"><path d="M2 2L3 21L17 13.5Z"/></svg>';
  document.body.appendChild(cursor);

  const rootEl = document.documentElement;
  let pointer = null, frame = 0;
  let activeCard = null, activeHero = null, activeNav = null;

  function locate(e) {
    const t = e.target;
    activeCard = t.closest ? t.closest('.card') : null;
    activeHero = t.closest ? t.closest('#cmdHero') : null;
    activeNav = t.closest ? t.closest('#nav') : null;
  }

  function updatePointer() {
    frame = 0;
    if (!pointer || document.hidden) return;
    const x = pointer.clientX, y = pointer.clientY;
    if (activeCard) {
      const r = activeCard.getBoundingClientRect();
      activeCard.style.setProperty('--mx', (x - r.left) + 'px');
      activeCard.style.setProperty('--my', (y - r.top) + 'px');
    }
    if (activeHero) {
      const r = activeHero.getBoundingClientRect();
      activeHero.style.setProperty('--gx', (x - r.left) + 'px');
      activeHero.style.setProperty('--gy', (y - r.top) + 'px');
    }
    if (activeNav) {
      const r = activeNav.getBoundingClientRect();
      activeNav.style.setProperty('--nx', (x - r.left) + 'px');
      activeNav.style.setProperty('--ny', (y - r.top) + 'px');
    }
    cursor.style.transform = `translate3d(${x}px,${y}px,0)`;
    rootEl.classList.add('has-cursor', 'cur-on');
    cursor.classList.toggle('hov', !!(pointer.target.closest && pointer.target.closest('a,button,input,[role=button]')));
  }

  document.addEventListener('pointerover', locate, {passive:true});
  document.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    pointer = e;
    locate(e);
    if (!frame) frame = requestAnimationFrame(updatePointer);
  }, {passive:true});
  document.addEventListener('pointerout', e => {
    if (e.relatedTarget) return;
    pointer = null;
    rootEl.classList.remove('has-cursor', 'cur-on');
  }, {passive:true});
  addEventListener('pointerdown', () => cursor.classList.add('down'), {passive:true});
  addEventListener('pointerup', () => cursor.classList.remove('down'), {passive:true});
  addEventListener('blur', () => { pointer = null; rootEl.classList.remove('has-cursor', 'cur-on'); });
}

/* Count-up */
function countUp() {
  $$('#stats dd').forEach((el, i) => {
    const end = +el.dataset.n;
    if (RM.matches) { el.textContent = end; return; }
    const start = performance.now() + 450 + i * 90, dur = 1100;
    (function tick(now) {
      const p = Math.min(1, Math.max(0, (now - start) / dur));
      el.textContent = Math.round(end * (p === 1 ? 1 : 1 - Math.pow(2, -10 * p)));
      if (p < 1) requestAnimationFrame(tick);
    })(performance.now());
  });
}

/* Scroll reveal for initial render */
function reveal() {
  const io = new IntersectionObserver(es => {
    es.filter(e => e.isIntersecting).forEach((e, k) => {
      io.unobserve(e.target);
      if (e.target.classList.contains('pre')) fx.in(e.target, k * 55);
    });
  }, {rootMargin:'0px 0px -6% 0px', threshold:.04});
  $$('.card, .sec-head').forEach(el => { el.classList.add('pre'); io.observe(el); });
}


  function applyCodeHubI18n() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    const lbl = document.getElementById('langLbl');
    if (lbl) lbl.textContent = lang === 'ar' ? 'English' : 'العربية';
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = tr(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = tr(el.dataset.i18nPh); });
    build();
    applyFilters();
    requestAnimationFrame(() => moveInd(false));
    if (window.KhatatPrefs) window.KhatatPrefs.ready();
  }

  const langBtn = document.getElementById('langBtn');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      lang = lang === 'ar' ? 'en' : 'ar';
      if (window.KhatatPrefs) window.KhatatPrefs.save({ lang });
      else { try { localStorage.setItem('lang', lang); } catch (e) {} }
      applyCodeHubI18n();
    });
  }

  window.addEventListener('khatat:prefs-updated', (e) => {
    const nl = (e.detail && e.detail.lang) || (document.documentElement.lang === 'en' ? 'en' : 'ar');
    if (nl !== lang) {
      lang = nl;
      applyCodeHubI18n();
    }
  });

  applyCodeHubI18n();

 themeIcon(false); countUp(); reveal(); initDashboardMotion();
moveInd(false);
requestAnimationFrame(() => moveInd(true));
if (document.fonts) document.fonts.ready.then(() => { $('#ind').classList.remove('ready'); moveInd(false); requestAnimationFrame(() => $('#ind').classList.add('ready')); });
addEventListener('resize', () => moveInd(false));
/* Sidebar Collapse & Mobile Drawer */
(function initSidebar() {
  const colBtn = document.getElementById('sideCollapseBtn');
  try {
    if (localStorage.getItem('brand_sidebar_collapsed') === '1' && window.innerWidth > 900) {
      document.documentElement.classList.add('side-collapsed');
    }
  } catch (e) {}
  if (colBtn) {
    colBtn.addEventListener('click', function () {
      const collapsed = document.documentElement.classList.toggle('side-collapsed');
      try { localStorage.setItem('brand_sidebar_collapsed', collapsed ? '1' : '0'); } catch (e) {}
      setTimeout(function () { if (typeof moveInd === 'function') moveInd(false); }, 380);
    });
  }
  const burger = document.getElementById('burger');
  const side = document.getElementById('side');
  const mainEl = document.getElementById('main');
  if (burger && side) {
    burger.addEventListener('click', function (e) {
      e.stopPropagation();
      side.classList.toggle('open');
    });
  }
  if (mainEl && side) {
    mainEl.addEventListener('click', function () {
      side.classList.remove('open');
    });
  }
})();
})();