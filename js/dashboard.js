(function(){
  'use strict';

  /* ==================== 1. DICTIONARY (EN Source + AR Map) ==================== */
  var D = {
    en: {
      "skip":"Skip to content","nav.command":"Main Menu","nav.dashboard":"Dashboard","nav.planner":"Smart Planner","nav.goals":"SMART Goals",
      "nav.habits":"Habits","nav.focus":"Focus Mode","nav.analytics":"Analytics","nav.reviews":"Reviews",
      "nav.workspace":"Workspace","nav.notes":"Notes","nav.code":"Coding Space",
      "nav.community":"Community","nav.friends":"Friends","nav.leaderboards":"Leaderboards","nav.shop":"Shop","nav.contact":"Feedback","nav.settings":"Settings","nav.logout":"Sign out",
      "nav.collapse":"Collapse","nav.expand":"Expand","act.print":"Print",
      "search":"Search tasks, goals, or habits…","a.menu":"Open menu","a.notif":"Notifications","a.summary":"Today's Summary",
      "me":"Student","coins":"Coins","day":"Today's progress","hello.lead":"Welcome back,","status.ok":"On track","status.warn":"Needs focus",
      "lvl":"Level","st.done":"Tasks completed","st.streak":"Day streak","st.streakSub":"Consecutive days",
      "st.focus":"Focus time","st.xp":"Today's XP","st.xpSub":"Verified progress","insight.more":"Details","task.new":"Detailed Task",
      "tasks.title":"Today's priorities","tasks.openPlanner":"Open Planner (5 Views)","tasks.rest":"Rest of today",
      "add.ph":"Quick add a task for today…","add.btn":"Add",
      "pr.h":"High","pr.m":"Medium","pr.l":"Low",
      "q.q1":"Do First","q.q2":"Schedule","q.q3":"Delegate","q.q4":"Defer",
      "sch.title":"Today's Schedule","sch.sub":"Fixed blocks and focus sessions",
      "habits.today":"Today's Habits","focus.miniTitle":"Focus Session","focus.expand":"Expand","focus.start":"Start Focus","focus.pause":"Pause","focus.reset":"Reset","focus.logNow":"Log Session","focus.pickTask":"Link a task to track actual study time",
      "cal.title":"Calendar","week.title":"Weekly progress","week.sub":"Focus hours","week.of":"of weekly goal (20h)",
      "goals.title":"Active Goals","goals.all":"View all","od.title":"Overdue tasks",
      "planner.title":"Smart Planner — Multi-View","planner.sub":"Automatically distribute tasks across your available hours, priorities, and real deadlines — then review the schedule in 5 views.",
      "pv.list":"List","pv.kanban":"Kanban Board","pv.calendar":"Calendar","pv.timeline":"Timeline","pv.matrix":"Priority Matrix",
      "f.allStatus":"All statuses","st.todo":"To Do","st.prog":"In Progress","st.completed":"Done",
      "f.allDays":"All dates","f.today":"Today","f.week":"This week","f.overdue":"Overdue",
      "goals.pageTitle":"Goals & Time Horizons","goals.pageSub":"SMART goals broken into milestones and linked to daily tasks",
      "gh.all":"All","gh.yearly":"Yearly","gh.monthly":"Monthly","gh.weekly":"Weekly","goals.add":"New SMART Goal",
      "habits.title":"Habit Tracker","habits.sub":"Recurring behaviors to build unstoppable streaks","habits.add":"New Habit",
      "fm.pomo":"Pomodoro (25m)","fm.deep":"Deep Work (50m)","fm.short":"Short Break (5m)","fm.long":"Long Break (15m)","focus.history":"Focus Sessions Log",
      "an.title":"Performance Analytics","ah.daily":"Daily","ah.weekly":"Weekly","ah.monthly":"Monthly","ah.yearly":"Yearly","an.cats":"Category Breakdown","an.planVsActual":"Planned vs Actual Time","an.habits":"Consistency & Weekly Trend","an.insights":"Smart Insights",
      "rev.daily":"Daily Review","rev.q1":"What went well today?","rev.q2":"What blocked me & how to improve tomorrow?","rev.saveDaily":"Save Daily Review (+25 XP)",
      "rev.weekly":"Weekly Review","rev.wq1":"Biggest win this week:","rev.wq2":"Top 3 priorities for next week:","rev.wq3":"Plan adjustments:","rev.saveWeekly":"Save Weekly Review (+50 XP)",
      "ht.title":"Habit & Productivity Tracker","ht.sub":"Click any day to mark it done — curve and stats update instantly","ht.prev":"Prev","ht.next":"Next","ht.today":"Today","ht.namePh":"Your name here","ht.nameAria":"Your name","ht.notesLbl":"Monthly Goal / Notes","ht.notesPh":"Write your monthly goal here...","ht.chartTitle":"Daily Completion Curve","ht.myHabits":"My Habits","ht.newPh":"Type a new habit","ht.newAria":"New habit","ht.addBtn":"Add"
    },
    ar: {
      "skip":"انتقل إلى المحتوى","nav.command":"القائمة","nav.dashboard":"الرئيسية","nav.planner":"المخطط الذكي","nav.goals":"الأهداف (SMART)",
      "nav.habits":"العادات","nav.focus":"وضع التركيز","nav.analytics":"التحليلات","nav.reviews":"المراجعات",
      "nav.workspace":"مساحة العمل","nav.notes":"الملاحظات","nav.code":"مساحة البرمجة",
      "nav.community":"المجتمع","nav.friends":"الأصدقاء","nav.leaderboards":"لوحة المتصدرين","nav.shop":"المتجر","nav.contact":"تواصل معنا","nav.settings":"الإعدادات","nav.logout":"تسجيل الخروج",
      "nav.collapse":"تصغير القائمة","nav.expand":"توسيع القائمة","act.print":"طباعة",
      "search":"ابحث عن مهمة، هدف، أو عادة…","a.menu":"فتح القائمة","a.notif":"الإشعارات","a.summary":"ملخص يومك",
      "me":"طالب","coins":"عملة","day":"تقدّم اليوم","hello.lead":"أهلًا بعودتك! يا","status.ok":"على المسار","status.warn":"يحتاج تركيز",
      "lvl":"المستوى","st.done":"مهام مكتملة","st.streak":"أيام الالتزام","st.streakSub":"أيام متتالية",
      "st.focus":"وقت المذاكرة","st.xp":"نقاط اليوم","st.xpSub":"إنجاز موثّق","insight.more":"التفاصيل","task.new":"مهمة مفصلة",
      "tasks.title":"أولويات اليوم","tasks.openPlanner":"فتح المخطط (5 عروض)","tasks.rest":"باقي مهام اليوم",
      "add.ph":"أضف مهمة سريعة لليوم…","add.btn":"إضافة",
      "pr.h":"عالية","pr.m":"متوسطة","pr.l":"منخفضة",
      "q.q1":"مهم وعاجل","q.q2":"مهم وغير عاجل","q.q3":"غير مهم وعاجل","q.q4":"أجّله",
      "sch.title":"جدول اليوم","sch.sub":"المواعيد الثابتة وجلسات التركيز",
      "habits.today":"عادات اليوم","focus.miniTitle":"جلسة التركيز","focus.expand":"توسيع","focus.start":"ابدأ التركيز","focus.pause":"إيقاف مؤقت","focus.reset":"إعادة","focus.logNow":"تسجيل الجلسة","focus.pickTask":"اربط المهمة لتسجيل وقت المذاكرة الفعلي",
      "cal.title":"التقويم","week.title":"نشاط الأسبوع","week.sub":"ساعات التركيز","week.of":"من هدف الأسبوع (20 ساعة)",
      "goals.title":"أهدافي النشطة","goals.all":"عرض الكل","od.title":"مهام متأخرة",
      "planner.title":"المخطط الذكي — طرق عرض متعددة","planner.sub":"وزّع مهامك تلقائياً حسب ساعاتك المتاحة وأولوياتك ومواعيد التسليم الحقيقية، وشوف الجدول بـ 5 طرق عرض.",
      "pv.list":"قائمة","pv.kanban":"Kanban","pv.calendar":"التقويم","pv.timeline":"الخط الزمني","pv.matrix":"مصفوفة الأولويات",
      "f.allStatus":"كل الحالات","st.todo":"قيد الآنتظار","st.prog":"جارٍ التنفيذ","st.completed":"مكتملة",
      "f.allDays":"كل الأيام","f.today":"اليوم","f.week":"هذا الأسبوع","f.overdue":"متأخرة",
      "goals.pageTitle":"الأهداف والخطط الزمنية","goals.pageSub":"أهداف SMART مقسمة لمراحل ومرتبطة بمهامك اليومية",
      "gh.all":"الكل","gh.yearly":"سنوي","gh.monthly":"شهري","gh.weekly":"أسبوعي","goals.add":"هدف SMART جديد",
      "habits.title":"متتبع العادات","habits.sub":"عادات متكررة لبناء الاستمرارية والالتزام","habits.add":"عادة جديدة",
      "fm.pomo":"بومودورو (25 د)","fm.deep":"عمل عميق (50 د)","fm.short":"راحة قصيرة (5 د)","fm.long":"راحة طويلة (15 د)","focus.history":"سجل جلسات التركيز",
      "an.title":"تحليلات الأداء","ah.daily":"يومي","ah.weekly":"أسبوعي","ah.monthly":"شهري","ah.yearly":"سنوي","an.cats":"توزيع التصنيفات","an.planVsActual":"الوقت المخطط مقابل الفعلي","an.habits":"الالتزام والمنحنى الأسبوعي","an.insights":"رؤى ذكية للأسبوع القادم",
      "rev.daily":"المراجعة اليومية","rev.q1":"ما الذي أنجزته بشكل جيد اليوم؟","rev.q2":"ما الذي عطلني وكيف أتفاداه غداً؟","rev.saveDaily":"حفظ المراجعة اليومية (⁦+25⁩ نقطة)",
      "rev.weekly":"المراجعة الأسبوعية","rev.wq1":"أهم إنجاز في الأسبوع:","rev.wq2":"أهم 3 أولويات للأسبوع القادم:","rev.wq3":"تعديلات الخطة:","rev.saveWeekly":"حفظ المراجعة الأسبوعية (⁦+50⁩ نقطة)",
      "ht.title":"متتبع العادات والإنتاجية","ht.sub":"اضغط على خانة اليوم لتعلّمها أو تلغي العلامة — يتحدث المنحنى والإحصائيات فورًا","ht.prev":"السابق","ht.next":"التالي","ht.today":"اليوم","ht.namePh":"اسمك هنا","ht.nameAria":"الاسم","ht.notesLbl":"هدف الشهر / ملاحظات","ht.notesPh":"اكتب هدفك هنا...","ht.chartTitle":"منحنى الإنجاز اليومي","ht.myHabits":"عاداتي","ht.newPh":"اكتب عادة جديدة","ht.newAria":"عادة جديدة","ht.addBtn":"إضافة"
    }
  };

  /* ==================== 2. HELPERS ==================== */
  var root = document.documentElement;
  var lang = 'en';
  try { lang = localStorage.getItem('lang') || (root.lang === 'ar' ? 'ar' : 'en'); } catch (e) { lang = root.lang === 'ar' ? 'ar' : 'en'; }
  if (lang !== 'ar' && lang !== 'en') lang = 'en';

  function t(k){ return (D[lang] && D[lang][k]) || D.en[k] || k; }
  function L(en, ar){ return lang === 'ar' ? ar : en; }
  function loc(){ return lang === 'ar' ? 'ar-EG' : 'en-US'; }
  function nfmt(n){ return new Intl.NumberFormat(loc()).format(n); }
  function $(id){ return document.getElementById(id); }
  function esc(s){
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(m){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m];
    });
  }
  function pad(n){ return String(n).padStart(2, '0'); }
  function toISO(d){ return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function isoDate(offset){ var d = new Date(); d.setDate(d.getDate() + (offset || 0)); return toISO(d); }
  function parseISO(s){ var p = String(s).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function addDays(iso, n){ var d = parseISO(iso); d.setDate(d.getDate() + n); return toISO(d); }
  function daysBetween(a, b){ return Math.round((parseISO(b) - parseISO(a)) / 864e5); }
  function weekStart(iso){ var d = parseISO(iso); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return toISO(d); }
  function monIdx(iso){ return (parseISO(iso).getDay() + 6) % 7; }
  function sum(a){ return a.reduce(function(x, y){ return x + y; }, 0); }
  function uid(p){ return (p || 'id') + '_' + Math.random().toString(36).slice(2, 9); }

  var TODAY = isoDate(0), TOMORROW = isoDate(1), YESTERDAY = isoDate(-1);

  function fmtDay(iso){
    if (!iso) return '—';
    if (iso === TODAY) return L('Today', 'اليوم');
    if (iso === TOMORROW) return L('Tomorrow', 'غداً');
    if (iso === YESTERDAY) return L('Yesterday', 'أمس');
    return new Intl.DateTimeFormat(loc(), { day:'numeric', month:'short' }).format(parseISO(iso));
  }

  /* ---- Toast ---- */
  var toastT = 0;
  function toast(msg, act){
    var el = $('toast');
    if (!el) return;
    $('toastMsg').textContent = msg;
    var old = el.querySelector('.t-act'); if (old) old.remove();
    el.classList.toggle('has-act', !!act);
    if (act){
      var b = document.createElement('button');
      b.type = 'button'; b.className = 't-act'; b.textContent = act.label;
      b.onclick = function(){ clearTimeout(toastT); el.classList.remove('show'); act.run(); };
      el.appendChild(b);
    }
    el.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(function(){ el.classList.remove('show'); }, act ? 6500 : 2800);
  }

  /* ---- Celebration, sound, notifications ---- */
  var lastPt = { x: innerWidth / 2, y: innerHeight / 2 };
  function isMotionReduced(){
    return document.documentElement.getAttribute('data-motion') === 'reduce' ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function burst(){
    if (isMotionReduced() || !Element.prototype.animate) return;
    var cols = ['#2E3249', '#2B8A88', '#FFB020', '#12B886', '#F0476B'];
    for (var i = 0; i < 16; i++){
      var p = document.createElement('i');
      p.className = 'confetti'; p.style.background = cols[i % cols.length];
      document.body.appendChild(p);
      var ang = Math.random() * Math.PI * 2, dist = 60 + Math.random() * 90;
      var a = p.animate([
        { transform:'translate(' + lastPt.x + 'px,' + lastPt.y + 'px) rotate(0deg)', opacity:1 },
        { transform:'translate(' + (lastPt.x + Math.cos(ang) * dist) + 'px,' + (lastPt.y + Math.sin(ang) * dist + 60) + 'px) rotate(' + Math.round(Math.random() * 540) + 'deg)', opacity:0 }
      ], { duration: 700 + Math.random() * 400, easing:'cubic-bezier(.22,1,.36,1)' });
      a.onfinish = (function(n){ return function(){ n.remove(); }; })(p);
    }
  }
  function beep(){
    try {
      var C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      var ctx = new C(), o = ctx.createOscillator(), g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination); o.frequency.value = 880;
      g.gain.setValueAtTime(.001, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(.2, ctx.currentTime + .02);
      g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .6);
      o.start(); o.stop(ctx.currentTime + .65);
      setTimeout(function(){ try { ctx.close(); } catch (e) {} }, 900);
    } catch (e) {}
  }
  function notify(title, body){
    try { if ('Notification' in window && Notification.permission === 'granted' && document.hidden) new Notification(title, { body: body }); } catch (e) {}
  }
  function askNotif(){
    try { if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission(); } catch (e) {}
  }
  function pushTimerSchedule(endTs, mode){
    if (!window.KhatatPush || !sb || !currentUser || !endTs || endTs <= Date.now()) return;
    var isFocus = mode !== 'break';
    var mins = Math.round(timer.totalSec / 60);
    window.KhatatPush.subscribe(sb, currentUser.id).then(function(ok){
      if (!ok) return;
      window.KhatatPush.scheduleNotification(sb, currentUser.id, {
        refKey: 'focus_timer',
        kind: 'timer',
        title: isFocus ? L('Focus session complete', 'انتهت جلسة التركيز') : L('Break finished', 'انتهت الراحة'),
        body: isFocus ? L(mins + ' minutes logged — ready for a break?', 'تم تسجيل ' + mins + ' دقيقة — جاهز للراحة؟') : L('Ready for another focus session?', 'جاهز لجلسة تركيز جديدة؟'),
        fireAt: endTs,
        url: '/pages/dashboard.html#focus'
      });
    });
  }
  function pushTimerCancel(){
    if (!window.KhatatPush || !sb || !currentUser) return;
    window.KhatatPush.cancelNotification(sb, currentUser.id, 'focus_timer');
  }
  function syncTaskReminder(task){
    if (!window.KhatatPush || !sb || !currentUser || !task || !task.id) return;
    var refKey = 'task_' + task.id;
    if (task.status === 'done' || !task.dueDate || !task.timeSlot){
      window.KhatatPush.cancelNotification(sb, currentUser.id, refKey);
      return;
    }
    var dt = new Date(task.dueDate + 'T' + task.timeSlot + ':00');
    var fireMs = dt.getTime() - 10 * 60 * 1000;
    if (isNaN(fireMs) || fireMs <= Date.now()){
      window.KhatatPush.cancelNotification(sb, currentUser.id, refKey);
      return;
    }
    window.KhatatPush.scheduleNotification(sb, currentUser.id, {
      refKey: refKey,
      kind: 'task_reminder',
      title: L('Upcoming task in 10 min', 'مهمة قادمة خلال 10 دقائق'),
      body: String(task.title || '') + ' · ' + task.timeSlot,
      fireAt: fireMs,
      url: '/pages/dashboard.html#planner'
    });
  }
  function syncAllTaskReminders(){
    if (!window.KhatatPush || !sb || !currentUser) return;
    (state.tasks || []).forEach(function(tk){
      if (tk.status !== 'done' && tk.dueDate >= TODAY && tk.timeSlot){
        syncTaskReminder(tk);
      }
    });
  }

  /* ==================== 3. USER PROFILE & SUPABASE GUARD ==================== */
  var CFG = window.APP_CONFIG || {};
  var SUPABASE_URL = CFG.SUPABASE_URL || "https://dpnwniwtkkskyyvktzts.supabase.co";
  var SUPABASE_ANON_KEY = CFG.SUPABASE_ANON_KEY || "sb_publishable_1_yQJ4HNHSVU2LoJix0lIg_GBev-9wd";
  var sb = window.sb || (window.supabase && typeof window.supabase.createClient === 'function'
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      })
    : null);
  function getBrandTitle(){
    if (window.SITE_BRAND && window.SITE_BRAND.name) {
      return window.SITE_BRAND.name[lang] || window.SITE_BRAND.name.en || window.SITE_BRAND.name.ar || 'KHATAT';
    }
    return CFG.APP_NAME || 'KHATAT';
  }
  var brandTitle = getBrandTitle();
  var homePage = CFG.HOME_PAGE || 'index.html';
  var loginPage = CFG.LOGIN_PAGE || 'login.html';
  

  var currentUser = null;
  var currentProfile = null;
  var STORAGE_KEY = 'brand_command_center_v5';

  var AVATAR_ICON_MAP = {
    '1': '#i-code', 'coder': '#i-code', 'dev': '#i-code',
    '2': '#i-zap', 'bolt': '#i-zap', 'flash': '#i-zap',
    '3': '#i-target', 'target': '#i-target', 'focus': '#i-target',
    '4': '#i-book', 'book': '#i-book', 'scholar': '#i-book',
    '5': '#i-flame', 'flame': '#i-flame', 'fire': '#i-flame',
    '6': '#i-star', 'star': '#i-star', 'ace': '#i-star',
    '7': '#i-award', 'award': '#i-award', 'champ': '#i-award',
    '8': '#i-grid', 'grid': '#i-grid', 'architect': '#i-grid'
  };

  function resolveUserDisplay(){
    var meta = (currentUser && currentUser.user_metadata) || {};
    var prof = currentProfile || {};
    var isVerified = prof.is_verified === true;
    var memberId = prof.public_id != null ? prof.public_id : (prof.short_id != null ? prof.short_id : (prof.member_no != null ? prof.member_no : null));
    if (memberId != null) {
      var nId = parseInt(memberId, 10);
      memberId = (!isNaN(nId) && nId > 0) ? nId : null;
    }
    var fullName = String(prof.display_name || prof.full_name || prof.name || meta.full_name || meta.name ||
      (currentUser && currentUser.email ? currentUser.email.split('@')[0] : '') || t('me')).trim();
    var firstName = fullName.split(/\s+/)[0] || fullName;
    var avatarRaw = prof.avatar_id || prof.avatar_url || meta.avatar_url || meta.picture || '';
    var acadParts = [
      prof.major || prof.department || prof.track,
      prof.college || prof.university || prof.institution || prof.faculty,
      prof.academic_year || prof.year || prof.grade
    ].filter(Boolean);
    var hasName = !!(prof.display_name || prof.full_name || prof.name || meta.full_name || meta.name);
    return {
      fullName: fullName, firstName: firstName, hasName: hasName,
      avatarRaw: String(avatarRaw || '').trim(), academicLine: acadParts.join(' · '),
      isVerified: isVerified, memberId: memberId
    };
  }

  function renderUserProfile(){
    var info = resolveUserDisplay();
    var vTitle = L('Verified Account', 'حساب موثّق');
    var vBadgeHTML = info.isVerified
      ? '<span class="v-badge" title="' + esc(vTitle) + '" aria-label="' + esc(vTitle) + '">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true">' +
            '<path class="v-bg" d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34z"/>' +
            '<path class="v-chk" d="M8.75 12.25l2.25 2.25 4.75-5"/>' +
          '</svg>' +
        '</span>'
      : '';
    var idChipHTML = info.memberId != null
      ? '<span class="id-pill num-tab" dir="ltr">ID #' + esc(info.memberId) + '</span>'
      : '';

    $('userDisplayName').innerHTML = esc(info.fullName) + vBadgeHTML;
    if ($('userSubLine')) {
      var subText = esc(info.academicLine || t('me'));
      $('userSubLine').innerHTML = idChipHTML ? (idChipHTML + ' <span>' + subText + '</span>') : subText;
    }
    if (info.hasName) {
      $('helloLead').textContent = t('hello.lead');
      $('helloName').innerHTML = esc(info.firstName) + vBadgeHTML;
    } else {
      $('helloLead').innerHTML = (lang === 'ar' ? 'أهلاً بعودتك' : 'Welcome back') + vBadgeHTML;
      $('helloName').textContent = '';
    }

    var avEl = $('userAvatar');
    var raw = info.avatarRaw;
    var hues = [225, 38, 340, 160, 265, 15, 195, 300, 100, 350, 210, 50];

    if (/^(https?:\/\/|\/|assets\/|data:image\/)/i.test(raw)) {
      avEl.innerHTML = '<img src="' + esc(raw) + '" alt="' + esc(info.fullName) + '">';
      var img = avEl.querySelector('img');
      if (img) img.onerror = function(){ avEl.textContent = info.firstName.charAt(0).toUpperCase(); };
    } else if (/^\d{1,2}$/.test(raw)) {
      var num = parseInt(raw, 10) || 1;
      var id2 = String(num).padStart(2, '0');
      var hue = hues[(num - 1) % hues.length];
      avEl.style.background = 'linear-gradient(135deg,hsl(' + hue + ' 80% 62%),hsl(' + (hue + 30) + ' 80% 52%))';
      avEl.style.color = '#fff';
      avEl.innerHTML = '<img src="../assets/avatar/avatar-' + id2 + '.svg" alt="' + esc(info.fullName) + '">';
      var avImg = avEl.querySelector('img');
      if (avImg) avImg.onerror = function(){ avEl.textContent = info.firstName.charAt(0).toUpperCase(); };
    } else if (AVATAR_ICON_MAP[raw.toLowerCase()]) {
      avEl.innerHTML = '<svg class="ico"><use href="' + AVATAR_ICON_MAP[raw.toLowerCase()] + '"/></svg>';
    } else {
      avEl.textContent = info.firstName.charAt(0).toUpperCase();
    }

    var acadPill = $('acadPill');
    if (info.memberId != null || info.academicLine) {
      var parts = [];
      if (info.memberId != null) parts.push('ID #' + info.memberId);
      if (info.academicLine) parts.push(info.academicLine);
      acadPill.textContent = parts.join(' · ');
      acadPill.hidden = false;
    } else acadPill.hidden = true;
  }

  async function verifySessionAndLoadProfile(){
    if (!sb) { root.classList.remove('auth-checking'); return null; }

    var user = null;
    if (window.Guard && typeof window.Guard.requireCompletedProfile === 'function') {
      user = await window.Guard.requireCompletedProfile();
    } else {
      var res = await sb.auth.getSession();
      user = res && res.data && res.data.session && res.data.session.user;
      if (!user) { location.replace(loginPage); return null; }
    }

    if (!user) return null;
    currentUser = user;
    STORAGE_KEY = 'brand_command_center_v5_' + user.id;

    try {
      var profRes = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
      if (!profRes.error && profRes.data) {
       
        currentProfile = profRes.data;
      }
    } catch (err) {
      console.warn('Could not load extended profile fields:', err);
    }
    return user;
  }

  var syncT = 0, syncOff = false;
  function queueProfileSync(){
    if (!sb || !currentUser || !currentProfile || syncOff || !remoteReady) return;
    clearTimeout(syncT);
    syncT = setTimeout(pushProfile, 2500);
  }
  async function pushProfile(){
    var patch = {};
    var computed = {
      xp: state.user.xp,
      coins: state.user.coins,
      streak: liveStreak(),
      level: levelOf(state.user.xp),
      week_hours: +sum(state.week.hours).toFixed(1)
    };
    Object.keys(computed).forEach(function(k){
      if (currentProfile[k] === undefined) return;
      if (computed[k] !== Number(currentProfile[k])) patch[k] = computed[k];
    });
    if (!Object.keys(patch).length) return;
    try {
      var r = await sb.from('profiles').update(patch).eq('id', currentUser.id);
      if (r && r.error) { syncOff = true; }
      else Object.assign(currentProfile, patch);
    } catch (e) { syncOff = true; }
  }

  /* ==================== 4. STATE & SYNC ==================== */
  function defaultState(){
    return {
      updatedAt: 0,
      user: { xp: 0, todayXp: 0, coins: 0, streak: 0, weeklyTargetHours: 20, lastActive: '' },
      lastDay: TODAY,
      week: { start: weekStart(TODAY), hours: [0, 0, 0, 0, 0, 0, 0] },
      prevWeekHours: 0,
      categories: [
        { id:'study', ar:'الدراسة', en:'Study', color:'#2E3249' },
        { id:'prog', ar:'البرمجة', en:'Programming', color:'#2B8A88' },
        { id:'read', ar:'القراءة', en:'Reading', color:'#12B886' },
        { id:'health', ar:'الصحة', en:'Health', color:'#F0476B' },
        { id:'work', ar:'العمل', en:'Work', color:'#FFB020' },
        { id:'personal', ar:'شخصي', en:'Personal', color:'#6E748C' }
      ],
      goals: [],
      tasks: [],
      habits: [],
      focusSessions: [],
      dailyReviews: [],
      weeklyReviews: [],
      smartPlans: [],
      orConfig: { startDate: TODAY, endDate: isoDate(6), planMode: "hours", dailyHours: 4, dailyTasks: 3, startHour: "09:00", strategy: "balanced" },
      habitTracker: { name: "", notes: "", habits: [], checks: {} }
    };
  }

  function normalizeState(s){
    var d = defaultState();
    if (!s || typeof s !== 'object') return d;
    if (typeof s.updatedAt !== 'number') s.updatedAt = 0;
    s.user = Object.assign({}, d.user, s.user || {});
    s.orConfig = Object.assign({}, d.orConfig, s.orConfig || {});
    if (!s.habitTracker || typeof s.habitTracker !== 'object') {
      s.habitTracker = { name: '', notes: '', habits: [], checks: {} };
    }
    if (typeof s.habitTracker.name !== 'string') s.habitTracker.name = '';
    if (typeof s.habitTracker.notes !== 'string') s.habitTracker.notes = '';
    if (!Array.isArray(s.habitTracker.habits)) s.habitTracker.habits = [];
    if (!s.habitTracker.checks || typeof s.habitTracker.checks !== 'object') s.habitTracker.checks = {};
    s.week = Object.assign({}, d.week, s.week || {});
    ['categories', 'goals', 'tasks', 'habits', 'focusSessions', 'dailyReviews', 'weeklyReviews', 'smartPlans'].forEach(function(k){
      if (!Array.isArray(s[k])) s[k] = d[k];
    });
    if (!s.categories.length) s.categories = d.categories;
    if (!Array.isArray(s.week.hours) || s.week.hours.length !== 7) s.week.hours = [0,0,0,0,0,0,0];
    if (typeof s.prevWeekHours !== 'number') s.prevWeekHours = 0;
    if (!s.lastDay) s.lastDay = TODAY;
    if (!s.user.lastActive) s.user.lastActive = YESTERDAY;

    s.tasks = s.tasks.filter(function(x){ return x && x.title; }).map(function(x){
      var tk = Object.assign({
        id: uid('t'), description:'', categoryId:'study', priority:'m', quadrant:'q2', status:'todo', isTop3:false,
        dueDate:TODAY, startDate:TODAY, timeSlot:'', estimatedMin:30, actualMin:0, difficulty:3, repeat:'none', goalId:'', xp:0, goalCounted:false
      }, x);
      if (['todo', 'in_progress', 'done'].indexOf(tk.status) < 0) tk.status = 'todo';
      if (['h', 'm', 'l'].indexOf(tk.priority) < 0) tk.priority = 'm';
      if (['q1', 'q2', 'q3', 'q4'].indexOf(tk.quadrant) < 0) tk.quadrant = 'q2';
      tk.difficulty = Math.max(1, Math.min(5, parseInt(tk.difficulty, 10) || 3));
      if (!Array.isArray(tk.subtasks)) tk.subtasks = [];
      if (!Array.isArray(tk.chapters)) tk.chapters = [];
      tk.chapters = tk.chapters.filter(function(ch){ return ch && (ch.name || ch.title); }).map(function(ch, idx){
        return {
          id: ch.id || uid('ch'),
          name: String(ch.name || ch.title || ('Chapter ' + (idx + 1))).trim(),
          difficulty: Math.max(1, Math.min(5, parseInt(ch.difficulty, 10) || 3)),
          estimatedMin: Math.max(15, parseInt(ch.estimatedMin, 10) || 60),
          done: !!ch.done
        };
      });
      return tk;
    });
    s.habits.forEach(function(h){
      if (!Array.isArray(h.history)) h.history = [];
      while (h.history.length < 7) h.history.unshift(false);
      h.history = h.history.slice(-7).map(Boolean);
      h.streak = h.streak || 0; h.longest = Math.max(h.longest || 0, h.streak);
    });
    s.goals.forEach(function(g){
      if (!Array.isArray(g.milestones)) g.milestones = [];
      g.target = g.target > 0 ? g.target : 1;
      g.current = Math.max(0, Math.min(g.target, g.current || 0));
    });
    return s;
  }

  var state = defaultState();
  var remoteT = 0, remoteReady = false;

  async function fetchRemote(){
    if (!sb || !currentUser) return { ok:false, row:null };
    try {
      var r = await sb.from('user_state').select('data,updated_at').eq('user_id', currentUser.id).maybeSingle();
      if (r.error) return { ok:false, row:null };
      return { ok:true, row:r.data };
    } catch (e){ return { ok:false, row:null }; }
  }

  async function pushRemote(){
    if (!sb || !currentUser || !remoteReady) return;
    try {
      await sb.from('user_state').upsert(
        { user_id: currentUser.id, data: state, updated_at: new Date().toISOString() },
        { onConflict: 'user_id' }
      );
    } catch (e){}
  }

  async function loadUserState(){
    var local = null;
    try { local = JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch (e) {}
    var hasLocal = !!(local && Array.isArray(local.tasks));

    if (!sb || !currentUser){
      state = hasLocal ? normalizeState(local) : defaultState();
      return;
    }

    var remote = await fetchRemote();
    var rd = remote.row && remote.row.data;
    var hasRemote = !!(rd && Array.isArray(rd.tasks));

    if (remote.ok){
      if (hasRemote && hasLocal) state = normalizeState((local.updatedAt || 0) > (rd.updatedAt || 0) ? local : rd);
      else if (hasRemote) state = normalizeState(rd);
      else if (hasLocal) state = normalizeState(local);
      else state = defaultState();
      remoteReady = true;
      if (!hasRemote){ state.updatedAt = Date.now(); pushRemote(); }
    } else {
      state = hasLocal ? normalizeState(local) : defaultState();
      remoteReady = false;
    }
  }

  var saveT = 0;
  function flushState(){
    clearTimeout(saveT); saveT = 0;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }
  function saveState(){
    state.updatedAt = Date.now();
    clearTimeout(saveT);
    saveT = setTimeout(flushState, 400);
    clearTimeout(remoteT);
    remoteT = setTimeout(pushRemote, 1500);
    queueProfileSync();
  }
  addEventListener('pagehide', function(){ flushState(); pushRemote(); });
  document.addEventListener('visibilitychange', function(){ if (document.hidden){ flushState(); pushRemote(); } });

  function rollover(){
    var changed = false, now = isoDate(0);
    if (now !== TODAY){ TODAY = now; TOMORROW = isoDate(1); YESTERDAY = isoDate(-1); changed = true; }
    var last = state.lastDay || TODAY;
    if (last !== TODAY){
      var gap = daysBetween(last, TODAY);
      if (gap === 2 && window.BrandShopCosmetics && currentUser) {
        var sKey = 'brand_shop_state_v1_' + currentUser.id;
        var sData = window.BrandShopCosmetics.getState(currentUser.id);
        if (sData && (sData.freezesCount || 0) > 0) {
          sData.freezesCount -= 1;
          localStorage.setItem(sKey, JSON.stringify(sData));
          gap = 1;
          toast(L('Streak Freeze used! Your habit streaks are safe.', 'تم استخدام تجميد السلسلة! التزامك محفوظ.'));
        }
      }
      state.user.todayXp = 0;
      state.habits.forEach(function(h){
        var was = !!h.history[6];
        for (var i = 0; i < Math.min(gap, 7); i++){ h.history.shift(); h.history.push(false); }
        if (gap > 1 || !was) h.streak = 0;
      });
      state.lastDay = TODAY; changed = true;
    }
    var ws = weekStart(TODAY);
    if (state.week.start !== ws){
      state.prevWeekHours = daysBetween(state.week.start, ws) === 7 ? +sum(state.week.hours).toFixed(2) : 0;
      state.week = { start: ws, hours: [0,0,0,0,0,0,0] };
      changed = true;
    }
    if (changed) saveState();
    return changed;
  }

  function liveStreak(){
    var la = state.user.lastActive;
    return (la === TODAY || la === YESTERDAY) ? state.user.streak : 0;
  }
  function markActive(){
    var u = state.user;
    if (u.lastActive === TODAY) return;
    u.streak = (u.lastActive === YESTERDAY ? u.streak : 0) + 1;
    u.lastActive = TODAY;
  }

  /* ==================== 5. VIEW & ROUTING STATE ==================== */
  var VIEWS = ['overview', 'planner', 'goals', 'habits', 'focus', 'analytics', 'reviews'];
  var VIEW_TITLES = {
    overview: 'nav.dashboard', planner: 'nav.planner', goals: 'nav.goals',
    habits: 'nav.habits', focus: 'nav.focus', analytics: 'nav.analytics', reviews: 'nav.reviews'
  };
  var currentView = 'overview';
  var plannerView = 'list';
  var goalHorizonFilter = 'all';
  var anHorizon = 'weekly';
  var lastORPreview = null;
  var searchQuery = '';
  var calOffset = 0;
  var openSubs = {};
  var focusTaskId = '';

  function switchView(v, keepScroll){
    if (VIEWS.indexOf(v) < 0 || !$('view-' + v)) v = 'overview';
    currentView = v;
    document.querySelectorAll('.view-pane').forEach(function(p){ p.classList.toggle('active', p.id === 'view-' + v); });
    document.querySelectorAll('.db-side button.n').forEach(function(b){
      var on = b.dataset.view === v;
      b.classList.toggle('on', on);
      if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    if ($('pageTitle')) $('pageTitle').textContent = t(VIEW_TITLES[v] || 'nav.dashboard');
    $('side').classList.remove('open');
    try { if (location.hash !== '#' + v) history.replaceState(null, '', '#' + v); } catch (e) {}
    if (!keepScroll) scrollTo({ top: 0, behavior: 'smooth' });
    renderAll();
  }

  /* ==================== 6. GAMIFICATION & INSIGHTS ==================== */
  function levelOf(xp){ return Math.floor(xp / 500) + 1; }

  function awardXP(amount, coins, reason, silent){
    var u = state.user, before = levelOf(u.xp);
    u.xp = Math.max(0, u.xp + amount);
    u.todayXp = Math.max(0, u.todayXp + amount);
    u.coins = Math.max(0, u.coins + (coins || 0));
    if (amount > 0) markActive();
    saveState();
    var after = levelOf(u.xp);
    if (after > before){ toast(L('Level up! You reached level ', 'مستوى جديد! وصلت للمستوى ') + nfmt(after)); burst(); }
    else if (reason && !silent) toast(reason + ' (⁦' + (amount > 0 ? '+' : '') + nfmt(amount) + '⁩ ' + L('XP', 'نقطة') + ')');
  }

  function computeInsights(){
    var insights = [];
    var todayTasks = state.tasks.filter(function(x){ return x.dueDate === TODAY; });
    var overdue = state.tasks.filter(function(x){ return x.status !== 'done' && x.dueDate && x.dueDate < TODAY; });
    var doneToday = todayTasks.filter(function(x){ return x.status === 'done'; }).length;

    if (overdue.length > 0){
      insights.push({
        type: 'warn',
        title: L(overdue.length + ' overdue task(s) need rescheduling', 'لديك ' + overdue.length + ' مهام متأخرة'),
        text: L('Reschedule them to Today or Tomorrow so your plan stays realistic.', 'أعد جدولتها لليوم أو الغد بضغطة زر حتى لا تضيع وسط خطتك.')
      });
    }
    if (todayTasks.length > 7 && doneToday < todayTasks.length / 2){
      insights.push({
        type: 'info',
        title: L('Today looks slightly overloaded', 'خطة اليوم مزدحمة قليلاً'),
        text: L('Focus on your Top 3 priorities first and defer low-priority items.', 'ركز على أهم 3 أولويات أولاً، وأجّل المهام غير العاجلة.')
      });
    }
    var totalFocusMin = sum(state.focusSessions.filter(function(s){ return s.date === TODAY; }).map(function(s){ return s.minutes; }));
    if (totalFocusMin === 0){
      insights.push({
        type: 'info',
        title: L('Start your first Focus Session', 'ابدأ أول جلسة تركيز'),
        text: L('A 25-minute Pomodoro on your top priority builds instant momentum.', 'جلسة بومودورو 25 دقيقة على أهم مهمة ستصنع الفارق.')
      });
    } else {
      insights.push({
        type: 'ok',
        title: L('Strong momentum today', 'أداء ممتاز اليوم'),
        text: L('Completed ' + doneToday + '/' + todayTasks.length + ' tasks with ' + totalFocusMin + 'm of deep focus.',
                'أنجزت ' + doneToday + ' من ' + todayTasks.length + ' مهام وسجلت ' + totalFocusMin + ' دقيقة تركيز.')
      });
    }
    return insights;
  }

  /* ==================== 7. RENDER HELPERS ==================== */
  function catObj(id){
    return state.categories.find(function(c){ return c.id === id; }) || { id:'other', ar:'عام', en:'General', color:'#6E748C' };
  }
  function catName(c){ return lang === 'ar' ? c.ar : c.en; }
  function prBadgeClass(p){ return p === 'h' ? 'b-r' : (p === 'm' ? 'b-o' : 'b-g'); }
  function prLabel(p){ return t('pr.' + (p || 'm')); }
  function qLabel(q){ return t('q.' + (q || 'q2')); }
  function goalById(id){ return state.goals.find(function(g){ return g.id === id; }); }
  function taskById(id){ return state.tasks.find(function(x){ return x.id === id; }); }
  function habitById(id){ return state.habits.find(function(h){ return h.id === id; }); }

  var PR_ORDER = { h:0, m:1, l:2 };
  function sortTasks(a, b){
    var da = a.status === 'done' ? 1 : 0, db = b.status === 'done' ? 1 : 0;
    if (da !== db) return da - db;
    if ((a.timeSlot || '') !== (b.timeSlot || '')){
      if (!a.timeSlot) return 1; if (!b.timeSlot) return -1;
      return a.timeSlot < b.timeSlot ? -1 : 1;
    }
    return PR_ORDER[a.priority] - PR_ORDER[b.priority];
  }
  function normText(s){
    return String(s || '')
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0670]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/\s+/g, ' ')
      .trim();
  }
  function sq(){ return normText(searchQuery); }
  function smartMatch(haystack, q){
    if (!q) return true;
    var h = normText(haystack);
    return q.split(' ').every(function(tok){ return h.indexOf(tok) > -1; });
  }
  function taskMatch(x, q){
    if (!q) return true;
    var subsTxt = (x.subtasks || []).map(function(s){ return s.title; }).join(' ');
    return smartMatch(x.title + ' ' + (x.description || '') + ' ' + subsTxt + ' ' + catName(catObj(x.categoryId)), q);
  }

  function populateCategorySelects(){
    var opts = state.categories.map(function(c){
      return '<option value="' + esc(c.id) + '">' + esc(catName(c)) + '</option>';
    }).join('');
    var qc = $('quickCat').value, fc = $('fCat').value;
    $('quickCat').innerHTML = opts;
    $('fCat').innerHTML = '<option value="all">' + L('All categories', 'كل التصنيفات') + '</option>' + opts;
    if (qc) $('quickCat').value = qc;
    $('fCat').value = fc || 'all';
  }

  function renderHeaderAndKPIs(){
    var todayTasks = state.tasks.filter(function(x){ return x.dueDate === TODAY; });
    var doneToday = todayTasks.filter(function(x){ return x.status === 'done'; }).length;
    var pct = todayTasks.length ? Math.round((doneToday / todayTasks.length) * 100) : 0;

    $('sDone').textContent = '⁦' + nfmt(doneToday) + '/' + nfmt(todayTasks.length) + '⁩';
    $('sDoneSub').textContent = nfmt(pct) + '% ' + L('completed', 'مكتمل');
    $('dayBar').style.setProperty('--w', pct + '%');
    $('dayPct').textContent = new Intl.NumberFormat(loc(), { style:'percent' }).format(pct / 100);

    $('sStreak').textContent = nfmt(liveStreak()) + L(' days', ' يوم');

    var todaySessions = state.focusSessions.filter(function(s){ return s.date === TODAY; });
    $('sFocus').textContent = new Intl.NumberFormat(loc(), { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(sum(todaySessions.map(function(s){ return s.minutes; })) / 60) + L('h', ' س');
    $('sSessionsSub').textContent = nfmt(todaySessions.length) + L(' sessions today', ' جلسات اليوم');

    $('sXp').textContent = '⁦+' + nfmt(state.user.todayXp) + '⁩';
    $('coinsVal').textContent = nfmt(state.user.coins);
    if ($('navShopCoins')) $('navShopCoins').textContent = nfmt(state.user.coins);

    var lvl = levelOf(state.user.xp), xpInLvl = state.user.xp % 500;
    $('lvlNum').textContent = nfmt(lvl);
    $('lvlTxt').textContent = t('lvl') + ' ' + nfmt(lvl);
    $('xpSub').textContent = '⁦' + nfmt(xpInLvl) + ' / ' + nfmt(500) + '⁩ ' + L('XP', 'نقطة');
    $('lvlRing').style.setProperty('--p', Math.round((xpInLvl / 500) * 100));

    $('navTaskBadge').textContent = nfmt(state.tasks.filter(function(x){ return x.status !== 'done'; }).length);

    var overdueCount = state.tasks.filter(function(x){ return x.status !== 'done' && x.dueDate && x.dueDate < TODAY; }).length;
    var pill = $('statusPill');
    pill.classList.toggle('warn', overdueCount > 2);
    $('statusTxt').textContent = overdueCount > 2 ? t('status.warn') : t('status.ok');

    var ins = computeInsights()[0];
    $('insightTitle').textContent = ins.title;
    $('insightText').textContent = ins.text;

    var notifs = [];
    if (overdueCount > 0) notifs.push({ warn:true, go:'planner', title: L(overdueCount + ' overdue tasks', 'مهام متأخرة (' + overdueCount + ')'), sub: L('Tap to review and reschedule them.', 'اضغط للمراجعة وإعادة الجدولة.') });
    var pendingHabits = state.habits.filter(function(h){ return !h.paused && !h.history[6]; }).length;
    if (pendingHabits > 0) notifs.push({ warn:false, go:'habits', title: L(pendingHabits + ' habits left today', pendingHabits + ' عادات متبقية لليوم'), sub: L('Keep your daily streak alive.', 'حافظ على أيام الالتزام المتتالية اليومية.') });
    $('notifBtn').classList.toggle('has-dot', notifs.length > 0);
    if ($('notifCount')) $('notifCount').textContent = nfmt(notifs.length);
    $('notifList').innerHTML = notifs.length
      ? notifs.map(function(n){
          return '<button type="button" class="db-pop-item ' + (n.warn ? 'warn' : '') + '" data-view="' + n.go + '" style="display:block;width:100%;text-align:start"><strong>' + esc(n.title) + '</strong><small>' + esc(n.sub) + '</small></button>';
        }).join('')
      : '<div class="db-empty">' + L('All caught up', 'لا توجد تنبيهات جديدة') + '</div>';
  }

  function taskRowHTML(task, isTop, drag){
    var cat = catObj(task.categoryId);
    var done = task.status === 'done';
    var subs = task.subtasks || [];
    var subsDone = subs.filter(function(s){ return s.done; }).length;
    var chs = task.chapters || [];
    var chsDone = chs.filter(function(c){ return c.done; }).length;
    var goal = task.goalId ? goalById(task.goalId) : null;
    var overdue = !done && task.dueDate && task.dueDate < TODAY;
    var hasDetails = subs.length > 0 || chs.length > 0;
    var open = !!(openSubs[task.id] && hasDetails);

    return '<div class="db-task ' + (isTop ? 'top ' : '') + (done ? 'done' : '') + '" data-id="' + esc(task.id) + '"' + (drag ? ' draggable="true" data-dnd="' + esc(task.id) + '"' : '') + '>' +
      '<button class="chk" data-act="toggle" role="checkbox" aria-checked="' + done + '" aria-label="' + esc(L('Mark task as done', 'تحديد المهمة كمكتملة')) + '"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg></button>' +
      '<div class="db-tx">' +
        '<span class="t" data-act="edit">' + esc(task.title) + '</span>' +
        '<div class="db-meta">' +
          '<span><i class="dot" style="--c:' + esc(cat.color) + '"></i>' + esc(catName(cat)) + '</span>' +
          '<span class="badge ' + prBadgeClass(task.priority) + '">' + esc(prLabel(task.priority)) + '</span>' +
          '<span class="badge b-n">' + esc(qLabel(task.quadrant)) + '</span>' +
          '<span class="diff-pill d' + (task.difficulty || 3) + '">' + L('Diff ', 'صعوبة ') + (task.difficulty || 3) + '/5</span>' +
          (task.dueDate && task.dueDate !== TODAY ? '<span class="db-meta-item num-tab' + (overdue ? ' overdue-txt' : '') + '"><svg class="ico"><use href="#i-cal"/></svg>' + esc(fmtDay(task.dueDate)) + '</span>' : '') +
          (task.repeat && task.repeat !== 'none' ? '<span class="db-meta-item" title="' + esc(L('Repeats', 'متكررة')) + '"><svg class="ico"><use href="#i-repeat"/></svg></span>' : '') +
          (task.estimatedMin ? '<span class="db-meta-item num-tab"><svg class="ico"><use href="#i-clock"/></svg>' + (task.actualMin ? esc(fmtDur(task.actualMin)) + ' / ' : '') + esc(fmtDur(task.estimatedMin)) + '</span>' : '') +
          (chs.length ? '<button type="button" class="badge num-tab" data-act="subs" aria-expanded="' + open + '" style="cursor:pointer"><svg class="ico" style="width:12px;height:12px"><use href="#i-book"/></svg>' + chsDone + '/' + chs.length + ' ' + L('chapters', 'شباتر') + '</button>' : '') +
          (subs.length ? '<button type="button" class="db-meta-item num-tab" data-act="subs" aria-expanded="' + open + '" style="cursor:pointer"><svg class="ico"><use href="#i-checksq"/></svg>' + subsDone + '/' + subs.length + '</button>' : '') +
          (goal ? '<span class="db-meta-item"><svg class="ico"><use href="#i-target"/></svg>' + esc(goal.title.slice(0, 22)) + (goal.title.length > 22 ? '…' : '') + '</span>' : '') +
        '</div>' +
        (open ? '<div class="subs">' +
          chs.map(function(ch, idx){
            return '<label class="ms-item" style="justify-content:space-between;gap:8px;padding:4px 6px;border-radius:8px;background:var(--surface-2)">' +
              '<span style="display:flex;align-items:center;gap:7px;min-width:0"><input type="checkbox" ' + (ch.done ? 'checked' : '') + ' data-ch-task="' + esc(task.id) + '" data-ch-id="' + esc(ch.id) + '"> <span style="' + (ch.done ? 'text-decoration:line-through;opacity:.6' : '') + '"><strong>' + L('Ch ', 'شابتر ') + (idx + 1) + ':</strong> ' + esc(ch.name) + '</span></span>' +
              '<span style="display:flex;align-items:center;gap:6px;flex:none"><span class="diff-pill d' + ch.difficulty + '">' + ch.difficulty + '/5</span><span class="ch-meta-pill num-tab">' + esc(fmtDur(ch.estimatedMin)) + '</span></span>' +
            '</label>';
          }).join('') +
          subs.map(function(s){
            return '<label class="ms-item"><input type="checkbox" ' + (s.done ? 'checked' : '') + ' data-sub-task="' + esc(task.id) + '" data-sub-id="' + esc(s.id) + '"> <span>' + esc(s.title) + '</span></label>';
          }).join('') +
        '</div>' : '') +
      '</div>' +
      '<div class="db-task-acts">' +
        (done ? '' : '<button class="db-ib" data-act="focus" aria-label="' + esc(L('Focus on this task', 'ركّز على هذه المهمة')) + '" title="' + esc(L('Focus on this task', 'ركّز على هذه المهمة')) + '"><svg class="ico"><use href="#i-play"/></svg></button>') +
        '<button class="db-ib ' + (task.isTop3 ? 'on' : '') + '" data-act="star" aria-pressed="' + !!task.isTop3 + '" aria-label="' + esc(L('Top priority', 'أولوية قصوى')) + '"><svg class="ico"><use href="#i-star"/></svg></button>' +
        '<button class="db-ib" data-act="edit" aria-label="' + esc(L('Edit task', 'تعديل المهمة')) + '"><svg class="ico"><use href="#i-edit"/></svg></button>' +
        '<button class="db-ib" data-act="del" aria-label="' + esc(L('Delete task', 'حذف المهمة')) + '"><svg class="ico"><use href="#i-trash"/></svg></button>' +
      '</div>' +
    '</div>';
  }

  function emptyOrSearch(msgEn, msgAr){
    var q = searchQuery.trim();
    return '<div class="db-empty">' + (q ? esc(L('No results for “' + q + '”', 'ملقيناش نتائج عن “' + q + '”')) : (state.tasks.length ? L(msgEn, msgAr) : L('Add your first task to get started.', 'ابدأ بإضافة أول مهمة.'))) + '</div>';
  }

  function renderOverview(){
    var q = sq();
    var todayTasks = state.tasks.filter(function(x){ return x.dueDate === TODAY && taskMatch(x, q); }).sort(sortTasks);
    var tops = todayTasks.filter(function(x){ return x.isTop3; });
    var rest = todayTasks.filter(function(x){ return !x.isTop3; });

    var futureCount = state.tasks.filter(function(x){ return x.status !== 'done' && x.dueDate && x.dueDate > TODAY; }).length;
    $('topCount').textContent = tops.length + '/3 ' + L('top priorities', 'أولويات قصوى');
    $('restCount').textContent = rest.length + (futureCount ? ' · ' + L(futureCount + ' upcoming in Planner', futureCount + ' مهام قادمة في المخطط') : '');
    $('topList').innerHTML = tops.length ? tops.map(function(x){ return taskRowHTML(x, true); }).join('') : emptyOrSearch('Star up to 3 top priorities for today', 'حدّد حتى 3 مهام كأولويات قصوى لليوم');
    $('otherList').innerHTML = rest.length ? rest.map(function(x){ return taskRowHTML(x, false); }).join('') : emptyOrSearch('No extra tasks for today', 'لا توجد مهام إضافية لليوم');

    var slotted = state.tasks.filter(function(x){ return x.dueDate === TODAY && x.timeSlot; }).sort(function(a, b){ return a.timeSlot.localeCompare(b.timeSlot); });
    var nowHM = pad(new Date().getHours()) + ':' + pad(new Date().getMinutes());
    $('sch').innerHTML = slotted.length ? slotted.map(function(x){
      var cat = catObj(x.categoryId);
      return '<div class="db-slot ' + (x.status === 'in_progress' ? 'now' : '') + '">' +
        '<time class="num-tab">' + esc(x.timeSlot) + '</time>' +
        '<div style="--c:' + esc(cat.color) + (x.status === 'done' ? ';opacity:.55' : '') + '">' + esc(x.title) + '<small>' + esc(catName(cat)) + ' · ' + (x.estimatedMin || 30) + L(' min', ' دقيقة') + (x.status !== 'done' && x.timeSlot < nowHM ? ' · ' + L('started', 'بدأت') : '') + '</small></div>' +
      '</div>';
    }).join('') : '<div class="db-empty">' + L('Assign a time slot to tasks to see your schedule', 'أضف وقتاً محدداً لمهامك لعرض الجدول الزمني') + '</div>';

    var activeHabits = state.habits.filter(function(h){ return !h.paused && (!q || normText(h.title).indexOf(q) > -1); });
    $('overviewHabits').innerHTML = activeHabits.length ? activeHabits.map(function(h){
      var done = !!h.history[6];
      return '<div class="hb-mini ' + (done ? 'done' : '') + '">' +
        '<div><strong style="font-size:13.5px">' + esc(h.title) + '</strong><div class="db-meta-item" style="font-size:12px;color:var(--tx2);margin-top:2px"><svg class="ico"><use href="#i-flame"/></svg>' + nfmt(h.streak) + L(' day streak', ' يوم متتالي') + '</div></div>' +
        '<button class="btn btn-sm ' + (done ? 'btn-p' : '') + '" data-habit-toggle="' + esc(h.id) + '" aria-pressed="' + done + '">' + (done ? '<svg class="ico"><use href="#i-check"/></svg><span>' + L('Done', 'تم') + '</span>' : L('Check', 'تسجيل')) + '</button>' +
      '</div>';
    }).join('') : '<div class="db-empty">' + L('No habits yet — add a habit to track', 'لا توجد عادات بعد — أضف عادة للبدء') + '</div>';

    renderMiniCalendar();

    var hours = state.week.hours, wHrs = sum(hours), todayIdx = monIdx(TODAY);
    var wPct = Math.min(100, Math.round((wHrs / state.user.weeklyTargetHours) * 100));
    $('wPct').textContent = wPct + '%';
    $('wBar').style.setProperty('--w', wPct + '%');
    var wOfEl = document.querySelector('[data-i18n="week.of"]');
    if (wOfEl) wOfEl.textContent = L('of weekly goal (' + state.user.weeklyTargetHours + 'h)', 'من هدف الأسبوع (' + state.user.weeklyTargetHours + ' ساعة)');

    var gb = $('wGrowthBadge');
    var expected = state.prevWeekHours * (todayIdx + 1) / 7;
    if (state.prevWeekHours > 0 && expected > 0){
      var gp = Math.round((wHrs / expected - 1) * 100);
      gb.hidden = false; gb.textContent = (gp >= 0 ? '+' : '') + gp + '%';
      gb.classList.toggle('b-g', gp >= 0); gb.classList.toggle('b-r', gp < 0);
    } else gb.hidden = true;

    var maxH = Math.max.apply(null, hours.concat([5]));
    var dayFmt = new Intl.DateTimeFormat(loc(), { weekday:'short' });
    $('bars').innerHTML = hours.map(function(h, idx){
      var pctH = Math.max(8, Math.round((h / maxH) * 100));
      var cls = idx === todayIdx ? 'hi' : (idx > todayIdx ? 'fut' : '');
      var valLabel = h + L('h', ' س');
      return '<i class="' + cls + '" style="--h:' + pctH + '%;--bi:' + idx + '" data-v="' + valLabel + '" title="' + valLabel + '"></i>';
    }).join('');
    $('days').innerHTML = hours.map(function(_, i){ return '<span>' + dayFmt.format(new Date(2024, 0, 1 + i)) + '</span>'; }).join('');

    $('goalList').innerHTML = state.goals.length ? state.goals.slice(0, 3).map(function(g){
      var pct = Math.min(100, Math.round((g.current / g.target) * 100));
      return '<div class="gl"><span><span>' + esc(g.title) + '</span><b class="num-tab">' + pct + '%</b></span><div class="pb"><i style="--w:' + pct + '%"></i></div></div>';
    }).join('') : '<div class="db-empty">' + L('No active goals yet', 'لا توجد أهداف نشطة بعد') + '</div>';

    var od = state.tasks.filter(function(x){ return x.status !== 'done' && x.dueDate && x.dueDate < TODAY; });
    $('odCount').textContent = od.length;
    $('odList').innerHTML = od.length ? od.map(function(x){
      return '<div class="row">' +
        '<span class="tx-col"><strong>' + esc(x.title) + '</strong><small>' + L('Due: ', 'موعدها: ') + esc(fmtDay(x.dueDate)) + '</small></span>' +
        '<button class="btn btn-sm" data-resched="' + esc(x.id) + '" data-to="today">' + L('Today', 'اليوم') + '</button>' +
        '<button class="btn btn-sm" data-resched="' + esc(x.id) + '" data-to="tomorrow">' + L('Tomorrow', 'غداً') + '</button>' +
      '</div>';
    }).join('') : '<div class="db-empty">' + L('Zero overdue tasks', 'لا توجد مهام متأخرة') + '</div>';
  }

  function renderMiniCalendar(){
    var now = new Date(), y = now.getFullYear(), m = now.getMonth();
    var f = new Intl.DateTimeFormat(loc(), { weekday:'narrow' });
    var st = lang === 'ar' ? 6 : 1, h = '';
    for (var i = 0; i < 7; i++) h += '<span class="w">' + f.format(new Date(2024, 0, 7 + ((st + i) % 7))) + '</span>';
    var lead = (new Date(y, m, 1).getDay() - st + 7) % 7, dim = new Date(y, m + 1, 0).getDate(), pv = new Date(y, m, 0).getDate();
    for (var p = lead - 1; p >= 0; p--) h += '<span class="o num-tab">' + nfmt(pv - p) + '</span>';
    for (var d = 1; d <= dim; d++){
      var iso = y + '-' + pad(m + 1) + '-' + pad(d);
      var hasTask = state.tasks.some(function(x){ return x.dueDate === iso && x.status !== 'done'; });
      h += '<span class="num-tab ' + (d === now.getDate() ? 't ' : '') + (hasTask ? 'has-t' : '') + '" data-cal-day="' + iso + '" title="' + esc(L('Add a task on this day', 'أضف مهمة في هذا اليوم')) + '">' + nfmt(d) + '</span>';
    }
    $('calGrid').innerHTML = h;
    $('calTitle').textContent = new Intl.DateTimeFormat(loc(), { month:'long', year:'numeric' }).format(now);
  }

  /* ==================== 8. PLANNER (5 VIEWS) ==================== */
  function getFilteredTasks(){
    var c = $('fCat').value, st = $('fStatus').value, hz = $('fHorizon').value, q = sq();
    return state.tasks.filter(function(x){
      if (c !== 'all' && x.categoryId !== c) return false;
      if (st !== 'all' && x.status !== st) return false;
      if (hz === 'today' && x.dueDate !== TODAY) return false;
      if (hz === 'overdue' && !(x.status !== 'done' && x.dueDate && x.dueDate < TODAY)) return false;
      if (hz === 'week' && (x.dueDate < TODAY || x.dueDate > isoDate(7))) return false;
      return taskMatch(x, q);
    });
  }


  /* ==================== 8A. OPERATIONS RESEARCH SMART PLANNER ==================== */
  function timeToMin(hhmm){
    var p = String(hhmm || '09:00').split(':');
    var h = parseInt(p[0], 10), m = parseInt(p[1], 10);
    return (isNaN(h) ? 9 : h) * 60 + (isNaN(m) ? 0 : m);
  }
  function minToTime(mins){
    var h = Math.floor(mins / 60) % 24, m = mins % 60;
    return pad(h) + ':' + pad(m);
  }

  function fmtDur(mins){
    var m = Math.max(0, Math.round(mins || 0));
    var h = Math.floor(m / 60), r = m % 60;
    if (lang === 'ar') {
      if (h && r) return h + ' س ' + r + ' د';
      if (h) return h === 1 ? 'ساعة' : (h === 2 ? 'ساعتين' : h + ' ساعات');
      return r + ' دقيقة';
    }
    if (h && r) return h + 'h ' + r + 'm';
    if (h) return h + 'h';
    return r + 'm';
  }

  function buildORPlan(cfg, unfinishedOnly){
    var start = cfg.startDate || TODAY;
    var end = cfg.endDate && cfg.endDate >= start ? cfg.endDate : addDays(start, 6);
    var totalDays = Math.min(45, Math.max(1, daysBetween(start, end) + 1));
    var planMode = cfg.planMode === 'tasks' ? 'tasks' : 'hours';
    var startMin = timeToMin(cfg.startHour || '09:00');
    var dailyCapTasks = Math.max(1, parseInt(cfg.dailyTasks, 10) || 3);
    var dailyCapMin = planMode === 'tasks'
      ? Math.max(60, 1440 - startMin)
      : Math.max(30, Math.round((parseFloat(cfg.dailyHours) || 4) * 60));
    var strategy = cfg.strategy || 'balanced';

    // Exclude auto-generated OR child tasks if their parent task still exists
    var existingIds = {};
    (state.tasks || []).forEach(function(tk){ existingIds[tk.id] = true; });

    var pendingTasks = (state.tasks || []).filter(function(tk){
      if (tk.status === 'done') return false;
      if (tk.orGenerated && tk.parentTaskId && existingIds[tk.parentTaskId]) return false;
      return true;
    });

    var filteredTasks = pendingTasks.filter(function(tk){
      if (unfinishedOnly) return !tk.dueDate || tk.dueDate <= end;
      return !tk.dueDate || (tk.dueDate >= start && tk.dueDate <= end) || tk.dueDate < start;
    });
    var usedFallbackAllPending = false;
    if (!filteredTasks.length && pendingTasks.length) {
      filteredTasks = pendingTasks.slice();
      usedFallbackAllPending = true;
    }

    // Expand tasks with chapters into individual chapter units for OR scheduling
    var candidates = [];
    filteredTasks.forEach(function(tk, tkSeq){
      var prW = tk.priority === 'h' ? 3 : (tk.priority === 'm' ? 2 : 1);
      var due = tk.dueDate || end;
      var daysToDue = Math.max(0.5, daysBetween(start, due) + 1);
      var isOverdue = due < TODAY;
      var chs = Array.isArray(tk.chapters) ? tk.chapters : [];
      var taskDiff = tk.difficulty || 3;
      var taskUrgency = (isOverdue ? 60 : 0) + (36 / daysToDue) + (prW * 12);
      if (strategy === 'deadline') taskUrgency += (50 / daysToDue);
      else if (strategy === 'hardest_first') taskUrgency += (taskDiff * 10);
      else taskUrgency += (taskDiff * 4);

      if (chs.length > 0) {
        chs.forEach(function(ch, idx){
          if (ch.done) return;
          var diff = ch.difficulty || taskDiff;
          var rem = Math.max(15, ch.estimatedMin || 60);
          candidates.push({
            task: tk,
            taskSeq: tkSeq,
            chapterId: ch.id,
            chapterIndex: idx + 1,
            chapterTotal: chs.length,
            chapterName: ch.name,
            unitTitle: tk.title + ' — ' + L('Ch ', 'شابتر ') + (idx + 1) + ': ' + ch.name,
            remMin: rem,
            prW: prW,
            diff: diff,
            due: due,
            isOverdue: isOverdue,
            taskScore: taskUrgency,
            remAfterMin: 0
          });
        });
      } else {
        var rem = Math.max(15, (tk.estimatedMin || 30) - (tk.actualMin || 0));
        candidates.push({
          task: tk,
          taskSeq: tkSeq,
          chapterId: '',
          chapterIndex: 0,
          chapterTotal: 0,
          chapterName: '',
          unitTitle: tk.title,
          remMin: rem,
          prW: prW,
          diff: taskDiff,
          due: due,
          isOverdue: isOverdue,
          taskScore: taskUrgency,
          remAfterMin: 0
        });
      }
    });

    // Keep chapters of the same task strictly ordered from first to last
    candidates.sort(function(a, b){
      if (a.task.id === b.task.id) return a.chapterIndex - b.chapterIndex;
      if (Math.abs(b.taskScore - a.taskScore) > 0.5) return b.taskScore - a.taskScore;
      if (a.due !== b.due) return a.due < b.due ? -1 : 1;
      return a.taskSeq - b.taskSeq;
    });

    // Compute remaining minutes and count of subsequent chapters in the same task
    var taskRemMap = {};
    var taskRemCntMap = {};
    for (var ci = candidates.length - 1; ci >= 0; ci--) {
      var cItem = candidates[ci];
      if (cItem.chapterId) {
        cItem.remAfterMin = taskRemMap[cItem.task.id] || 0;
        cItem.remAfterCount = taskRemCntMap[cItem.task.id] || 0;
        taskRemMap[cItem.task.id] = cItem.remAfterMin + cItem.remMin;
        taskRemCntMap[cItem.task.id] = cItem.remAfterCount + 1;
      } else {
        cItem.remAfterCount = 0;
      }
    }

    var days = [];
    for (var i = 0; i < totalDays; i++){
      var iso = addDays(start, i);
      days.push({ date: iso, usedMin: 0, capMin: dailyCapMin, usedTasks: 0, capTasks: dailyCapTasks, items: [], lastCat: '', hardCount: 0 });
    }

    var totalAllReqMin = sum(candidates.map(function(c){ return c.remMin; }));
    var idealDayMin = Math.max(30, Math.ceil(totalAllReqMin / totalDays));
    var idealDayTasks = Math.max(1, Math.ceil(candidates.length / totalDays));
    var taskMinDayIdx = {};
    var unplaced = [];
    var missedDeadlineUnits = 0;
    var reasons = [];

    candidates.forEach(function(cand){
      var tk = cand.task;
      var remaining = cand.remMin;
      var chosenParts = [];
      var minD = cand.chapterId ? (taskMinDayIdx[tk.id] || 0) : 0;

      // Try single-day placement first, prioritizing days on or before deadline (cand.due)
      // and never placing a chapter on a day earlier than the previous chapter of the same task
      var singleBestIdx = -1;
      var singleBestCost = Infinity;
      if (remaining <= dailyCapMin && minD < days.length) {
        for (var pass = 0; pass < 2 && singleBestIdx < 0; pass++) {
          var enforceDue = (pass === 0);
          for (var d = minD; d < days.length; d++){
            var day = days[d];
            if (enforceDue && day.date > cand.due) continue;
            if (planMode === 'tasks' && day.usedTasks >= day.capTasks) continue;
            var breakMin = day.items.length > 0 ? 10 : 0;
            var neededMin = remaining + breakMin;
            if (day.usedMin + neededMin > day.capMin) continue;
            if (day.items.length > 0 && startMin + day.usedMin + neededMin > 1440) continue;

            var loadRatio = planMode === 'tasks' ? (day.usedTasks / day.capTasks) : (day.usedMin / day.capMin);
            var latePenalty = day.date > cand.due ? (daysBetween(cand.due, day.date) * 120) : 0;
            var hardPenalty = (cand.diff >= 4 && day.hardCount >= 1) ? 20 * day.hardCount : 0;
            var overIdealRatio = planMode === 'tasks'
              ? Math.max(0, (day.usedTasks + 1) - idealDayTasks) / day.capTasks
              : Math.max(0, (day.usedMin + neededMin) - idealDayMin) / day.capMin;
            var overIdealPenalty = overIdealRatio * 40;
            var catPenalty = (day.lastCat && day.lastCat === tk.categoryId && (strategy !== 'balanced' || overIdealRatio > 0)) ? 10 : 0;
            var dayOrderBias = d * 2.5;

            var starvePenalty = 0;
            if (cand.chapterId && cand.remAfterCount > 0 && d > minD) {
              if (planMode === 'tasks') {
                var tasksCapAfter = Math.max(0, day.capTasks - (day.usedTasks + 1));
                for (var kt = d + 1; kt < days.length; kt++) {
                  if (enforceDue && days[kt].date > cand.due) break;
                  tasksCapAfter += Math.max(0, days[kt].capTasks - days[kt].usedTasks);
                }
                if (tasksCapAfter < cand.remAfterCount) starvePenalty = 1000;
              } else {
                var capAfter = Math.max(0, day.capMin - (day.usedMin + neededMin));
                for (var k = d + 1; k < days.length; k++) {
                  if (enforceDue && days[k].date > cand.due) break;
                  capAfter += Math.max(0, days[k].capMin - days[k].usedMin - (days[k].items.length > 0 ? 10 : 0));
                }
                if (capAfter < cand.remAfterMin) starvePenalty = 1000;
              }
            }

            var cost = latePenalty + hardPenalty + catPenalty + dayOrderBias + starvePenalty +
              (strategy === 'balanced' ? (overIdealPenalty + loadRatio * 10) : (loadRatio * 15));
            if (cost < singleBestCost){ singleBestCost = cost; singleBestIdx = d; }
          }
        }
      }

      if (singleBestIdx > -1) {
        var chosen = days[singleBestIdx];
        var chosenBreak = chosen.items.length > 0 ? 10 : 0;
        var slotStart = startMin + chosen.usedMin + chosenBreak;
        var isLate = chosen.date > cand.due;
        if (isLate) missedDeadlineUnits++;
        var partObj = {
          dayIdx: singleBestIdx,
          date: chosen.date,
          taskId: tk.id,
          chapterId: cand.chapterId,
          chapterName: cand.chapterName,
          baseTitle: cand.unitTitle,
          title: cand.unitTitle,
          categoryId: tk.categoryId,
          priority: tk.priority,
          difficulty: cand.diff,
          dueDate: cand.due,
          isLate: isLate,
          minutes: remaining,
          timeSlot: minToTime(slotStart),
          endTime: minToTime(slotStart + remaining),
          partIndex: 1,
          totalParts: 1,
          isFinalPart: true,
          reason: isLate
            ? L('After deadline — increase daily hours', 'بعد الديدلاين — يُنصح بزيادة الساعات')
            : (cand.isOverdue ? L('Overdue priority', 'متأخرة ولها أولوية') : L('Before deadline (' + fmtDay(cand.due) + ')', 'قبل الديدلاين (' + fmtDay(cand.due) + ')'))
        };
        chosen.items.push(partObj);
        chosen.usedMin += remaining + chosenBreak;
        chosen.usedTasks += 1;
        chosen.lastCat = tk.categoryId;
        if (cand.diff >= 4) chosen.hardCount++;
        if (cand.chapterId) taskMinDayIdx[tk.id] = singleBestIdx;
        remaining = 0;
      } else {
        // Split across days: first pass only days <= cand.due, second pass any days, starting from minD
        var lastSplitDayIdx = minD;
        for (var pass2 = 0; pass2 < 2 && remaining > 0; pass2++) {
          var enforceDue2 = (pass2 === 0);
          for (var d2 = minD; d2 < days.length && remaining > 0; d2++){
            var day2 = days[d2];
            if (enforceDue2 && day2.date > cand.due) continue;
            if (planMode === 'tasks' && day2.usedTasks >= day2.capTasks) continue;
            var brk2 = day2.items.length > 0 ? 10 : 0;
            var freeMin = day2.capMin - day2.usedMin - brk2;
            var timeLeftInDay = 1440 - (startMin + day2.usedMin + brk2);
            freeMin = Math.min(freeMin, timeLeftInDay);
            if (freeMin < 20) continue;

            var chunk = Math.min(remaining, freeMin);
            if (chunk < 15) continue;

            var sStart = startMin + day2.usedMin + brk2;
            var isLate2 = day2.date > cand.due;
            var pObj = {
              dayIdx: d2,
              date: day2.date,
              taskId: tk.id,
              chapterId: cand.chapterId,
              chapterName: cand.chapterName,
              baseTitle: cand.unitTitle,
              title: cand.unitTitle,
              categoryId: tk.categoryId,
              priority: tk.priority,
              difficulty: cand.diff,
              dueDate: cand.due,
              isLate: isLate2,
              minutes: chunk,
              timeSlot: minToTime(sStart),
              endTime: minToTime(sStart + chunk),
              partIndex: chosenParts.length + 1,
              totalParts: 1,
              isFinalPart: false,
              reason: ''
            };
            day2.items.push(pObj);
            day2.usedMin += chunk + brk2;
            day2.usedTasks += 1;
            day2.lastCat = tk.categoryId;
            if (cand.diff >= 4) day2.hardCount++;
            chosenParts.push(pObj);
            lastSplitDayIdx = d2;
            remaining -= chunk;
          }
        }

        if (chosenParts.length > 0) {
          var totP = chosenParts.length;
          var anyLate = false;
          chosenParts.forEach(function(p, idx){
            p.partIndex = idx + 1;
            p.totalParts = totP;
            p.isFinalPart = (idx === totP - 1);
            if (p.isLate) anyLate = true;
            if (totP > 1) {
              p.reason = p.isFinalPart
                ? L('Part ' + p.partIndex + '/' + totP + ' — Finishes here', 'الجزء ' + p.partIndex + '/' + totP + ' — يكتمل هنا')
                : L('Part ' + p.partIndex + '/' + totP + ' — Continue next day', 'الجزء ' + p.partIndex + '/' + totP + ' — يكمل اليوم التالي');
            } else {
              p.reason = p.isLate ? L('After deadline', 'بعد الديدلاين') : L('Before deadline', 'قبل الديدلاين');
            }
          });
          if (anyLate) missedDeadlineUnits++;
        }
        if (cand.chapterId) {
          taskMinDayIdx[tk.id] = remaining > 0 ? days.length : lastSplitDayIdx;
        }
        if (remaining > 0) unplaced.push({ task: tk, unitTitle: cand.unitTitle, remMin: remaining });
      }
    });

    var totalReqMin = sum(candidates.map(function(c){ return c.remMin; }));
    var totalCapMin = totalDays * dailyCapMin;
    var totalCapTasks = totalDays * dailyCapTasks;
    var scheduledSessions = sum(days.map(function(d){ return d.items.length; }));
    var scheduledCount = candidates.length - unplaced.length;
    var utilPct = planMode === 'tasks'
      ? (totalCapTasks ? Math.min(100, Math.round((scheduledCount / totalCapTasks) * 100)) : 0)
      : (totalCapMin ? Math.min(100, Math.round((sum(days.map(function(d){ return d.usedMin; })) / totalCapMin) * 100)) : 0);

    // Compute recommended daily hours or tasks to finish all units before their deadlines
    var maxNeededDailyHours = parseFloat(cfg.dailyHours) || 4;
    var maxNeededDailyTasks = dailyCapTasks;
    var byDeadline = {};
    var byDeadlineCnt = {};
    candidates.forEach(function(c){
      var dKey = c.due < start ? start : c.due;
      byDeadline[dKey] = (byDeadline[dKey] || 0) + c.remMin;
      byDeadlineCnt[dKey] = (byDeadlineCnt[dKey] || 0) + 1;
    });
    var cumMin = 0, cumCnt = 0;
    Object.keys(byDeadline).sort().forEach(function(dKey){
      cumMin += byDeadline[dKey];
      cumCnt += byDeadlineCnt[dKey];
      var availDays = Math.max(1, daysBetween(start, dKey) + 1);
      var reqHrs = (cumMin / 60) / availDays;
      var reqTasks = cumCnt / availDays;
      if (reqHrs > maxNeededDailyHours) maxNeededDailyHours = Math.ceil(reqHrs * 2) / 2;
      if (reqTasks > maxNeededDailyTasks) maxNeededDailyTasks = Math.ceil(reqTasks);
    });

    var feasibleOk = candidates.length > 0 && unplaced.length === 0 && missedDeadlineUnits === 0;
    var feasMsg = !candidates.length
      ? L('No pending tasks or chapters to schedule.', 'لا توجد مهام أو شباتر غير منجزة لجدولتها.')
      : (feasibleOk
          ? L('Feasible Plan ✓ All ' + candidates.length + ' unit(s) finish before their deadlines.', 'خطة ممكنة ✓ تقدر تخلص كل المهام والشباتر (' + candidates.length + ') قبل معاد الديدلاين!')
          : (planMode === 'tasks'
              ? L('Tight Deadline ⚠ Increase daily tasks to ~' + maxNeededDailyTasks + ' task(s)/day or extend end date to finish everything on time.',
                  'الوقت ضيق قبل الديدلاين ⚠ محتاج تزود عدد المهمات اليومية إلى حوالي ' + maxNeededDailyTasks + ' مهمة/يوم أو تمد الفترة عشان تلحق تخلص كله في معاده.')
              : L('Tight Deadline ⚠ Increase daily study hours to ~' + maxNeededDailyHours + 'h/day or extend end date to finish everything on time.',
                  'الوقت ضيق قبل الديدلاين ⚠ محتاج تزود ساعات المذاكرة اليومية إلى حوالي ' + maxNeededDailyHours + ' ساعة/يوم أو تمد الفترة عشان تلحق تخلص كله في معاده.')));

    if (!candidates.length) {
      reasons.push(L(
        'No pending (To-Do) tasks found. Add at least one task or chapter to generate a schedule.',
        'لا توجد مهام غير منجزة دلوقتي. أضف مهمة أو مادة بشباترها لتوليد خطة المذاكرة.'
      ));
    } else if (usedFallbackAllPending) {
      reasons.push(L(
        'No tasks fell inside the selected dates, so all ' + candidates.length + ' pending study unit(s) were included.',
        'لم تكن هناك مهام داخل الفترة المحددة، فتم تضمين كل الوحدات غير المنجزة (' + candidates.length + ').'
      ));
    }
    if (candidates.length) {
      reasons.push(planMode === 'tasks'
        ? L('Quantity Mode (By Tasks): up to ' + dailyCapTasks + ' task(s)/chapter(s) per day.', 'وضع الكم (بعدد المهمات): بحد أقصى ' + dailyCapTasks + ' مهمة/شابتر في اليوم.')
        : L('Quality Mode (By Hours): within ' + (parseFloat(cfg.dailyHours) || 4) + 'h/day study budget.', 'وضع الكيف (بعدد الساعات): في حدود ' + (parseFloat(cfg.dailyHours) || 4) + ' ساعة مذاكرة يومياً.'));
      reasons.push(L(
        'Scheduled ' + scheduledCount + '/' + candidates.length + ' unit(s) into ' + scheduledSessions + ' session(s) across ' + totalDays + ' days (' + utilPct + '% capacity).',
        'تم توزيع ' + scheduledCount + ' من أصل ' + candidates.length + ' وحدة/شابتر على ' + scheduledSessions + ' جلسة خلال ' + totalDays + ' أيام (استغلال ' + utilPct + '% من السعة).'
      ));
    }
    if (strategy === 'balanced'){
      reasons.push(L(
        'Balanced workload: spreads hard chapters across days while respecting each subject deadline.',
        'توزيع متوازن: يمنع تكديس الشباتر الصعبة في يوم واحد مع الالتزام بموعد تسليم كل مادة.'
      ));
    } else if (strategy === 'deadline'){
      reasons.push(L(
        'Earliest-Due-Date (EDD): prioritizes closest exams/deadlines first.',
        'أولوية الديدلاين (EDD): يبدأ بالمواد والأقسام الأقرب للامتحان أو التسليم.'
      ));
    } else {
      reasons.push(L(
        'Hardest-First: places high-difficulty chapters in your peak morning hours.',
        'الأصعب أولاً: يضع الشباتر الأصعب في ساعات التركيز الأولى.'
      ));
    }

    return {
      id: uid('plan'),
      createdAt: new Date().toISOString(),
      config: Object.assign({}, cfg, { startDate: start, endDate: end }),
      days: days,
      unplaced: unplaced,
      missedDeadlineUnits: missedDeadlineUnits,
      feasibility: { ok: feasibleOk, message: feasMsg, recommendedDailyHours: maxNeededDailyHours },
      scheduledCount: scheduledCount,
      scheduledSessions: scheduledSessions,
      totalCandidates: candidates.length,
      totalReqMin: totalReqMin,
      totalCapMin: totalCapMin,
      utilPct: utilPct,
      reasons: reasons
    };
  }

  function applyORPlan(plan){
    if (!plan || !plan.days) return;
    if (!plan.scheduledSessions) {
      toast(L('No pending tasks to schedule — add a task first.', 'لا توجد مهام غير منجزة لجدولتها — أضف مهمة أولاً.'));
      return;
    }
    if (!Array.isArray(state.smartPlans)) state.smartPlans = [];

    // Remove previous uncompleted OR-generated child sessions to prevent duplicates
    state.tasks = state.tasks.filter(function(tk){
      return !(tk.orGenerated && tk.status !== 'done');
    });

    // Group scheduled sessions by (taskId + chapterId)
    var byUnit = {};
    plan.days.forEach(function(day){
      day.items.forEach(function(item){
        var k = item.taskId + '::' + (item.chapterId || '');
        if (!byUnit[k]) byUnit[k] = [];
        byUnit[k].push(item);
      });
    });

    var applied = 0;
    Object.keys(byUnit).forEach(function(uKey){
      var parts = byUnit[uKey];
      if (!parts.length) return;
      var first = parts[0];
      var tk = taskById(first.taskId);
      if (!tk) return;

      // If parent task has chapters, spawn clean daily chapter study sessions linked to parentTaskId & chapterId
      if (first.chapterId) {
        parts.forEach(function(part){
          var titleStr = parts.length > 1
            ? (part.baseTitle + ' (' + part.partIndex + '/' + part.totalParts + ')')
            : part.baseTitle;
          state.tasks.push({
            id: uid('t'),
            title: titleStr,
            description: tk.description || '',
            categoryId: tk.categoryId,
            priority: tk.priority,
            quadrant: tk.quadrant || 'q2',
            status: 'todo',
            isTop3: false,
            dueDate: part.date,
            startDate: part.date,
            timeSlot: part.timeSlot,
            estimatedMin: part.minutes,
            actualMin: 0,
            difficulty: part.difficulty || tk.difficulty || 3,
            repeat: 'none',
            goalId: tk.goalId || '',
            subtasks: [],
            chapters: [],
            parentTaskId: tk.id,
            chapterId: part.chapterId,
            orGenerated: true,
            xp: 0,
            goalCounted: false
          });
          applied++;
        });
      } else {
        var cleanBase = String(tk.title || '').replace(/\s*\(\d+\/\d+\)\s*$/, '');
        if (parts.length === 1) {
          tk.dueDate = parts[0].date;
          tk.timeSlot = parts[0].timeSlot;
          applied++;
        } else {
          tk.title = cleanBase + ' (1/' + parts.length + ')';
          tk.dueDate = parts[0].date;
          tk.timeSlot = parts[0].timeSlot;
          tk.estimatedMin = parts[0].minutes;
          tk.actualMin = 0;
          applied++;
          for (var p = 1; p < parts.length; p++) {
            var part2 = parts[p];
            state.tasks.push({
              id: uid('t'),
              title: cleanBase + ' (' + (p + 1) + '/' + parts.length + ')',
              description: tk.description || '',
              categoryId: tk.categoryId,
              priority: tk.priority,
              quadrant: tk.quadrant || 'q2',
              status: 'todo',
              isTop3: false,
              dueDate: part2.date,
              startDate: part2.date,
              timeSlot: part2.timeSlot,
              estimatedMin: part2.minutes,
              actualMin: 0,
              difficulty: tk.difficulty || 3,
              repeat: 'none',
              goalId: tk.goalId || '',
              subtasks: [],
              chapters: [],
              orGenerated: true,
              parentTaskId: tk.id,
              xp: 0,
              goalCounted: false
            });
            applied++;
          }
        }
      }
    });

    plan.applied = true;
    state.orConfig = Object.assign({}, plan.config);
    syncAllTaskReminders();
    state.smartPlans.unshift({
      id: plan.id,
      createdAt: plan.createdAt,
      startDate: plan.config.startDate,
      endDate: plan.config.endDate,
      scheduledCount: applied,
      utilPct: plan.utilPct,
      reasons: plan.reasons
    });
    var todayTopCount = state.tasks.filter(function(x){ return x.dueDate === TODAY && x.isTop3 && x.status !== 'done'; }).length;
    if (todayTopCount === 0){
      state.tasks.filter(function(x){ return x.dueDate === TODAY && x.status !== 'done'; })
        .sort(sortTasks)
        .slice(0, 3)
        .forEach(function(x){ x.isTop3 = true; });
    }
    state.smartPlans = state.smartPlans.slice(0, 10);
    saveState();
    pushRemote();
    renderAll();
    toast(
      L('Plan applied! Today\'s sessions are on your Dashboard, and upcoming days are in Smart Planner.', 'تم اعتماد الخطة! جلسات النهاردة ظهرت في الرئيسية، وبكرة والأيام الجاية في المخطط الذكي.'),
      { label: L('View Today', 'عرض مهام اليوم'), run: function(){ switchView('overview'); } }
    );
  }

  function renderOptCard(){
    var box = $('optCard');
    if (!box) return;
    var cfg = state.orConfig || { startDate: TODAY, endDate: isoDate(6), planMode: 'hours', dailyHours: 4, dailyTasks: 3, startHour: '09:00', strategy: 'balanced' };
    var pMode = cfg.planMode === 'tasks' ? 'tasks' : 'hours';
    var plan = lastORPreview;

    var html = '<div class="or-head">' +
      '<div><h2>' + L('Operations Research Smart Scheduler', 'المخطط الذكي (بحوث العمليات)') + '</h2>' +
      '<small style="color:var(--tx2)">' + L('Distributes subjects & chapters in order by your daily hours or task count so you finish before every deadline.', 'يوزع المواد والشباتر بالترتيب حسب ساعاتك المتاحة أو عدد المهمات اليومي عشان تخلص قبل الديدلاين.') + '</small></div>' +
      '<span class="badge">' + L('OR Engine', 'محرك بحوث العمليات') + '</span>' +
    '</div>' +
    '<form id="orForm">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:12px">' +
        '<span style="font-size:var(--fs-xs);font-weight:700;color:var(--tx2)">' + L('Planning Basis (Quality vs. Quantity):', 'طريقة إنشاء الخطة (الكيف أم الكم):') + '</span>' +
        '<div class="seg" id="orModeSeg" role="group" aria-label="' + esc(L('Planning Mode', 'طريقة التوزيع')) + '">' +
          '<button type="button" data-or-mode="hours" class="' + (pMode === 'hours' ? 'on' : '') + '"><svg class="ico"><use href="#i-clock"/></svg><span>' + L('Quality (By Hours)', 'الكيف (بعدد الساعات)') + '</span></button>' +
          '<button type="button" data-or-mode="tasks" class="' + (pMode === 'tasks' ? 'on' : '') + '"><svg class="ico"><use href="#i-checksq"/></svg><span>' + L('Quantity (By Tasks)', 'الكم (بعدد المهمات)') + '</span></button>' +
        '</div>' +
      '</div>' +
      '<input type="hidden" id="orPlanMode" value="' + pMode + '">' +
      '<div class="or-controls">' +
        '<div class="f-grp"><label for="orStart">' + L('Start Date', 'من تاريخ') + '</label><input type="date" id="orStart" value="' + esc(cfg.startDate || TODAY) + '"></div>' +
        '<div class="f-grp"><label for="orEnd">' + L('End Date', 'إلى تاريخ') + '</label><input type="date" id="orEnd" value="' + esc(cfg.endDate || isoDate(6)) + '"></div>' +
        '<div class="f-grp" id="orHoursGrp"' + (pMode === 'tasks' ? ' hidden' : '') + '><label for="orHours">' + L('Daily Study Hours', 'ساعات المذاكرة يومياً') + '</label><input type="number" id="orHours" min="1" max="16" step="0.5" value="' + esc(cfg.dailyHours || 4) + '"></div>' +
        '<div class="f-grp" id="orTasksGrp"' + (pMode === 'hours' ? ' hidden' : '') + '><label for="orDailyTasks">' + L('Tasks / Chapters per Day', 'عدد المهمات / الشباتر يومياً') + '</label><input type="number" id="orDailyTasks" min="1" max="20" step="1" value="' + esc(cfg.dailyTasks || 3) + '"></div>' +
        '<div class="f-grp"><label for="orStartHr">' + L('Day Starts At', 'بداية اليوم') + '</label><input type="time" id="orStartHr" value="' + esc(cfg.startHour || '09:00') + '"></div>' +
        '<div class="f-grp"><label for="orStrat">' + L('Optimization Mode', 'استراتيجية التوزيع') + '</label><select id="orStrat">' +
          '<option value="balanced" ' + (cfg.strategy === 'balanced' ? 'selected' : '') + '>' + L('Balanced Load & Difficulty', 'توازن بين الحجم والصعوبة') + '</option>' +
          '<option value="deadline" ' + (cfg.strategy === 'deadline' ? 'selected' : '') + '>' + L('Earliest Deadline First', 'الأقرب للديدلاين أولاً') + '</option>' +
          '<option value="hardest_first" ' + (cfg.strategy === 'hardest_first' ? 'selected' : '') + '>' + L('Hardest Chapters First', 'الشباتر الأصعب أولاً') + '</option>' +
        '</select></div>' +
      '</div>' +
      '<div class="or-actions">' +
        '<button type="submit" class="btn btn-p btn-sm"><svg class="ico"><use href="#i-zap"/></svg><span>' + L('Generate Optimal Plan', 'توليد خطة المذاكرة') + '</span></button>' +
        '<button type="button" class="btn btn-sm" id="orReoptBtn"><svg class="ico"><use href="#i-rotate"/></svg><span>' + L('Re-schedule Missed / Unfinished', 'إعادة ترتيب المهام الفائتة') + '</span></button>' +
        (plan && plan.scheduledSessions ? (plan.applied ? '<span class="badge b-g" style="padding:6px 12px">' + L('Added to daily tasks ✓', 'تمت إضافة المهام للأيام تلقائياً ✓') + '</span>' : '<button type="button" class="btn btn-w btn-sm" id="orApplyBtn"><svg class="ico"><use href="#i-check"/></svg><span>' + L('Apply & Save Plan', 'اعتماد وحفظ الخطة') + '</span></button>') : '') +
      '</div>' +
    '</form>';

    if (plan){
      if (plan.feasibility && plan.totalCandidates > 0) {
        html += '<div class="or-feas ' + (plan.feasibility.ok ? '' : 'warn') + '">' +
          '<span>' + esc(plan.feasibility.message) + '</span>' +
        '</div>';
      }
      html += '<div class="or-summary">' +
        '<div class="or-stat"><small>' + L('Study Sessions', 'جلسات المذاكرة') + '</small><strong class="num-tab">' + plan.scheduledSessions + '</strong></div>' +
        '<div class="or-stat"><small>' + L('Units / Chapters', 'الوحدات / الشباتر') + '</small><strong class="num-tab">' + plan.scheduledCount + ' / ' + plan.totalCandidates + '</strong></div>' +
        '<div class="or-stat"><small>' + L('Required Time', 'الوقت المطلوب') + '</small><strong class="num-tab">' + esc(fmtDur(plan.totalReqMin)) + '</strong></div>' +
        '<div class="or-stat"><small>' + L('Utilization', 'نسبة الاستغلال') + '</small><strong class="num-tab">' + plan.utilPct + '%</strong></div>' +
      '</div>' +
      '<div class="or-why"><strong>' + L('Why this schedule?', 'تحليل خطة بحوث العمليات') + '</strong>' +
        plan.reasons.map(function(r){ return '<div>• ' + esc(r) + '</div>'; }).join('') +
      '</div>' +
      '<div>' +
        plan.days.filter(function(d){ return d.items.length > 0; }).map(function(d){
          var dayLabel = d.date === TODAY ? L('Today', 'النهاردة') : (d.date === addDays(TODAY, 1) ? L('Tomorrow', 'بكرة') : fmtDay(d.date));
          var dayCapBadge = (plan.config && plan.config.planMode === 'tasks')
            ? (d.items.length + ' / ' + d.capTasks + ' ' + L('tasks', 'مهام') + ' · ' + fmtDur(d.usedMin))
            : (fmtDur(d.usedMin) + ' / ' + fmtDur(d.capMin));
          return '<div class="or-day-group">' +
            '<div class="or-day-head"><span>' + esc(dayLabel) + ' <small style="color:var(--tx2);font-weight:600">(' + esc(d.date) + ')</small></span><span class="badge num-tab">' + esc(dayCapBadge) + '</span></div>' +
            d.items.map(function(it){
              var cat = catObj(it.categoryId);
              var actionLine = lang === 'ar'
                ? ('ذاكر <strong>' + esc(it.title) + '</strong> لمدة <strong style="color:var(--pr)">' + esc(fmtDur(it.minutes)) + '</strong>')
                : ('Study <strong>' + esc(it.title) + '</strong> for <strong style="color:var(--pr)">' + esc(fmtDur(it.minutes)) + '</strong>');
              return '<div class="or-slot-row" style="' + (it.isLate ? 'border-color:var(--coral)' : '') + '">' +
                '<div><strong class="num-tab" style="color:var(--pr)">' + esc(it.timeSlot) + ' – ' + esc(it.endTime) + '</strong> · ' + actionLine + ' <span class="badge b-n">' + esc(catName(cat)) + '</span> <span class="diff-pill d' + it.difficulty + '">' + L('Diff ', 'صعوبة ') + it.difficulty + '/5</span></div>' +
                '<div style="color:' + (it.isLate ? 'var(--coral)' : 'var(--tx2)') + '">' + esc(it.reason) + '</div>' +
              '</div>';
            }).join('') +
          '</div>';
        }).join('') +
      '</div>';
    }

    box.innerHTML = html;

    var modeSeg = $('orModeSeg');
    if (modeSeg){
      modeSeg.onclick = function(e){
        var b = e.target.closest('button[data-or-mode]');
        if (!b) return;
        var m = b.dataset.orMode === 'tasks' ? 'tasks' : 'hours';
        if ($('orPlanMode')) $('orPlanMode').value = m;
        modeSeg.querySelectorAll('button').forEach(function(x){ x.classList.toggle('on', x === b); });
        if ($('orHoursGrp')) $('orHoursGrp').hidden = (m === 'tasks');
        if ($('orTasksGrp')) $('orTasksGrp').hidden = (m === 'hours');
        state.orConfig = Object.assign({}, state.orConfig || {}, { planMode: m });
      };
    }

    function readOrFormCfg(startOverride){
      return {
        startDate: startOverride || $('orStart').value || TODAY,
        endDate: ($('orEnd') && $('orEnd').value >= (startOverride || $('orStart').value || TODAY)) ? $('orEnd').value : isoDate(6),
        planMode: ($('orPlanMode') && $('orPlanMode').value === 'tasks') ? 'tasks' : 'hours',
        dailyHours: parseFloat($('orHours') && $('orHours').value) || 4,
        dailyTasks: Math.max(1, parseInt($('orDailyTasks') && $('orDailyTasks').value, 10) || 3),
        startHour: ($('orStartHr') && $('orStartHr').value) || '09:00',
        strategy: ($('orStrat') && $('orStrat').value) || 'balanced'
      };
    }

    var form = $('orForm');
    if (form){
      form.onsubmit = function(e){
        e.preventDefault();
        var nextCfg = readOrFormCfg(null);
        state.orConfig = nextCfg;
        lastORPreview = buildORPlan(nextCfg, false);
        if (!lastORPreview.totalCandidates) {
          saveState();
          renderOptCard();
          toast(L('No pending tasks found — add a task first.', 'لا توجد مهام غير منجزة — أضف مهمة أولاً.'));
        } else {
          applyORPlan(lastORPreview);
        }
      };
    }
    if ($('orReoptBtn')){
      $('orReoptBtn').onclick = function(){
        var nextCfg = readOrFormCfg(TODAY);
        state.orConfig = nextCfg;
        lastORPreview = buildORPlan(nextCfg, true);
        applyORPlan(lastORPreview);
      };
    }
    if ($('orApplyBtn')){
      $('orApplyBtn').onclick = function(){ applyORPlan(lastORPreview); };
    }
  }

  function renderPlanner(){
    renderOptCard();
    var tasks = getFilteredTasks();
    var box = $('plannerContent');
    if (!box) return;

    if (plannerView === 'list'){
      tasks.sort(function(a, b){
        var da = a.status === 'done' ? 1 : 0, db = b.status === 'done' ? 1 : 0;
        if (da !== db) return da - db;
        if (a.dueDate !== b.dueDate) return (a.dueDate || '9') < (b.dueDate || '9') ? -1 : 1;
        if ((a.timeSlot || '') !== (b.timeSlot || '')){
          if (!a.timeSlot) return 1; if (!b.timeSlot) return -1;
          return a.timeSlot < b.timeSlot ? -1 : 1;
        }
        return PR_ORDER[a.priority] - PR_ORDER[b.priority];
      });
      box.innerHTML = tasks.length ? tasks.map(function(x){ return taskRowHTML(x, x.isTop3); }).join('') : emptyOrSearch((state.tasks.length ? 'No matching tasks' : 'Add your first task to get started'), (state.tasks.length ? 'لا توجد مهام مطابقة للفلتر' : 'ابدأ بإضافة أول مهمة'));

    } else if (plannerView === 'kanban'){
      var cols = [{ id:'todo', title: t('st.todo') }, { id:'in_progress', title: t('st.prog') }, { id:'done', title: t('st.completed') }];
      box.innerHTML = '<div class="kanban">' + cols.map(function(col){
        var list = tasks.filter(function(x){ return x.status === col.id; }).sort(sortTasks);
        return '<div class="kb-col" data-kb-col="' + col.id + '">' +
          '<div class="kb-head"><span>' + esc(col.title) + '</span><span class="badge b-n num-tab">' + list.length + '</span></div>' +
          (list.length ? list.map(function(x){
            var cat = catObj(x.categoryId);
            return '<div class="kb-card" draggable="true" data-dnd="' + esc(x.id) + '">' +
              '<span class="t">' + esc(x.title) + '</span>' +
              '<div class="db-meta"><span><i class="dot" style="--c:' + esc(cat.color) + '"></i>' + esc(catName(cat)) + '</span><span class="badge ' + prBadgeClass(x.priority) + '">' + esc(prLabel(x.priority)) + '</span><span class="num-tab">' + esc(fmtDay(x.dueDate)) + '</span></div>' +
              '<div class="kb-move">' +
                (col.id !== 'todo' ? '<button data-kb-move="' + esc(x.id) + '" data-to="todo">' + t('st.todo') + '</button>' : '') +
                (col.id !== 'in_progress' ? '<button data-kb-move="' + esc(x.id) + '" data-to="in_progress">' + t('st.prog') + '</button>' : '') +
                (col.id !== 'done' ? '<button data-kb-move="' + esc(x.id) + '" data-to="done">' + t('st.completed') + '</button>' : '') +
              '</div>' +
            '</div>';
          }).join('') : '<div class="db-empty">' + L('Drop tasks here', 'أسقط المهام هنا') + '</div>') +
        '</div>';
      }).join('') + '</div>';

    } else if (plannerView === 'matrix'){
      var quads = [
        { id:'q1', title:t('q.q1'), sub: L('Do immediately', 'نفّذه الآن') },
        { id:'q2', title:t('q.q2'), sub: L('Schedule focus time', 'جدوله في وقتك') },
        { id:'q3', title:t('q.q3'), sub: L('Delegate or minimize', 'فوّضه أو قلص وقته') },
        { id:'q4', title:t('q.q4'), sub: L('Eliminate or defer', 'احذفه أو أجّله') }
      ];
      box.innerHTML = '<div class="matrix">' + quads.map(function(qd){
        var list = tasks.filter(function(x){ return (x.quadrant || 'q2') === qd.id && x.status !== 'done'; }).sort(sortTasks);
        return '<div class="mx-q ' + qd.id + '" data-quad="' + qd.id + '">' +
          '<div class="mx-h"><strong>' + esc(qd.title) + '</strong><small>' + esc(qd.sub) + ' (' + list.length + ')</small></div>' +
          (list.length ? list.map(function(x){ return taskRowHTML(x, false, true); }).join('') : '<div class="db-empty">' + L('Drag tasks here', 'اسحب المهام هنا') + '</div>') +
        '</div>';
      }).join('') + '</div>';

    } else if (plannerView === 'timeline'){
      var hoursList = ['08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00','20:00','21:00','22:00'];
      var todayList = tasks.filter(function(x){ return x.dueDate === TODAY; });
      var unsched = todayList.filter(function(x){ return !x.timeSlot && x.status !== 'done'; });
      function chip(x){
        return '<div draggable="true" data-dnd="' + esc(x.id) + '" data-edit-task="' + esc(x.id) + '"' + (x.status === 'done' ? ' style="opacity:.55;text-decoration:line-through"' : '') + '><strong>' + esc(x.title) + '</strong> <small>(' + (x.estimatedMin || 30) + L('m', 'د') + ')</small></div>';
      }
      box.innerHTML = '<div class="tl-wrap">' +
        '<div class="tl-row"><div class="tl-time">' + L('Unscheduled', 'بدون وقت') + '</div><div class="tl-slot ' + (unsched.length ? 'filled' : '') + '" data-tl-hour="">' +
          (unsched.length ? unsched.map(chip).join('') : '<small style="color:var(--tx3)">' + L('Drag a task here to clear its time', 'اسحب مهمة هنا لإزالة وقتها') + '</small>') + '</div></div>' +
        hoursList.map(function(hr){
          var slotTasks = todayList.filter(function(x){ return (x.timeSlot || '').slice(0, 2) === hr.slice(0, 2); });
          return '<div class="tl-row"><div class="tl-time num-tab">' + hr + '</div><div class="tl-slot ' + (slotTasks.length ? 'filled' : '') + '" data-tl-hour="' + hr + '">' +
            (slotTasks.length ? slotTasks.map(chip).join('') : '<small style="color:var(--tx3)">' + L('Available — drop a task here', 'متاح — أسقط مهمة هنا') + '</small>') +
          '</div></div>';
        }).join('') + '</div>';

    } else if (plannerView === 'calendar'){
      var d0 = new Date(); d0.setDate(1); d0.setMonth(d0.getMonth() + calOffset);
      var y = d0.getFullYear(), m = d0.getMonth(), rtl = lang === 'ar';
      var f = new Intl.DateTimeFormat(loc(), { weekday:'short' });
      var st = rtl ? 6 : 1, lead = (new Date(y, m, 1).getDay() - st + 7) % 7, dim = new Date(y, m + 1, 0).getDate();
      var chevLeft = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>';
      var chevRight = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>';
      var html = '<div class="cal-nav">' +
        '<button type="button" class="btn btn-sm" data-cal-nav="-1" aria-label="' + L('Previous month', 'الشهر السابق') + '">' + (rtl ? chevRight : chevLeft) + '</button>' +
        '<strong>' + new Intl.DateTimeFormat(loc(), { month:'long', year:'numeric' }).format(d0) + '</strong>' +
        '<span style="display:flex;gap:6px"><button type="button" class="btn btn-sm" data-cal-nav="0">' + L('Today', 'اليوم') + '</button>' +
        '<button type="button" class="btn btn-sm" data-cal-nav="1" aria-label="' + L('Next month', 'الشهر التالي') + '">' + (rtl ? chevLeft : chevRight) + '</button></span></div>' +
        '<div class="full-cal">';
      for (var i = 0; i < 7; i++) html += '<div class="wd">' + f.format(new Date(2024, 0, 7 + ((st + i) % 7))) + '</div>';
      for (var p = 0; p < lead; p++) html += '<div class="day dim"></div>';
      for (var d = 1; d <= dim; d++){
        var iso = y + '-' + pad(m + 1) + '-' + pad(d);
        var dayTasks = tasks.filter(function(x){ return x.dueDate === iso; });
        html += '<div class="day ' + (iso === TODAY ? 'today' : '') + '" data-cal-day="' + iso + '"><span class="num num-tab">' + nfmt(d) + '</span>' +
          dayTasks.slice(0, 3).map(function(x){
            return '<div class="pill-t" draggable="true" data-dnd="' + esc(x.id) + '" data-edit-task="' + esc(x.id) + '"' + (x.status === 'done' ? ' style="text-decoration:line-through;opacity:.6"' : '') + '>' + esc(x.title) + '</div>';
          }).join('') +
          (dayTasks.length > 3 ? '<small class="num-tab">+' + (dayTasks.length - 3) + '</small>' : '') +
        '</div>';
      }
      box.innerHTML = html + '</div>';
    }
  }

  function initDnD(){
    var box = $('plannerContent'), dragId = null;
    function zone(e){ return e.target.closest ? e.target.closest('[data-kb-col],[data-cal-day],[data-tl-hour],[data-quad]') : null; }
    box.addEventListener('dragstart', function(e){
      var el = e.target.closest && e.target.closest('[data-dnd]'); if (!el) return;
      dragId = el.dataset.dnd; el.classList.add('dragging');
      try { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', dragId); } catch (x) {}
    });
    box.addEventListener('dragend', function(){
      dragId = null;
      box.querySelectorAll('.dragging,.drag-over').forEach(function(el){ el.classList.remove('dragging', 'drag-over'); });
    });
    box.addEventListener('dragover', function(e){
      var z = zone(e); if (!z || !dragId) return;
      e.preventDefault();
      box.querySelectorAll('.drag-over').forEach(function(el){ if (el !== z) el.classList.remove('drag-over'); });
      z.classList.add('drag-over');
    });
    box.addEventListener('dragleave', function(e){
      var z = zone(e); if (z && !z.contains(e.relatedTarget)) z.classList.remove('drag-over');
    });
    box.addEventListener('drop', function(e){
      var z = zone(e); if (!z || !dragId) return;
      e.preventDefault(); z.classList.remove('drag-over');
      var id = dragId; dragId = null;
      if (z.hasAttribute('data-kb-col')) setTaskStatus(id, z.dataset.kbCol);
      else if (z.hasAttribute('data-cal-day')) updateTask(id, { dueDate: z.dataset.calDay }, L('Moved to ', 'تم النقل إلى ') + fmtDay(z.dataset.calDay));
      else if (z.hasAttribute('data-tl-hour')) updateTask(id, { timeSlot: z.dataset.tlHour }, z.dataset.tlHour ? L('Scheduled at ', 'تمت الجدولة الساعة ') + z.dataset.tlHour : L('Time cleared', 'تمت إزالة الوقت'));
      else if (z.hasAttribute('data-quad')) updateTask(id, { quadrant: z.dataset.quad }, L('Moved to ', 'تم النقل إلى ') + qLabel(z.dataset.quad));
    });
  }

  /* ==================== 9. GOALS, HABITS, FOCUS, ANALYTICS, REVIEWS ==================== */
  function renderGoals(){
    var q = sq();
    var list = state.goals.filter(function(g){
      return (goalHorizonFilter === 'all' || g.horizon === goalHorizonFilter) &&
        (!q || (g.title + ' ' + (g.measurable || '')).toLowerCase().indexOf(q) > -1);
    });
    $('goalsGrid').innerHTML = list.length ? list.map(function(g){
      var cat = catObj(g.categoryId);
      var pct = Math.min(100, Math.round((g.current / g.target) * 100));
      var left = daysBetween(TODAY, g.deadline);
      var leftTxt = g.done ? L('Achieved', 'تم تحقيقه') : (left < 0 ? L(-left + 'd overdue', 'متأخر ' + (-left) + ' يوم') : (left === 0 ? L('Due today', 'ينتهي اليوم') : L(left + 'd left', 'متبقي ' + left + ' يوم')));
      return '<div class="card lift goal-card">' +
        '<div style="display:flex;justify-content:space-between;align-items:center">' +
          '<span class="badge">' + esc(t('gh.' + g.horizon)) + ' · ' + esc(catName(cat)) + '</span>' +
          '<small class="db-meta-item num-tab' + (!g.done && left < 0 ? ' overdue-txt' : '') + '" style="color:var(--tx2)"><svg class="ico"><use href="#i-cal"/></svg>' + esc(fmtDay(g.deadline)) + ' · ' + esc(leftTxt) + '</small>' +
        '</div>' +
        '<strong style="font-size:16px">' + esc(g.title) + '</strong>' +
        '<div class="smart-grid"><span title="Specific">S</span><span title="Measurable">M</span><span title="Achievable">A</span><span title="Relevant">R</span><span title="Time-bound">T</span></div>' +
        '<div style="font-size:12.5px;color:var(--tx2)"><strong>' + L('Target: ', 'القياس: ') + '</strong>' + esc(g.measurable) + '</div>' +
        '<div class="gl" style="margin-top:0"><span><span class="num-tab">' + g.current + ' / ' + g.target + '</span><b class="num-tab">' + pct + '%</b></span><div class="pb"><i style="--w:' + pct + '%"></i></div></div>' +
        '<div>' + (g.milestones || []).map(function(m){
          return '<label class="ms-item"><input type="checkbox" ' + (m.done ? 'checked' : '') + ' data-ms-goal="' + esc(g.id) + '" data-ms-id="' + esc(m.id) + '"> <span>' + esc(m.title) + '</span></label>';
        }).join('') + '</div>' +
        '<div style="display:flex;gap:8px;margin-top:auto">' +
          '<button class="btn btn-sm" data-goal-inc="' + esc(g.id) + '">+1 ' + L('Progress', 'تقدم') + '</button>' +
          '<button class="btn btn-sm" data-goal-dec="' + esc(g.id) + '" aria-label="' + L('Undo one step', 'تراجع خطوة') + '">−1</button>' +
          '<button class="btn btn-sm btn-ghost" data-goal-del="' + esc(g.id) + '">' + L('Delete', 'حذف') + '</button>' +
        '</div>' +
      '</div>';
    }).join('') : emptyOrSearch('No goals in this horizon', 'لا توجد أهداف في هذا النطاق الزمني');
  }

  function habitDayLabels(){
    var f = new Intl.DateTimeFormat(loc(), { weekday:'narrow' });
    return [0, 1, 2, 3, 4, 5, 6].map(function(i){
      return i === 6 ? L('Today', 'اليوم') : f.format(parseISO(addDays(TODAY, i - 6)));
    });
  }

  function renderHabits(){
    var q = sq(), labels = habitDayLabels();
    var list = state.habits.filter(function(h){ return !q || h.title.toLowerCase().indexOf(q) > -1; });
    $('habitsGrid').innerHTML = list.length ? list.map(function(h){
      var cat = catObj(h.categoryId);
      var rate = Math.round((h.history.filter(Boolean).length / h.history.length) * 100);
      return '<div class="card lift hb-card ' + (h.paused ? 'paused' : '') + '">' +
        '<div style="display:flex;justify-content:space-between;align-items:center">' +
          '<span class="badge">' + esc(catName(cat)) + '</span>' +
          '<span class="db-meta-item num-tab" style="font-size:12.5px;font-weight:700"><svg class="ico" style="color:var(--ac)"><use href="#i-flame"/></svg>' + nfmt(h.streak) + ' (' + L('Best: ', 'أطول: ') + nfmt(h.longest) + ')</span>' +
        '</div>' +
        '<strong style="font-size:15.5px">' + esc(h.title) + '</strong>' +
        '<div class="hb-dots">' + h.history.map(function(ok, i){
          return '<span class="' + (ok ? 'ok' : '') + '" role="button" tabindex="0" aria-pressed="' + ok + '" data-habit-dot="' + esc(h.id) + '" data-idx="' + i + '" title="' + esc(fmtDay(addDays(TODAY, i - 6))) + '">' + labels[i] + '</span>';
        }).join('') + '</div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;font-size:12.5px;color:var(--tx2)"><span>' + L('Adherence: ', 'الالتزام: ') + '<strong class="num-tab">' + rate + '%</strong></span>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
            '<button class="btn btn-sm ' + (h.history[6] ? 'btn-p' : '') + '" data-habit-toggle="' + esc(h.id) + '" aria-pressed="' + !!h.history[6] + '">' + (h.history[6] ? '<svg class="ico"><use href="#i-check"/></svg><span>' + L('Done', 'مكتمل') + '</span>' : L('Check Today', 'تسجيل اليوم')) + '</button>' +
            '<button class="btn btn-sm" data-habit-pause="' + esc(h.id) + '">' + (h.paused ? L('Resume', 'استئناف') : L('Pause', 'إيقاف')) + '</button>' +
            '<button class="btn btn-sm btn-ghost" data-habit-del="' + esc(h.id) + '" aria-label="' + L('Delete habit', 'حذف العادة') + '"><svg class="ico"><use href="#i-trash"/></svg></button>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('') : emptyOrSearch('No habits yet — add your first one', 'لا توجد عادات بعد — أضف أول عادة');
    renderHabitTracker();
  }

  /* ---------- Focus timer ---------- */
  var timer = { mode:'focus', totalSec: 25 * 60, leftSec: 25 * 60, running:false, interval:null };
  var endAt = 0;
  var docTitle = document.title;

  function formatMMSS(sec){ return pad(Math.floor(sec / 60)) + ':' + pad(sec % 60); }
  function paintTime(){
    var str = formatMMSS(timer.leftSec);
    $('miniTimerDisplay').textContent = str;
    $('mainTimerDisplay').textContent = str;
    document.title = (timer.running ? '⏱ ' + str + ' · ' : '') + docTitle;
  }
  function updateTimerUI(){
    paintTime();
    var ico = timer.running ? '#i-pause' : '#i-play';
    var lbl = timer.running ? t('focus.pause') : t('focus.start');
    var html = '<svg class="ico"><use href="' + ico + '"/></svg><span>' + esc(lbl) + '</span>';
    $('miniFocusToggle').innerHTML = html;
    $('mainFocusToggle').innerHTML = html;
  }
  function saveTimer(){
    try {
      localStorage.setItem(STORAGE_KEY + '_timer', JSON.stringify({
        mode: timer.mode, totalSec: timer.totalSec, leftSec: timer.leftSec,
        running: timer.running, endAt: endAt, taskId: focusTaskId
      }));
    } catch (e) {}
  }
  function syncFocusTaskSelects(){
    var opts = '<option value="">' + L('General focus', 'جلسة تركيز عامة') + '</option>' +
      state.tasks.filter(function(x){ return x.status !== 'done'; }).map(function(x){
        return '<option value="' + esc(x.id) + '">' + esc(x.title) + '</option>';
      }).join('');
    $('miniFocusTask').innerHTML = opts;
    $('mainFocusTask').innerHTML = opts;
    var t0 = taskById(focusTaskId);
    if (!t0 || t0.status === 'done') focusTaskId = '';
    $('miniFocusTask').value = focusTaskId;
    $('mainFocusTask').value = focusTaskId;
  }
  function setModeTabs(){
    var tabs = $('focusModeTabs').querySelectorAll('button'), mins = Math.round(timer.totalSec / 60), hit = null;
    tabs.forEach(function(b){ if (+b.dataset.min === mins && b.dataset.mode === timer.mode) hit = b; });
    if (!hit) hit = tabs[0];
    tabs.forEach(function(x){
      var on = x === hit;
      x.classList.toggle('on', on);
      x.style.color = on ? 'var(--tx)' : '#E5E9F5';
    });
  }
  function elapsedSec(){
    return timer.running ? timer.totalSec - Math.max(0, Math.ceil((endAt - Date.now()) / 1000)) : timer.totalSec - timer.leftSec;
  }
  function stopTick(){ clearInterval(timer.interval); timer.interval = null; }
  function startTick(){ stopTick(); timer.interval = setInterval(tick, 250); }
  function tick(){
    var left = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
    if (left === timer.leftSec) return;
    timer.leftSec = left;
    if (left <= 0) finishTimer(); else paintTime();
  }
  function toggleTimer(){
    if (timer.running){
      timer.leftSec = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
      stopTick(); timer.running = false;
      pushTimerCancel();
    } else {
      if (timer.leftSec <= 0) timer.leftSec = timer.totalSec;
      timer.running = true; endAt = Date.now() + timer.leftSec * 1000;
      startTick(); askNotif();
      pushTimerSchedule(endAt, timer.mode);
    }
    saveTimer(); updateTimerUI();
  }
  function resetTimer(){
    stopTick(); timer.running = false; endAt = 0;
    pushTimerCancel();
    timer.leftSec = timer.totalSec; saveTimer(); updateTimerUI();
  }
  function selectMode(min, mode){
    stopTick(); timer.running = false; endAt = 0;
    timer.mode = mode; timer.totalSec = min * 60; timer.leftSec = timer.totalSec;
    setModeTabs(); saveTimer(); updateTimerUI();
  }
  function finishTimer(){
    stopTick(); timer.running = false;
    pushTimerCancel();
    var wasFocus = timer.mode === 'focus', mins = Math.round(timer.totalSec / 60);
    beep();
    if (wasFocus){
      notify(L('Focus session complete', 'انتهت جلسة التركيز'), L(mins + ' minutes logged', 'تم تسجيل ' + mins + ' دقيقة'));
      logFocus(mins, new Date());
      toast(L('Great focus! ' + mins + 'm logged. Take a break?', 'تركيز رائع! تم تسجيل ' + mins + ' دقيقة. تأخذ راحة؟'), {
        label: L('Start 5m break', 'ابدأ راحة 5 د'),
        run: function(){ selectMode(5, 'break'); toggleTimer(); }
      });
    } else {
      notify(L('Break finished', 'انتهت الراحة'), L('Ready for another focus session?', 'جاهز لجلسة تركيز جديدة؟'));
      toast(L('Break finished — ready to focus?', 'انتهت الراحة — جاهز للتركيز؟'), {
        label: L('Start focus', 'ابدأ التركيز'),
        run: function(){ selectMode(25, 'focus'); toggleTimer(); }
      });
    }
    timer.leftSec = timer.totalSec; saveTimer(); updateTimerUI();
  }
  function logFocus(minutes, at){
    var task = focusTaskId ? taskById(focusTaskId) : null, d = toISO(at);
    state.focusSessions.unshift({
      id: uid('fs'), taskId: focusTaskId, taskTitle: task ? task.title : L('General Focus', 'تركيز عام'),
      minutes: minutes, date: d, time: pad(at.getHours()) + ':' + pad(at.getMinutes())
    });
    if (task) task.actualMin = (task.actualMin || 0) + minutes;
    if (weekStart(d) === state.week.start){
      var i = monIdx(d);
      state.week.hours[i] = +(state.week.hours[i] + minutes / 60).toFixed(2);
    }
    awardXP(Math.min(60, minutes), Math.floor(minutes / 5), L('Focus session logged (' + minutes + 'm)', 'تم تسجيل جلسة تركيز (' + minutes + ' دقيقة)'));
    renderAll();
  }
  function restoreTimer(){
    var s = null;
    try { s = JSON.parse(localStorage.getItem(STORAGE_KEY + '_timer')); } catch (e) {}
    if (!s || typeof s.totalSec !== 'number') return;
    timer.mode = s.mode === 'break' ? 'break' : 'focus';
    timer.totalSec = s.totalSec; timer.leftSec = Math.min(s.leftSec, s.totalSec);
    focusTaskId = s.taskId || '';
    if (s.running && s.endAt){
      if (s.endAt <= Date.now()){
        if (timer.mode === 'focus') logFocus(Math.round(timer.totalSec / 60), new Date(s.endAt));
        timer.leftSec = timer.totalSec;
        toast(L('Your timer finished while you were away', 'انتهى المؤقت أثناء غيابك'));
        saveTimer();
      } else {
        timer.running = true; endAt = s.endAt;
        timer.leftSec = Math.ceil((endAt - Date.now()) / 1000);
        startTick();
        pushTimerSchedule(endAt, timer.mode);
      }
    }
  }
  function startFocusOn(id){
    focusTaskId = id;
    if (timer.mode !== 'focus') selectMode(25, 'focus');
    syncFocusTaskSelects();
    switchView('focus');
    if (!timer.running) toggleTimer(); else saveTimer();
    var tk = taskById(id);
    if (tk) toast(L('Focusing on: ', 'التركيز على: ') + tk.title);
  }

  function renderFocusView(){
    syncFocusTaskSelects(); updateTimerUI();
    var totalMin = sum(state.focusSessions.map(function(s){ return s.minutes; }));
    $('focusTotalStats').textContent = state.focusSessions.length + ' ' + L('sessions · ', 'جلسات · ') + totalMin + L(' min', ' دقيقة');
    $('focusLogList').innerHTML = state.focusSessions.length ? state.focusSessions.slice(0, 12).map(function(s){
      return '<div class="row"><span class="tx-col"><strong>' + esc(s.taskTitle) + '</strong><small style="color:var(--tx2)">' + esc(fmtDay(s.date)) + ' · ' + esc(s.time) + '</small></span><span class="badge num-tab">' + s.minutes + L('m', ' د') + '</span></div>';
    }).join('') : '<div class="db-empty">—</div>';
  }

  function renderAnalytics(){
    var horizon = anHorizon || 'weekly';
    var startISO = TODAY, endISO = TODAY;
    if (horizon === 'weekly'){ startISO = weekStart(TODAY); endISO = addDays(startISO, 6); }
    else if (horizon === 'monthly'){ startISO = TODAY.slice(0, 7) + '-01'; endISO = isoDate(30); }
    else if (horizon === 'yearly'){ startISO = TODAY.slice(0, 4) + '-01-01'; endISO = TODAY.slice(0, 4) + '-12-31'; }

    function inRange(iso){
      if (!iso) return false;
      if (horizon === 'daily') return iso === TODAY;
      return iso >= startISO && iso <= endISO;
    }

    var rangeTasks = state.tasks.filter(function(x){ return inRange(x.dueDate || x.startDate || TODAY); });
    var doneTasks = rangeTasks.filter(function(x){ return x.status === 'done'; });
    var overdueTasks = state.tasks.filter(function(x){ return x.status !== 'done' && x.dueDate && x.dueDate < TODAY; });
    var rangeSessions = state.focusSessions.filter(function(s){ return inRange(s.date); });
    var totalFocusMin = sum(rangeSessions.map(function(s){ return s.minutes || 0; }));
    var totalTasks = rangeTasks.length;
    var completionRate = totalTasks ? Math.round((doneTasks.length / totalTasks) * 100) : 0;
    var avgDiff = doneTasks.length ? (sum(doneTasks.map(function(x){ return x.difficulty || 3; })) / doneTasks.length).toFixed(1) : '—';

    if ($('anPeriodLabel')){
      $('anPeriodLabel').textContent = horizon === 'daily'
        ? fmtDay(TODAY)
        : (startISO + ' → ' + endISO);
    }

    if ($('anKpiStrip')){
      $('anKpiStrip').innerHTML =
        '<div class="or-stat"><small>' + L('Completion Rate', 'نسبة الإنجاز') + '</small><strong class="num-tab">' + completionRate + '% (' + doneTasks.length + '/' + totalTasks + ')</strong></div>' +
        '<div class="or-stat"><small>' + L('Logged Study Time', 'وقت المذاكرة الفعلي') + '</small><strong class="num-tab">' + (totalFocusMin / 60).toFixed(1) + L('h', 'س') + ' (' + totalFocusMin + L('m', 'د') + ')</strong></div>' +
        '<div class="or-stat"><small>' + L('Avg Difficulty Solved', 'متوسط الصعوبة المنجزة') + '</small><strong class="num-tab">' + avgDiff + ' / 5</strong></div>' +
        '<div class="or-stat"><small>' + L('Overdue Backlog', 'مهام متأخرة') + '</small><strong class="num-tab" style="color:' + (overdueTasks.length ? 'var(--coral)' : 'var(--ok)') + '">' + overdueTasks.length + '</strong></div>';
    }

    $('anCategoryBars').innerHTML = state.categories.map(function(c){
      var catTasks = rangeTasks.filter(function(x){ return x.categoryId === c.id; });
      var catDone = catTasks.filter(function(x){ return x.status === 'done'; }).length;
      var catMins = sum(catTasks.map(function(x){ return x.actualMin || 0; }));
      var pct = totalTasks ? Math.round((catTasks.length / totalTasks) * 100) : 0;
      return '<div class="cat-bar-row">' +
        '<span><i class="dot" style="display:inline-block;width:8px;height:8px;border-radius:50%;margin-inline-end:6px;background:' + esc(c.color) + '"></i>' + esc(catName(c)) + '</span>' +
        '<div class="track"><div class="fill" style="--w:' + pct + '%;width:' + pct + '%;background:' + esc(c.color) + '"></div></div>' +
        '<strong class="num-tab">' + catDone + '/' + catTasks.length + ' · ' + catMins + L('m', 'د') + '</strong>' +
      '</div>';
    }).join('');

    var estTotal = sum(rangeTasks.map(function(x){ return x.estimatedMin || 0; }));
    var actTaskMin = sum(rangeTasks.map(function(x){ return x.actualMin || 0; }));
    var effectiveActual = Math.max(actTaskMin, totalFocusMin);
    var ratio = estTotal ? Math.min(100, Math.round((effectiveActual / estTotal) * 100)) : (effectiveActual > 0 ? 100 : 0);

    $('anPlanActual').innerHTML =
      '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px;text-align:center">' +
        '<div style="padding:10px;border-radius:8px;background:var(--surface-2)"><small style="color:var(--tx2);display:block">' + L('Task Rate', 'إنجاز المهام') + '</small><strong class="num-tab" style="font-size:15px">' + completionRate + '%</strong></div>' +
        '<div style="padding:10px;border-radius:8px;background:var(--surface-2)"><small style="color:var(--tx2);display:block">' + L('Planned', 'المخطط') + '</small><strong class="num-tab" style="font-size:15px">' + estTotal + L('m', 'د') + '</strong></div>' +
        '<div style="padding:10px;border-radius:8px;background:var(--surface-2)"><small style="color:var(--tx2);display:block">' + L('Actual Focus', 'الفعلي') + '</small><strong class="num-tab" style="font-size:15px;color:var(--pr)">' + effectiveActual + L('m', 'د') + '</strong></div>' +
      '</div>' +
      '<div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:6px"><span>' + L('Time Execution Accuracy', 'دقة الالتزام بالوقت المخطط') + '</span><strong class="num-tab">' + ratio + '%</strong></div>' +
      '<div class="pb"><i style="--w:' + ratio + '%"></i></div>' +
      '<p style="color:var(--tx2);font-size:12px;margin-top:10px">' +
        L('Sessions logged: ' + rangeSessions.length + ' · Period: ' + t('ah.' + horizon),
          'عدد جلسات التركيز: ' + rangeSessions.length + ' · الفترة: ' + t('ah.' + horizon)) +
      '</p>';

    var activeHabits = state.habits.filter(function(h){ return !h.paused; });
    var avgHabit = activeHabits.length ? Math.round(sum(activeHabits.map(function(h){ return (h.history.filter(Boolean).length / 7) * 100; })) / activeHabits.length) : 0;
    var avgGoal = state.goals.length ? Math.round(sum(state.goals.map(function(g){ return (g.target > 0 ? g.current / g.target : 0) * 100; })) / state.goals.length) : 0;

    $('anHabitsGoals').innerHTML =
      '<div class="gl" style="margin-top:0"><span><span>' + L('Active Habits Consistency (7d)', 'التزام العادات النشطة (آخر 7 أيام)') + '</span><b class="num-tab">' + avgHabit + '%</b></span><div class="pb"><i style="--w:' + avgHabit + '%"></i></div></div>' +
      '<div class="gl"><span><span>' + L('SMART Goals Completion', 'معدل تقدم الأهداف') + '</span><b class="num-tab">' + avgGoal + '%</b></span><div class="pb"><i style="--w:' + avgGoal + '%"></i></div></div>';

    // Real trend points depending on horizon
    var trendPts = [];
    if (horizon === 'yearly'){
      var yr = TODAY.slice(0, 4);
      for (var m = 1; m <= 12; m++){
        var ym = yr + '-' + pad(m);
        trendPts.push(sum(state.focusSessions.filter(function(s){ return (s.date || '').indexOf(ym) === 0; }).map(function(s){ return (s.minutes || 0) / 60; })));
      }
    } else if (horizon === 'monthly'){
      for (var w = 3; w >= 0; w--){
        var ws = isoDate(-(w * 7 + 6)), we = isoDate(-(w * 7));
        trendPts.push(sum(state.focusSessions.filter(function(s){ return s.date >= ws && s.date <= we; }).map(function(s){ return (s.minutes || 0) / 60; })));
      }
    } else {
      trendPts = state.week.hours.slice();
    }

    var skSvg = document.querySelector('#view-analytics svg.sk');
    if (skSvg && trendPts.length > 1){
      var maxV = Math.max.apply(null, trendPts.concat([1]));
      var pts = trendPts.map(function(v, i){
        return Math.round((i / (trendPts.length - 1)) * 200) + ',' + Math.round(50 - (v / maxV) * 42);
      });
      var lineD = 'M' + pts.join(' L');
      var areaD = lineD + ' L200,56 L0,56 Z';
      var ln = skSvg.querySelector('.ln'), ar = skSvg.querySelector('.ar');
      if (ln) ln.setAttribute('d', lineD);
      if (ar) ar.setAttribute('d', areaD);
    }

    // Real Data-Driven Advice Engine
    var advice = [];
    if (estTotal > 0 && effectiveActual > estTotal * 1.25){
      var overPct = Math.round(((effectiveActual - estTotal) / estTotal) * 100);
      advice.push({ type:'warn', title: L('Time Estimation Bias (+' + overPct + '%)', 'تقدير الوقت أقل من الفعلي بـ ' + overPct + '%'), text: L('Tasks take longer than planned. Add a 25% buffer when scheduling.', 'المهام بتاخد وقت أطول من المقدر — زود هامش 25% في المخطط الذكي.') });
    }
    var hardOverdue = overdueTasks.filter(function(x){ return (x.difficulty || 3) >= 4; }).length;
    if (hardOverdue > 0){
      advice.push({ type:'warn', title: L('Hard Tasks Bottleneck', 'تراكم المهام الصعبة'), text: L(hardOverdue + ' high-difficulty task(s) are overdue. Use "Re-schedule Missed" in Smart Planner to spread them out.', 'في ' + hardOverdue + ' مهام صعبة متأخرة — استخدم زر إعادة الترتيب في المخطط لتوزيعها على الأيام الجاية.') });
    }
    var neglected = state.categories.map(function(c){
      var ct = rangeTasks.filter(function(x){ return x.categoryId === c.id; });
      var cd = ct.filter(function(x){ return x.status === 'done'; }).length;
      return { cat: c, total: ct.length, rate: ct.length ? cd / ct.length : 1 };
    }).filter(function(x){ return x.total > 0 && x.rate < 0.5; }).sort(function(a, b){ return a.rate - b.rate; })[0];
    if (neglected){
      advice.push({ type:'info', title: L('Subject Attention Needed: ' + catName(neglected.cat), 'مادة ناقصك تركيز: ' + catName(neglected.cat)), text: L('Only ' + Math.round(neglected.rate * 100) + '% completed in this period.', 'تم إنجاز ' + Math.round(neglected.rate * 100) + '% فقط من مهامها في هذه الفترة.') });
    }
    if (!advice.length){
      advice = computeInsights();
    }

    $('anSmartList').innerHTML = advice.map(function(i){
      return '<div class="db-pop-item ' + (i.type === 'warn' ? 'warn' : '') + '"><strong>' + esc(i.title) + '</strong><small>' + esc(i.text) + '</small></div>';
    }).join('');
  }

  /* ==================== 9B. MONTHLY HABIT & PRODUCTIVITY TRACKER ==================== */
  var HT_MONTHS_AR = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  var HT_MONTHS_EN = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  var HT_WD_AR = ['ح','ن','ث','ر','خ','ج','س'];
  var HT_WD_EN = ['S','M','T','W','T','F','S'];
  var HT_SUG_AR = ['شرب مياه','رياضة 30 دقيقة','قراءة','أذكار','النوم بدري','تركيز عميق ساعتين'];
  var HT_SUG_EN = ['Drink water','30m workout','Reading','Adhkar','Sleep early','2h deep work'];
  var htNow = new Date();
  var htY = htNow.getFullYear(), htM = htNow.getMonth(), htDel = null, htDelTimer = 0, htMigrated = false;

  function htEnsure(){
    if (!state.habitTracker || typeof state.habitTracker !== 'object'){
      state.habitTracker = { name: '', notes: '', habits: [], checks: {} };
    }
    if (!htMigrated){
      htMigrated = true;
      if (!state.habitTracker.habits.length && !Object.keys(state.habitTracker.checks || {}).length){
        try {
          var legacy = localStorage.getItem('habit-tracker-v1');
          if (legacy){
            var parsed = JSON.parse(legacy);
            if (parsed && typeof parsed === 'object'){
              if (typeof parsed.name === 'string' && !state.habitTracker.name) state.habitTracker.name = parsed.name;
              if (typeof parsed.notes === 'string' && !state.habitTracker.notes) state.habitTracker.notes = parsed.notes;
              if (Array.isArray(parsed.habits) && parsed.habits.length) state.habitTracker.habits = parsed.habits;
              if (parsed.checks && typeof parsed.checks === 'object') state.habitTracker.checks = parsed.checks;
              saveState();
            }
          }
        } catch (e){}
      }
    }
    return state.habitTracker;
  }

  function htYm(){ return htY + '-' + htM; }
  function htDaysInMonth(){ return new Date(htY, htM + 1, 0).getDate(); }
  function htElapsed(){
    var a = htY * 12 + htM, b = htNow.getFullYear() * 12 + htNow.getMonth();
    return a < b ? htDaysInMonth() : (a === b ? htNow.getDate() : 0);
  }
  function htGot(hid, d){
    var ht = htEnsure();
    var mObj = ht.checks[htYm()];
    return !!(mObj && Array.isArray(mObj[hid]) && mObj[hid].indexOf(d) > -1);
  }
  function htToggle(hid, d){
    var ht = htEnsure();
    var key = htYm();
    ht.checks[key] = ht.checks[key] || {};
    var arr = ht.checks[key][hid] = Array.isArray(ht.checks[key][hid]) ? ht.checks[key][hid] : [];
    var idx = arr.indexOf(d);
    if (idx < 0) arr.push(d); else arr.splice(idx, 1);
    saveState();
    renderHabitTracker();
  }
  function htAddHabit(text){
    var tName = String(text || '').trim();
    if (!tName) return;
    var ht = htEnsure();
    ht.habits.push({ id: 'h' + Date.now() + Math.floor(Math.random() * 999), name: tName });
    saveState();
    renderHabitTracker();
  }
  function htCalc(){
    var ht = htEnsure(), e = htElapsed(), H = ht.habits, daily = [], tot = 0;
    for (var d = 1; d <= e; d++){
      var c = 0;
      for (var i = 0; i < H.length; i++){ if (htGot(H[i].id, d)) c++; }
      tot += c;
      daily.push(H.length ? c / H.length : 0);
    }
    var run = 0, best = 0;
    daily.forEach(function(p){ run = p === 1 ? run + 1 : 0; best = Math.max(best, run); });
    var top = '-', mx = 0;
    H.forEach(function(h){
      var c = 0;
      for (var d = 1; d <= e; d++){ if (htGot(h.id, d)) c++; }
      if (c > mx){ mx = c; top = h.name; }
    });
    var poss = H.length * e;
    return { daily: daily, tot: tot, poss: poss, pct: poss ? tot / poss : 0, perfect: daily.filter(function(p){ return p === 1; }).length, best: best, top: top };
  }
  function htSmooth(p){
    if (p.length < 2) return '';
    function cl(y){ return Math.min(190, Math.max(20, y)); }
    var s = 'M' + p[0][0].toFixed(1) + ',' + p[0][1].toFixed(1);
    for (var i = 0; i < p.length - 1; i++){
      var a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c;
      var cx1 = b[0] + (c[0] - a[0]) / 6, cy1 = cl(b[1] + (c[1] - a[1]) / 6);
      var cx2 = c[0] - (d[0] - b[0]) / 6, cy2 = cl(c[1] - (d[1] - b[1]) / 6);
      s += ' C' + cx1.toFixed(1) + ',' + cy1.toFixed(1) + ' ' + cx2.toFixed(1) + ',' + cy2.toFixed(1) + ' ' + c[0].toFixed(1) + ',' + c[1].toFixed(1);
    }
    return s;
  }
  function htChartSvg(daily){
    var ht = htEnsure(), n = htDaysInMonth(), isAr = lang === 'ar';
    var W = 640, Lpad = isAr ? 14 : 44, Rpad = isAr ? 44 : 14, T = 20, B = 190;
    function x(d){
      if (isAr) return W - Rpad - ((d - 1) / Math.max(1, n - 1)) * (W - Lpad - Rpad);
      return Lpad + ((d - 1) / Math.max(1, n - 1)) * (W - Lpad - Rpad);
    }
    function y(p){ return B - p * (B - T); }
    var g = '';
    [0, 0.5, 1].forEach(function(p){
      var ly = y(p);
      var lx1 = isAr ? Lpad : Lpad - 6;
      var lx2 = isAr ? W - Rpad + 6 : W - Rpad;
      var tx = isAr ? W - Rpad + 10 : Lpad - 10;
      var anchor = isAr ? 'start' : 'end';
      g += '<line x1="' + lx1 + '" x2="' + lx2 + '" y1="' + ly + '" y2="' + ly + '" stroke="var(--bd)" stroke-dasharray="' + (p === 0 ? 'none' : '3 3') + '"/>' +
           '<text x="' + tx + '" y="' + (ly + 4) + '" font-size="11" text-anchor="' + anchor + '" fill="var(--tx2)">' + Math.round(p * 100) + '%</text>';
    });
    for (var d = 1; d <= n; d += (d === 1 ? 4 : 5)){
      g += '<text x="' + x(d).toFixed(1) + '" y="212" font-size="11" text-anchor="middle" fill="var(--tx2)">' + d + '</text>';
    }
    if (!ht.habits.length || !daily.length){
      return '<svg viewBox="0 0 ' + W + ' 220" role="img" aria-label="' + esc(L('Daily Completion Curve', 'منحنى الإنجاز اليومي')) + '">' + g +
        '<text x="' + (W / 2) + '" y="110" text-anchor="middle" fill="var(--tx2)" font-size="13.5">' +
        esc(L('Add a habit and check your first day to see the curve here', 'أضف عادة وعلّم أول يوم، وهيظهر المنحنى هنا')) +
        '</text></svg>';
    }
    var pts = daily.map(function(v, i){ return [x(i + 1), y(v)]; });
    var path = htSmooth(pts);
    var area = path ? (path + ' L' + pts[pts.length - 1][0].toFixed(1) + ',' + B + ' L' + pts[0][0].toFixed(1) + ',' + B + 'Z') : '';
    var dots = pts.map(function(q, i){
      var label = L('Day ', 'يوم ') + (i + 1) + ': ' + Math.round(daily[i] * 100) + '%';
      return '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="3.6" fill="var(--ht-curve)"><title>' + esc(label) + '</title></circle>';
    }).join('');
    return '<svg viewBox="0 0 ' + W + ' 220" role="img" aria-label="' + esc(L('Daily Completion Curve', 'منحنى الإنجاز اليومي')) + '">' + g +
      (area ? '<path d="' + area + '" fill="var(--ht-curve)" opacity=".12"/>' : '') +
      (path ? '<path d="' + path + '" fill="none" stroke="var(--ht-curve)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' : '') +
      dots + '</svg>';
  }
  function renderHabitTracker(){
    if (!$('htSection') || !$('htGrid')) return;
    htNow = new Date();
    var ht = htEnsure(), n = htDaysInMonth(), e = htElapsed(), c = htCalc();
    var isCur = (htY === htNow.getFullYear() && htM === htNow.getMonth());
    var isAr = lang === 'ar';
    var months = isAr ? HT_MONTHS_AR : HT_MONTHS_EN;
    var wds = isAr ? HT_WD_AR : HT_WD_EN;
    var sugs = isAr ? HT_SUG_AR : HT_SUG_EN;

    if ($('htMonthLabel')) $('htMonthLabel').textContent = months[htM] + ' ' + htY;
    if ($('htName') && document.activeElement !== $('htName')) $('htName').value = ht.name || '';
    if ($('htNotes') && document.activeElement !== $('htNotes')) $('htNotes').value = ht.notes || '';

    if ($('htStats')){
      var pctTxt = Math.round(c.pct * 100) + '%';
      $('htStats').innerHTML =
        '<div class="ht-st big"><small>' + L('Completion Rate', 'نسبة الإنجاز') + '</small><b class="num-tab">' + pctTxt + '</b></div>' +
        '<div class="ht-st"><small>' + L('Completed', 'عدد الإنجازات') + '</small><b class="num-tab">' + c.tot + ' ' + L('of', 'من') + ' ' + c.poss + '</b></div>' +
        '<div class="ht-st"><small>' + L('Perfect Days', 'أيام كاملة') + '</small><b class="num-tab">' + c.perfect + '</b></div>' +
        '<div class="ht-st"><small>' + L('Best Streak', 'أطول سلسلة') + '</small><b class="num-tab">' + c.best + ' ' + L('d', 'يوم') + '</b></div>' +
        '<div class="ht-st"><small>' + L('Top Habit', 'أقوى عادة') + '</small><b style="font-size:.9rem" title="' + esc(c.top) + '">' + esc(c.top) + '</b></div>';
    }
    if ($('htChart')) $('htChart').innerHTML = htChartSvg(c.daily);

    if (!ht.habits.length){
      $('htGrid').innerHTML = '<div class="ht-empty"><p>' +
        esc(L('Start by adding your first habit, or pick a suggestion:', 'ابدأ بإضافة أول عادة، أو اختر من الاقتراحات:')) +
        '</p><div class="ht-chips">' +
        sugs.map(function(s){ return '<button type="button" class="ht-chip" data-ht-s="' + esc(s) + '">' + esc(s) + '</button>'; }).join('') +
        '</div></div>';
      return;
    }

    var checkSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
    var h = '<table><thead><tr><th class="hn">' + esc(L('Habit', 'العادة')) + '</th>';
    for (var d = 1; d <= n; d++){
      var wd = new Date(htY, htM, d).getDay();
      h += '<th class="' + (isCur && d === htNow.getDate() ? 'today' : '') + '">' + d + '<small>' + wds[wd] + '</small></th>';
    }
    h += '<th>' + esc(L('Done', 'المنجز')) + '</th></tr></thead><tbody>';

    ht.habits.forEach(function(b){
      var cnt = 0;
      var delLbl = htDel === b.id ? L('Sure?', 'تأكيد؟') : '×';
      h += '<tr><th class="hn"><div><input type="text" value="' + esc(b.name) + '" data-ht-r="' + esc(b.id) + '" aria-label="' + esc(L('Habit name', 'اسم العادة')) + '">' +
           '<button type="button" class="x' + (htDel === b.id ? ' sure' : '') + '" data-ht-x="' + esc(b.id) + '" aria-label="' + esc(L('Delete habit', 'حذف العادة')) + '">' + delLbl + '</button></div></th>';
      for (var d = 1; d <= n; d++){
        var on = htGot(b.id, d), w = new Date(htY, htM, d).getDay(), fut = d > e;
        if (on && !fut) cnt++;
        h += '<td class="' + (fut ? 'off' : (w === 5 || w === 6 ? 'wk' : '')) + '">' +
             '<button type="button" data-ht-h="' + esc(b.id) + '" data-ht-d="' + d + '" class="' + (on ? 'on' : '') + '"' + (fut ? ' disabled' : '') + ' aria-label="' + esc(L('Day ', 'يوم ') + d) + '">' + (on ? checkSvg : '') + '</button></td>';
      }
      h += '<td class="tt num-tab">' + cnt + '/' + e + '</td></tr>';
    });

    h += '</tbody><tfoot><tr><td class="hn" style="text-align:start;padding:2px 10px">' + esc(L('Daily %', 'نسبة اليوم')) + '</td>';
    for (var d2 = 1; d2 <= n; d2++){
      h += '<td class="num-tab">' + (d2 <= e && ht.habits.length ? Math.round(c.daily[d2 - 1] * 100) + '%' : '') + '</td>';
    }
    h += '<td class="tt num-tab">' + Math.round(c.pct * 100) + '%</td></tr></tfoot></table>';
    $('htGrid').innerHTML = h;
    if (isCur && window.innerWidth <= 640){
      var todayTh = $('htGrid').querySelector('th.today');
      if (todayTh){
        var scEl = $('htGrid');
        var targetLeft = todayTh.offsetLeft - Math.round(scEl.clientWidth / 2);
        if (Math.abs(scEl.scrollLeft) < 4){
          scEl.scrollLeft = targetLeft;
        }
      }
    }
  }

  function renderReviews(){
    var todayTasks = state.tasks.filter(function(x){ return x.dueDate === TODAY; });
    var done = todayTasks.filter(function(x){ return x.status === 'done'; });
    var unfinished = todayTasks.filter(function(x){ return x.status !== 'done'; });
    $('revDailySummary').textContent = done.length + '/' + todayTasks.length;
    $('revUnfinishedBox').innerHTML = unfinished.length
      ? '<div style="padding:12px;border-radius:10px;background:color-mix(in srgb,var(--ac) 16%,var(--surface));font-size:13px"><strong>' + L('Unfinished today (' + unfinished.length + '):', 'مهام لم تكتمل اليوم (' + unfinished.length + '):') + '</strong>' +
        '<div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:6px">' + unfinished.map(function(u){
          return '<button type="button" class="btn btn-sm" data-resched="' + esc(u.id) + '" data-to="tomorrow">' + esc(u.title.slice(0, 24)) + ' — ' + L('Move Tomorrow', 'نقل لغداً') + '</button>';
        }).join('') + '</div></div>'
      : '<div class="db-empty">' + L('All today tasks completed', 'أنجزت كل مهام اليوم بنجاح') + '</div>';
    $('revWeekStats').textContent = new Intl.NumberFormat(loc(), { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(sum(state.week.hours)) + L('h / ', 'س / ') + nfmt(state.user.weeklyTargetHours) + L('h', 'س');

    var dr = state.dailyReviews.find(function(r){ return r.date === TODAY; });
    if (dr && !$('revWins').value && !$('revBlockers').value && document.activeElement !== $('revWins') && document.activeElement !== $('revBlockers')){
      $('revWins').value = dr.wins || ''; $('revBlockers').value = dr.blockers || '';
    }
    var wr = state.weeklyReviews.find(function(r){ return r.week === state.week.start; });
    if (wr && !$('revWeekBest').value && !$('revWeekNext').value && !$('revWeekImprove').value){
      $('revWeekBest').value = wr.best || ''; $('revWeekNext').value = wr.next || ''; $('revWeekImprove').value = wr.improve || '';
    }
    function hist(list, build){
      return list.slice(0, 5).map(function(r){ return '<div class="db-pop-item"><strong>' + esc(fmtDay(r.date)) + '</strong><small>' + esc(build(r)) + '</small></div>'; }).join('');
    }
    var dh = $('revDailyHist'), wh = $('revWeeklyHist');
    if (dh) dh.innerHTML = state.dailyReviews.length ? '<h3 style="font-size:var(--fs-xs);color:var(--tx2)">' + L('Recent daily reviews', 'آخر المراجعات اليومية') + '</h3>' + hist(state.dailyReviews, function(r){ return String(r.wins || '—').slice(0, 140); }) : '';
    if (wh) wh.innerHTML = state.weeklyReviews.length ? '<h3 style="font-size:var(--fs-xs);color:var(--tx2)">' + L('Recent weekly reviews', 'آخر المراجعات الأسبوعية') + '</h3>' + hist(state.weeklyReviews, function(r){ return String(r.best || '—').slice(0, 140); }) : '';
  }

  /* ---------- Render scheduling ---------- */
  var rq = 0;
  function renderAll(){ if (!rq) rq = requestAnimationFrame(renderNow); }
  function renderNow(){
    rq = 0;
    renderHeaderAndKPIs();
    if (currentView === 'overview' || currentView === 'focus') syncFocusTaskSelects();
    if (currentView === 'overview') renderOverview();
    else if (currentView === 'planner') renderPlanner();
    else if (currentView === 'goals') renderGoals();
    else if (currentView === 'habits') renderHabits();
    else if (currentView === 'focus') renderFocusView();
    else if (currentView === 'analytics') renderAnalytics();
    else if (currentView === 'reviews') renderReviews();
  }

  /* ==================== 10. MUTATIONS ==================== */
  function bumpGoal(g, d){
    g.current = Math.max(0, Math.min(g.target, g.current + d));
    if (g.current >= g.target && !g.done){
      g.done = true; burst();
      awardXP(100, 25, L('Goal achieved!', 'تم تحقيق الهدف!'));
    } else if (g.current < g.target && g.done){
      g.done = false; awardXP(-100, -25, null, true);
    }
  }

  function spawnNext(task){
    if (!task.repeat || task.repeat === 'none' || task.nextId) return;
    var step = task.repeat === 'weekly' ? 7 : 1, d = task.dueDate || TODAY;
    do { d = addDays(d, step); } while (d <= TODAY);
    var n = JSON.parse(JSON.stringify(task));
    n.id = uid('t'); n.status = 'todo'; n.dueDate = d; n.startDate = d; n.actualMin = 0; n.xp = 0;
    n.goalCounted = false; n.nextId = ''; n.isTop3 = false;
    n.subtasks = (n.subtasks || []).map(function(s){ return { id: uid('s'), title: s.title, done: false }; });
    task.nextId = n.id;
    state.tasks.push(n);
    toast(L('Next one scheduled for ' + fmtDay(d), 'تمت جدولة المرة القادمة: ' + fmtDay(d)));
  }
  function removeSpawned(task){
    if (!task.nextId) return;
    var i = state.tasks.findIndex(function(x){ return x.id === task.nextId; });
    if (i > -1 && state.tasks[i].status === 'todo' && !state.tasks[i].actualMin) state.tasks.splice(i, 1);
    task.nextId = '';
  }

  function setTaskStatus(id, status){
    var task = taskById(id);
    if (!task || task.status === status) return;
    var was = task.status === 'done';
    task.status = status;
    if (!was && status === 'done'){
      if (task.parentTaskId && task.chapterId) {
        var parentTk = taskById(task.parentTaskId);
        var chObj = parentTk && Array.isArray(parentTk.chapters) && parentTk.chapters.find(function(c){ return c.id === task.chapterId; });
        if (chObj) chObj.done = true;
      }
      var pts = task.priority === 'h' ? 30 : (task.priority === 'm' ? 20 : 10);
      task.xp = pts; burst();
      awardXP(pts, 5, L('Task completed', 'تم إنجاز المهمة'));
      spawnNext(task);
      if (task.goalId && !task.goalCounted){
        var g = goalById(task.goalId);
        if (g){ bumpGoal(g, 1); task.goalCounted = true; }
      }
    } else if (was && status !== 'done'){
      if (task.xp){ awardXP(-task.xp, -5, null, true); task.xp = 0; }
      if (task.goalCounted){
        var g2 = goalById(task.goalId);
        if (g2) bumpGoal(g2, -1);
        task.goalCounted = false;
      }
      removeSpawned(task);
    }
    syncTaskReminder(task);
    saveState(); renderAll();
  }
  function toggleTask(id){
    var task = taskById(id); if (!task) return;
    setTaskStatus(id, task.status === 'done' ? 'todo' : 'done');
  }

  function toggleStar(id){
    var task = taskById(id); if (!task) return;
    if (!task.isTop3){
      var topCount = state.tasks.filter(function(x){ return x.dueDate === TODAY && x.isTop3; }).length;
      if (topCount >= 3){ toast(L('Max 3 top priorities per day', 'الحد الأقصى 3 أولويات قصوى لليوم')); return; }
    }
    task.isTop3 = !task.isTop3;
    saveState(); renderAll();
  }

  function updateTask(id, patch, msg){
    var task = taskById(id); if (!task) return;
    Object.assign(task, patch);
    syncTaskReminder(task);
    saveState(); renderAll();
    if (msg) toast(msg);
  }

  function deleteTask(id){
    var i = state.tasks.findIndex(function(x){ return x.id === id; });
    if (i < 0) return;
    var task = state.tasks[i];
    state.tasks.splice(i, 1);
    if (window.KhatatPush && sb && currentUser) window.KhatatPush.cancelNotification(sb, currentUser.id, 'task_' + id);
    saveState(); renderAll();
    toast(L('Task deleted', 'تم حذف المهمة'), {
      label: L('Undo', 'تراجع'),
      run: function(){ state.tasks.splice(Math.min(i, state.tasks.length), 0, task); syncTaskReminder(task); saveState(); renderAll(); }
    });
  }

  function rescheduleTask(id, to){
    var task = taskById(id); if (!task) return;
    task.dueDate = to === 'tomorrow' ? TOMORROW : TODAY;
    saveState(); renderAll(); toast(L('Rescheduled to ', 'أُعيدت الجدولة إلى ') + fmtDay(task.dueDate));
  }

  function recalcStreak(h){
    var i = h.history[6] ? 6 : 5, n = 0;
    while (i >= 0 && h.history[i]){ n++; i--; }
    h.streak = i < 0 ? Math.max(h.streak, n) : n;
    h.longest = Math.max(h.longest || 0, h.streak);
  }

  function toggleHabit(id, idx){
    var h = habitById(id); if (!h) return;
    idx = idx == null ? 6 : idx;
    if (h.paused && idx === 6){ toast(L('This habit is paused', 'هذه العادة متوقفة مؤقتاً')); return; }
    h.history[idx] = !h.history[idx];
    if (idx === 6){
      if (h.history[6]){
        h.streak++; h.longest = Math.max(h.longest || 0, h.streak);
        if (h.xpDate !== TODAY){ h.xpDate = TODAY; awardXP(15, 3, L('Habit checked', 'تم تسجيل العادة')); }
      } else {
        h.streak = Math.max(0, h.streak - 1);
        if (h.xpDate === TODAY){ h.xpDate = ''; awardXP(-15, -3, null, true); }
      }
    } else recalcStreak(h);
    saveState(); renderAll();
  }

  /* ==================== 11. MODALS ==================== */
  var modalOpen = false, modalDirty = false, lastFocus = null;

  function openModal(html, label){
    lastFocus = document.activeElement;
    $('modalBox').innerHTML = html;
    $('modalBack').setAttribute('aria-label', label || '');
    $('modalBack').classList.add('open');
    document.body.style.overflow = 'hidden';
    modalOpen = true; modalDirty = false;
    var first = $('modalBox').querySelector('input:not([type=hidden]),textarea,select');
    if (first) setTimeout(function(){ try { first.focus(); } catch (e) {} }, 30);
  }
  function closeModal(force){
    if (!modalOpen) return;
    if (force !== true && modalDirty && !confirm(L('Discard your changes?', 'تجاهل التغييرات؟'))) return;
    $('modalBack').classList.remove('open');
    document.body.style.overflow = '';
    modalOpen = false; modalDirty = false;
    if (lastFocus && lastFocus.focus) try { lastFocus.focus({ preventScroll:true }); } catch (e) {}
  }
  function wireModalClose(){
    var c = $('mClose'), k = $('mCancel');
    if (c) c.onclick = function(){ closeModal(); };
    if (k) k.onclick = function(){ closeModal(); };
  }

  function openTaskModal(taskId, preset){
    var tsk = taskId ? taskById(taskId) : null;
    var isEdit = !!tsk;
    tsk = tsk || Object.assign({ title:'', description:'', categoryId:'study', priority:'m', quadrant:'q2', status:'todo', dueDate:TODAY, timeSlot:'', estimatedMin:60, difficulty:3, repeat:'none', goalId:'', subtasks:[], chapters:[] }, preset || {});
    var catOpts = state.categories.map(function(c){ return '<option value="' + esc(c.id) + '" ' + (c.id === tsk.categoryId ? 'selected' : '') + '>' + esc(catName(c)) + '</option>'; }).join('');
    var goalOpts = '<option value="">' + L('None', 'بدون هدف') + '</option>' + state.goals.map(function(g){ return '<option value="' + esc(g.id) + '" ' + (g.id === tsk.goalId ? 'selected' : '') + '>' + esc(g.title) + '</option>'; }).join('');
    function sel(v, cur){ return v === cur ? 'selected' : ''; }

    var initMin = Math.max(15, parseInt(tsk.estimatedMin, 10) || 60);
    var initH = Math.floor(initMin / 60);
    var initM = Math.round((initMin % 60) / 15) * 15;
    if (initM === 60) { initH += 1; initM = 0; }

    var draftChapters = Array.isArray(tsk.chapters) ? tsk.chapters.map(function(c){ return Object.assign({}, c); }) : [];

    function diffOptionsHtml(cur){
      var labels = lang === 'ar'
        ? ['1 - سهل جداً', '2 - سهل', '3 - متوسط', '4 - صعب', '5 - صعب جداً']
        : ['1 - Very Easy', '2 - Easy', '3 - Medium', '4 - Hard', '5 - Very Hard'];
      return [1,2,3,4,5].map(function(d, idx){
        return '<option value="' + d + '" ' + (d === cur ? 'selected' : '') + '>' + labels[idx] + '</option>';
      }).join('');
    }
    function hourOptsHtml(cur, maxH){
      var out = '';
      for (var h = 0; h <= (maxH || 12); h++){
        out += '<option value="' + h + '" ' + (h === cur ? 'selected' : '') + '>' + h + '</option>';
      }
      return out;
    }
    function minOptsHtml(cur){
      return [0, 15, 30, 45].map(function(m){
        return '<option value="' + m + '" ' + (m === cur ? 'selected' : '') + '>' + pad(m) + '</option>';
      }).join('');
    }

    openModal(
      '<h3><span>' + (isEdit ? L('Edit Task', 'تعديل المهمة') : t('task.new')) + '</span><button type="button" class="btn btn-sm btn-ghost" id="mClose" aria-label="' + L('Close', 'إغلاق') + '"><svg class="ico"><use href="#i-x"/></svg></button></h3>' +
      '<form id="taskModalForm" class="f-grid">' +
        '<div class="f-grp f-full"><label for="mtTitle">' + L('Subject / Task Title', 'اسم المادة أو المهمة') + '</label><input id="mtTitle" required maxlength="120" value="' + esc(tsk.title) + '"></div>' +
        '<div class="f-grp f-full"><label for="mtDesc">' + L('Notes / Scope', 'تفاصيل أو نطاق المذاكرة') + '</label><textarea id="mtDesc" rows="2">' + esc(tsk.description || '') + '</textarea></div>' +
        '<div class="f-grp"><label for="mtCat">' + L('Category', 'التصنيف') + '</label><select id="mtCat">' + catOpts + '</select></div>' +
        '<div class="f-grp"><label for="mtPr">' + L('Priority', 'الأولوية') + '</label><select id="mtPr"><option value="h" ' + sel('h', tsk.priority) + '>' + t('pr.h') + '</option><option value="m" ' + sel('m', tsk.priority) + '>' + t('pr.m') + '</option><option value="l" ' + sel('l', tsk.priority) + '>' + t('pr.l') + '</option></select></div>' +
        '<div class="f-grp"><label for="mtDue">' + L('Deadline (Due Date)', 'معاد الديدلاين / الامتحان') + '</label><input type="date" id="mtDue" value="' + esc(tsk.dueDate || TODAY) + '"></div>' +
        '<div class="f-grp"><label for="mtSlot">' + L('Preferred Time Slot', 'وقت مفضل (اختياري)') + '</label><input type="time" id="mtSlot" value="' + esc(tsk.timeSlot || '') + '"></div>' +

        '<div class="f-grp f-full" id="mtDurWrap">' +
          '<label>' + L('Estimated Study Duration', 'الوقت المقدر للمذاكرة') + '</label>' +
          '<div class="dur-picker">' +
            '<div class="dur-inputs">' +
              '<select id="mtEstH" aria-label="' + L('Hours', 'ساعات') + '">' + hourOptsHtml(initH, 24) + '</select><span>' + L('h', 'ساعة') + '</span>' +
              '<select id="mtEstM" aria-label="' + L('Minutes', 'دقائق') + '">' + minOptsHtml(initM) + '</select><span>' + L('m', 'دقيقة') + '</span>' +
            '</div>' +
            '<div class="dur-presets" id="mtDurPresets">' +
              '<button type="button" class="dur-chip" data-dur="30">' + L('30m', '30 د') + '</button>' +
              '<button type="button" class="dur-chip" data-dur="45">' + L('45m', '45 د') + '</button>' +
              '<button type="button" class="dur-chip" data-dur="60">' + L('1h', 'ساعة') + '</button>' +
              '<button type="button" class="dur-chip" data-dur="90">' + L('1.5h', 'ساعة ونص') + '</button>' +
              '<button type="button" class="dur-chip" data-dur="120">' + L('2h', 'ساعتين') + '</button>' +
              '<button type="button" class="dur-chip" data-dur="180">' + L('3h', '3 ساعات') + '</button>' +
              '<button type="button" class="dur-chip" data-dur="240">' + L('4h', '4 ساعات') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="f-grp"><label for="mtDiff">' + L('Overall Difficulty', 'مستوى الصعوبة العام') + '</label><select id="mtDiff">' + diffOptionsHtml(tsk.difficulty || 3) + '</select></div>' +
        '<div class="f-grp"><label for="mtQuad">' + L('Eisenhower Matrix', 'مصفوفة أيزنهاور') + '</label><select id="mtQuad">' + ['q1', 'q2', 'q3', 'q4'].map(function(q){ return '<option value="' + q + '" ' + sel(q, tsk.quadrant) + '>' + t('q.' + q) + '</option>'; }).join('') + '</select></div>' +

        '<div class="f-grp f-full ch-box">' +
          '<div class="ch-head">' +
            '<div><strong style="font-size:var(--fs-sm)">' + L('Chapters / Study Units (Optional)', 'شباتر / فصول المادة (اختياري — مثلاً للفاينل)') + '</strong><small id="mtChSummary" style="display:block;color:var(--tx2);font-size:var(--fs-xs)"></small></div>' +
            '<div class="ch-head-right">' +
              '<label for="mtChCount" style="font-size:var(--fs-xs);color:var(--tx2);font-weight:700">' + L('Chapters:', 'عدد الشباتر:') + '</label>' +
              '<input type="number" min="0" max="30" id="mtChCount" class="ch-count-inp" value="' + draftChapters.length + '">' +
              '<button type="button" class="btn btn-sm" id="mtAddChBtn"><svg class="ico"><use href="#i-plus"/></svg><span>' + L('Add Chapter', 'إضافة شابتر') + '</span></button>' +
            '</div>' +
          '</div>' +
          '<div class="ch-list" id="mtChList"></div>' +
        '</div>' +

        '<div class="f-grp"><label for="mtGoal">' + L('Related Goal', 'الهدف المرتبط') + '</label><select id="mtGoal">' + goalOpts + '</select></div>' +
        '<div class="f-grp"><label for="mtRep">' + L('Repeat', 'التكرار') + '</label><select id="mtRep"><option value="none" ' + sel('none', tsk.repeat) + '>' + L('None', 'بدون تكرار') + '</option><option value="daily" ' + sel('daily', tsk.repeat) + '>' + L('Daily', 'يومياً') + '</option><option value="weekly" ' + sel('weekly', tsk.repeat) + '>' + L('Weekly', 'أسبوعياً') + '</option></select></div>' +
        '<div class="f-grp f-full"><label for="mtSubs">' + L('Extra Checklist (one per line)', 'مهام فرعية إضافية (سطر لكل خطوة)') + '</label><textarea id="mtSubs" rows="2">' + esc((tsk.subtasks || []).map(function(s){ return s.title; }).join('\n')) + '</textarea></div>' +
        '<div class="f-full" style="display:flex;justify-content:space-between;gap:8px;margin-top:6px;flex-wrap:wrap">' +
          '<span>' + (isEdit ? '<button type="button" class="btn btn-danger" id="mtDelete">' + L('Delete', 'حذف') + '</button>' : '') + '</span>' +
          '<span style="display:flex;gap:8px"><button type="button" class="btn" id="mCancel">' + L('Cancel', 'إلغاء') + '</button><button type="submit" class="btn btn-p">' + L('Save Task', 'حفظ المهمة') + '</button></span>' +
        '</div>' +
      '</form>',
      isEdit ? L('Edit Task', 'تعديل المهمة') : t('task.new')
    );
    wireModalClose();

    function syncDurationChips(){
      var curMin = (parseInt($('mtEstH').value, 10) || 0) * 60 + (parseInt($('mtEstM').value, 10) || 0);
      document.querySelectorAll('#mtDurPresets .dur-chip').forEach(function(b){
        b.classList.toggle('on', parseInt(b.dataset.dur, 10) === curMin);
      });
    }
    syncDurationChips();
    $('mtEstH').onchange = syncDurationChips;
    $('mtEstM').onchange = syncDurationChips;
    $('mtDurPresets').onclick = function(e){
      var b = e.target.closest('[data-dur]');
      if (!b) return;
      var mTot = parseInt(b.dataset.dur, 10) || 60;
      $('mtEstH').value = String(Math.floor(mTot / 60));
      $('mtEstM').value = String(mTot % 60);
      syncDurationChips();
      modalDirty = true;
    };

    function syncChapterTotals(){
      var hasCh = draftChapters.length > 0;
      $('mtDurWrap').style.opacity = hasCh ? '.55' : '1';
      $('mtEstH').disabled = hasCh;
      $('mtEstM').disabled = hasCh;
      if (hasCh) {
        var totalChMin = sum(draftChapters.map(function(c){ return Math.max(15, parseInt(c.estimatedMin, 10) || 60); }));
        var avgDiff = Math.max(1, Math.min(5, Math.round(sum(draftChapters.map(function(c){ return c.difficulty || 3; })) / draftChapters.length)));
        $('mtEstH').value = String(Math.min(24, Math.floor(totalChMin / 60)));
        var remM = Math.round((totalChMin % 60) / 15) * 15;
        $('mtEstM').value = String(remM === 60 ? 45 : remM);
        $('mtDiff').value = String(avgDiff);
        $('mtChSummary').textContent = L(
          draftChapters.length + ' chapter(s) · Total: ' + fmtDur(totalChMin) + ' · Avg Diff: ' + avgDiff + '/5',
          draftChapters.length + ' شابتر · الإجمالي: ' + fmtDur(totalChMin) + ' · متوسط الصعوبة: ' + avgDiff + '/5'
        );
      } else {
        $('mtChSummary').textContent = L('Set chapter count to split a subject/final into chapters with name, difficulty & duration.', 'حدد عدد الشباتر لتقسيم المادة أو الفاينل وتحديد اسم وصعوبة ووقت كل شابتر.');
      }
      syncDurationChips();
    }

    function renderChapterRows(){
      var listEl = $('mtChList');
      $('mtChCount').value = String(draftChapters.length);
      if (!draftChapters.length){
        listEl.innerHTML = '';
        syncChapterTotals();
        return;
      }
      listEl.innerHTML = draftChapters.map(function(ch, idx){
        var chMin = Math.max(15, parseInt(ch.estimatedMin, 10) || 60);
        var chH = Math.floor(chMin / 60);
        var chM = Math.round((chMin % 60) / 15) * 15;
        if (chM === 60) { chH += 1; chM = 0; }
        return '<div class="ch-row" data-ch-idx="' + idx + '">' +
          '<span class="ch-num num-tab">' + L('Ch ', 'ش') + (idx + 1) + '</span>' +
          '<input type="text" class="ch-name-inp" data-ch-field="name" maxlength="90" placeholder="' + esc(L('Chapter ' + (idx + 1) + ' name…', 'اسم الشابتر ' + (idx + 1) + '…')) + '" value="' + esc(ch.name || '') + '">' +
          '<select class="ch-diff-sel" data-ch-field="difficulty" aria-label="' + esc(L('Difficulty', 'الصعوبة')) + '">' + diffOptionsHtml(ch.difficulty || 3) + '</select>' +
          '<div class="ch-dur-mini">' +
            '<select data-ch-field="h" aria-label="' + L('Hours', 'ساعات') + '">' + hourOptsHtml(chH, 10) + '</select><span>' + L('h', 'س') + '</span>' +
            '<select data-ch-field="m" aria-label="' + L('Minutes', 'دقائق') + '">' + minOptsHtml(chM) + '</select><span>' + L('m', 'د') + '</span>' +
          '</div>' +
          '<button type="button" class="btn btn-sm btn-ghost ch-del-btn" data-ch-del="' + idx + '" aria-label="' + L('Remove chapter', 'حذف الشابتر') + '"><svg class="ico"><use href="#i-trash"/></svg></button>' +
        '</div>';
      }).join('');

      listEl.querySelectorAll('.ch-row').forEach(function(row){
        var idx = parseInt(row.dataset.chIdx, 10);
        var nameInp = row.querySelector('[data-ch-field="name"]');
        var diffSel = row.querySelector('[data-ch-field="difficulty"]');
        var hSel = row.querySelector('[data-ch-field="h"]');
        var mSel = row.querySelector('[data-ch-field="m"]');
        nameInp.oninput = function(){ draftChapters[idx].name = nameInp.value; modalDirty = true; };
        diffSel.onchange = function(){ draftChapters[idx].difficulty = parseInt(diffSel.value, 10) || 3; syncChapterTotals(); modalDirty = true; };
        function updateChDur(){
          var mins = (parseInt(hSel.value, 10) || 0) * 60 + (parseInt(mSel.value, 10) || 0);
          if (mins < 15) { mins = 15; mSel.value = '15'; }
          draftChapters[idx].estimatedMin = mins;
          syncChapterTotals();
          modalDirty = true;
        }
        hSel.onchange = updateChDur;
        mSel.onchange = updateChDur;
      });
      listEl.querySelectorAll('[data-ch-del]').forEach(function(btn){
        btn.onclick = function(){
          var idx = parseInt(btn.dataset.chDel, 10);
          draftChapters.splice(idx, 1);
          renderChapterRows();
          modalDirty = true;
        };
      });
      syncChapterTotals();
    }

    function resizeChapters(targetCount){
      var n = Math.max(0, Math.min(30, parseInt(targetCount, 10) || 0));
      while (draftChapters.length < n) {
        var nextNum = draftChapters.length + 1;
        draftChapters.push({
          id: uid('ch'),
          name: L('Chapter ' + nextNum, 'الشابتر ' + nextNum),
          difficulty: 3,
          estimatedMin: 60,
          done: false
        });
      }
      if (draftChapters.length > n) draftChapters.length = n;
      renderChapterRows();
      modalDirty = true;
    }

    $('mtChCount').onchange = function(){ resizeChapters($('mtChCount').value); };
    $('mtAddChBtn').onclick = function(){ resizeChapters(draftChapters.length + 1); };
    renderChapterRows();

    if ($('mtDelete')) $('mtDelete').onclick = function(){ closeModal(true); deleteTask(tsk.id); };
    $('taskModalForm').onsubmit = function(e){
      e.preventDefault();
      var title = $('mtTitle').value.trim();
      if (!title){ $('mtTitle').focus(); return; }
      var subs = $('mtSubs').value.split('\n').map(function(s){ return s.trim(); }).filter(Boolean).map(function(st){
        var existing = (tsk.subtasks || []).find(function(x){ return x.title === st; });
        return { id: existing ? existing.id : uid('s'), title: st, done: existing ? existing.done : false };
      });
      var cleanChapters = draftChapters.map(function(ch, idx){
        return {
          id: ch.id || uid('ch'),
          name: String(ch.name || '').trim() || L('Chapter ' + (idx + 1), 'الشابتر ' + (idx + 1)),
          difficulty: Math.max(1, Math.min(5, parseInt(ch.difficulty, 10) || 3)),
          estimatedMin: Math.max(15, parseInt(ch.estimatedMin, 10) || 60),
          done: !!ch.done
        };
      });
      var totalMin = cleanChapters.length
        ? sum(cleanChapters.map(function(c){ return c.estimatedMin; }))
        : Math.max(15, (parseInt($('mtEstH').value, 10) || 0) * 60 + (parseInt($('mtEstM').value, 10) || 0));
      var finalDiff = cleanChapters.length
        ? Math.max(1, Math.min(5, Math.round(sum(cleanChapters.map(function(c){ return c.difficulty; })) / cleanChapters.length)))
        : (parseInt($('mtDiff').value, 10) || 3);

      var data = Object.assign({}, isEdit ? tsk : {}, {
        id: isEdit ? tsk.id : uid('t'), title: title, description: $('mtDesc').value.trim(),
        categoryId: $('mtCat').value, priority: $('mtPr').value, quadrant: $('mtQuad').value,
        status: isEdit ? tsk.status : 'todo', isTop3: isEdit ? tsk.isTop3 : false,
        dueDate: $('mtDue').value || TODAY, startDate: isEdit ? tsk.startDate : TODAY, timeSlot: $('mtSlot').value,
        estimatedMin: totalMin, actualMin: isEdit ? (tsk.actualMin || 0) : 0, difficulty: finalDiff,
        repeat: $('mtRep').value, goalId: $('mtGoal').value, subtasks: subs, chapters: cleanChapters,
        xp: isEdit ? (tsk.xp || 0) : 0, goalCounted: isEdit ? !!tsk.goalCounted : false
      });
      if (isEdit){
        var idx = state.tasks.findIndex(function(x){ return x.id === tsk.id; });
        if (idx > -1) state.tasks[idx] = data;
      } else state.tasks.unshift(data);
      syncTaskReminder(data);
      saveState(); closeModal(true); renderAll(); toast(L('Task saved', 'تم حفظ المهمة'));
    };
  }

  function openGoalModal(){
    var catOpts = state.categories.map(function(c){ return '<option value="' + esc(c.id) + '">' + esc(catName(c)) + '</option>'; }).join('');
    openModal(
      '<h3><span>' + t('goals.add') + '</span><button type="button" class="btn btn-sm btn-ghost" id="mClose" aria-label="' + L('Close', 'إغلاق') + '"><svg class="ico"><use href="#i-x"/></svg></button></h3>' +
      '<form id="goalModalForm" class="f-grid">' +
        '<div class="f-grp f-full"><label for="mgTitle">' + L('Goal Title (Specific)', 'عنوان الهدف (Specific)') + '</label><input id="mgTitle" required maxlength="120"></div>' +
        '<div class="f-grp"><label for="mgHorizon">' + L('Horizon', 'النطاق الزمني') + '</label><select id="mgHorizon"><option value="yearly">' + t('gh.yearly') + '</option><option value="monthly" selected>' + t('gh.monthly') + '</option><option value="weekly">' + t('gh.weekly') + '</option></select></div>' +
        '<div class="f-grp"><label for="mgCat">' + L('Category', 'التصنيف') + '</label><select id="mgCat">' + catOpts + '</select></div>' +
        '<div class="f-grp"><label for="mgMeas">' + L('Measurable Result', 'وصف القياس (Measurable)') + '</label><input id="mgMeas" required></div>' +
        '<div class="f-grp"><label for="mgTarget">' + L('Target Value', 'الرقم المستهدف') + '</label><input id="mgTarget" type="number" min="1" value="10" required></div>' +
        '<div class="f-grp f-full"><label for="mgDead">' + L('Deadline', 'الموعد النهائي (Time-bound)') + '</label><input id="mgDead" type="date" min="' + TODAY + '" value="' + isoDate(30) + '" required></div>' +
        '<div class="f-grp f-full"><label for="mgMs">' + L('Milestones (one per line)', 'المراحل (سطر لكل مرحلة)') + '</label><textarea id="mgMs" rows="3"></textarea></div>' +
        '<div class="f-full" style="display:flex;justify-content:flex-end;gap:8px"><button type="button" class="btn" id="mCancel">' + L('Cancel', 'إلغاء') + '</button><button type="submit" class="btn btn-p">' + L('Save Goal', 'حفظ الهدف') + '</button></div>' +
      '</form>',
      t('goals.add')
    );
    wireModalClose();
    $('goalModalForm').onsubmit = function(e){
      e.preventDefault();
      var ms = $('mgMs').value.split('\n').map(function(s){ return s.trim(); }).filter(Boolean).map(function(title){ return { id: uid('ms'), title: title, done: false }; });
      state.goals.unshift({
        id: uid('g'), horizon: $('mgHorizon').value, categoryId: $('mgCat').value,
        title: $('mgTitle').value.trim(), specific: $('mgTitle').value.trim(),
        measurable: $('mgMeas').value.trim(), target: Math.max(1, parseInt($('mgTarget').value, 10) || 10),
        current: 0, deadline: $('mgDead').value, milestones: ms
      });
      saveState(); closeModal(true); renderAll(); toast(L('SMART Goal added', 'تمت إضافة الهدف'));
    };
  }

  function openHabitModal(){
    var catOpts = state.categories.map(function(c){ return '<option value="' + esc(c.id) + '">' + esc(catName(c)) + '</option>'; }).join('');
    openModal(
      '<h3><span>' + t('habits.add') + '</span><button type="button" class="btn btn-sm btn-ghost" id="mClose" aria-label="' + L('Close', 'إغلاق') + '"><svg class="ico"><use href="#i-x"/></svg></button></h3>' +
      '<form id="habitModalForm" class="f-grid">' +
        '<div class="f-grp f-full"><label for="mhTitle">' + L('Habit Name', 'اسم العادة') + '</label><input id="mhTitle" required maxlength="80"></div>' +
        '<div class="f-grp"><label for="mhCat">' + L('Category', 'التصنيف') + '</label><select id="mhCat">' + catOpts + '</select></div>' +
        '<div class="f-grp"><label for="mhFreq">' + L('Frequency', 'التكرار') + '</label><select id="mhFreq"><option value="daily">' + L('Daily', 'يومية') + '</option><option value="weekly">' + L('Weekly', 'أسبوعية') + '</option></select></div>' +
        '<div class="f-full" style="display:flex;justify-content:flex-end;gap:8px"><button type="button" class="btn" id="mCancel">' + L('Cancel', 'إلغاء') + '</button><button type="submit" class="btn btn-p">' + L('Add Habit', 'إضافة العادة') + '</button></div>' +
      '</form>',
      t('habits.add')
    );
    wireModalClose();
    $('habitModalForm').onsubmit = function(e){
      e.preventDefault();
      state.habits.push({
        id: uid('h'), title: $('mhTitle').value.trim(), categoryId: $('mhCat').value,
        frequency: $('mhFreq').value, streak: 0, longest: 0, paused: false, history: [false,false,false,false,false,false,false]
      });
      saveState(); closeModal(true); renderAll(); toast(L('Habit added', 'تمت إضافة العادة'));
    };
  }

  function openShortcuts(){
    var rows = [
      ['/', L('Search', 'بحث')], ['N', L('New detailed task', 'مهمة جديدة')],
      ['1 – 7', L('Switch between pages', 'التنقل بين الصفحات')], ['Esc', L('Close dialogs and menus', 'إغلاق النوافذ والقوائم')],
      ['Ctrl + Enter', L('Save the open form', 'حفظ النموذج المفتوح')], ['?', L('Show this help', 'عرض هذه المساعدة')]
    ];
    openModal(
      '<h3><span>' + L('Keyboard shortcuts', 'اختصارات لوحة المفاتيح') + '</span><button type="button" class="btn btn-sm btn-ghost" id="mClose" aria-label="' + L('Close', 'إغلاق') + '"><svg class="ico"><use href="#i-x"/></svg></button></h3>' +
      '<div class="kbd-list">' + rows.map(function(r){ return '<div><span>' + esc(r[1]) + '</span><kbd>' + esc(r[0]) + '</kbd></div>'; }).join('') + '</div>' +
      '<p style="margin-top:14px;color:var(--tx2);font-size:var(--fs-sm)">' + L('Quick add understands: ', 'الإضافة السريعة تفهم: ') + '<code>#category !h tomorrow 9pm 30m</code></p>',
      L('Keyboard shortcuts', 'اختصارات لوحة المفاتيح')
    );
    wireModalClose();
  }

  /* ==================== 12. QUICK ADD PARSER ==================== */
  function findCat(w){
    w = w.toLowerCase();
    return state.categories.find(function(c){
      return c.id === w || c.en.toLowerCase() === w || c.ar === w || (w.length >= 3 && c.en.toLowerCase().indexOf(w) === 0);
    });
  }
  function parseQuick(raw){
    var o = { title:'', cat:'', pr:'', due:'', time:'', est:0, diff:0, star:false }, s = ' ' + raw + ' ';
    s = s.replace(/\s!d([1-5])(?=\s)/i, function(all, d){ o.diff = +d; return ' '; });
    s = s.replace(/\s#([^\s#!]+)(?=\s)/g, function(all, w){ var c = findCat(w); if (c){ o.cat = c.id; return ' '; } return all; });
    s = s.replace(/\s!(high|medium|med|low|h|m|l|عالية|متوسطة|منخفضة)(?=\s)/i, function(all, w){
      w = w.toLowerCase();
      o.pr = (w === 'h' || w === 'high' || w === 'عالية') ? 'h' : ((w === 'l' || w === 'low' || w === 'منخفضة') ? 'l' : 'm');
      return ' ';
    });
    s = s.replace(/\s(today|tomorrow|tmrw|اليوم|غدا|غداً|بكرة)(?=\s)/i, function(all, w){
      w = w.toLowerCase(); o.due = (w === 'today' || w === 'اليوم') ? TODAY : TOMORROW; return ' ';
    });
    s = s.replace(/\s\+(\d{1,3})d(?=\s)/i, function(all, n){ o.due = isoDate(+n); return ' '; });
    s = s.replace(/\s(\d{1,2})(?::(\d{2}))?\s?(am|pm)(?=\s)/i, function(all, h, mi, ap){
      h = (+h) % 12; if (/pm/i.test(ap)) h += 12; o.time = pad(h) + ':' + (mi || '00'); return ' ';
    });
    if (!o.time) s = s.replace(/\s([01]?\d|2[0-3]):([0-5]\d)(?=\s)/, function(all, h, mi){ o.time = pad(+h) + ':' + mi; return ' '; });
    s = s.replace(/\s(\d+(?:\.\d+)?)\s?(hours?|hrs?|h|ساعة|س|minutes?|mins?|m|دقيقة|د)(?=\s)/i, function(all, n, u){
      o.est = Math.max(5, Math.round(+n * (/^(h|س|ساعة)/i.test(u) ? 60 : 1))); return ' ';
    });
    s = s.replace(/\s\*(?=\s)/, function(){ o.star = true; return ' '; });
    o.title = s.replace(/\s+/g, ' ').trim() || raw.trim();
    return o;
  }
  function updateQuickPreview(){
    var box = $('quickPreview'); if (!box) return;
    var v = $('quickTitle').value;
    if (!v.trim()){
      box.innerHTML = document.activeElement === $('quickTitle') ? '<span>' + esc(L('Tip: ', 'نصيحة: ') + 'Read 20 pages #read !h tomorrow 9pm 30m') + '</span>' : '';
      return;
    }
    var o = parseQuick(v), chips = [];
    if (o.cat) chips.push(esc(catName(catObj(o.cat))));
    if (o.pr) chips.push(esc(prLabel(o.pr)));
    if (o.due) chips.push(esc(fmtDay(o.due)));
    if (o.time) chips.push(esc(o.time));
    if (o.est) chips.push(esc(o.est + L('m', ' د')));
    if (o.star) chips.push('★');
    box.innerHTML = chips.map(function(c){ return '<span class="badge b-n">' + c + '</span>'; }).join('');
  }

  /* ==================== 13. I18N & SIDEBAR LABELS ==================== */
  function updateDateText(){
    $('today').textContent = new Intl.DateTimeFormat(loc(), { weekday:'long', day:'numeric', month:'long', year:'numeric' }).format(new Date());
  }
  function syncSidebarLabels(){
    var side = $('side'), btn = $('sideCollapseBtn');
    if (side){
      side.querySelectorAll('.n').forEach(function(item){
        if (item === btn) return;
        var span = item.querySelector('.n-lbl span[data-i18n]');
        if (span && span.textContent.trim()) item.setAttribute('data-label', span.textContent.trim());
      });
    }
    if (btn){
      var collapsed = root.classList.contains('side-collapsed');
      var lbl = btn.querySelector('.n-lbl span');
      var txt = collapsed ? t('nav.expand') : t('nav.collapse');
      if (lbl) lbl.textContent = txt;
      btn.setAttribute('data-label', txt);
      btn.setAttribute('aria-label', txt);
      btn.setAttribute('aria-expanded', String(!collapsed));
    }
  }
  function applyI18n(){
    root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    brandTitle = getBrandTitle();
    if ($('brandName')) brandTitle = getBrandTitle();
    if ($('brandName')) $('brandName').textContent = brandTitle;
    docTitle = t('nav.dashboard') + ' | ' + brandTitle;
    document.title = docTitle;
    document.querySelectorAll('[data-i18n]').forEach(function(e){ e.textContent = t(e.dataset.i18n); });
    document.querySelectorAll('[data-i18n-ph]').forEach(function(e){ e.placeholder = t(e.dataset.i18nPh); });
    document.querySelectorAll('[data-i18n-aria]').forEach(function(e){ e.setAttribute('aria-label', t(e.dataset.i18nAria)); });
    if ($('langLbl')) $('langLbl').textContent = lang === 'ar' ? 'English' : 'العربية';
    if ($('pageTitle')) $('pageTitle').textContent = t(VIEW_TITLES[currentView] || 'nav.dashboard');
    updateDateText();
    syncSidebarLabels();
    renderUserProfile();
    populateCategorySelects();
    renderAll();
    if (window.BrandShopCosmetics) window.BrandShopCosmetics.apply(currentUser && currentUser.id);
  }

  /* ==================== 14. MOTION & PERFORMANCE LAYER ==================== */
  function initMotion(){
    var rm = isMotionReduced();
    var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
    var sp = $('sp'), nav = $('dbNav'), scrollQueued = false, scrolling = false, st = 0;

    function updateScroll(){
      scrollQueued = false;
      var maxScroll = document.documentElement.scrollHeight - innerHeight;
      var progress = maxScroll > 0 ? Math.min(scrollY / maxScroll, 1) : 0;
      if (sp) sp.style.transform = 'scaleX(' + progress + ')';
      if (nav) nav.classList.toggle('scrolled', scrollY > 8);
    }
    updateScroll();
    addEventListener('scroll', function(){
      if (!scrolling){ scrolling = true; root.classList.add('is-scrolling'); }
      clearTimeout(st);
      st = setTimeout(function(){ scrolling = false; root.classList.remove('is-scrolling'); }, 140);
      if (!scrollQueued){ scrollQueued = true; requestAnimationFrame(updateScroll); }
    }, { passive: true });
    addEventListener('resize', updateScroll, { passive: true });

    if (rm){ root.classList.remove('js'); return; }

    /* Smooth scroll via Lenis */
    if (window.Lenis){
      var lenis = new Lenis({
        lerp: 0.085, smoothWheel: true,
        prevent: function(node){ return !!(node && node.closest && node.closest('.db-side,.db-modal,.tbl-wrap,[data-lenis-prevent]')); }
      });
      (function raf(tm){ lenis.raf(tm); requestAnimationFrame(raf); })(performance.now());
      window.lenis = lenis;
    }

    /* Button ripple */
    document.addEventListener('pointerdown', function(e){
      var b = e.target.closest && e.target.closest('.btn');
      if (!b) return;
      var r = b.getBoundingClientRect(), s = document.createElement('span');
      s.className = 'rip';
      s.style.left = (e.clientX - r.left) + 'px';
      s.style.top = (e.clientY - r.top) + 'px';
      b.appendChild(s);
      setTimeout(function(){ s.remove(); }, 650);
    }, { passive: true });

    /* Desktop micro-interactions: card spotlight, magnetic CTA, 3D focus tilt */
    if (fine){
      var activeCard = null, cardFrame = 0, mx = 0, my = 0;
      document.addEventListener('pointermove', function(e){
        if (e.pointerType !== 'mouse') return;
        var card = e.target.closest && e.target.closest('.card');
        if (!card) return;
        activeCard = card; mx = e.clientX; my = e.clientY;
        if (!cardFrame){
          cardFrame = requestAnimationFrame(function(){
            cardFrame = 0;
            if (!activeCard) return;
            var r = activeCard.getBoundingClientRect();
            activeCard.style.setProperty('--mx', (mx - r.left) + 'px');
            activeCard.style.setProperty('--my', (my - r.top) + 'px');
          });
        }
      }, { passive: true });

      document.querySelectorAll('.btn-p,.btn-w,.btn-hero-white').forEach(function(b){
        b.addEventListener('pointermove', function(e){
          var r = b.getBoundingClientRect();
          var dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
          var dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
          b.style.translate = dx.toFixed(1) + 'px ' + dy.toFixed(1) + 'px';
        }, { passive: true });
        b.addEventListener('pointerleave', function(){ b.style.translate = '0 0'; });
      });

      document.querySelectorAll('.focus-card').forEach(function(fc){
        fc.addEventListener('pointermove', function(e){
          var r = fc.getBoundingClientRect();
          var x = (e.clientX - r.left) / r.width - 0.5;
          var y = (e.clientY - r.top) / r.height - 0.5;
          fc.style.setProperty('--ry', (x * 4).toFixed(2) + 'deg');
          fc.style.setProperty('--rx', (-y * 3).toFixed(2) + 'deg');
        }, { passive: true });
        fc.addEventListener('pointerleave', function(){
          fc.style.setProperty('--rx', '0deg');
          fc.style.setProperty('--ry', '0deg');
        });
      });
    }

    /* Smart Scroll Reveal (skips re-animation on user clicks/typing) */
    var lastInput = -1e9, forceUntil = 0;
    addEventListener('pointerdown', function(){ lastInput = performance.now(); }, { passive: true, capture: true });
    addEventListener('keydown', function(){ lastInput = performance.now(); }, { passive: true, capture: true });

    var SEL = '.card,.bal-card,.cmd-hero,.kb-card,.mx-q,.hb-card,.goal-card';
    var io = 'IntersectionObserver' in window && new IntersectionObserver(function(en){
      en.forEach(function(e){
        if (!e.isIntersecting) return;
        var el = e.target; io.unobserve(el);
        el.classList.add('in');
        setTimeout(function(){ el.classList.add('done'); }, 850);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

    function prepReveal(scope){
      if (!io) return;
      var list = Array.prototype.slice.call((scope || document).querySelectorAll(SEL));
      var now = performance.now();
      var instant = (now - lastInput < 800) && now > forceUntil;
      list.forEach(function(el, i){
        if (el.__rv) return;
        el.__rv = 1;
        el.style.setProperty('--i', Math.min(i, 6));
        if (instant){ el.classList.add('rv', 'in', 'done'); return; }
        el.classList.add('rv');
        io.observe(el);
      });
    }
    prepReveal(document);

    document.querySelectorAll('.view-pane').forEach(function(p){
      p.__on = p.classList.contains('active');
      new MutationObserver(function(){
        var on = p.classList.contains('active');
        if (on === !!p.__on) return;
        p.__on = on;
        if (!on) return;
        forceUntil = performance.now() + 700;
        p.querySelectorAll(SEL).forEach(function(el){ el.classList.remove('in', 'done'); el.__rv = 0; });
        requestAnimationFrame(function(){ prepReveal(p); });
      }).observe(p, { attributes: true, attributeFilter: ['class'] });
    });

    var mb = $('modalBack');
    if (mb){
      new MutationObserver(function(){ root.classList.toggle('modal-open', mb.classList.contains('open')); })
        .observe(mb, { attributes: true, attributeFilter: ['class'] });
    }
  }

  /* ==================== 15. EVENTS ==================== */
  function isTyping(){
    var a = document.activeElement;
    return !!a && (/INPUT|SELECT|TEXTAREA/.test(a.tagName) || a.isContentEditable);
  }

  function bindEvents(){
    var colBtn = $('sideCollapseBtn'), KEY = 'brand_sidebar_collapsed';
    try { if (localStorage.getItem(KEY) === '1' && innerWidth > 900) root.classList.add('side-collapsed'); } catch (e) {}
    syncSidebarLabels();
    if (colBtn){
      colBtn.addEventListener('click', function(){
        var collapsed = root.classList.toggle('side-collapsed');
        try { localStorage.setItem(KEY, collapsed ? '1' : '0'); } catch (e) {}
        syncSidebarLabels();
      });
    }

    if ($('printBtn')) $('printBtn').addEventListener('click', function(){ window.print(); });

    $('logoutBtn').addEventListener('click', async function(){
      flushState(); clearTimeout(remoteT); await pushRemote();
      try {
        if (window.Auth && typeof window.Auth.signOut === 'function') await window.Auth.signOut();
        else if (sb) await sb.auth.signOut();
      } catch (e) {}
      location.replace(loginPage);
    });

    if ($('langBtn')) $('langBtn').addEventListener('click', function(){
      lang = lang === 'ar' ? 'en' : 'ar';
      if (window.BrandPrefs) {
        var cur = window.BrandPrefs.get();
        cur.prefs.lang = lang;
        window.BrandPrefs.save(cur);
      } else {
        try { localStorage.setItem('lang', lang); localStorage.setItem('brand-lang', lang); } catch (e) {}
      }
      applyI18n();
      if (modalOpen) closeModal(true);
    });

    document.addEventListener('click', function(e){
      lastPt = { x: e.clientX, y: e.clientY };
      var tg = e.target;

      if (!tg.closest('#notifPop, #notifBtn')) $('notifPop').classList.remove('open');

      var vBtn = tg.closest('[data-view]');
      if (vBtn){ if (vBtn.tagName === 'A') e.preventDefault(); $('notifPop').classList.remove('open'); switchView(vBtn.dataset.view); return; }

      var actEl = tg.closest('[data-act]');
      if (actEl){
        var taskCard = actEl.closest('[data-id]');
        if (!taskCard) return;
        var id = taskCard.dataset.id, act = actEl.dataset.act;
        if (act === 'toggle') toggleTask(id);
        else if (act === 'star') toggleStar(id);
        else if (act === 'edit') openTaskModal(id);
        else if (act === 'del') deleteTask(id);
        else if (act === 'focus') startFocusOn(id);
        else if (act === 'subs'){ openSubs[id] = !openSubs[id]; renderAll(); }
        return;
      }

      var editT = tg.closest('[data-edit-task]');
      if (editT){ openTaskModal(editT.dataset.editTask); return; }

      var calNav = tg.closest('[data-cal-nav]');
      if (calNav){ var dn = +calNav.dataset.calNav; calOffset = dn === 0 ? 0 : calOffset + dn; renderPlanner(); return; }

      var kbMove = tg.closest('[data-kb-move]');
      if (kbMove){ setTaskStatus(kbMove.dataset.kbMove, kbMove.dataset.to); return; }

      var resched = tg.closest('[data-resched]');
      if (resched){ rescheduleTask(resched.dataset.resched, resched.dataset.to); return; }

      var dot = tg.closest('[data-habit-dot]');
      if (dot){ toggleHabit(dot.dataset.habitDot, +dot.dataset.idx); return; }

      var hbToggle = tg.closest('[data-habit-toggle]');
      if (hbToggle){ toggleHabit(hbToggle.dataset.habitToggle, 6); return; }

      var hbPause = tg.closest('[data-habit-pause]');
      if (hbPause){
        var hp = habitById(hbPause.dataset.habitPause);
        if (hp){ hp.paused = !hp.paused; saveState(); renderAll(); }
        return;
      }

      var hbDel = tg.closest('[data-habit-del]');
      if (hbDel){
        var hi = state.habits.findIndex(function(x){ return x.id === hbDel.dataset.habitDel; });
        if (hi > -1){
          var removedH = state.habits.splice(hi, 1)[0];
          saveState(); renderAll();
          toast(L('Habit deleted', 'تم حذف العادة'), { label: L('Undo', 'تراجع'), run: function(){ state.habits.splice(Math.min(hi, state.habits.length), 0, removedH); saveState(); renderAll(); } });
        }
        return;
      }

      var gInc = tg.closest('[data-goal-inc]');
      if (gInc){
        var g = goalById(gInc.dataset.goalInc);
        if (g && g.current < g.target){ bumpGoal(g, 1); awardXP(25, 5, L('Goal progress', 'تقدّمك نحو الهدف')); renderAll(); }
        else if (g) toast(L('This goal is already complete', 'أنت حققت الهدف ده بالفعل'));
        return;
      }
      var gDec = tg.closest('[data-goal-dec]');
      if (gDec){
        var g3 = goalById(gDec.dataset.goalDec);
        if (g3 && g3.current > 0){ bumpGoal(g3, -1); saveState(); renderAll(); }
        return;
      }
      var gDel = tg.closest('[data-goal-del]');
      if (gDel){
        var gi = state.goals.findIndex(function(x){ return x.id === gDel.dataset.goalDel; });
        if (gi > -1){
          var removedG = state.goals.splice(gi, 1)[0];
          var linked = state.tasks.filter(function(x){ return x.goalId === removedG.id; });
          linked.forEach(function(x){ x.goalId = ''; });
          saveState(); renderAll();
          toast(L('Goal deleted', 'تم حذف الهدف'), {
            label: L('Undo', 'تراجع'),
            run: function(){ state.goals.splice(Math.min(gi, state.goals.length), 0, removedG); linked.forEach(function(x){ x.goalId = removedG.id; }); saveState(); renderAll(); }
          });
        }
        return;
      }

      var calDay = tg.closest('[data-cal-day]');
      if (calDay) openTaskModal(null, { dueDate: calDay.dataset.calDay });
    });

    document.addEventListener('change', function(e){
      var ms = e.target.closest('[data-ms-goal]');
      if (ms){
        var g = goalById(ms.dataset.msGoal);
        var m = g && g.milestones.find(function(x){ return x.id === ms.dataset.msId; });
        if (m){
          m.done = ms.checked;
          if (m.done && !m.xpGiven){ m.xpGiven = true; awardXP(20, 4, L('Milestone completed', 'إنجاز مرحلة')); }
          else if (!m.done && m.xpGiven){ m.xpGiven = false; awardXP(-20, -4, null, true); }
          else saveState();
          renderAll();
        }
        return;
      }
      var chEl = e.target.closest('[data-ch-task]');
      if (chEl){
        var tkCh = taskById(chEl.dataset.chTask);
        var chObj = tkCh && Array.isArray(tkCh.chapters) && tkCh.chapters.find(function(x){ return x.id === chEl.dataset.chId; });
        if (chObj){
          chObj.done = chEl.checked;
          tkCh.actualMin = sum(tkCh.chapters.filter(function(c){ return c.done; }).map(function(c){ return c.estimatedMin || 0; }));
          saveState(); renderAll();
          if (tkCh.chapters.length && tkCh.chapters.every(function(x){ return x.done; }) && tkCh.status !== 'done'){
            toast(L('All chapters completed!', 'خلصت كل شباتر المادة!'), { label: L('Complete task', 'إكمال المهمة'), run: function(){ setTaskStatus(tkCh.id, 'done'); } });
          }
        }
        return;
      }
      var subEl = e.target.closest('[data-sub-task]');
      if (subEl){
        var tk = taskById(subEl.dataset.subTask);
        var s = tk && tk.subtasks.find(function(x){ return x.id === subEl.dataset.subId; });
        if (s){
          s.done = subEl.checked; saveState(); renderAll();
          if (tk.subtasks.length && tk.subtasks.every(function(x){ return x.done; }) && tk.status !== 'done'){
            toast(L('All subtasks done!', 'خلصت كل المهام الفرعية!'), { label: L('Complete task', 'إكمال المهمة'), run: function(){ setTaskStatus(tk.id, 'done'); } });
          }
        }
      }
    });

    var quickInput = $('quickTitle');
    quickInput.addEventListener('input', updateQuickPreview);
    quickInput.addEventListener('focus', updateQuickPreview);
    quickInput.addEventListener('blur', function(){ setTimeout(updateQuickPreview, 100); });
    $('quickAddForm').addEventListener('submit', function(e){
      e.preventDefault();
      var raw = quickInput.value.trim();
      if (!raw) return;
      var o = parseQuick(raw);
      state.tasks.unshift({
        id: uid('t'), title: o.title, description:'', categoryId: o.cat || $('quickCat').value,
        priority: o.pr || $('quickPr').value, quadrant: $('quickQuad').value, status:'todo',
        isTop3: false, dueDate: o.due || TODAY, startDate: o.due || TODAY, timeSlot: o.time, estimatedMin: o.est || 30, actualMin:0, difficulty: o.diff || 3,
        repeat:'none', goalId:'', subtasks:[], xp:0, goalCounted:false
      });
      if (o.star){
        var topCount = state.tasks.filter(function(x){ return x.dueDate === TODAY && x.isTop3; }).length;
        if (topCount < 3 && (o.due || TODAY) === TODAY) state.tasks[0].isTop3 = true;
      }
      quickInput.value = ''; updateQuickPreview(); saveState(); renderAll();
      toast((o.due && o.due !== TODAY) ? L('Task added for ' + fmtDay(o.due), 'تمت إضافة المهمة ليوم ' + fmtDay(o.due)) : L('Task added for today', 'اتضافت المهمة لجدول النهارده'));
    });

    $('plannerViewTabs').addEventListener('click', function(e){
      var b = e.target.closest('button[data-pv]'); if (!b) return;
      plannerView = b.dataset.pv;
      $('plannerViewTabs').querySelectorAll('button').forEach(function(x){ x.classList.toggle('on', x === b); });
      renderPlanner();
    });
    ['fCat', 'fStatus', 'fHorizon'].forEach(function(id){ $(id).addEventListener('change', renderPlanner); });

    if ($('anHorizonTabs')) {
      $('anHorizonTabs').addEventListener('click', function(e){
        var b = e.target.closest('button[data-ah]'); if (!b) return;
        anHorizon = b.dataset.ah;
        $('anHorizonTabs').querySelectorAll('button').forEach(function(x){ x.classList.toggle('on', x === b); });
        renderAnalytics();
      });
    }

    if ($('htGrid')){
      $('htGrid').addEventListener('click', function(e){
        var btn = e.target.closest('button');
        if (!btn) return;
        if (btn.dataset.htH){
          htToggle(btn.dataset.htH, parseInt(btn.dataset.htD, 10));
        } else if (btn.dataset.htS){
          htAddHabit(btn.dataset.htS);
        } else if (btn.dataset.htX){
          var hid = btn.dataset.htX;
          if (htDel === hid){
            var ht = htEnsure();
            ht.habits = ht.habits.filter(function(b){ return b.id !== hid; });
            htDel = null;
            clearTimeout(htDelTimer);
            saveState();
          } else {
            htDel = hid;
            clearTimeout(htDelTimer);
            htDelTimer = setTimeout(function(){ if (htDel === hid){ htDel = null; renderHabitTracker(); } }, 3000);
          }
          renderHabitTracker();
        }
      });
      $('htGrid').addEventListener('change', function(e){
        var rid = e.target.dataset.htR;
        if (!rid) return;
        var ht = htEnsure();
        var item = ht.habits.find(function(b){ return b.id === rid; });
        var val = e.target.value.trim();
        if (item && val){ item.name = val; saveState(); }
        renderHabitTracker();
      });
    }
    if ($('htAddBtn') && $('htNewHabit')){
      $('htAddBtn').addEventListener('click', function(){
        htAddHabit($('htNewHabit').value);
        $('htNewHabit').value = '';
        $('htNewHabit').focus();
      });
      $('htNewHabit').addEventListener('keydown', function(e){
        if (e.key === 'Enter'){ e.preventDefault(); $('htAddBtn').click(); }
      });
    }
    if ($('htName')){
      $('htName').addEventListener('input', function(e){
        htEnsure().name = e.target.value;
        saveState();
      });
    }
    if ($('htNotes')){
      $('htNotes').addEventListener('input', function(e){
        htEnsure().notes = e.target.value;
        saveState();
      });
    }
    function htGo(delta){
      htM += delta;
      if (htM < 0){ htM = 11; htY--; }
      if (htM > 11){ htM = 0; htY++; }
      renderHabitTracker();
    }
    if ($('htPrev')) $('htPrev').addEventListener('click', function(){ htGo(-1); });
    if ($('htNext')) $('htNext').addEventListener('click', function(){ htGo(1); });
    if ($('htToday')) $('htToday').addEventListener('click', function(){
      htNow = new Date();
      htY = htNow.getFullYear();
      htM = htNow.getMonth();
      renderHabitTracker();
    });
    $('goalHorizonTabs').addEventListener('click', function(e){
      var b = e.target.closest('button[data-gh]'); if (!b) return;
      goalHorizonFilter = b.dataset.gh;
      $('goalHorizonTabs').querySelectorAll('button').forEach(function(x){ x.classList.toggle('on', x === b); });
      renderGoals();
    });

    $('openTaskModalBtn').addEventListener('click', function(){ openTaskModal(null); });
    $('plannerAddBtn').addEventListener('click', function(){ openTaskModal(null); });
    $('addGoalBtn').addEventListener('click', openGoalModal);
    $('addHabitBtn').addEventListener('click', openHabitModal);
    $('modalBack').addEventListener('mousedown', function(e){ if (e.target === $('modalBack')) closeModal(); });
    $('modalBox').addEventListener('input', function(){ modalDirty = true; });
    $('modalBox').addEventListener('change', function(){ modalDirty = true; });

    $('miniFocusToggle').addEventListener('click', toggleTimer);
    $('mainFocusToggle').addEventListener('click', toggleTimer);
    $('miniFocusReset').addEventListener('click', resetTimer);
    $('mainFocusReset').addEventListener('click', resetTimer);
    ['miniFocusTask', 'mainFocusTask'].forEach(function(id){
      $(id).addEventListener('change', function(e){
        focusTaskId = e.target.value;
        $('miniFocusTask').value = focusTaskId; $('mainFocusTask').value = focusTaskId;
        saveTimer();
      });
    });
    $('mainFocusFinish').addEventListener('click', function(){
      if (timer.mode !== 'focus'){ toast(L('Breaks are not logged', 'فترات الراحة مش بتتحسب ضمن جلسات التركيز')); return; }
      var el = elapsedSec();
      if (el < 60){ toast(L('Focus for at least 1 minute to log a session', 'لازم تكمل دقيقة تركيز على الأقل علشان نسجّل الجلسة')); return; }
      var mins = Math.round(timer.totalSec / 60);
      stopTick(); timer.running = false;
      logFocus(mins, new Date()); resetTimer();
    });
    $('focusModeTabs').addEventListener('click', function(e){
      var b = e.target.closest('button[data-min]'); if (!b) return;
      if (timer.running && elapsedSec() >= 60 && !confirm(L('Switch mode and discard the running timer?', 'تغيير الوضع وإلغاء المؤقت الحالي؟'))) return;
      selectMode(parseInt(b.dataset.min, 10), b.dataset.mode);
    });

    $('dailyReviewForm').insertAdjacentHTML('afterend', '<div id="revDailyHist" class="stack" style="--gap:8px;margin-top:16px"></div>');
    $('weeklyReviewForm').insertAdjacentHTML('afterend', '<div id="revWeeklyHist" class="stack" style="--gap:8px;margin-top:16px"></div>');

    $('dailyReviewForm').addEventListener('submit', function(e){
      e.preventDefault();
      var entry = { date: TODAY, wins: $('revWins').value.trim(), blockers: $('revBlockers').value.trim() };
      var ex = state.dailyReviews.findIndex(function(r){ return r.date === TODAY; });
      if (ex > -1){ state.dailyReviews[ex] = entry; saveState(); toast(L('Daily review updated', 'تم تحديث مراجعة النهارده')); renderAll(); }
      else { state.dailyReviews.unshift(entry); awardXP(25, 10, L('Daily review saved', 'اتحفظت مراجعة النهارده')); renderAll(); }
    });
    $('weeklyReviewForm').addEventListener('submit', function(e){
      e.preventDefault();
      var entry = { date: TODAY, week: state.week.start, best: $('revWeekBest').value.trim(), next: $('revWeekNext').value.trim(), improve: $('revWeekImprove').value.trim() };
      var ex = state.weeklyReviews.findIndex(function(r){ return r.week === state.week.start; });
      if (ex > -1){ state.weeklyReviews[ex] = entry; saveState(); toast(L('Weekly review updated', 'تم تحديث المراجعة الأسبوعية')); renderAll(); }
      else { state.weeklyReviews.unshift(entry); awardXP(50, 20, L('Weekly review saved', 'اتحفظت مراجعة الأسبوع')); renderAll(); }
    });

    /* ---- Smart Instant Search ---- */
    var searchTimer = 0, spIndex = -1, spItems = [];
    var qInput = $('q'), qPop = $('searchPop'), qClear = $('qClear'), qKbd = $('qKbd');

    function highlightText(raw, query){
      var str = String(raw || '');
      var terms = query.trim().split(/\s+/).filter(Boolean).map(function(w){
        return w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/[اأإآ]/g, '[اأإآ]').replace(/[هة]/g, '[هة]').replace(/[يى]/g, '[يى]');
      });
      if (!terms.length) return esc(str);
      var re = new RegExp('(' + terms.join('|') + ')', 'gi');
      return str.split(re).map(function(part, idx){ return idx % 2 === 1 ? '<mark>' + esc(part) + '</mark>' : esc(part); }).join('');
    }
    function scoreItem(title, fullText, q){
      var nt = normText(title), nf = normText(fullText);
      if (nt === q) return 100;
      if (nt.indexOf(q) === 0) return 85;
      if ((' ' + nt).indexOf(' ' + q) > -1) return 70;
      if (nt.indexOf(q) > -1) return 55;
      return smartMatch(nf, q) ? 35 : 0;
    }
    function closeSearchPop(){ qPop.classList.remove('open'); spIndex = -1; }
    function renderSearchPop(){
      var rawQ = qInput.value.trim(), q = normText(rawQ);
      qClear.hidden = !rawQ; qKbd.hidden = !!rawQ;
      if (!q){ closeSearchPop(); return; }
      spItems = []; var html = '';

      var matchedTasks = state.tasks.map(function(x){
        var subs = (x.subtasks || []).map(function(s){ return s.title; }).join(' ');
        var full = x.title + ' ' + (x.description || '') + ' ' + subs + ' ' + catName(catObj(x.categoryId)) + ' ' + fmtDay(x.dueDate);
        var sc = scoreItem(x.title, full, q);
        if (sc > 0 && x.status !== 'done') sc += 10;
        return { item: x, score: sc };
      }).filter(function(r){ return r.score > 0; }).sort(function(a, b){ return b.score - a.score; });

      if (matchedTasks.length){
        html += '<div class="sp-grp"><span>' + L('Tasks', 'المهام') + '</span><span>' + matchedTasks.length + '</span></div>';
        matchedTasks.slice(0, 6).forEach(function(r){
          var x = r.item, cat = catObj(x.categoryId), idx = spItems.length;
          spItems.push({ type: 'task', id: x.id });
          html += '<button type="button" class="sp-item" data-sp-idx="' + idx + '" role="option">' +
            '<span class="sp-ic" style="color:' + esc(cat.color) + '"><svg class="ico"><use href="' + (x.status === 'done' ? '#i-checksq' : '#i-check') + '"/></svg></span>' +
            '<span class="sp-main"><span class="sp-t ' + (x.status === 'done' ? 'done' : '') + '">' + highlightText(x.title, rawQ) + '</span>' +
            '<span class="sp-sub"><span>' + esc(catName(cat)) + '</span> · <span class="badge ' + prBadgeClass(x.priority) + '">' + esc(prLabel(x.priority)) + '</span> · <span>' + esc(fmtDay(x.dueDate)) + '</span></span></span></button>';
        });
      }

      var createIdx = spItems.length;
      spItems.push({ type: 'create', title: rawQ });
      html += '<div class="sp-grp"><span>' + L('Quick Action', 'إجراء سريع') + '</span></div>' +
        '<button type="button" class="sp-item" data-sp-idx="' + createIdx + '" role="option">' +
          '<span class="sp-ic"><svg class="ico"><use href="#i-plus"/></svg></span>' +
          '<span class="sp-main"><span class="sp-t">' + L('Create task: ', 'إضافة مهمة جديدة: ') + '“' + esc(rawQ) + '”</span></span>' +
        '</button>' +
        '<div class="sp-foot"><span>' + L('↑↓ Navigate · Enter Open', '↑↓ للتنقل · Enter للفتح') + '</span><span>Esc ' + L('Close', 'إغلاق') + '</span></div>';

      qPop.innerHTML = html; spIndex = 0;
      var firstOpt = qPop.querySelector('[data-sp-idx="0"]');
      if (firstOpt) firstOpt.classList.add('act');
      qPop.classList.add('open');
    }
    function runSearchAction(idx){
      var item = spItems[idx]; if (!item) return;
      closeSearchPop();
      if (typeof window.__khatatCollapseSearch === 'function') window.__khatatCollapseSearch();
      if (item.type === 'task') openTaskModal(item.id);
      else if (item.type === 'view') switchView(item.view);
      else if (item.type === 'create') openTaskModal(null, { title: item.title });
    }
    qPop.addEventListener('click', function(e){
      var btn = e.target.closest('[data-sp-idx]');
      if (btn) runSearchAction(+btn.dataset.spIdx);
    });
    $('searchIco').addEventListener('click', function(){ qInput.focus(); });
    qClear.addEventListener('click', function(){
      qInput.value = ''; searchQuery = ''; qClear.hidden = true; qKbd.hidden = false;
      closeSearchPop(); renderAll(); qInput.focus();
    });
    document.addEventListener('click', function(e){ if (!e.target.closest('#searchBox')) closeSearchPop(); });
    qInput.addEventListener('focus', function(){ if (qInput.value.trim()) renderSearchPop(); });
    qInput.addEventListener('input', function(e){
      searchQuery = e.target.value; renderSearchPop();
      clearTimeout(searchTimer); searchTimer = setTimeout(function(){ renderAll(); }, 100);
    });
    qInput.addEventListener('keydown', function(e){
      if (e.key === 'Escape'){ if (qPop.classList.contains('open')){ e.stopPropagation(); closeSearchPop(); } return; }
      if (!qPop.classList.contains('open') || !spItems.length) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp'){
        e.preventDefault();
        spIndex = (spIndex + (e.key === 'ArrowDown' ? 1 : -1) + spItems.length) % spItems.length;
        qPop.querySelectorAll('.sp-item').forEach(function(el, i){ el.classList.toggle('act', i === spIndex); });
      } else if (e.key === 'Enter' && spIndex >= 0){ e.preventDefault(); runSearchAction(spIndex); }
    });

    $('burger').addEventListener('click', function(e){ e.stopPropagation(); $('side').classList.toggle('open'); });
    $('main').addEventListener('click', function(){ $('side').classList.remove('open'); });
    $('notifBtn').addEventListener('click', function(e){ e.stopPropagation(); $('notifPop').classList.toggle('open'); });
    $('closeNotif').addEventListener('click', function(){ $('notifPop').classList.remove('open'); });

    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape'){
        if (modalOpen){ closeModal(); return; }
        if ($('notifPop').classList.contains('open')){ $('notifPop').classList.remove('open'); return; }
        if ($('side').classList.contains('open')){ $('side').classList.remove('open'); return; }
        if (document.activeElement === $('q')){ if ($('q').value){ $('q').value = ''; searchQuery = ''; renderAll(); } else $('q').blur(); }
        return;
      }
      if (modalOpen){
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)){
          var f = $('modalBox').querySelector('form');
          if (f && f.requestSubmit){ e.preventDefault(); f.requestSubmit(); }
        }
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey || isTyping()) return;
      if (e.key === '/'){ e.preventDefault(); $('q').focus(); }
      else if (e.key === 'n' || e.key === 'N'){ e.preventDefault(); openTaskModal(null); }
      else if (e.key === '?'){ e.preventDefault(); openShortcuts(); }
      else if (/^[1-7]$/.test(e.key)) switchView(VIEWS[+e.key - 1]);
    });

    addEventListener('hashchange', function(){
      var v = location.hash.slice(1);
      if (VIEWS.indexOf(v) > -1 && v !== currentView) switchView(v);
    });
    addEventListener('storage', function(e){
      if (e.key !== STORAGE_KEY || !e.newValue) return;
      try { state = normalizeState(JSON.parse(e.newValue)); rollover(); renderNow(); } catch (x) {}
    });
  }

  /* ==================== 16. BOOT ==================== */
  document.addEventListener('DOMContentLoaded', async function(){
    brandTitle = getBrandTitle();
    if ($('brandName')) $('brandName').textContent = brandTitle;
    if ($('sideLogo')) $('sideLogo').href = '#overview';

    applyI18n();
    if (window.KhatatPrefs) window.KhatatPrefs.ready();
    try {
      await verifySessionAndLoadProfile();
    } catch (err) {
      location.replace(loginPage);
      return;
    }

    function syncFromBrandPrefs(){
      if (!window.BrandPrefs) return;
      var cfg = window.BrandPrefs.get();
      if (cfg.prefs.weeklyGoal) state.user.weeklyTargetHours = Number(cfg.prefs.weeklyGoal) || 20;
      var prefMin = parseInt(cfg.prefs.focusMin, 10);
      if (prefMin && !timer.running && timer.mode === 'focus') { timer.totalSec = prefMin * 60; timer.leftSec = timer.totalSec; }
      var viewMap = { day: 'timeline', week: 'list', month: 'calendar' };
      if (cfg.prefs.plannerView && viewMap[cfg.prefs.plannerView]) plannerView = viewMap[cfg.prefs.plannerView];
      if (cfg.profile.name && cfg.profile.name.trim()) {
        if (!currentProfile) currentProfile = {};
        currentProfile.display_name = cfg.profile.name.trim();
      }
    }

    window.addEventListener('brand:prefs-updated', function(){
      var newLang = document.documentElement.lang === 'en' ? 'en' : 'ar';
      if (newLang !== lang) { lang = newLang; applyI18n(); }
      syncFromBrandPrefs();
      renderUserProfile();
      setModeTabs();
      updateTimerUI();
      renderAll();
    });

    try {
      await loadUserState();
      if (window.KhatatPush && sb && currentUser){
        window.KhatatPush.syncSubscription(sb, currentUser.id);
      }
      rollover();
      restoreTimer();
      syncFromBrandPrefs();
      $('quickAddForm').insertAdjacentHTML('afterend', '<div class="qp" id="quickPreview" aria-live="polite"></div>');
      bindEvents();
      initDnD();
      applyI18n();
      setModeTabs();
      updateTimerUI();
      var startView = location.hash.slice(1);
      switchView(VIEWS.indexOf(startView) > -1 ? startView : 'overview', true);
      initMotion();
    } catch (err) {
      console.error('Dashboard startup error:', err);
    } finally {
      root.classList.remove('auth-checking');
    }

    setInterval(function(){
      if (rollover()){ updateDateText(); renderAll(); }
    }, 30000);
  });

  window.BrandCommandCenter = {
    getState: function(){ return state; },
    setState: function(next){ state = normalizeState(next); saveState(); renderAll(); },
    exportData: function(){ return JSON.stringify(state, null, 2); },
    importData: function(json){
      try { state = normalizeState(JSON.parse(json)); state.updatedAt = Date.now(); flushState(); pushRemote(); renderNow(); return true; }
      catch (e) { return false; }
    },
    resetData: function(){ state = defaultState(); state.updatedAt = Date.now(); flushState(); pushRemote(); renderNow(); },
    switchView: switchView
  };
})();
