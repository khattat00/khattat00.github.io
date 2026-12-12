(function () {
  'use strict';

  /* ==================== 1. DICTIONARY (EN + AR) ==================== */
  var D = {
    en: {
      "skip": "Skip to content",
      "nav.command": "Main Menu",
      "nav.dashboard": "Dashboard",
      "nav.planner": "Smart Planner",
      "nav.goals": "SMART Goals",
      "nav.habits": "Habits",
      "nav.focus": "Focus Mode",
      "nav.analytics": "Analytics",
      "nav.reviews": "Reviews",
      "nav.workspace": "Workspace",
      "nav.notes": "Notes",
      "nav.code": "Coding Space",
      "nav.community": "Community",
      "nav.friends": "Friends",
      "nav.leaderboards": "Leaderboards",
      "nav.shop": "Shop",
      "nav.settings": "Settings",
      "nav.logout": "Sign out",
      "nav.collapse": "Collapse",
      "a.menu": "Open menu",
      "a.notif": "Notifications",
      "me": "Student",
      "coins": "Coins",
      "lvl": "Level",
      "lb.searchPh": "Search students by name, major, or ID…",
      "lb.refresh": "Refresh",
      "lb.friendsLink": "Study Circle",
      "lb.kpiRank": "My Global Rank",
      "lb.kpiXp": "Total XP",
      "lb.kpiStreak": "Current Streak",
      "lb.kpiStreakSub": "Daily consistency",
      "lb.kpiGap": "Next Milestone",
      "lb.hubTitle": "Student Rankings",
      "lb.hubSub": "Live rankings synced with Supabase across XP, streaks, levels, and coins",
      "lb.scopeGlobal": "Global",
      "lb.scopeFriends": "Friends",
      "lb.scopeCollege": "My College",
      "lb.metricXp": "XP Points",
      "lb.metricStreak": "Streak",
      "lb.metricLevel": "Level",
      "lb.metricCoins": "Coins",
      "lb.allColleges": "All Colleges",
      "lb.jumpMe": "My Rank",
      "lb.loading": "Loading live rankings…",
      "lb.loadMore": "Show More"
    },
    ar: {
      "skip": "انتقل إلى المحتوى",
      "nav.command": "القائمة",
      "nav.dashboard": "الرئيسية",
      "nav.planner": "المخطط الذكي",
      "nav.goals": "الأهداف (SMART)",
      "nav.habits": "العادات",
      "nav.focus": "وضع التركيز",
      "nav.analytics": "التحليلات",
      "nav.reviews": "المراجعات",
      "nav.workspace": "مساحة العمل",
      "nav.notes": "الملاحظات",
      "nav.code": "مساحة البرمجة",
      "nav.community": "المجتمع",
      "nav.friends": "الأصدقاء",
      "nav.leaderboards": "لوحة المتصدرين",
      "nav.shop": "المتجر",
      "nav.settings": "الإعدادات",
      "nav.logout": "تسجيل الخروج",
      "nav.collapse": "تصغير القائمة",
      "a.menu": "فتح القائمة",
      "a.notif": "الإشعارات",
      "me": "طالب",
      "coins": "عملة",
      "lvl": "المستوى",
      "lb.searchPh": "ابحث عن طالب بالاسم أو التخصص أو المعرّف…",
      "lb.refresh": "تحديث",
      "lb.friendsLink": "دائرة الأصدقاء",
      "lb.kpiRank": "ترتيبي العام",
      "lb.kpiXp": "إجمالي النقاط",
      "lb.kpiStreak": "سلسلة الالتزام",
      "lb.kpiStreakSub": "الالتزام اليومي",
      "lb.kpiGap": "الهدف القادم",
      "lb.hubTitle": "ترتيب الطلاب",
      "lb.hubSub": "ترتيب مباشر متزامن مع Supabase حسب النقاط، الالتزام، المستوى، والعملات",
      "lb.scopeGlobal": "الترتيب العام",
      "lb.scopeFriends": "الأصدقاء",
      "lb.scopeCollege": "كليتي",
      "lb.metricXp": "نقاط XP",
      "lb.metricStreak": "سلسلة الالتزام",
      "lb.metricLevel": "المستوى",
      "lb.metricCoins": "العملات",
      "lb.allColleges": "كل الكليات",
      "lb.jumpMe": "مكاني",
      "lb.loading": "جارٍ تحميل لوحة المتصدرين…",
      "lb.loadMore": "عرض المزيد"
    }
  };

  /* ==================== 2. HELPERS & THEME SYNC ==================== */
  var root = document.documentElement;
  var lang = 'en';
  try {
    lang = localStorage.getItem('lang') || localStorage.getItem('brand-lang') || (root.lang === 'ar' ? 'ar' : 'en');
  } catch (e) {
    lang = root.lang === 'ar' ? 'ar' : 'en';
  }
  if (lang !== 'ar' && lang !== 'en') lang = 'en';

  function t(k) { return (D[lang] && D[lang][k]) || D.en[k] || k; }
  function L(en, ar) { return lang === 'ar' ? ar : en; }
  function loc() { return lang === 'ar' ? 'ar-EG' : 'en-US'; }
  function nfmt(n) { return new Intl.NumberFormat(loc()).format(n || 0); }
  function $(id) { return document.getElementById(id); }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }

  function refreshIcons(scope) {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      try {
        window.lucide.createIcons({ root: scope || document });
      } catch (e) {
        window.lucide.createIcons();
      }
    }
  }

  function applyThemeFromStorage(uid) {
    try {
      var th = localStorage.getItem('theme') || localStorage.getItem('db_theme') || localStorage.getItem('brand-dashboard-theme') || 'light';
      if (th === 'auto') {
        var dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        root.setAttribute('data-theme', dark ? 'dark' : 'light');
      } else {
        root.setAttribute('data-theme', th);
      }

      var lg = localStorage.getItem('lang') || localStorage.getItem('brand-lang');
      if (lg === 'ar' || lg === 'en') {
        if (lg !== lang) lang = lg;
        root.lang = lg;
        root.dir = lg === 'ar' ? 'rtl' : 'ltr';
      }

      if (localStorage.getItem('khatat_density') === 'compact') {
        root.setAttribute('data-density', 'compact');
      } else {
        root.removeAttribute('data-density');
      }

      if (localStorage.getItem('khatat_motion') === 'reduce') {
        root.setAttribute('data-motion', 'reduce');
      } else {
        root.removeAttribute('data-motion');
      }

      var collapsed = localStorage.getItem('brand_sidebar_collapsed') === '1' || localStorage.getItem('brand_side_collapsed') === '1';
      root.classList.toggle('side-collapsed', collapsed);

      var targetUid = uid || localStorage.getItem('brand_last_uid') || '';
      var raw = targetUid ? localStorage.getItem('brand_shop_state_v1_' + targetUid) : null;
      if (!raw) {
        for (var i = 0; i < localStorage.length; i++) {
          var k = localStorage.key(i);
          if (k && k.indexOf('brand_shop_state_v1_') === 0) {
            raw = localStorage.getItem(k);
            break;
          }
        }
      }
      if (raw) {
        var st = JSON.parse(raw);
        if (st && st.equipped && st.equipped.theme) {
          root.setAttribute('data-shop-theme', st.equipped.theme);
        } else {
          root.removeAttribute('data-shop-theme');
        }
      }
    } catch (e) {}
  }

  function getBrandTitle() {
    if (window.SITE_BRAND && window.SITE_BRAND.name) {
      return window.SITE_BRAND.name[lang] || window.SITE_BRAND.name.en || window.SITE_BRAND.name.ar || 'KHATAT';
    }
    return (window.APP_CONFIG && window.APP_CONFIG.APP_NAME) || 'KHATAT';
  }

  function applyI18n() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      el.placeholder = t(el.getAttribute('data-i18n-ph'));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    document.title = t('nav.leaderboards') + ' | ' + getBrandTitle();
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

  /* ==================== 3. SUPABASE & STATE ==================== */
  var CFG = window.APP_CONFIG || {};
  var SUPABASE_URL = CFG.SUPABASE_URL || 'https://dpnwniwtkkskyyvktzts.supabase.co';
  var SUPABASE_ANON_KEY = CFG.SUPABASE_ANON_KEY || 'sb_publishable_1_yQJ4HNHSVU2LoJix0lIg_GBev-9wd';
  var sb = window.sb || (window.supabase && typeof window.supabase.createClient === 'function'
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      })
    : null);

  var loginPage = CFG.LOGIN_PAGE || 'login.html';
  var currentUser = null;
  var currentProfile = null;
  var allProfiles = [];
  var friendships = [];
  var friendStatusMap = {}; // otherUserId -> { id, status, direction }

  var activeScope = 'global'; // global | friends | college
  var activeMetric = 'xp';    // xp | streak | level | coins
  var searchQuery = '';
  var selectedCollege = '';
  var visibleLimit = 50;
  var realtimeTimer = 0;

  var PROFILE_COLS_FULL = 'id,display_name,full_name,avatar_id,avatar_url,major,college,academic_year,xp,level,streak,coins,is_verified,short_id,public_id';
  var PROFILE_COLS_SAFE = 'id,display_name,full_name,avatar_id,avatar_url,major,college,academic_year,xp,level,streak,is_verified,short_id,public_id';

  var AVATAR_ICON_MAP = {
    '1': 'code-2', 'coder': 'code-2', 'dev': 'code-2',
    '2': 'zap', 'bolt': 'zap', 'flash': 'zap',
    '3': 'target', 'target': 'target', 'focus': 'target',
    '4': 'book-open', 'book': 'book-open', 'scholar': 'book-open',
    '5': 'flame', 'flame': 'flame', 'fire': 'flame',
    '6': 'star', 'star': 'star', 'ace': 'star',
    '7': 'award', 'award': 'award', 'champ': 'award',
    '8': 'layout-grid', 'grid': 'layout-grid', 'architect': 'layout-grid'
  };

  /* ==================== 4. PROFILE HELPERS ==================== */
  function verifiedBadgeHTML() {
    var vTitle = L('Verified Account', 'حساب موثّق');
    return '<span class="v-badge" title="' + esc(vTitle) + '" aria-label="' + esc(vTitle) + '">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true">' +
        '<path class="v-bg" d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34z"/>' +
        '<path class="v-chk" d="M8.75 12.25l2.25 2.25 4.75-5"/>' +
      '</svg>' +
    '</span>';
  }

  function profileName(p) {
    return String((p && (p.display_name || p.full_name)) || t('me')).trim();
  }

  function profileAcad(p) {
    if (!p) return '';
    return [p.major, p.college, p.academic_year].filter(Boolean).join(' · ');
  }

  function getLevel(p) {
    var xp = Number(p && p.xp) || 0;
    return Number(p && p.level) || (Math.floor(xp / 500) + 1);
  }

  function avatarHTML(p, fallbackName) {
    var raw = String((p && (p.avatar_id || p.avatar_url)) || '').trim();
    var letter = (fallbackName || 'S').charAt(0).toUpperCase();
    var hues = [225, 38, 340, 160, 265, 15, 195, 300, 100, 350, 210, 50];
    if (/^(https?:\/\/|\/|assets\/|data:image\/)/i.test(raw)) {
      return '<img src="' + esc(raw) + '" alt="' + esc(fallbackName) + '" onerror="this.parentNode.textContent=\'' + esc(letter) + '\'">';
    }
    if (/^\d{1,2}$/.test(raw)) {
      var num = parseInt(raw, 10) || 1;
      var id2 = String(num).padStart(2, '0');
      var hue = hues[(num - 1) % hues.length];
      return '<img src="../assets/avatar/avatar-' + id2 + '.svg" alt="' + esc(fallbackName) + '" style="background:linear-gradient(135deg,hsl(' + hue + ' 80% 62%),hsl(' + (hue + 30) + ' 80% 52%))" onerror="this.parentNode.textContent=\'' + esc(letter) + '\'">';
    }
    var iconName = AVATAR_ICON_MAP[raw.toLowerCase()];
    if (iconName) {
      return '<i data-lucide="' + esc(iconName) + '" class="ico"></i>';
    }
    return esc(letter);
  }

  function renderOwnHeader() {
    var prof = currentProfile || {};
    var meta = (currentUser && currentUser.user_metadata) || {};
    var fullName = String(prof.display_name || prof.full_name || meta.full_name || meta.name ||
      (currentUser && currentUser.email ? currentUser.email.split('@')[0] : '') || t('me')).trim();
    var isVerified = prof.is_verified === true;
    var rawId = prof.public_id != null ? prof.public_id : prof.short_id;
    var shortId = rawId != null ? parseInt(rawId, 10) : null;
    var vBadge = isVerified ? verifiedBadgeHTML() : '';
    var idChip = (shortId && shortId > 0) ? '<span class="id-pill num-tab" dir="ltr">ID #' + esc(shortId) + '</span>' : '';

    $('userDisplayName').innerHTML = esc(fullName) + vBadge;
    $('userSubLine').innerHTML = idChip ? (idChip + ' <span>' + esc(profileAcad(prof) || t('me')) + '</span>') : esc(profileAcad(prof) || t('me'));
    $('userAvatar').innerHTML = avatarHTML(prof, fullName);

    var xp = Number(prof.xp) || 0;
    var lvl = getLevel(prof);
    var xpInLvl = xp % 500;
    $('coinsVal').textContent = nfmt(Number(prof.coins) || 0);
    $('lvlNum').textContent = nfmt(lvl);
    $('lvlTxt').textContent = t('lvl') + ' ' + nfmt(lvl);
    $('xpSub').textContent = nfmt(xpInLvl) + ' / ' + nfmt(500) + ' ' + L('XP', 'نقطة');
    $('lvlRing').style.setProperty('--p', Math.round((xpInLvl / 500) * 100));

    refreshIcons($('mePill'));
  }

  /* ==================== 5. SUPABASE DATA LOADING ==================== */
  async function syncRemoteUserSettings(uid) {
    if (!sb || !uid) return;
    try {
      var res = await sb.from('user_state').select('data').eq('user_id', uid).maybeSingle();
      if (res.error || !res.data || !res.data.data || !res.data.data.settings) return;
      var s = res.data.data.settings;
      if (s.theme) {
        localStorage.setItem('theme', s.theme);
        localStorage.setItem('db_theme', s.theme);
        localStorage.setItem('brand-dashboard-theme', s.theme);
      }
      if (s.lang === 'ar' || s.lang === 'en') {
        localStorage.setItem('lang', s.lang);
        localStorage.setItem('brand-lang', s.lang);
      }
      if (s.density) localStorage.setItem('khatat_density', s.density);
      if (s.motion) localStorage.setItem('khatat_motion', s.motion);
      applyThemeFromStorage(uid);
      applyI18n();
    } catch (e) {}
  }

  async function verifySessionAndProfile() {
    if (!sb) return null;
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
    try { localStorage.setItem('brand_last_uid', user.id); } catch (e) {}
    applyThemeFromStorage(user.id);

    var profRes = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
    if (!profRes.error && profRes.data) currentProfile = profRes.data;
    return user;
  }

  async function loadLeaderboardProfiles() {
    if (!sb || !currentUser) return;
    var res = await sb
      .from('profiles')
      .select(PROFILE_COLS_FULL)
      .order('xp', { ascending: false })
      .limit(300);

    if (res.error) {
      res = await sb
        .from('profiles')
        .select(PROFILE_COLS_SAFE)
        .order('xp', { ascending: false })
        .limit(300);
    }

    if (res.error) {
      console.error('Leaderboard load error:', res.error);
      $('lbList').innerHTML = '<div class="db-empty">' + esc(L('Could not load rankings from Supabase.', 'تعذّر تحميل لوحة المتصدرين من Supabase.')) + '</div>';
      return;
    }

    allProfiles = res.data || [];
    var me = allProfiles.find(function (p) { return p.id === currentUser.id; });
    if (me) currentProfile = Object.assign({}, currentProfile || {}, me);

    populateCollegeFilter();
  }

  async function loadFriendships() {
    if (!sb || !currentUser) return;
    var uid = currentUser.id;
    var res = await sb
      .from('friendships')
      .select('id,requester_id,addressee_id,status')
      .or('requester_id.eq.' + uid + ',addressee_id.eq.' + uid);

    if (res.error) {
      friendships = [];
      friendStatusMap = {};
      return;
    }

    friendships = res.data || [];
    friendStatusMap = {};
    var acceptedCount = 0;

    friendships.forEach(function (f) {
      var oid = f.requester_id === uid ? f.addressee_id : f.requester_id;
      var dir = f.requester_id === uid ? 'sent' : 'incoming';
      if (!oid) return;
      friendStatusMap[oid] = { id: f.id, status: f.status, direction: dir };
      if (f.status === 'accepted') acceptedCount++;
    });

    if ($('tabCntFriends')) $('tabCntFriends').textContent = nfmt(acceptedCount);
  }

  function populateCollegeFilter() {
    var sel = $('collegeFilter');
    if (!sel) return;
    var prev = selectedCollege;
    var colleges = {};
    allProfiles.forEach(function (p) {
      var c = String(p.college || '').trim();
      if (c) colleges[c] = (colleges[c] || 0) + 1;
    });

    var sorted = Object.keys(colleges).sort(function (a, b) {
      return colleges[b] - colleges[a];
    });

    var html = '<option value="">' + esc(t('lb.allColleges')) + '</option>';
    sorted.forEach(function (c) {
      html += '<option value="' + esc(c) + '">' + esc(c) + ' (' + nfmt(colleges[c]) + ')</option>';
    });
    sel.innerHTML = html;
    if (prev && colleges[prev]) {
      sel.value = prev;
    } else {
      selectedCollege = '';
      sel.value = '';
    }
  }

  /* ==================== 6. SORTING & FILTERING ==================== */
  function metricValue(p, metric) {
    if (!p) return 0;
    if (metric === 'streak') return Number(p.streak) || 0;
    if (metric === 'level') return getLevel(p);
    if (metric === 'coins') return Number(p.coins) || 0;
    return Number(p.xp) || 0;
  }

  function formatMetricScore(p, metric) {
    var val = metricValue(p, metric);
    if (metric === 'streak') return nfmt(val) + L('d streak', ' يوم');
    if (metric === 'level') return t('lvl') + ' ' + nfmt(val);
    if (metric === 'coins') return nfmt(val) + ' ' + t('coins');
    return nfmt(val) + ' ' + L('XP', 'نقطة');
  }

  function sortProfiles(list, metric) {
    return list.slice().sort(function (a, b) {
      var diff = metricValue(b, metric) - metricValue(a, metric);
      if (diff !== 0) return diff;
      var xpDiff = (Number(b.xp) || 0) - (Number(a.xp) || 0);
      if (xpDiff !== 0) return xpDiff;
      var stDiff = (Number(b.streak) || 0) - (Number(a.streak) || 0);
      if (stDiff !== 0) return stDiff;
      return profileName(a).localeCompare(profileName(b));
    });
  }

  function getFilteredRankedList() {
    var list = allProfiles.slice();

    if (activeScope === 'friends') {
      list = list.filter(function (p) {
        if (p.id === currentUser.id) return true;
        var rel = friendStatusMap[p.id];
        return rel && rel.status === 'accepted';
      });
    } else if (activeScope === 'college') {
      var myCollege = String((currentProfile && currentProfile.college) || '').trim().toLowerCase();
      if (myCollege) {
        list = list.filter(function (p) {
          return String(p.college || '').trim().toLowerCase() === myCollege;
        });
      }
    }

    if (selectedCollege) {
      list = list.filter(function (p) {
        return String(p.college || '').trim() === selectedCollege;
      });
    }

    var sorted = sortProfiles(list, activeMetric);
    // Attach true rank within the active scope/college before search filtering
    var ranked = sorted.map(function (p, idx) {
      return { profile: p, rank: idx + 1 };
    });

    var q = String(searchQuery || '').trim().toLowerCase().replace(/^#/, '');
    if (q) {
      ranked = ranked.filter(function (entry) {
        var p = entry.profile;
        var hay = [
          p.display_name,
          p.full_name,
          p.major,
          p.college,
          p.public_id,
          p.short_id
        ].filter(Boolean).join(' ').toLowerCase();
        return hay.indexOf(q) >= 0;
      });
    }

    return ranked;
  }

  /* ==================== 7. RENDERING ==================== */
  function renderKPIs() {
    var prof = currentProfile || {};
    var globalSorted = sortProfiles(allProfiles, activeMetric);
    var myIdx = globalSorted.findIndex(function (p) { return p.id === currentUser.id; });
    var total = globalSorted.length;

    var xp = Number(prof.xp) || 0;
    var lvl = getLevel(prof);
    var streak = Number(prof.streak) || 0;

    $('kpiMyXp').textContent = nfmt(xp);
    $('kpiMyLvlSub').textContent = t('lvl') + ' ' + nfmt(lvl);
    $('kpiMyStreak').textContent = nfmt(streak) + L('d', ' يوم');

    if (myIdx >= 0 && total > 0) {
      var rank = myIdx + 1;
      var pct = Math.max(1, Math.round((rank / total) * 100));
      $('kpiMyRank').textContent = '#' + nfmt(rank);
      $('kpiMyRankSub').textContent = L('Top ' + pct + '% of ' + nfmt(total), 'ضمن أفضل ' + nfmt(pct) + '% من ' + nfmt(total) + ' طالب');

      if (rank === 1) {
        $('kpiNextGap').textContent = L('#1 Leader', 'المركز الأول');
        $('kpiNextGapSub').textContent = L('You are leading the board!', 'أنت متصدر اللوحة حالياً!');
      } else {
        var ahead = globalSorted[myIdx - 1];
        var diff = Math.max(1, metricValue(ahead, activeMetric) - metricValue(prof, activeMetric));
        if (activeMetric === 'streak') {
          $('kpiNextGap').textContent = '+' + nfmt(diff) + L('d', ' يوم');
        } else if (activeMetric === 'level') {
          $('kpiNextGap').textContent = '+' + nfmt(diff) + ' ' + t('lvl');
        } else if (activeMetric === 'coins') {
          $('kpiNextGap').textContent = '+' + nfmt(diff) + ' ' + t('coins');
        } else {
          $('kpiNextGap').textContent = '+' + nfmt(diff) + ' XP';
        }
        $('kpiNextGapSub').textContent = L('to pass #' + nfmt(rank - 1), 'لتخطي المركز #' + nfmt(rank - 1));
      }
    } else {
      $('kpiMyRank').textContent = '#—';
      $('kpiMyRankSub').textContent = L('Unranked yet', 'غير مصنف بعد');
      $('kpiNextGap').textContent = '—';
      $('kpiNextGapSub').textContent = L('Complete tasks to rank up', 'أكمل المهام لترتفع في الترتيب');
    }
  }

  function friendActionHTML(p) {
    if (!currentUser || p.id === currentUser.id) return '';
    var rel = friendStatusMap[p.id];
    if (rel && rel.status === 'accepted') {
      return '<span class="lb-tag friend"><i data-lucide="check" class="ico" style="width:12px;height:12px"></i> ' + esc(L('Friend', 'صديق')) + '</span>';
    }
    if (rel && rel.status === 'pending') {
      if (rel.direction === 'incoming') {
        return '<button class="btn btn-sm btn-p lb-act-btn" type="button" data-action="accept" data-fid="' + esc(rel.id) + '" data-uid="' + esc(p.id) + '">' +
          '<i data-lucide="user-check" class="ico"></i><span>' + esc(L('Accept', 'قبول')) + '</span></button>';
      }
      return '<button class="btn btn-sm lb-act-btn" type="button" disabled>' +
        '<i data-lucide="clock" class="ico"></i><span>' + esc(L('Pending', 'معلّق')) + '</span></button>';
    }
    return '<button class="btn btn-sm lb-act-btn" type="button" data-action="add" data-uid="' + esc(p.id) + '">' +
      '<i data-lucide="user-plus" class="ico"></i><span>' + esc(L('Add', 'إضافة')) + '</span></button>';
  }

  function renderPodium(ranked) {
    var wrap = $('podiumSection');
    var box = $('lbPodium');
    if (!wrap || !box) return;

    if (searchQuery.trim() || ranked.length < 3) {
      wrap.hidden = true;
      box.innerHTML = '';
      return;
    }

    var top3 = ranked.slice(0, 3);
    wrap.hidden = false;

    box.innerHTML = top3.map(function (entry) {
      var p = entry.profile;
      var rank = entry.rank;
      var isMe = currentUser && p.id === currentUser.id;
      var name = profileName(p);
      var vBadge = p.is_verified === true ? verifiedBadgeHTML() : '';
      var acad = profileAcad(p) || L('KHATAT Student', 'طالب خطّط');
      var streak = Number(p.streak) || 0;
      var lvl = getLevel(p);
      var icon = rank === 1 ? 'crown' : 'medal';

      return '<article class="lb-pod-card rank-' + rank + (isMe ? ' is-me' : '') + '">' +
        '<div class="lb-pod-crown"><i data-lucide="' + icon + '" class="ico"></i></div>' +
        '<div class="lb-pod-av-wrap">' +
          '<div class="lb-pod-av">' + avatarHTML(p, name) + '</div>' +
          '<span class="lb-pod-rank-num num-tab">#' + nfmt(rank) + '</span>' +
        '</div>' +
        '<div class="lb-pod-name"><span class="txt">' + esc(name) + '</span>' + vBadge + '</div>' +
        '<div class="lb-pod-sub">' + esc(acad) + '</div>' +
        '<div class="lb-pod-score num-tab">' + esc(formatMetricScore(p, activeMetric)) + '</div>' +
        '<div class="lb-pod-meta">' +
          '<span class="num-tab"><i data-lucide="award" class="ico" style="width:13px;height:13px;vertical-align:-2px"></i> ' + esc(t('lvl') + ' ' + nfmt(lvl)) + '</span>' +
          '<span class="num-tab"><i data-lucide="flame" class="ico" style="width:13px;height:13px;vertical-align:-2px;color:var(--coral,#F97316)"></i> ' + nfmt(streak) + esc(L('d', ' يوم')) + '</span>' +
        '</div>' +
      '</article>';
    }).join('');

    refreshIcons(box);
  }

  function renderMyBanner(ranked) {
    var banner = $('myRankBanner');
    var jumpBtn = $('jumpToMeBtn');
    if (!banner) return;

    var myEntry = ranked.find(function (e) { return e.profile.id === currentUser.id; });
    if (!myEntry) {
      banner.hidden = true;
      if (jumpBtn) jumpBtn.hidden = true;
      return;
    }

    var p = myEntry.profile;
    var xp = Number(p.xp) || 0;
    var streak = Number(p.streak) || 0;
    var coins = Number(p.coins) || 0;

    banner.hidden = false;
    if (jumpBtn) jumpBtn.hidden = false;

    banner.innerHTML =
      '<div class="lb-my-banner-left">' +
        '<span class="lb-my-rank-pill num-tab">#' + nfmt(myEntry.rank) + '</span>' +
        '<div class="lb-my-banner-tx">' +
          '<strong>' + esc(L('Your Position in This View', 'ترتيبك في القائمة الحالية')) + '</strong>' +
          '<small>' + esc(profileName(p)) + (p.college ? ' · ' + esc(p.college) : '') + '</small>' +
        '</div>' +
      '</div>' +
      '<div class="lb-my-banner-stats num-tab">' +
        '<span><i data-lucide="zap" class="ico" style="width:14px;height:14px;vertical-align:-2px;color:var(--pr)"></i> ' + nfmt(xp) + ' XP</span>' +
        '<span><i data-lucide="flame" class="ico" style="width:14px;height:14px;vertical-align:-2px;color:var(--coral,#F97316)"></i> ' + nfmt(streak) + esc(L('d', ' يوم')) + '</span>' +
        '<span><i data-lucide="coins" class="ico" style="width:14px;height:14px;vertical-align:-2px;color:#F59E0B"></i> ' + nfmt(coins) + '</span>' +
      '</div>';

    refreshIcons(banner);
  }

  function renderList() {
    var ranked = getFilteredRankedList();
    renderPodium(ranked);
    renderMyBanner(ranked);

    var box = $('lbList');
    var moreWrap = $('lbMoreWrap');

    if (!ranked.length) {
      var emptyMsg = activeScope === 'friends'
        ? L('No friends ranked yet. Add classmates from the Study Circle!', 'لا يوجد أصدقاء في القائمة بعد. أضف زملاءك من صفحة الأصدقاء!')
        : (activeScope === 'college' && !(currentProfile && currentProfile.college)
          ? L('Set your college in Profile to filter by classmates.', 'أضف كليتك في الملف الشخصي لعرض ترتيب زملاء كليتك.')
          : L('No students match your current filter.', 'لا يوجد طلاب مطابقون للبحث أو الفلتر الحالي.'));
      box.innerHTML = '<div class="db-empty">' + esc(emptyMsg) + '</div>';
      if (moreWrap) moreWrap.hidden = true;
      return;
    }

    var slice = ranked.slice(0, visibleLimit);
    box.innerHTML = slice.map(function (entry) {
      var p = entry.profile;
      var rank = entry.rank;
      var isMe = currentUser && p.id === currentUser.id;
      var name = profileName(p);
      var vBadge = p.is_verified === true ? verifiedBadgeHTML() : '';
      var rawId = p.public_id != null ? p.public_id : p.short_id;
      var idChip = (rawId != null && parseInt(rawId, 10) > 0)
        ? '<span class="id-pill num-tab" dir="ltr">#' + esc(parseInt(rawId, 10)) + '</span>' : '';
      var acad = profileAcad(p) || L('Student', 'طالب');

      var xp = Number(p.xp) || 0;
      var lvl = getLevel(p);
      var xpPct = Math.round(((xp % 500) / 500) * 100);
      var streak = Number(p.streak) || 0;
      var coins = Number(p.coins) || 0;

      var rankCls = rank === 1 ? 'r1' : (rank === 2 ? 'r2' : (rank === 3 ? 'r3' : ''));
      var rowCls = 'lb-row' + (isMe ? ' is-me' : '') + (rank <= 3 ? (' top-' + rank) : '');
      var youTag = isMe ? '<span class="lb-tag me">' + esc(L('You', 'أنت')) + '</span>' : '';

      return '<div class="' + rowCls + '"' + (isMe ? ' id="myLeaderboardRow"' : '') + '>' +
        '<div class="lb-rank-cell">' +
          '<span class="lb-rank-badge num-tab ' + rankCls + '">' + nfmt(rank) + '</span>' +
        '</div>' +
        '<div class="lb-user-cell">' +
          '<div class="lb-av">' + avatarHTML(p, name) + '</div>' +
          '<div class="lb-user-info">' +
            '<div class="lb-user-name-row">' +
              '<span class="lb-user-name">' + esc(name) + '</span>' +
              vBadge +
              youTag +
              idChip +
            '</div>' +
            '<div class="lb-user-sub">' + esc(acad) + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="lb-xp-cell">' +
          '<div class="lb-xp-top">' +
            '<strong class="num-tab">' + nfmt(xp) + ' XP</strong>' +
            '<span class="num-tab">' + esc(t('lvl') + ' ' + nfmt(lvl)) + '</span>' +
          '</div>' +
          '<div class="lb-xp-bar"><i style="width:' + xpPct + '%"></i></div>' +
        '</div>' +
        '<div class="lb-stat-chip streak num-tab" title="' + esc(t('lb.metricStreak')) + '">' +
          '<i data-lucide="flame" class="ico"></i>' +
          '<span>' + nfmt(streak) + esc(L('d', 'ي')) + '</span>' +
        '</div>' +
        '<div class="lb-stat-chip coins num-tab" title="' + esc(t('lb.metricCoins')) + '">' +
          '<i data-lucide="coins" class="ico"></i>' +
          '<span>' + nfmt(coins) + '</span>' +
        '</div>' +
        '<div class="lb-act-cell">' + friendActionHTML(p) + '</div>' +
      '</div>';
    }).join('');

    if (moreWrap) {
      moreWrap.hidden = ranked.length <= visibleLimit;
    }

    refreshIcons(box);
  }

  function renderAll() {
    renderKPIs();
    renderList();
  }

  /* ==================== 8. FRIENDSHIP ACTIONS ==================== */
  async function sendFriendRequest(targetId, btn) {
    if (!sb || !currentUser || !targetId) return;
    if (btn) btn.disabled = true;
    var res = await sb.from('friendships').insert({
      requester_id: currentUser.id,
      addressee_id: targetId,
      status: 'pending'
    });
    if (res.error) {
      if (btn) btn.disabled = false;
      toast(L('Could not send request.', 'تعذّر إرسال طلب الصداقة.'));
      return;
    }
    toast(L('Friend request sent!', 'تم إرسال طلب الصداقة!'));
    await loadFriendships();
    renderList();
  }

  async function acceptFriendRequest(friendshipId, btn) {
    if (!sb || !currentUser || !friendshipId) return;
    if (btn) btn.disabled = true;
    var res = await sb.from('friendships')
      .update({ status: 'accepted', updated_at: new Date().toISOString() })
      .eq('id', friendshipId);
    if (res.error) {
      if (btn) btn.disabled = false;
      toast(L('Could not accept request.', 'تعذّر قبول الطلب.'));
      return;
    }
    toast(L('Friend added to your circle!', 'تم قبول الصداقة!'));
    await loadFriendships();
    renderList();
  }

  /* ==================== 9. EVENTS & REALTIME ==================== */
  function bindEvents() {
    /* Sidebar & Mobile Burger */
    var burger = $('burger');
    var side = $('side');
    if (burger && side) {
      burger.onclick = function (e) {
        e.stopPropagation();
        side.classList.toggle('open');
      };
      document.addEventListener('click', function (e) {
        if (side.classList.contains('open') && !side.contains(e.target) && e.target !== burger) {
          side.classList.remove('open');
        }
      });
    }

    if ($('sideCollapseBtn')) {
      $('sideCollapseBtn').onclick = function () {
        var next = !root.classList.contains('side-collapsed');
        root.classList.toggle('side-collapsed', next);
        try {
          localStorage.setItem('brand_sidebar_collapsed', next ? '1' : '0');
          localStorage.setItem('brand_side_collapsed', next ? '1' : '0');
        } catch (e) {}
      };
    }

    if ($('logoutBtn')) {
      $('logoutBtn').onclick = async function () {
        if (sb && sb.auth) {
          try { await sb.auth.signOut(); } catch (e) {}
        }
        location.replace(loginPage);
      };
    }

    /* Notifications Popover */
    var notifBtn = $('notifBtn');
    var notifPop = $('notifPop');
    var closeNotif = $('closeNotif');
    if (notifBtn && notifPop) {
      notifBtn.onclick = function (e) {
        e.stopPropagation();
        notifPop.classList.toggle('open');
        var list = $('notifList');
        if (list && !list.innerHTML.trim()) {
          list.innerHTML = '<div class="db-empty" style="padding:18px">' + esc(L('No new notifications.', 'لا توجد إشعارات جديدة.')) + '</div>';
        }
      };
    }
    if (closeNotif && notifPop) {
      closeNotif.onclick = function () { notifPop.classList.remove('open'); };
    }

    document.addEventListener('click', function () {
      if (notifPop) notifPop.classList.remove('open');
    });

    /* Search Bar */
    var searchInp = $('lbSearchTop');
    var qClear = $('qClear');
    if (searchInp) {
      searchInp.addEventListener('input', function () {
        searchQuery = searchInp.value || '';
        if (qClear) qClear.hidden = !searchQuery;
        renderList();
      });
    }
    if (qClear && searchInp) {
      qClear.onclick = function () {
        searchInp.value = '';
        searchQuery = '';
        qClear.hidden = true;
        renderList();
        searchInp.focus();
      };
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && searchInp && document.activeElement !== searchInp && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '')) {
        e.preventDefault();
        searchInp.focus();
      }
    });

    /* Scope Tabs */
    if ($('scopeTabs')) {
      $('scopeTabs').onclick = function (e) {
        var btn = e.target.closest('[data-scope]');
        if (!btn) return;
        activeScope = btn.getAttribute('data-scope') || 'global';
        $('scopeTabs').querySelectorAll('[data-scope]').forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('on', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        visibleLimit = 50;
        renderList();
      };
    }

    /* Metric Pills */
    if ($('metricTabs')) {
      $('metricTabs').onclick = function (e) {
        var btn = e.target.closest('[data-metric]');
        if (!btn) return;
        activeMetric = btn.getAttribute('data-metric') || 'xp';
        $('metricTabs').querySelectorAll('[data-metric]').forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('on', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        renderAll();
      };
    }

    /* College Filter */
    if ($('collegeFilter')) {
      $('collegeFilter').onchange = function () {
        selectedCollege = $('collegeFilter').value || '';
        visibleLimit = 50;
        renderList();
      };
    }

    /* Jump to My Rank */
    if ($('jumpToMeBtn')) {
      $('jumpToMeBtn').onclick = function () {
        var row = $('myLeaderboardRow');
        if (!row) {
          visibleLimit = Math.max(visibleLimit, allProfiles.length);
          renderList();
          row = $('myLeaderboardRow');
        }
        if (row) {
          row.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      };
    }

    /* Show More */
    if ($('lbMoreBtn')) {
      $('lbMoreBtn').onclick = function () {
        visibleLimit += 50;
        renderList();
      };
    }

    /* Refresh */
    if ($('refreshLbBtn')) {
      $('refreshLbBtn').onclick = async function () {
        await Promise.all([loadLeaderboardProfiles(), loadFriendships()]);
        renderOwnHeader();
        renderAll();
        toast(L('Rankings refreshed', 'تم تحديث لوحة المتصدرين'));
      };
    }

    /* Friend Add / Accept Delegation */
    if ($('lbList')) {
      $('lbList').onclick = function (e) {
        var btn = e.target.closest('[data-action]');
        if (!btn) return;
        var act = btn.getAttribute('data-action');
        if (act === 'add') {
          sendFriendRequest(btn.getAttribute('data-uid'), btn);
        } else if (act === 'accept') {
          acceptFriendRequest(btn.getAttribute('data-fid'), btn);
        }
      };
    }

    /* Cross-tab Theme & Shop Sync */
    window.addEventListener('storage', function () {
      applyThemeFromStorage(currentUser && currentUser.id);
      applyI18n();
      renderOwnHeader();
      renderAll();
    });

    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () {
        applyThemeFromStorage(currentUser && currentUser.id);
      });
    }
  }

  /* ==================== 10. BOOT ==================== */
  document.addEventListener('DOMContentLoaded', async function () {
    applyThemeFromStorage();
    applyI18n();
    refreshIcons();
    if (window.KhatatPrefs) window.KhatatPrefs.ready();

    try {
      await verifySessionAndProfile();
    } catch (err) {
      location.replace(loginPage);
      return;
    }
    if (!currentUser) return;

    window.addEventListener('brand:prefs-updated', function () {
      applyThemeFromStorage(currentUser.id);
      applyI18n();
      renderOwnHeader();
      renderAll();
    });

    bindEvents();
    renderOwnHeader();

    await Promise.all([
      syncRemoteUserSettings(currentUser.id),
      loadLeaderboardProfiles(),
      loadFriendships()
    ]);

    renderOwnHeader();
    renderAll();

    /* Supabase Realtime Live Leaderboard Sync */
    if (sb && currentUser) {
      sb.channel('leaderboards-realtime')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'profiles' }, function () {
          clearTimeout(realtimeTimer);
          realtimeTimer = setTimeout(function () {
            loadLeaderboardProfiles().then(function () {
              renderOwnHeader();
              renderAll();
            });
          }, 800);
        })
        .on('postgres_changes', { event: '*', schema: 'public', table: 'friendships' }, function () {
          loadFriendships().then(renderList);
        })
        .subscribe();
    }
  });
})();