(function () {
  'use strict';

  var CFG = window.APP_CONFIG || {};
  var SUPABASE_URL = CFG.SUPABASE_URL || 'https://dpnwniwtkkskyyvktzts.supabase.co';
  var SUPABASE_ANON_KEY = CFG.SUPABASE_ANON_KEY || 'sb_publishable_1_yQJ4HNHSVU2LoJix0lIg_GBev-9wd';
  var sb = window.sb || (window.supabase && typeof window.supabase.createClient === 'function'
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      })
    : null);

  var D = {
    en: {
      pageTitle: 'Settings | {{BRAND}}',
      'nav.main': 'Main Menu',
      'nav.dashboard': 'Dashboard',
      'nav.notes': 'Notes',
      'nav.code': 'Coding Space',
      'nav.profile': 'Profile',
      'nav.community': 'Community',
      'nav.friends': 'Friends',
      'nav.leaderboards': 'Leaderboards',
      'nav.shop': 'Shop',
      'nav.contact': 'Feedback',
      'nav.collapse': 'Collapse',
      'nav.settings': 'Settings',
      'nav.logout': 'Sign out',
      'sync.ready': 'Supabase Synced',
      'sync.saving': 'Saving…',
      'set.title': 'Settings',
      'set.sub': 'Customize your workspace, study planner, security, and data backups.',
      'set.saveAll': 'Save Preferences',
      'app.title': 'Appearance & Language',
      'app.sub': 'Control theme, layout density, and motion',
      'app.theme': 'Theme Mode',
      'app.themeSub': 'Switch between Light, Dark, or System',
      'th.light': 'Light',
      'th.dark': 'Dark',
      'th.auto': 'Auto',
      'app.lang': 'Interface Language',
      'app.langSub': 'Applies across all pages immediately',
      'app.density': 'Layout Density',
      'app.densitySub': 'Compact spacing fits more tasks on screen',
      'den.normal': 'Comfortable',
      'den.compact': 'Compact',
      'app.motion': 'Reduce Animations',
      'app.motionSub': 'Faster transitions and less visual motion',
      'study.title': 'Study & Smart Planner',
      'study.sub': 'Default goals and Operations Research scheduler rules',
      'study.weekly': 'Weekly Study Goal (Hours)',
      'study.daily': 'Daily Available Hours',
      'study.start': 'Preferred Study Start Time',
      'study.strat': 'Default Smart Planner Mode',
      'or.balanced': 'Balanced Load & Difficulty',
      'or.deadline': 'Earliest Deadline First',
      'or.hard': 'Hardest Tasks First',
      'study.notif': 'Browser Study Reminders',
      'study.notifSub': 'Notify when a focus timer finishes',
      'sec.title': 'Account & Security',
      'sec.sub': 'Manage your password and active session',
      'sec.email': 'Signed in as',
      'sec.editProf': 'Edit Profile Info',
      'sec.newPass': 'New Password',
      'sec.confirmPass': 'Confirm Password',
      'sec.updatePass': 'Update Password',
      'data.title': 'Data & Backup',
      'data.sub': 'Export, restore, or reset your study workspace',
      'data.export': 'Export Backup (.json)',
      'data.import': 'Restore Backup',
      'data.resetTitle': 'Reset Study Data',
      'data.resetSub': 'Clears all tasks, goals, habits, and focus logs. Your account stays safe.',
      'data.resetBtn': 'Reset Data'
    },
    ar: {
      pageTitle: 'الإعدادات | {{BRAND}}',
      'nav.main': 'القائمة',
      'nav.dashboard': 'الرئيسية',
      'nav.notes': 'الملاحظات',
      'nav.code': 'مساحة البرمجة',
      'nav.profile': 'ملفي الشخصي',
      'nav.community': 'المجتمع',
      'nav.friends': 'الأصدقاء',
      'nav.leaderboards': 'لوحة المتصدرين',
      'nav.shop': 'المتجر',
      'nav.contact': 'تواصل معنا',
      'nav.collapse': 'تصغير القائمة',
      'nav.settings': 'الإعدادات',
      'nav.logout': 'تسجيل الخروج',
      'sync.ready': 'تمت المزامنة',
      'sync.saving': 'جارٍ الحفظ…',
      'set.title': 'الإعدادات',
      'set.sub': 'خصّص شكل المنصة، واضبط تفضيلات التخطيط، وأمّن حسابك، وتحكّم في النسخ الاحتياطي.',
      'set.saveAll': 'حفظ التفضيلات',
      'app.title': 'المظهر واللغة',
      'app.sub': 'اختار المظهر المناسب ليك، وتحكّم في كثافة العرض والحركة.',
      'app.theme': 'وضع المظهر',
      'app.themeSub': 'اختار بين الوضع الفاتح أو الداكن، أو سيب المظهر يتغير تلقائيًا.',
      'th.light': 'فاتح',
      'th.dark': 'داكن',
      'th.auto': 'تلقائي',
      'app.lang': 'لغة الواجهة',
      'app.langSub': 'التغيير بيتطبق على كل صفحات المنصة فورًا.',
      'app.density': 'كثافة العرض',
      'app.densitySub': 'الوضع المضغوط بيعرض مهام أكتر في نفس المساحة.',
      'den.normal': 'مريح',
      'den.compact': 'مضغوط',
      'app.motion': 'تقليل الحركات (Animations)',
      'app.motionSub': 'حركة أقل وانتقالات أسرع لتجربة أبسط.',
      'study.title': 'المذاكرة والمخطط الذكي',
      'study.sub': 'اضبط أهداف المذاكرة والإعدادات اللي بيستخدمها المخطط الذكي.',
      'study.weekly': 'عدد ساعات المذاكرة المستهدف أسبوعيًا',
      'study.daily': 'عدد الساعات المتاحة كل يوم',
      'study.start': 'ميعاد بداية المذاكرة المفضل',
      'study.strat': 'طريقة التخطيط الافتراضية',
      'or.balanced': 'وازن بين حجم المهام وصعوبتها',
      'or.deadline': 'ابدأ بالمهام الأقرب موعدًا',
      'or.hard': 'ابدأ بالمهام الأصعب',
      'study.notif': 'تنبيهات المتصفح',
      'study.notifSub': 'نبّهني لما جلسة التركيز تخلص.',
      'sec.title': 'الحساب والأمان',
      'sec.sub': 'غيّر كلمة المرور وتابع جلسات تسجيل الدخول.',
      'sec.email': 'تم تسجيل الدخول باستخدام',
      'sec.editProf': 'تعديل البروفايل',
      'sec.newPass': 'كلمة المرور الجديدة',
      'sec.confirmPass': 'تأكيد كلمة المرور',
      'sec.updatePass': 'تحديث كلمة المرور',
      'data.title': 'البيانات والنسخ الاحتياطي',
      'data.sub': 'نزّل نسخة من بياناتك، أو استعد نسخة سابقة، أو ابدأ مساحة العمل من جديد.',
      'data.export': 'تصدير نسخة احتياطية (.json)',
      'data.import': 'استعادة نسخة احتياطية',
      'data.resetTitle': 'تصفير بيانات المذاكرة',
      'data.resetSub': 'هيمسح المهام والأهداف والعادات وسجل التركيز، لكن حسابك هيفضل زي ما هو.',
      'data.resetBtn': 'تصفير البيانات'
    }
  };

  var lang = 'en';
  try {
    var sv = localStorage.getItem('lang') || localStorage.getItem('brand-lang');
    if (sv === 'ar' || sv === 'en') lang = sv;
  } catch (e) {}

  function $(id) { return document.getElementById(id); }
  function t(k) { return (D[lang] && D[lang][k]) || D.en[k] || k; }
  function L(en, ar) { return lang === 'ar' ? ar : en; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }

  var toastT = 0;
  function toast(msg) {
    var el = $('toast');
    if (!el) return;
    $('toastMsg').textContent = msg;
    el.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(function () { el.classList.remove('show'); }, 2800);
  }

  var currentUser = null;
  var userState = null;
  var themeChanged = false;
  var initialSnapshot = null;

  function getBrandName() {
    if (window.SITE_BRAND && window.SITE_BRAND.name) {
      return window.SITE_BRAND.name[lang] || window.SITE_BRAND.name.en || 'KHATAT';
    }
    return 'KHATAT';
  }

  function applyI18n() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('pageTitle').replace('{{BRAND}}', getBrandName());
    $('langLbl').textContent = lang === 'ar' ? 'English' : 'العربية';
    $('setLang').value = lang;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.dataset.i18n);
    });
    if (typeof window.applyBrand === 'function') window.applyBrand();
  }

  function paintThemeSeg(th) {
    document.querySelectorAll('#themeSeg button').forEach(function (b) {
      b.classList.toggle('on', b.dataset.th === th);
    });
  }

  function syncShopCompat(opts) {
    try {
      if (opts.theme) {
        window.__KHATAT_REMOTE_THEME = opts.theme;
        document.documentElement.setAttribute('data-theme', opts.theme);
      }
      if (opts.lang === 'ar' || opts.lang === 'en') {
        localStorage.setItem('lang', opts.lang);
        localStorage.setItem('brand-lang', opts.lang);
      }
      if (opts.clearShopTheme) {
        document.documentElement.removeAttribute('data-shop-theme');
        if (userState && userState.shop && userState.shop.equipped) {
          userState.shop.equipped.theme = '';
        }
        if (window.__KHATAT_REMOTE_SHOP && window.__KHATAT_REMOTE_SHOP.equipped) {
          window.__KHATAT_REMOTE_SHOP.equipped.theme = '';
        }
      }
    } catch (e) {}
  }

  async function quickSyncSetting(patch) {
    if (!currentUser) return;
    try {
      if (!userState) userState = {};
      if (!userState.settings) userState.settings = {};
      Object.assign(userState.settings, patch);
      if (patch && typeof patch.theme === 'string') {
        window.__KHATAT_REMOTE_THEME = patch.theme;
      }
      userState.updatedAt = Date.now();
      window.__KHATAT_USER_STATE = userState;
      if (sb) {
        await sb.from('user_state').upsert(
          { user_id: currentUser.id, data: userState, updated_at: new Date().toISOString() },
          { onConflict: 'user_id' }
        );
      }
    } catch (e) {}
  }

  function loadSettingsUI() {
    var th = (userState && userState.settings && userState.settings.theme) || window.__KHATAT_REMOTE_THEME || document.documentElement.getAttribute('data-theme') || 'light';
    paintThemeSeg(th);
    $('setDensity').value = document.documentElement.getAttribute('data-density') === 'compact' ? 'compact' : 'normal';
    $('setReduceMotion').checked = document.documentElement.getAttribute('data-motion') === 'reduce';

    var st = userState || {};
    var u = st.user || {};
    var orCfg = st.orConfig || {};
    var prefs = st.settings || {};

    $('setWeeklyGoal').value = u.weeklyTargetHours || 20;
    $('setDailyHours').value = orCfg.dailyHours || 4;
    $('setDayStart').value = orCfg.startHour || '09:00';
    $('setOrStrat').value = orCfg.strategy || 'balanced';
    $('setNotif').checked = !!prefs.notifications;

    initialSnapshot = {
      theme: th,
      lang: lang,
      density: $('setDensity').value,
      reduceMotion: $('setReduceMotion').checked,
      weeklyTargetHours: Math.max(1, parseInt($('setWeeklyGoal').value, 10) || 20),
      dailyHours: Math.max(1, parseFloat($('setDailyHours').value) || 4),
      startHour: $('setDayStart').value || '09:00',
      strategy: $('setOrStrat').value || 'balanced',
      notifications: !!$('setNotif').checked
    };
  }

  async function savePreferences() {
    if (!currentUser) return;
    $('syncBadge').textContent = t('sync.saving');

    var snap = initialSnapshot || {};
    var activeSeg = document.querySelector('#themeSeg button.on');
    var th = (activeSeg && activeSeg.dataset.th) || window.__KHATAT_REMOTE_THEME || document.documentElement.getAttribute('data-theme') || 'light';
    var density = $('setDensity').value;
    var reduceMotion = $('setReduceMotion').checked;
    var weeklyGoal = Math.max(1, parseInt($('setWeeklyGoal').value, 10) || 20);
    var dailyHours = Math.max(1, parseFloat($('setDailyHours').value) || 4);
    var dayStart = $('setDayStart').value || '09:00';
    var orStrat = $('setOrStrat').value || 'balanced';
    var notif = $('setNotif').checked;

    if (!userState) userState = {};
    if (!userState.user) userState.user = {};
    if (!userState.orConfig) userState.orConfig = {};
    if (!userState.settings) userState.settings = {};

    if (themeChanged) {
      syncShopCompat({ theme: th, clearShopTheme: true });
      userState.settings.theme = th;
    }

    if (lang !== snap.lang) {
      syncShopCompat({ lang: lang });
      userState.settings.lang = lang;
      applyI18n();
    }

    if (density !== snap.density) {
      try { localStorage.setItem('khatat_density', density); } catch (e) {}
      if (density === 'compact') document.documentElement.setAttribute('data-density', 'compact');
      else document.documentElement.removeAttribute('data-density');
      userState.settings.density = density;
    }

    if (reduceMotion !== snap.reduceMotion) {
      try { localStorage.setItem('khatat_motion', reduceMotion ? 'reduce' : 'normal'); } catch (e) {}
      if (reduceMotion) document.documentElement.setAttribute('data-motion', 'reduce');
      else document.documentElement.removeAttribute('data-motion');
      userState.settings.reduceMotion = reduceMotion;
    }

    if (notif !== snap.notifications) {
      userState.settings.notifications = notif;
    }

    if (weeklyGoal !== snap.weeklyTargetHours) {
      userState.user.weeklyTargetHours = weeklyGoal;
    }
    if (dailyHours !== snap.dailyHours) {
      userState.orConfig.dailyHours = dailyHours;
    }
    if (dayStart !== snap.startHour) {
      userState.orConfig.startHour = dayStart;
    }
    if (orStrat !== snap.strategy) {
      userState.orConfig.strategy = orStrat;
    }

    userState.updatedAt = Date.now();
    window.__KHATAT_USER_STATE = userState;
    themeChanged = false;
    loadSettingsUI();
    if (window.KhatatPrefs) window.KhatatPrefs.ready();
    if (sb) {
      try {
        await sb.from('user_state').upsert(
          { user_id: currentUser.id, data: userState, updated_at: new Date().toISOString() },
          { onConflict: 'user_id' }
        );
      } catch (e) {}
    }

    $('syncBadge').textContent = t('sync.ready');
    toast(L('Preferences saved to Supabase!', 'تم حفظ تفضيلاتك في سوبابيز بنجاح!'));
  }

  document.addEventListener('DOMContentLoaded', async function () {
    var colBtn = $('sideCollapseBtn');
    try { if (localStorage.getItem('brand_sidebar_collapsed') === '1' && innerWidth > 900) document.documentElement.classList.add('side-collapsed'); } catch (e) {}
    if (colBtn) {
      colBtn.addEventListener('click', function () {
        var c = document.documentElement.classList.toggle('side-collapsed');
        try {
          localStorage.setItem('brand_sidebar_collapsed', c ? '1' : '0');
          localStorage.setItem('brand_side_collapsed', c ? '1' : '0');
        } catch (e) {}
      });
    }
    if ($('burger')) $('burger').addEventListener('click', function (e) { e.stopPropagation(); $('side').classList.toggle('open'); });
    if ($('main')) $('main').addEventListener('click', function () { $('side').classList.remove('open'); });

    $('langBtn').addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      if (window.KhatatPrefs) window.KhatatPrefs.save({ lang: lang });
      syncShopCompat({ lang: lang });
      applyI18n();
      quickSyncSetting({ lang: lang });
    });
    $('setLang').addEventListener('change', function (e) {
      lang = e.target.value === 'ar' ? 'ar' : 'en';
      if (window.KhatatPrefs) window.KhatatPrefs.save({ lang: lang });
      syncShopCompat({ lang: lang });
      applyI18n();
      quickSyncSetting({ lang: lang });
    });

    $('themeSeg').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-th]');
      if (!btn) return;
      themeChanged = true;
      var th = btn.dataset.th;
      document.documentElement.setAttribute('data-theme', th);
      paintThemeSeg(th);
      syncShopCompat({ theme: th, clearShopTheme: true });
      quickSyncSetting({ theme: th });
    });

    window.addEventListener('storage', function (e) {
      if (!e || !e.key) return;
      if (['lang', 'brand-lang', 'khatat_density', 'khatat_motion', 'brand_sidebar_collapsed', 'brand_side_collapsed'].indexOf(e.key) > -1) {
        try {
          var lg = localStorage.getItem('lang') || localStorage.getItem('brand-lang');
          if (lg === 'ar' || lg === 'en') lang = lg;
          if (localStorage.getItem('khatat_density') === 'compact') document.documentElement.setAttribute('data-density', 'compact');
          else document.documentElement.removeAttribute('data-density');
          if (localStorage.getItem('khatat_motion') === 'reduce') document.documentElement.setAttribute('data-motion', 'reduce');
          else document.documentElement.removeAttribute('data-motion');
          if (localStorage.getItem('brand_sidebar_collapsed') === '1' || localStorage.getItem('brand_side_collapsed') === '1') document.documentElement.classList.add('side-collapsed');
          else document.documentElement.classList.remove('side-collapsed');
        } catch (err) {}
        applyI18n();
        loadSettingsUI();
      }
    });

    $('setNotif').addEventListener('change', function () {
      if (this.checked && 'Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission();
      }
    });

    $('saveAllBtn').addEventListener('click', savePreferences);

    $('passwordForm').addEventListener('submit', async function (e) {
      e.preventDefault();
      var p1 = $('newPass').value;
      var p2 = $('confirmPass').value;
      if (p1 !== p2) { toast(L('Passwords do not match', 'كلمتا المرور غير متطابقتين')); return; }
      if (!sb) return;
      var btn = $('updatePassBtn');
      btn.disabled = true;
      try {
        var res = await sb.auth.updateUser({ password: p1 });
        if (res.error) throw res.error;
        $('newPass').value = '';
        $('confirmPass').value = '';
        toast(L('Password updated successfully!', 'تم تغيير كلمة المرور بنجاح!'));
      } catch (err) {
        toast(L('Could not update password. Try signing in again.', 'مقدرناش نحدّث كلمة المرور. سجّل دخولك من جديد وجرب تاني.'));
      } finally {
        btn.disabled = false;
      }
    });

    $('exportDataBtn').addEventListener('click', function () {
      var blob = new Blob([JSON.stringify(userState || {}, null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'khatat-backup-' + new Date().toISOString().slice(0, 10) + '.json';
      a.click();
      URL.revokeObjectURL(a.href);
      toast(L('Backup downloaded!', 'تم تنزيل النسخة الاحتياطية!'));
    });

    $('importDataInput').addEventListener('change', async function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        var text = await file.text();
        var parsed = JSON.parse(text);
        if (!parsed || typeof parsed !== 'object') throw new Error('Invalid JSON');
        userState = parsed;
        userState.updatedAt = Date.now();
        window.__KHATAT_USER_STATE = userState;
        if (userState.settings && userState.settings.theme) {
          syncShopCompat({ theme: userState.settings.theme });
        }
        if (userState.shop) {
          window.__KHATAT_REMOTE_SHOP = userState.shop;
          if (window.BrandShopCosmetics && currentUser) {
            window.BrandShopCosmetics.apply(currentUser.id, userState.shop.equipped || {});
          }
        }
        applyI18n();
        loadSettingsUI();
        if (window.KhatatPrefs) window.KhatatPrefs.ready();
        if (sb) {
          await sb.from('user_state').upsert(
            { user_id: currentUser.id, data: userState, updated_at: new Date().toISOString() },
            { onConflict: 'user_id' }
          );
        }
        toast(L('Backup restored & synced!', 'تمت استعادة النسخة الاحتياطية ومزامنة بياناتك!'));
      } catch (err) {
        toast(L('Invalid backup file', 'ملف النسخة الاحتياطية مش صالح أو تالف.'));
      }
      e.target.value = '';
    });

    $('resetDataBtn').addEventListener('click', async function () {
      if (!confirm(L('Reset all tasks, goals, habits, and focus logs? This cannot be undone.', 'متأكد إنك عايز تمسح كل المهام والأهداف والعادات وسجل التركيز؟ مش هتقدر تتراجع عن الخطوة دي.'))) return;
      var preservedSettings = (userState && userState.settings) ? userState.settings : undefined;
      var preservedShop = (userState && userState.shop) ? userState.shop : undefined;
      userState = { updatedAt: Date.now(), tasks: [], goals: [], habits: [], focusSessions: [], dailyReviews: [], weeklyReviews: [], smartPlans: [] };
      if (preservedSettings) userState.settings = preservedSettings;
      if (preservedShop) userState.shop = preservedShop;
      window.__KHATAT_USER_STATE = userState;
      applyI18n();
      loadSettingsUI();
      if (window.KhatatPrefs) window.KhatatPrefs.ready();
      if (sb) {
        await sb.from('user_state').upsert(
          { user_id: currentUser.id, data: userState, updated_at: new Date().toISOString() },
          { onConflict: 'user_id' }
        );
      }
      toast(L('Workspace data reset', 'تم مسح بيانات مساحة العمل'));
    });

    $('logoutBtn').addEventListener('click', async function () {
      try { if (sb) await sb.auth.signOut(); } catch (e) {}
      location.replace('login.html');
    });

    applyI18n();
    loadSettingsUI();
    if (window.KhatatPrefs) window.KhatatPrefs.ready();
    if (sb) {
      try {
        var sess = await sb.auth.getSession();
        currentUser = sess && sess.data && sess.data.session && sess.data.session.user;
        if (!currentUser) { location.replace('login.html'); return; }

        $('accEmail').textContent = currentUser.email || '—';

        var pRes = await sb.from('profiles').select('display_name,full_name,avatar_id').eq('id', currentUser.id).maybeSingle();
        var prof = (pRes && pRes.data) || {};
        var nm = prof.display_name || prof.full_name || currentUser.email.split('@')[0];
        $('navName').textContent = nm;
        var avNum = String(prof.avatar_id || '01').replace(/[^0-9]/g, '').padStart(2, '0');
        $('navAvatar').innerHTML = '<img src="../assets/avatar/avatar-' + avNum + '.svg" alt="' + esc(nm) + '">';

        var sRes = await sb.from('user_state').select('data').eq('user_id', currentUser.id).maybeSingle();
        if (sRes && sRes.data && sRes.data.data) userState = sRes.data.data;
        else if (window.__KHATAT_USER_STATE) userState = window.__KHATAT_USER_STATE;
      } catch (err) {
        console.error('Settings load error:', err);
      }
    }

    if (userState && userState.settings) {
      var us = userState.settings;
      if (us.theme) syncShopCompat({ theme: us.theme });
      if (us.lang === 'ar' || us.lang === 'en') {
        lang = us.lang;
        syncShopCompat({ lang: us.lang });
      }
      if (us.density === 'compact') { document.documentElement.setAttribute('data-density', 'compact'); try { localStorage.setItem('khatat_density', 'compact'); } catch (e) {} }
      else if (us.density === 'normal') { document.documentElement.removeAttribute('data-density'); try { localStorage.setItem('khatat_density', 'normal'); } catch (e) {} }
      if (us.reduceMotion === true) { document.documentElement.setAttribute('data-motion', 'reduce'); try { localStorage.setItem('khatat_motion', 'reduce'); } catch (e) {} }
      else if (us.reduceMotion === false) { document.documentElement.removeAttribute('data-motion'); try { localStorage.setItem('khatat_motion', 'normal'); } catch (e) {} }
    }
    if (userState && userState.shop) {
      window.__KHATAT_REMOTE_SHOP = userState.shop;
      if (window.BrandShopCosmetics && currentUser) {
        window.BrandShopCosmetics.apply(currentUser.id, userState.shop.equipped || {});
      }
    }
    applyI18n();
    loadSettingsUI();
  });
})();
