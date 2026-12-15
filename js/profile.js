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
      pageTitle: 'Profile | {{BRAND}}',
      coins: 'Coins',
      backDash: 'Dashboard',
      'nav.main': 'Main Menu',
      'nav.dashboard': 'Dashboard',
      'nav.profile': 'Profile',
      'nav.notes': 'Notes',
      'nav.code': 'Coding Space',
      'nav.community': 'Community',
      'nav.friends': 'Friends',
      'nav.leaderboards': 'Leaderboards',
      'nav.shop': 'Shop',
      'nav.collapse': 'Collapse',
      'nav.settings': 'Settings',
      'nav.logout': 'Sign out',
      'sync.ready': 'Supabase Synced',
      'sync.saving': 'Saving…',
      'bio.empty': 'Add a short bio about your study goals and interests.',
      'act.edit': 'Edit Profile',
      'st.hours': 'Total Study Hours',
      'st.streak': 'Current Streak',
      'st.streakSub': 'Consecutive days',
      'st.tasks': 'Tasks Completed',
      'st.xp': 'Total XP',
      'heat.title': 'Study Activity Heatmap',
      'heat.sub': 'Last 16 weeks of logged focus sessions and completed tasks',
      'heat.less': 'Less',
      'heat.more': 'More',
      'subj.title': 'Top Subjects & Focus',
      'subj.sub': 'Based on your real tasks and study time',
      'badges.title': 'Achievements & Badges',
      'edit.title': 'Edit Profile',
      'edit.sub': 'Changes save directly to your Supabase account',
      'edit.avatar': 'Choose Avatar',
      'edit.name': 'Full Name',
      'edit.username': 'Username',
      'edit.email': 'Email',
      'edit.bio': 'Bio',
      'edit.uni': 'University / College',
      'edit.major': 'Major / Track',
      'edit.year': 'Academic Year',
      'yr.none': 'Not specified',
      'yr.1': 'Year 1',
      'yr.2': 'Year 2',
      'yr.3': 'Year 3',
      'yr.4': 'Year 4',
      'yr.grad': 'Graduate',
      'priv.title': 'Friend Zone Privacy',
      'priv.public': 'Public profile in Friend Zone',
      'priv.stats': 'Show study hours & streak',
      'priv.acad': 'Show university & major',
      'edit.save': 'Save Changes'
    },
    ar: {
      pageTitle: 'ملفي الشخصي | {{BRAND}}',
      coins: 'عملة',
      backDash: 'لوحة التحكم',
      'nav.main': 'القائمة',
      'nav.dashboard': 'الرئيسية',
      'nav.profile': 'ملفي الشخصي',
      'nav.notes': 'الملاحظات',
      'nav.code': 'مساحة البرمجة',
      'nav.community': 'المجتمع',
      'nav.friends': 'الأصدقاء',
      'nav.leaderboards': 'لوحة المتصدرين',
      'nav.shop': 'المتجر',
      'nav.collapse': 'تصغير القائمة',
      'nav.settings': 'الإعدادات',
      'nav.logout': 'تسجيل الخروج',
      'sync.ready': 'تمت المزامنة',
      'sync.saving': 'جارٍ الحفظ…',
      'bio.empty': 'اكتب نبذة بسيطة عن أهدافك الدراسية واهتماماتك.',
      'act.edit': 'تعديل البيانات',
      'st.hours': 'إجمالي وقت المذاكرة',
      'st.streak': 'أيام الالتزام المتتالية',
      'st.streakSub': 'أيام متتالية',
      'st.tasks': 'المهام المكتملة',
      'st.xp': 'إجمالي نقاط الخبرة',
      'heat.title': 'سجل نشاط المذاكرة',
      'heat.sub': 'نشاطك خلال آخر 16 أسبوع من جلسات التركيز والمهام المكتملة',
      'heat.less': 'أقل',
      'heat.more': 'أكثر',
      'subj.title': 'المواد اللي ركّزت فيها أكتر',
      'subj.sub': 'حسب المهام اللي أنجزتها ووقت مذاكرتك المسجّل',
      'badges.title': 'إنجازاتك وشاراتك',
      'edit.title': 'تعديل بياناتك',
      'edit.sub': 'تغييراتك بتتحفظ تلقائيًا في حسابك.',
      'edit.avatar': 'اختار صورتك الرمزية',
      'edit.name': 'الاسم الكامل',
      'edit.username': 'اسم المستخدم',
      'edit.email': 'البريد الإلكتروني',
      'edit.bio': 'نبذة عنك',
      'edit.uni': 'الجامعة أو الكلية',
      'edit.major': 'التخصص أو المسار',
      'edit.year': 'السنة الدراسية',
      'yr.none': 'غير محدد',
      'yr.1': 'السنة الأولى',
      'yr.2': 'السنة الثانية',
      'yr.3': 'السنة الثالثة',
      'yr.4': 'السنة الرابعة',
      'yr.grad': 'خريج',
      'priv.title': 'خصوصية دائرة الأصدقاء',
      'priv.public': 'إظهار ملفك الشخصي لأصدقائك',
      'priv.stats': 'إظهار ساعات مذاكرتك وأيام التزامك',
      'priv.acad': 'إظهار الجامعة والتخصص',
      'edit.save': 'حفظ التغييرات'
    }
  };

  var AVATARS = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10'];
  function avatarSrc(id) {
    var clean = String(id || '01').replace(/[^0-9]/g, '');
    var num = parseInt(clean, 10);
    if (!num || num < 1 || num > 10) num = 1;
    return '../assets/avatar/avatar-' + String(num).padStart(2, '0') + '.svg';
  }
  function normalizeAvatarId(raw) {
    var m = String(raw || '').match(/(\d{1,2})/);
    if (m) {
      var n = parseInt(m[1], 10);
      if (n >= 1 && n <= 10) return String(n).padStart(2, '0');
    }
    return '01';
  }

  var lang = 'en';
  try {
    var sv = localStorage.getItem('lang');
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
  function pad(n) { return String(n).padStart(2, '0'); }
  function toISO(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }

  var toastTimer = 0;
  function toast(msg) {
    var el = $('toast');
    if (!el) return;
    $('toastMsg').textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 3000);
  }


  function generate10DigitId(seedStr) {
    // Deterministic 10-digit fallback from user UUID if not yet in DB, always 1000000000..9999999999
    var h = 2166136261;
    var s = String(seedStr || Math.random());
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    var num = 1000000000 + (Math.abs(h) % 9000000000);
    return String(num).slice(0, 10);
  }

  var currentUser = null;
  var currentProfile = {};
  var userState = null;
  var selectedAvatar = '01';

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

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.dataset.i18n);
    });

    if (typeof window.applyBrand === 'function') window.applyBrand();
    renderAll();
  }

  function renderAvatarInto(el, avatarId, name) {
    if (!el) return;
    var src = avatarSrc(avatarId);
    el.innerHTML = '<img src="' + esc(src) + '" alt="' + esc(name || 'Avatar') + '">';
    var img = el.querySelector('img');
    if (img) {
      img.onerror = function () {
        el.textContent = (name || 'S').trim().charAt(0).toUpperCase();
      };
    }
  }

  function renderAvatarPicker() {
    var box = $('avatarPicker');
    if (!box) return;
    box.innerHTML = AVATARS.map(function (id) {
      var on = normalizeAvatarId(selectedAvatar) === id;
      return '<button type="button" class="av-opt ' + (on ? 'on' : '') + '" data-av="' + id + '" aria-label="Avatar ' + id + '">' +
        '<img src="' + esc(avatarSrc(id)) + '" alt="Avatar ' + id + '">' +
      '</button>';
    }).join('');
  }

  function renderHeatmap(tasks, sessions) {
    var grid = $('heatmapGrid');
    if (!grid) return;
    var map = {};
    (sessions || []).forEach(function (s) {
      if (s.date) map[s.date] = (map[s.date] || 0) + (s.minutes || 0);
    });
    (tasks || []).forEach(function (tk) {
      if (tk.status === 'done' && tk.dueDate) {
        map[tk.dueDate] = (map[tk.dueDate] || 0) + 25;
      }
    });

    var today = new Date();
    var totalDays = 16 * 7;
    var start = new Date(today);
    start.setDate(today.getDate() - (totalDays - 1));

    var totalMin = 0;
    var html = '';
    for (var w = 0; w < 16; w++) {
      html += '<div class="hm-col">';
      for (var d = 0; d < 7; d++) {
        var cur = new Date(start);
        cur.setDate(start.getDate() + (w * 7 + d));
        var iso = toISO(cur);
        var mins = map[iso] || 0;
        totalMin += (sessions || []).filter(function (s) { return s.date === iso; }).reduce(function (a, b) { return a + (b.minutes || 0); }, 0);
        var lvl = mins === 0 ? 0 : (mins < 30 ? 1 : (mins < 60 ? 2 : (mins < 120 ? 3 : 4)));
        html += '<div class="hm-cell hm-' + lvl + '" title="' + esc(iso + ': ' + mins + L('m', ' د')) + '"></div>';
      }
      html += '</div>';
    }
    grid.innerHTML = html;
    $('heatTotal').textContent = (totalMin / 60).toFixed(1) + L('h', ' س');
  }

  function renderSubjects(tasks, categories) {
    var box = $('topSubjects');
    if (!box) return;
    var cats = (categories && categories.length) ? categories : [
      { id: 'study', ar: 'الدراسة', en: 'Study', color: '#5B5FEF' },
      { id: 'prog', ar: 'البرمجة', en: 'Programming', color: '#10B981' },
      { id: 'read', ar: 'القراءة', en: 'Reading', color: '#F59E0B' }
    ];
    var total = (tasks || []).length || 1;
    box.innerHTML = cats.map(function (c) {
      var list = (tasks || []).filter(function (x) { return x.categoryId === c.id; });
      var done = list.filter(function (x) { return x.status === 'done'; }).length;
      var mins = list.reduce(function (a, b) { return a + (b.actualMin || 0); }, 0);
      var pct = Math.round((list.length / total) * 100);
      return '<div class="cat-bar-row">' +
        '<span><i class="dot" style="display:inline-block;width:8px;height:8px;border-radius:50%;margin-inline-end:6px;background:' + esc(c.color) + '"></i>' + esc(lang === 'ar' ? c.ar : c.en) + '</span>' +
        '<div class="track"><div class="fill" style="width:' + pct + '%;background:' + esc(c.color) + '"></div></div>' +
        '<strong class="num-tab">' + done + '/' + list.length + ' · ' + mins + L('m', 'د') + '</strong>' +
      '</div>';
    }).join('');
  }

  function renderBadges(stats) {
    var defs = [
      { id: 'first_task', icon: '#i-check', ok: stats.doneTasks >= 1, en: 'First Step', ar: 'أول خطوة', subEn: 'Complete 1 task', subAr: 'أنجز مهمة واحدة' },
      { id: 'task_25', icon: '#i-checksq', ok: stats.doneTasks >= 25, en: 'Task Master', ar: 'منجز المهام', subEn: 'Complete 25 tasks', subAr: 'أنجز 25 مهمة' },
      { id: 'streak_7', icon: '#i-flame', ok: stats.streak >= 7, en: '7-Day Streak', ar: 'التزام أسبوعي', subEn: '7 consecutive days', subAr: '7 أيام متتالية' },
      { id: 'focus_10', icon: '#i-clock', ok: stats.hours >= 10, en: 'Deep Focus', ar: 'تركيز عميق', subEn: '10+ study hours', subAr: '10 ساعات مذاكرة' },
      { id: 'goal_1', icon: '#i-target', ok: stats.goalsDone >= 1, en: 'Goal Crusher', ar: 'محقق الأهداف', subEn: 'Achieve 1 SMART goal', subAr: 'حقق هدفاً واحداً' },
      { id: 'lvl_5', icon: '#i-award', ok: stats.level >= 5, en: 'Scholar Lv.5', ar: 'المستوى الخامس', subEn: 'Reach Level 5', subAr: 'الوصول للمستوى 5' }
    ];
    var unlocked = defs.filter(function (b) { return b.ok; }).length;
    $('badgesSummary').textContent = unlocked + ' / ' + defs.length + L(' unlocked', ' مفتوحة');
    $('badgesGrid').innerHTML = defs.map(function (b) {
      return '<div class="badge-card ' + (b.ok ? 'unlocked' : 'locked') + '">' +
        '<div class="b-ic"><svg class="ico"><use href="' + b.icon + '"/></svg></div>' +
        '<div><strong>' + esc(lang === 'ar' ? b.ar : b.en) + '</strong><small>' + esc(lang === 'ar' ? b.subAr : b.subEn) + '</small></div>' +
      '</div>';
    }).join('');
  }

  function renderAll() {
    var meta = (currentUser && currentUser.user_metadata) || {};
    var prof = currentProfile || {};
    var ext = (userState && userState.profileExt) || {};
    var name = prof.display_name || prof.full_name || prof.name || meta.full_name || meta.display_name ||
      (currentUser && currentUser.email ? currentUser.email.split('@')[0] : 'Student');
    var username = prof.username || ext.username || meta.username || (currentUser && currentUser.email ? currentUser.email.split('@')[0] : 'student');
    var publicId = prof.public_id || ext.public_id || (currentUser ? generate10DigitId(currentUser.id) : '1000000000');
    var bio = prof.bio || ext.bio || '';
    var uni = prof.university || prof.college || ext.university || '';
    var major = prof.major || prof.department || ext.major || '';
    var year = prof.academic_year || prof.year || ext.academic_year || '';
    selectedAvatar = normalizeAvatarId(prof.avatar_id || ext.avatar_id || prof.avatar_url || selectedAvatar || '01');

    var tasks = (userState && userState.tasks) || [];
    var sessions = (userState && userState.focusSessions) || [];
    var goals = (userState && userState.goals) || [];
    var uStats = (userState && userState.user) || {};

    var xp = Number(prof.xp != null ? prof.xp : (uStats.xp || 0));
    var coins = Number(prof.coins != null ? prof.coins : (uStats.coins || 0));
    var streak = Number(prof.streak != null ? prof.streak : (uStats.streak || 0));
    var level = Math.floor(xp / 500) + 1;
    var xpInLvl = xp % 500;
    var totalMinutes = sessions.reduce(function (a, s) { return a + (s.minutes || 0); }, 0);
    var totalHours = +(totalMinutes / 60).toFixed(1);
    var doneTasks = tasks.filter(function (x) { return x.status === 'done'; }).length;
    var goalsDone = goals.filter(function (g) { return g.done; }).length;

    $('heroName').textContent = name;
    $('navName').textContent = name;
    $('heroHandle').textContent = '@' + username;
    if ($('heroPublicId')) $('heroPublicId').textContent = 'ID: ' + publicId;
    if ($('copyIdBtn')) $('copyIdBtn').dataset.copyId = publicId;
    $('heroBio').textContent = bio || t('bio.empty');
    $('heroLvlBadge').textContent = 'Lv ' + level;
    $('heroXpFill').style.setProperty('--w', Math.round((xpInLvl / 500) * 100) + '%');
    $('heroXpLabel').textContent = xpInLvl + ' / 500 XP';

    $('lvlNum').textContent = level;
    $('lvlTxt').textContent = L('Level ', 'المستوى ') + level;
    $('xpSub').textContent = xpInLvl + ' / 500 XP';
    $('lvlRing').style.setProperty('--p', Math.round((xpInLvl / 500) * 100));
    $('coinsVal').textContent = coins;

    renderAvatarInto($('heroAvatar'), selectedAvatar, name);
    renderAvatarInto($('navAvatar'), selectedAvatar, name);
    renderAvatarPicker();

    var acadParts = [uni, major, year].filter(Boolean);
    $('heroAcad').innerHTML = acadParts.map(function (p) {
      return '<span class="badge b-n">' + esc(p) + '</span>';
    }).join('');

    $('stHours').textContent = totalHours + L('h', 'س');
    $('stSessions').textContent = sessions.length + L(' sessions', ' جلسات');
    $('stStreak').textContent = streak + L(' days', ' يوم');
    $('stTasks').textContent = doneTasks;
    $('stGoals').textContent = goalsDone + L(' goals', ' أهداف');
    $('stXp').textContent = xp;
    $('stCoins').textContent = coins + ' ' + t('coins');

    renderHeatmap(tasks, sessions);
    renderSubjects(tasks, userState && userState.categories);
    renderBadges({ doneTasks: doneTasks, streak: streak, hours: totalHours, goalsDone: goalsDone, level: level });

    // Fill form inputs if not actively editing
    if (document.activeElement !== $('pfName')) $('pfName').value = name;
    if (document.activeElement !== $('pfUsername')) $('pfUsername').value = username;
    if ($('pfEmail')) $('pfEmail').value = (currentUser && currentUser.email) || '';
    if (document.activeElement !== $('pfBio')) $('pfBio').value = bio;
    if (document.activeElement !== $('pfUni')) $('pfUni').value = uni;
    if (document.activeElement !== $('pfMajor')) $('pfMajor').value = major;
    if ($('pfYear')) $('pfYear').value = year;

    var priv = ext.privacy || prof.privacy || { is_public: true, show_stats: true, show_academic: true };
    $('pvPublic').checked = priv.is_public !== false;
    $('pvStats').checked = priv.show_stats !== false;
    $('pvAcad').checked = priv.show_academic !== false;
  }

  async function saveProfile(e) {
    e.preventDefault();
    if (!sb || !currentUser) return;

    var btn = $('saveProfileBtn');
    btn.disabled = true;
    $('syncBadge').textContent = t('sync.saving');

    var cleanName = $('pfName').value.trim();
    var cleanUser = $('pfUsername').value.trim().toLowerCase().replace(/[^a-z0-9_]/g, '');
    var cleanBio = $('pfBio').value.trim();
    var cleanUni = $('pfUni').value.trim();
    var cleanMajor = $('pfMajor').value.trim();
    var cleanYear = $('pfYear').value;
    var privacyObj = {
      is_public: $('pvPublic').checked,
      show_stats: $('pvStats').checked,
      show_academic: $('pvAcad').checked
    };

    try {
      // 1. Update Supabase Auth metadata
      await sb.auth.updateUser({
        data: {
          full_name: cleanName,
          display_name: cleanName,
          username: cleanUser,
          avatar_id: selectedAvatar
        }
      });

      // 2. Build resilient patch for `profiles` table (only update columns that exist or standard ones)
      var candidateFields = {
        display_name: cleanName,
        full_name: cleanName,
        name: cleanName,
        username: cleanUser,
        bio: cleanBio,
        university: cleanUni,
        college: cleanUni,
        major: cleanMajor,
        academic_year: cleanYear,
        public_id: (currentProfile && currentProfile.public_id) || (userState && userState.profileExt && userState.profileExt.public_id) || generate10DigitId(currentUser.id),
        avatar_id: selectedAvatar,
        privacy: privacyObj
      };

      var patch = {};
      var knownCols = Object.keys(currentProfile || {});
      if (knownCols.length > 0) {
        knownCols.forEach(function (k) {
          if (Object.prototype.hasOwnProperty.call(candidateFields, k)) {
            patch[k] = candidateFields[k];
          }
        });
      }
      if (!Object.keys(patch).length) {
        patch = { display_name: cleanName, full_name: cleanName, university: cleanUni, major: cleanMajor, academic_year: cleanYear, avatar_id: selectedAvatar };
      }

      var upRes = await sb.from('profiles').update(patch).eq('id', currentUser.id).select().maybeSingle();
      if (!upRes.error && upRes.data) {
        currentProfile = upRes.data;
      } else {
        // Fallback minimal update if any column differed
        await sb.from('profiles').update({ display_name: cleanName, avatar_id: selectedAvatar }).eq('id', currentUser.id);
      }

      // 3. Always persist full extended profile + privacy in `user_state.data.profileExt`
      if (!userState) userState = {};
      userState.profileExt = {
        username: cleanUser,
        bio: cleanBio,
        university: cleanUni,
        major: cleanMajor,
        academic_year: cleanYear,
        public_id: (currentProfile && currentProfile.public_id) || (userState && userState.profileExt && userState.profileExt.public_id) || generate10DigitId(currentUser.id),
        avatar_id: selectedAvatar,
        privacy: privacyObj
      };
      userState.updatedAt = Date.now();

      await sb.from('user_state').upsert(
        { user_id: currentUser.id, data: userState, updated_at: new Date().toISOString() },
        { onConflict: 'user_id' }
      );
      localStorage.setItem('brand_command_center_v5_' + currentUser.id, JSON.stringify(userState));

      Object.assign(currentProfile, candidateFields);
      $('syncBadge').textContent = t('sync.ready');
      renderAll();
      toast(L('Profile saved to Supabase!', 'تم حفظ تغييراتك بنجاح!'));
    } catch (err) {
      console.error('Save profile error:', err);
      toast(L('Could not save changes. Check your connection.', 'مقدرناش نحفظ التغييرات. راجع اتصال الإنترنت وجرب تاني.'));
    } finally {
      btn.disabled = false;
    }
  }

  document.addEventListener('DOMContentLoaded', async function () {
    // Sidebar & UI events
    var colBtn = $('sideCollapseBtn');
    try { if ((localStorage.getItem('brand_sidebar_collapsed') === '1' || localStorage.getItem('brand_side_collapsed') === '1') && innerWidth > 1024) document.documentElement.classList.add('side-collapsed'); } catch (e) {}
    if (colBtn) {
      colBtn.addEventListener('click', function () {
        var c = document.documentElement.classList.toggle('side-collapsed');
        try {
          localStorage.setItem('brand_sidebar_collapsed', c ? '1' : '0');
          localStorage.setItem('brand_side_collapsed', c ? '1' : '0');
        } catch (e) {}
      });
    }
    function setSideOpen(open) {
      if (window.KhatatSidebar) { window.KhatatSidebar.setOpen(open); return; }
      var s = $('side'); if (s) s.classList.toggle('open', !!open);
      document.documentElement.classList.toggle('side-open', !!open);
      if (document.body) document.body.classList.toggle('side-open', !!open);
    }
    if ($('burger')) $('burger').addEventListener('click', function (e) { e.stopPropagation(); var s = $('side'); setSideOpen(!(s && s.classList.contains('open'))); });
    if ($('main')) $('main').addEventListener('click', function () { setSideOpen(false); });
    if ($('side')) $('side').addEventListener('click', function (e) { if (e.target.closest('a.n') && window.innerWidth <= 1024) setSideOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setSideOpen(false); });

    $('langBtn').addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      try { localStorage.setItem('lang', lang); } catch (e) {}
      applyI18n();
    });

    $('avatarPicker').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-av]');
      if (!btn) return;
      selectedAvatar = btn.dataset.av;
      renderAvatarPicker();
      renderAvatarInto($('heroAvatar'), selectedAvatar, $('pfName').value);
    });

    $('profileForm').addEventListener('submit', saveProfile);

    if ($('copyIdBtn')) {
      $('copyIdBtn').addEventListener('click', async function () {
        var idVal = this.dataset.copyId || '';
        if (!idVal) return;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(idVal);
          } else {
            var ta = document.createElement('textarea');
            ta.value = idVal;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
          }
          toast(L('المعرّف copied: ', 'تم نسخ المعرّف: ') + idVal);
        } catch (err) {
          toast(L('Your المعرّف: ', 'معرّفك: ') + idVal);
        }
      });
    }


    $('logoutBtn').addEventListener('click', async function () {
      try { if (sb) await sb.auth.signOut(); } catch (e) {}
      location.replace('login.html');
    });

    applyI18n();
    if (window.KhatatPrefs) window.KhatatPrefs.ready();
    // Verify Supabase session & load data
    if (!sb) { applyI18n(); return; }
    try {
      var sess = await sb.auth.getSession();
      currentUser = sess && sess.data && sess.data.session && sess.data.session.user;
      if (!currentUser) { location.replace('login.html'); return; }

      var pRes = await sb.from('profiles').select('*').eq('id', currentUser.id).maybeSingle();
      if (!pRes.error && pRes.data) currentProfile = pRes.data;

      var sRes = await sb.from('user_state').select('data').eq('user_id', currentUser.id).maybeSingle();
      if (!sRes.error && sRes.data && sRes.data.data) {
        userState = sRes.data.data;
      } else {
        try { userState = JSON.parse(localStorage.getItem('brand_command_center_v5_' + currentUser.id)); } catch (e) {}
      }
    } catch (err) {
      console.error('Profile load error:', err);
    }

    applyI18n();
  });
})();
