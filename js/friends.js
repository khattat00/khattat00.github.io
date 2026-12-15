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
        "nav.contact": "Feedback",
        "nav.settings": "Settings",
        "nav.logout": "Sign out",
        "nav.collapse": "Collapse",
        "a.menu": "Open menu",
        "a.notif": "Notifications",
        "me": "Student",
        "coins": "Coins",
        "lvl": "Level",
        "fr.searchPh": "Search students by name or ID…",
        "fr.addBtn": "Add Friend",
        "fr.kpiFriends": "My Friends",
        "fr.kpiFriendsSub": "Study circle",
        "fr.kpiPending": "Pending Requests",
        "fr.kpiPendingSub": "Incoming & sent",
        "fr.kpiStreaks": "Active Streaks",
        "fr.kpiStreaksSub": "Committed friends",
        "fr.kpiSquadXp": "Squad XP",
        "fr.kpiSquadXpSub": "Combined progress",
        "fr.hubTitle": "Study Circle & Connections",
        "fr.hubSub": "Connect with classmates, track streaks together, and stay accountable",
        "fr.tabFriends": "Friends",
        "fr.tabRequests": "Requests",
        "fr.tabDiscover": "Find Students",
        "fr.tabChat": "Chat",
        "fr.discoverPh": "Search by name, major, or ID number (e.g. 1)…",
        "fr.searchBtn": "Search",
        "fr.loading": "Loading your study circle…",
        "chat.all": "Chats",
        "chat.filterAll": "All",
        "chat.filterPinned": "Pinned",
        "chat.filterStreaks": "Streaks",
        "chat.filterVerified": "Verified",
        "chat.searchPh": "Search or start new chat…",
        "chat.searchInChat": "Search messages in this chat…",
        "chat.q1": "Let's start a 25m focus session!",
        "chat.q2": "What are you studying today?",
        "chat.q3": "Finished today's goals!",
        "chat.shareFocus": "Invite to 25m Focus Session",
        "chat.shareStreak": "Share My Streak & XP",
        "chat.shareCode": "Insert Code Snippet",
        "chat.inputPh": "Type a message…"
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
        "nav.contact": "تواصل معنا",
        "nav.settings": "الإعدادات",
        "nav.logout": "تسجيل الخروج",
        "nav.collapse": "تصغير القائمة",
        "a.menu": "فتح القائمة",
        "a.notif": "الإشعارات",
        "me": "طالب",
        "coins": "عملة",
        "lvl": "المستوى",
        "fr.searchPh": "ابحث عن طالب بالاسم أو المعرّف…",
        "fr.addBtn": "إضافة صديق",
        "fr.kpiFriends": "أصدقائي",
        "fr.kpiFriendsSub": "دائرة المذاكرة",
        "fr.kpiPending": "طلبات معلقة",
        "fr.kpiPendingSub": "واردة ومرسلة",
        "fr.kpiStreaks": "سلاسل نشطة",
        "fr.kpiStreaksSub": "أصدقاء ملتزمون",
        "fr.kpiSquadXp": "نقاط الفريق",
        "fr.kpiSquadXpSub": "إجمالي التقدم",
        "fr.hubTitle": "دائرة أصدقائك في المذاكرة",
        "fr.hubSub": "اتواصل مع زملائك، شجّعوا بعض، وتابعوا تقدّمكم والتزامكم مع بعض.",
        "fr.tabFriends": "الأصدقاء",
        "fr.tabRequests": "الطلبات",
        "fr.tabDiscover": "اكتشف زملاء",
        "fr.tabChat": "المحادثات",
        "fr.discoverPh": "دور بالاسم أو التخصص أو المعرّف…",
        "fr.searchBtn": "بحث",
        "fr.loading": "جارٍ تحميل قائمة الأصدقاء…",
        "chat.all": "المحادثات",
        "chat.filterAll": "الكل",
        "chat.filterPinned": "المثبتة",
        "chat.filterStreaks": "سلاسل",
        "chat.filterVerified": "موثّق",
        "chat.searchPh": "دور على محادثة أو ابدأ واحدة جديدة…",
        "chat.searchInChat": "دور في المحادثة دي…",
        "chat.q1": "إيه رأيك نبدأ جلسة تركيز 25 دقيقة؟",
        "chat.q2": "ناوي تذاكر إيه النهارده؟",
        "chat.q3": "خلصت أهداف النهارده! 💪",
        "chat.shareFocus": "دعوة لجلسة تركيز ٢٥ دقيقة",
        "chat.shareStreak": "شارك أيام التزامك ونقاطك",
        "chat.shareCode": "مشاركة كود برمجي",
        "chat.inputPh": "اكتب رسالة…"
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

    function fmtTime(iso) {
      if (!iso) return '';
      try {
        return new Intl.DateTimeFormat(loc(), { hour: '2-digit', minute: '2-digit' }).format(new Date(iso));
      } catch (e) {
        return '';
      }
    }

    function fmtDateLabel(iso) {
      if (!iso) return '';
      try {
        var d = new Date(iso);
        var now = new Date();
        var today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
        var day = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
        var diff = Math.round((today - day) / 86400000);
        if (diff === 0) return L('Today', 'اليوم');
        if (diff === 1) return L('Yesterday', 'أمس');
        return new Intl.DateTimeFormat(loc(), { month: 'short', day: 'numeric', year: 'numeric' }).format(d);
      } catch (e) {
        return '';
      }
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
      document.title = t('nav.friends') + ' | ' + getBrandTitle();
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
    var activeTab = 'friends';
    var topFilter = '';
    var discoverQuery = '';
    var searchVersion = 0;
    var searchTimer = null;

    var friendships = [];
    var profilesMap = {};
    var discoverList = [];

    /* WhatsApp Chat State */
    var activeChatFriendId = '';
    var chatFilterQuery = '';
    var chatFilterMode = 'all'; // all | pinned | streaks | verified
    var inChatSearchQuery = '';
    var messagesByFriend = {};
    var lastMsgByFriend = {};
    var chatTableReady = true;
    var replyTarget = null; // { id, author, snippet }
    var infoDrawerOpen = window.innerWidth > 1180;
    var liveChatChannel = null;
    var typingByFriend = {}; // friendId -> timeoutId
    var lastTypingSentAt = 0;
    var typingClearTimer = 0;
    var chatSyncTimer = 0;
    var chatSyncBusy = false;

    var EMOJI_LIST = [
      '❤️', '👍', '🔥', '👏', '😂', '🎯', '⚡',
      '📚', '💻', '🧠', '✅', '🚀', '💯', '🤝',
      '☕', '⏳', '🌟', '🎉', '🙌', '💡', '📝'
    ];

    var QUICK_REACTS = ['❤️', '👍', '🔥', '👏', '😂'];

    var chatMeta = {
      pinnedChats: {},
      pinnedMsgs: {},
      reactions: {},
      unread: {}
    };

    var PROFILE_COLS = 'id,display_name,full_name,avatar_id,avatar_url,major,college,academic_year,xp,level,streak,is_verified,short_id,public_id';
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

    function getBrandTitle() {
      if (window.SITE_BRAND && window.SITE_BRAND.name) {
        return window.SITE_BRAND.name[lang] || window.SITE_BRAND.name.en || window.SITE_BRAND.name.ar || 'KHATAT';
      }
      return CFG.APP_NAME || 'KHATAT';
    }

    function metaKey() {
      return 'brand_friends_chat_meta_' + ((currentUser && currentUser.id) || 'anon');
    }

    function loadChatMeta() {
      try {
        var raw = localStorage.getItem(metaKey());
        if (raw) {
          var parsed = JSON.parse(raw);
          chatMeta.pinnedChats = parsed.pinnedChats || {};
          chatMeta.pinnedMsgs = parsed.pinnedMsgs || {};
          chatMeta.reactions = parsed.reactions || {};
          chatMeta.unread = parsed.unread || {};
        }
      } catch (e) {}
    }

    function saveChatMeta() {
      try {
        localStorage.setItem(metaKey(), JSON.stringify(chatMeta));
      } catch (e) {}
    }

    /* ==================== 4. AVATAR & VERIFIED BADGE ==================== */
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
      var lvl = Number(prof.level) || (Math.floor(xp / 500) + 1);
      var xpInLvl = xp % 500;
      $('coinsVal').textContent = nfmt(Number(prof.coins) || 0);
      $('lvlNum').textContent = nfmt(lvl);
      $('lvlTxt').textContent = t('lvl') + ' ' + nfmt(lvl);
      $('xpSub').textContent = nfmt(xpInLvl) + ' / ' + nfmt(500) + ' ' + L('XP', 'نقطة');
      $('lvlRing').style.setProperty('--p', Math.round((xpInLvl / 500) * 100));

      if (shortId && shortId > 0) {
        $('copyIdBtn').hidden = false;
        $('copyIdTxt').textContent = L('Copy المعرّف #' + shortId, 'نسخ المعرّف #' + shortId);
        $('copyIdBtn').onclick = function () {
          if (navigator.clipboard) navigator.clipboard.writeText(String(shortId));
          toast(L('Copied your المعرّف #' + shortId, 'تم نسخ معرّفك #' + shortId));
        };
      }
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
      loadChatMeta();
      applyThemeFromStorage(user.id);

      var profRes = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
      if (!profRes.error && profRes.data) currentProfile = profRes.data;
      return user;
    }

    async function loadFriendships() {
      if (!sb || !currentUser) return;
      var uid = currentUser.id;
      var res = await sb
        .from('friendships')
        .select('id,requester_id,addressee_id,status,created_at')
        .or('requester_id.eq.' + uid + ',addressee_id.eq.' + uid)
        .order('created_at', { ascending: false });

      if (res.error) {
        console.error('Friendships load error:', res.error);
        $('friendsContent').innerHTML = '<div class="db-empty">' + esc(L('Run the Supabase SQL setup first to enable friendships.', 'شغّل كود SQL في Supabase أولاً لتفعيل جدول الأصدقاء.')) + '</div>';
        return;
      }

      friendships = res.data || [];
      var otherIds = [];
      friendships.forEach(function (f) {
        var oid = f.requester_id === uid ? f.addressee_id : f.requester_id;
        if (oid && otherIds.indexOf(oid) < 0) otherIds.push(oid);
      });

      if (otherIds.length) {
        var pRes = await sb.from('profiles').select(PROFILE_COLS).in('id', otherIds);
        if (!pRes.error && pRes.data) {
          pRes.data.forEach(function (p) { profilesMap[p.id] = p; });
        }
      }
    }

    function normalizeSearchQuery(raw) {
      var s = String(raw || '').trim();
      /* Convert Arabic-Indic / Eastern Arabic numerals to ASCII digits */
      s = s.replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
           .replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); });
      return s;
    }

    function extractNumericId(raw) {
      var cleaned = normalizeSearchQuery(raw).replace(/^(?:id\s*#?|#)+/i, '').trim();
      if (/^\d+$/.test(cleaned)) return parseInt(cleaned, 10);
      return null;
    }

    async function searchProfiles(query) {
      if (!sb || !currentUser) return;
      var requestVersion = ++searchVersion;
      var q = normalizeSearchQuery(query);
      var numId = extractNumericId(q);
      var isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(q);
      var res = null;

      if (isUuid) {
        res = await sb.from('profiles').select(PROFILE_COLS).neq('id', currentUser.id).eq('id', q).limit(24);
      } else if (numId !== null) {
        res = await sb.from('profiles').select(PROFILE_COLS).neq('id', currentUser.id)
          .or('public_id.eq.' + numId + ',short_id.eq.' + numId)
          .limit(24);
        if (res.error) {
          res = await sb.from('profiles').select(PROFILE_COLS).neq('id', currentUser.id).eq('public_id', numId).limit(24);
          if (res.error) {
            res = await sb.from('profiles').select(PROFILE_COLS).neq('id', currentUser.id).eq('short_id', numId).limit(24);
          }
        }
      } else if (q) {
        var safe = q.replace(/[%_,()]/g, '').trim();
        if (safe) {
          res = await sb.from('profiles').select(PROFILE_COLS).neq('id', currentUser.id)
            .or('display_name.ilike.%' + safe + '%,full_name.ilike.%' + safe + '%,major.ilike.%' + safe + '%,college.ilike.%' + safe + '%')
            .limit(24);
        } else {
          res = await sb.from('profiles').select(PROFILE_COLS).neq('id', currentUser.id).order('xp', { ascending: false }).limit(24);
        }
      } else {
        res = await sb.from('profiles').select(PROFILE_COLS).neq('id', currentUser.id).order('xp', { ascending: false }).limit(24);
      }

      if (requestVersion !== searchVersion) return;

      if (res && !res.error && res.data) {
        discoverList = res.data;
        res.data.forEach(function (p) { profilesMap[p.id] = p; });
      } else {
        if (res && res.error) console.error('Profile search error:', res.error);
        discoverList = [];
      }
      renderContent();
    }

    /* ==================== 6. MESSAGE FORMATTING & CHAT DATA ==================== */
    function parseMessageContent(raw) {
      var text = String(raw || '');
      var reply = null;
      var match = text.match(/^\[\[reply\|([^|\]]*)\|([^\]]*)\]\]\n?([\s\S]*)$/);
      if (match) {
        reply = { author: match[1], snippet: match[2] };
        text = match[3] || '';
      }
      var card = null;
      if (text.indexOf('[[card|pomodoro|') === 0) {
        var pMatch = text.match(/^\[\[card\|pomodoro\|(\d+)\]\]$/);
        if (pMatch) card = { type: 'pomodoro', mins: pMatch[1] };
      } else if (text.indexOf('[[card|streak|') === 0) {
        var sMatch = text.match(/^\[\[card\|streak\|([^|\]]+)\|([^|\]]+)\|([^\]]+)\]\]$/);
        if (sMatch) card = { type: 'streak', level: sMatch[1], xp: sMatch[2], streak: sMatch[3] };
      }
      return { reply: reply, card: card, text: text };
    }

    function formatPreviewText(raw) {
      var parsed = parseMessageContent(raw);
      if (parsed.card) {
        if (parsed.card.type === 'pomodoro') {
          return L('⏱ Focus Session Invite (' + parsed.card.mins + 'm)', '⏱ دعوة جلسة تركيز (' + parsed.card.mins + ' د)');
        }
        if (parsed.card.type === 'streak') {
          return L('🔥 Shared Streak: ' + parsed.card.streak + 'd · ' + parsed.card.xp + ' XP', '🔥 مشاركة السلسلة: ' + parsed.card.streak + ' يوم');
        }
      }
      var clean = parsed.text.replace(/```[\s\S]*?```/g, L('💻 Code snippet', '💻 كود برمجي')).trim();
      return clean || L('Message', 'رسالة');
    }

    function acceptedFriendProfiles() {
      var uid = currentUser && currentUser.id;
      return friendships
        .filter(function (f) { return f.status === 'accepted'; })
        .map(function (f) {
          var oid = f.requester_id === uid ? f.addressee_id : f.requester_id;
          return { friendship: f, profile: profilesMap[oid] };
        })
        .filter(function (x) { return !!x.profile; });
    }

    async function loadRecentMessagesSummary() {
      if (!sb || !currentUser) return;
      var uid = currentUser.id;
      var res = await sb
        .from('friend_messages')
        .select('id,sender_id,receiver_id,content,created_at')
        .or('sender_id.eq.' + uid + ',receiver_id.eq.' + uid)
        .order('created_at', { ascending: false })
        .limit(120);

      if (res.error) {
        chatTableReady = false;
        return;
      }
      chatTableReady = true;
      lastMsgByFriend = {};
      (res.data || []).forEach(function (m) {
        var fid = m.sender_id === uid ? m.receiver_id : m.sender_id;
        if (!lastMsgByFriend[fid]) lastMsgByFriend[fid] = m;
      });
    }

    async function loadConversation(friendId) {
      if (!sb || !currentUser || !friendId) return;
      var uid = currentUser.id;
      if (chatMeta.unread[friendId]) {
        chatMeta.unread[friendId] = 0;
        saveChatMeta();
        updateTabCounts();
      }
      if (typeof window.__KHATAT_MARK_SENDER_READ === 'function') {
        window.__KHATAT_MARK_SENDER_READ(friendId);
      }
      var res = await sb
        .from('friend_messages')
        .select('id,sender_id,receiver_id,content,created_at')
        .or('and(sender_id.eq.' + uid + ',receiver_id.eq.' + friendId + '),and(sender_id.eq.' + friendId + ',receiver_id.eq.' + uid + ')')
        .order('created_at', { ascending: true })
        .limit(250);

      if (res.error) {
        chatTableReady = false;
        renderChatWorkspace();
        return;
      }
      chatTableReady = true;
      messagesByFriend[friendId] = res.data || [];
      if (res.data && res.data.length) {
        lastMsgByFriend[friendId] = res.data[res.data.length - 1];
      }
      renderChatWorkspace();
      scrollChatToBottom();
    }

    async function sendChatMessage(rawText) {
      var clean = String(rawText || '').trim();
      if (!clean || !sb || !currentUser || !activeChatFriendId) return;

      if (replyTarget) {
        var safeAuthor = String(replyTarget.author || '').replace(/[|\]]/g, '');
        var safeSnippet = String(replyTarget.snippet || '').replace(/[|\]]/g, '').replace(/\n/g, ' ').slice(0, 90);
        clean = '[[reply|' + safeAuthor + '|' + safeSnippet + ']]\n' + clean;
        clearReplyTarget();
      }

      var fid = activeChatFriendId;
      var tempMsg = {
        id: 'tmp_' + Date.now(),
        sender_id: currentUser.id,
        receiver_id: fid,
        content: clean,
        created_at: new Date().toISOString()
      };
      if (!messagesByFriend[fid]) messagesByFriend[fid] = [];
      messagesByFriend[fid].push(tempMsg);
      lastMsgByFriend[fid] = tempMsg;
      renderChatWorkspace();
      scrollChatToBottom();

      var res = await sb
        .from('friend_messages')
        .insert({ sender_id: currentUser.id, receiver_id: fid, content: clean })
        .select('id,sender_id,receiver_id,content,created_at')
        .single();

      if (res.error) {
        messagesByFriend[fid] = messagesByFriend[fid].filter(function (m) { return m.id !== tempMsg.id; });
        toast(L('Could not send message. Make sure friend_messages table is created in Supabase.', 'مقدرناش نبعت الرسالة. اتأكد إن جدول friend_messages متجهّز في قاعدة البيانات.'));
        renderChatWorkspace();
        return;
      }

      var idx = messagesByFriend[fid].findIndex(function (m) { return m.id === tempMsg.id; });
      if (idx > -1) messagesByFriend[fid][idx] = res.data;
      lastMsgByFriend[fid] = res.data;
      renderChatList();
      renderChatMessages();
      scrollChatToBottom();

      if (liveChatChannel) {
        try {
          liveChatChannel.send({ type: 'broadcast', event: 'new_msg', payload: { msg: res.data } });
          liveChatChannel.send({ type: 'broadcast', event: 'typing', payload: { from: currentUser.id, to: fid, typing: false } });
        } catch (e) {}
      }
    }

    async function deleteChatMessage(msgId) {
      if (!sb || !currentUser || !activeChatFriendId || !msgId) return;
      var fid = activeChatFriendId;
      var prev = messagesByFriend[fid] || [];
      messagesByFriend[fid] = prev.filter(function (m) { return String(m.id) !== String(msgId); });
      if (chatMeta.pinnedMsgs[fid] && String(chatMeta.pinnedMsgs[fid].id) === String(msgId)) {
        delete chatMeta.pinnedMsgs[fid];
        saveChatMeta();
      }
      renderChatWorkspace();

      if (String(msgId).indexOf('tmp_') === 0) return;
      var res = await sb.from('friend_messages').delete().eq('id', msgId).eq('sender_id', currentUser.id);
      if (res.error) {
        messagesByFriend[fid] = prev;
        toast(L('Could not delete message', 'مقدرناش نمسح الرسالة'));
        renderChatWorkspace();
      } else {
        if (liveChatChannel) {
          try {
            liveChatChannel.send({ type: 'broadcast', event: 'del_msg', payload: { id: msgId, sender_id: currentUser.id, receiver_id: fid } });
          } catch (e) {}
        }
        toast(L('Message deleted', 'تم حذف الرسالة'));
      }
    }

    function scrollChatToBottom() {
      var box = $('chatMessages');
      if (box) {
        box.scrollTop = box.scrollHeight;
        var btn = $('waScrollBottomBtn');
        if (btn) btn.hidden = true;
      }
    }

    /* ---- Mobile thread navigation (hardware/browser Back returns to the chat list) ---- */
    function isPhoneLayout() {
      return !!(window.matchMedia && window.matchMedia('(max-width: 780px)').matches);
    }

    function enterMobileThread() {
      var shell = $('chatWorkspace');
      if (!shell) return;
      if (!shell.classList.contains('mobile-thread')) {
        shell.classList.add('mobile-thread');
        if (isPhoneLayout()) {
          try { history.pushState({ khatatThread: 1 }, ''); } catch (e) {}
        }
      }
    }

    function leaveMobileThread() {
      var shell = $('chatWorkspace');
      if (!shell) return;
      if (history.state && history.state.khatatThread) {
        history.back(); /* popstate handler removes the class */
      } else {
        shell.classList.remove('mobile-thread');
      }
    }

    window.addEventListener('popstate', function () {
      var shell = $('chatWorkspace');
      if (shell && shell.classList.contains('mobile-thread')) shell.classList.remove('mobile-thread');
    });

    /* ---- Floating customer-support button: hide it inside the chat workspace ----
       The button is injected by another script (not part of this page), so it is
       found by behaviour (small fixed element with a headset/support signature)
       and tagged; friends.css hides tagged elements while html.friends-chat-mode. */
    var SUPPORT_SIG = /support|help|customer|contact|service|headset|headphone|خدمة|دعم|مساعدة/i;

    function looksLikeSupportFab(el) {
      if (!el || el.nodeType !== 1 || el.hasAttribute('data-khatat-support-fab')) return false;
      if (el.closest('#chatWorkspace') || el.id === 'toast' || el.id === 'sp') return false;
      var cs;
      try { cs = window.getComputedStyle(el); } catch (e) { return false; }
      if (!cs || cs.position !== 'fixed') return false;
      var r = el.getBoundingClientRect();
      if (r.width < 24 || r.height < 24 || r.width > 96 || r.height > 96) return false;
      var sig = [el.id, el.className && el.className.baseVal != null ? el.className.baseVal : el.className,
        el.getAttribute('aria-label'), el.getAttribute('title'), el.getAttribute('href')].join(' ');
      if (SUPPORT_SIG.test(sig)) return true;
      return !!el.querySelector(
        '[data-lucide*="headphone" i],[data-lucide*="headset" i],' +
        'svg[class*="headphone" i],svg[class*="headset" i],' +
        '[class*="headphone" i],[class*="headset" i],[class*="support" i]'
      );
    }

    function tagSupportFabs() {
      var list = document.querySelectorAll('body > *, body > * > *');
      for (var i = 0; i < list.length; i++) {
        if (looksLikeSupportFab(list[i])) list[i].setAttribute('data-khatat-support-fab', '1');
      }
    }

    function guardSupportFab() {
      tagSupportFabs();
      [400, 1200, 2800, 6000].forEach(function (ms) { setTimeout(tagSupportFabs, ms); });
      if (window.MutationObserver && document.body) {
        var tmr = 0;
        new MutationObserver(function () {
          clearTimeout(tmr);
          tmr = setTimeout(tagSupportFabs, 120);
        }).observe(document.body, { childList: true }); /* top-level only: cheap */
      }
    }

    function openChatWith(friendId) {
      activeChatFriendId = friendId;
      window.__KHATAT_ACTIVE_CHAT_FRIEND_ID = friendId;
      switchTab('chat');
      enterMobileThread();
      loadConversation(friendId);
    }

    /* ==================== 7. FRIENDSHIP MUTATIONS ==================== */
    async function sendFriendRequest(targetId) {
      if (!sb || !currentUser) return;
      var res = await sb.from('friendships').insert({
        requester_id: currentUser.id,
        addressee_id: targetId,
        status: 'pending'
      });
      if (res.error) {
        toast(L('Could not send request', 'مقدرناش إرسال الطلب'));
        return;
      }
      toast(L('Friend request sent!', 'طلب الصداقة اتبعت!'));
      await loadFriendships();
      renderAll();
    }

    async function acceptRequest(friendshipId) {
      if (!sb) return;
      var res = await sb.from('friendships').update({ status: 'accepted', updated_at: new Date().toISOString() }).eq('id', friendshipId);
      if (res.error) { toast(L('Failed to accept', 'مقدرناش قبول طلب الصداقة')); return; }
      toast(L('Friend request accepted! You can now chat together.', 'تم قبول طلب الصداقة! تقدروا تبدأوا محادثة دلوقتي.'));
      await loadFriendships();
      renderAll();
    }

    async function removeFriendship(friendshipId, label) {
      if (!sb) return;
      var res = await sb.from('friendships').delete().eq('id', friendshipId);
      if (res.error) { toast(L('Action failed', 'مقدرناش تنفيذ الإجراء')); return; }
      toast(label || L('Removed', 'تمت الإزالة'));
      await loadFriendships();
      renderAll();
    }

    /* ==================== 8. FRIENDS HUB RENDERING ==================== */
    function renderNotifications() {
      var uid = currentUser && currentUser.id;
      var incoming = friendships.filter(function (f) { return f.status === 'pending' && f.addressee_id === uid; });
      var countEl = $('notifCount');
      var listEl = $('notifList');
      if (countEl) {
        countEl.textContent = nfmt(incoming.length);
        countEl.style.display = incoming.length ? '' : 'none';
      }
      if (!listEl) return;
      if (!incoming.length) {
        listEl.innerHTML = '<div class="db-empty" style="padding:18px">' + esc(L('No new friend requests', 'مفيش طلبات صداقة جديدة')) + '</div>';
        return;
      }
      listEl.innerHTML = incoming.map(function (f) {
        var p = profilesMap[f.requester_id] || {};
        var nm = profileName(p);
        return '<div class="db-pop-item" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid var(--bd)">' +
          '<div style="min-width:0"><strong style="display:block;font-size:13px">' + esc(nm) + '</strong>' +
          '<small style="color:var(--tx2)">' + esc(L('Sent you a friend request', 'بعت لك طلب صداقة')) + '</small></div>' +
          '<button class="btn btn-sm btn-p" data-act="accept" data-fid="' + esc(f.id) + '">' + esc(L('Accept', 'قبول')) + '</button>' +
        '</div>';
      }).join('');
    }

    function updateTabCounts() {
      var uid = currentUser && currentUser.id;
      var accepted = friendships.filter(function (f) { return f.status === 'accepted'; });
      var incoming = friendships.filter(function (f) { return f.status === 'pending' && f.addressee_id === uid; });
      var totalUnread = Object.keys(chatMeta.unread).reduce(function (sum, k) { return sum + (Number(chatMeta.unread[k]) || 0); }, 0);

      $('tabCntFriends').textContent = nfmt(accepted.length);
      $('tabCntReqs').textContent = nfmt(incoming.length);
      var navBadge = $('navReqBadge');
      if (navBadge) {
        navBadge.textContent = nfmt(incoming.length);
        navBadge.style.display = incoming.length ? '' : 'none';
      }
      var chatBadge = $('tabCntChat');
      if (chatBadge) {
        chatBadge.textContent = nfmt(totalUnread);
        chatBadge.hidden = totalUnread === 0;
      }
    }

    function renderKPIs() {
      var uid = currentUser && currentUser.id;
      var accepted = friendships.filter(function (f) { return f.status === 'accepted'; });
      var pending = friendships.filter(function (f) { return f.status === 'pending'; });
      var streaks = 0;
      var squadXp = Number(currentProfile && currentProfile.xp) || 0;

      accepted.forEach(function (f) {
        var oid = f.requester_id === uid ? f.addressee_id : f.requester_id;
        var p = profilesMap[oid];
        if (!p) return;
        if ((Number(p.streak) || 0) > 0) streaks++;
        squadXp += (Number(p.xp) || 0);
      });

      $('kpiFriends').textContent = nfmt(accepted.length);
      $('kpiPending').textContent = nfmt(pending.length);
      $('kpiStreaks').textContent = nfmt(streaks);
      $('kpiSquadXp').textContent = nfmt(squadXp);
      updateTabCounts();
    }

    function buildStudentCard(p, actionsHTML) {
      var nm = profileName(p);
      var isV = p.is_verified === true;
      var rawId = p.public_id != null ? p.public_id : p.short_id;
      var sid = rawId != null ? parseInt(rawId, 10) : null;
      var xp = Number(p.xp) || 0;
      var lvl = Number(p.level) || (Math.floor(xp / 500) + 1);
      var streak = Number(p.streak) || 0;
      var acad = profileAcad(p) || L('طالب في خطّاط', 'طالب في خطّاط');

      return '<article class="fr-card">' +
        '<div class="fr-card-top">' +
          '<div class="fr-av">' + avatarHTML(p, nm) + '</div>' +
          '<div class="fr-info">' +
            '<div class="fr-name"><span class="nm">' + esc(nm) + '</span>' + (isV ? verifiedBadgeHTML() : '') + '</div>' +
            '<div class="fr-sub">' +
              (sid && sid > 0 ? '<span class="id-pill num-tab" dir="ltr">ID #' + esc(sid) + '</span>' : '') +
              '<span>' + esc(acad) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="fr-stats">' +
          '<div class="fr-stat"><small>' + esc(L('Level', 'المستوى')) + '</small><strong class="num-tab">' + nfmt(lvl) + '</strong></div>' +
          '<div class="fr-stat"><small>' + esc(L('Streak', 'السلسلة')) + '</small><strong class="num-tab">' + nfmt(streak) + ' ' + esc(L('d', 'ي')) + '</strong></div>' +
          '<div class="fr-stat"><small>XP</small><strong class="num-tab">' + nfmt(xp) + '</strong></div>' +
        '</div>' +
        '<div class="fr-acts">' + actionsHTML + '</div>' +
      '</article>';
    }

    function matchesTopFilter(p) {
      if (!topFilter) return true;
      var norm = normalizeSearchQuery(topFilter);
      var numId = extractNumericId(norm);
      var q = norm.toLowerCase().replace(/^(?:id\s*#?|#)+/i, '').trim();
      var nm = profileName(p).toLowerCase();
      var acad = profileAcad(p).toLowerCase();
      var pid = p.public_id != null ? String(p.public_id) : '';
      var sid = p.short_id != null ? String(p.short_id) : '';
      if (numId !== null && (pid === String(numId) || sid === String(numId))) return true;
      return nm.indexOf(q) > -1 || acad.indexOf(q) > -1 || pid === q || sid === q;
    }

    function renderFriendsTab() {
      var uid = currentUser && currentUser.id;
      var accepted = friendships.filter(function (f) { return f.status === 'accepted'; });
      var items = accepted.map(function (f) {
        var oid = f.requester_id === uid ? f.addressee_id : f.requester_id;
        return { f: f, p: profilesMap[oid] };
      }).filter(function (x) { return x.p && matchesTopFilter(x.p); });

      if (!items.length) {
        return '<div class="db-empty">' + esc(topFilter
          ? L('No matching friends found.', 'ملقيناش أصدقاء بالبيانات دي.')
          : L('Your study circle is empty. Switch to "Find Students" to add classmates!', 'لسه مفيش أصدقاء هنا. اكتشف زملاءك وابعت لهم طلب صداقة!')) + '</div>';
      }

      return '<div class="fr-grid">' + items.map(function (x) {
        var acts = '<button type="button" class="btn btn-sm btn-p" data-act="chat" data-uid="' + esc(x.p.id) + '"><i data-lucide="message-circle" class="ico"></i> ' + esc(L('Message', 'إرسال رسالة')) + '</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-act="remove" data-fid="' + esc(x.f.id) + '">' + esc(L('Remove', 'إزالة')) + '</button>';
        return buildStudentCard(x.p, acts);
      }).join('') + '</div>';
    }

    function renderRequestsTab() {
      var uid = currentUser && currentUser.id;
      var incoming = friendships.filter(function (f) { return f.status === 'pending' && f.addressee_id === uid; });
      var outgoing = friendships.filter(function (f) { return f.status === 'pending' && f.requester_id === uid; });

      if (!incoming.length && !outgoing.length) {
        return '<div class="db-empty">' + esc(L('No pending friend requests right now.', 'مفيش طلبات صداقة معلّقة دلوقتي.')) + '</div>';
      }

      var html = '';
      if (incoming.length) {
        html += '<div class="fr-section-title"><span>' + esc(L('Incoming Requests', 'طلبات الصداقة الواردة')) + '</span><span>' + nfmt(incoming.length) + '</span></div>';
        html += '<div class="fr-grid">' + incoming.map(function (f) {
          var p = profilesMap[f.requester_id];
          if (!p) return '';
          var acts = '<button type="button" class="btn btn-sm btn-p" data-act="accept" data-fid="' + esc(f.id) + '">' + esc(L('Accept', 'قبول')) + '</button>' +
            '<button type="button" class="btn btn-sm btn-ghost" data-act="decline" data-fid="' + esc(f.id) + '">' + esc(L('Decline', 'رفض')) + '</button>';
          return buildStudentCard(p, acts);
        }).join('') + '</div>';
      }

      if (outgoing.length) {
        html += '<div class="fr-section-title"><span>' + esc(L('Sent Requests', 'طلبات الصداقة المرسلة')) + '</span><span>' + nfmt(outgoing.length) + '</span></div>';
        html += '<div class="fr-grid">' + outgoing.map(function (f) {
          var p = profilesMap[f.addressee_id];
          if (!p) return '';
          var acts = '<button type="button" class="btn btn-sm btn-ghost" data-act="cancel" data-fid="' + esc(f.id) + '">' + esc(L('Cancel Request', 'إلغاء طلب الصداقة')) + '</button>';
          return buildStudentCard(p, acts);
        }).join('') + '</div>';
      }
      return html;
    }

    function relationFor(otherId) {
      var uid = currentUser && currentUser.id;
      return friendships.find(function (f) {
        return (f.requester_id === uid && f.addressee_id === otherId) ||
              (f.addressee_id === uid && f.requester_id === otherId);
      });
    }

    function renderDiscoverTab() {
      var uid = currentUser && currentUser.id;
      var list = discoverList.filter(matchesTopFilter);
      if (!list.length) {
        return '<div class="db-empty">' + esc(L('No students found. Try another name or المعرّف number.', 'ملقيناش طلاب بالبيانات دي. جرّب اسم أو معرّف تاني.')) + '</div>';
      }
      return '<div class="fr-grid">' + list.map(function (p) {
        var rel = relationFor(p.id);
        var acts = '';
        if (!rel) {
          acts = '<button type="button" class="btn btn-sm btn-p" data-act="add" data-uid="' + esc(p.id) + '"><i data-lucide="user-plus" class="ico"></i> ' + esc(L('Add Friend', 'إضافة صديق')) + '</button>';
        } else if (rel.status === 'accepted') {
          acts = '<button type="button" class="btn btn-sm btn-p" data-act="chat" data-uid="' + esc(p.id) + '"><i data-lucide="message-circle" class="ico"></i> ' + esc(L('Message', 'إرسال رسالة')) + '</button>';
        } else if (rel.requester_id === uid) {
          acts = '<button type="button" class="btn btn-sm btn-ghost" data-act="cancel" data-fid="' + esc(rel.id) + '">' + esc(L('Pending · Cancel', 'معلق · إلغاء')) + '</button>';
        } else {
          acts = '<button type="button" class="btn btn-sm btn-p" data-act="accept" data-fid="' + esc(rel.id) + '">' + esc(L('Accept Request', 'قبول طلب الصداقة')) + '</button>';
        }
        return buildStudentCard(p, acts);
      }).join('') + '</div>';
    }

    /* ==================== 9. WHATSAPP CHAT WORKSPACE RENDERING ==================== */
    function renderChatList() {
      var listEl = $('chatConvList');
      if (!listEl) return;
      var friends = acceptedFriendProfiles();
      var q = chatFilterQuery.trim().toLowerCase();

      var pinCount = 0;
      var streakCount = 0;
      var verCount = 0;
      friends.forEach(function (item) {
        if (chatMeta.pinnedChats[item.profile.id]) pinCount++;
        if ((Number(item.profile.streak) || 0) > 0) streakCount++;
        if (item.profile.is_verified === true) verCount++;
      });

      if ($('chatCountBadge')) $('chatCountBadge').textContent = nfmt(friends.length);
      if ($('chatPinCnt')) $('chatPinCnt').textContent = nfmt(pinCount);
      if ($('chatStreakCnt')) $('chatStreakCnt').textContent = nfmt(streakCount);
      if ($('chatVerCnt')) $('chatVerCnt').textContent = nfmt(verCount);

      var filtered = friends.filter(function (item) {
        var p = item.profile;
        if (chatFilterMode === 'pinned' && !chatMeta.pinnedChats[p.id]) return false;
        if (chatFilterMode === 'streaks' && (Number(p.streak) || 0) <= 0) return false;
        if (chatFilterMode === 'verified' && p.is_verified !== true) return false;
        if (!q) return true;
        var nm = profileName(p).toLowerCase();
        var lm = lastMsgByFriend[p.id] ? formatPreviewText(lastMsgByFriend[p.id].content).toLowerCase() : '';
        return nm.indexOf(q) > -1 || lm.indexOf(q) > -1;
      });

      /* Sort: pinned first, then most recent message, then XP */
      filtered.sort(function (a, b) {
        var pa = chatMeta.pinnedChats[a.profile.id] ? 1 : 0;
        var pb = chatMeta.pinnedChats[b.profile.id] ? 1 : 0;
        if (pa !== pb) return pb - pa;
        var ma = lastMsgByFriend[a.profile.id];
        var mb = lastMsgByFriend[b.profile.id];
        var ta = ma ? new Date(ma.created_at).getTime() : 0;
        var tb = mb ? new Date(mb.created_at).getTime() : 0;
        if (ta !== tb) return tb - ta;
        return (Number(b.profile.xp) || 0) - (Number(a.profile.xp) || 0);
      });

      if (!filtered.length) {
        listEl.innerHTML = '<div class="wa-empty-state" style="padding:24px 12px">' +
          '<div class="wa-empty-ico"><i data-lucide="message-circle" class="ico"></i></div>' +
          '<strong style="font-size:13.5px">' + esc(friends.length ? L('No matching chats', 'ملقيناش محادثات مطابقة') : L('No friends to chat yet', 'لسه مفيش أصدقاء تبدأ معاهم محادثة')) + '</strong>' +
        '</div>';
        refreshIcons(listEl);
        return;
      }

      var uid = currentUser && currentUser.id;
      listEl.innerHTML = filtered.map(function (item) {
        var p = item.profile;
        var nm = profileName(p);
        var lm = lastMsgByFriend[p.id];
        var isMine = lm && lm.sender_id === uid;
        var prevTxt = lm ? formatPreviewText(lm.content) : L('Tap to start chatting', 'ابدأ المحادثة برسالة بسيطة');
        var timeTxt = lm ? fmtTime(lm.created_at) : '';
        var unread = Number(chatMeta.unread[p.id]) || 0;
        var isPinned = !!chatMeta.pinnedChats[p.id];
        var isActive = activeChatFriendId === p.id;
        var hasStreak = (Number(p.streak) || 0) > 0;

        return '<button type="button" class="wa-conv-item' + (isActive ? ' on' : '') + (unread > 0 ? ' has-unread' : '') + '" data-chat-id="' + esc(p.id) + '">' +
          '<div class="wa-av">' + avatarHTML(p, nm) +
            '<span class="wa-av-dot' + (hasStreak ? ' streak' : '') + '" title="' + esc(hasStreak ? L('Active Streak', 'سلسلة نشطة') : L('Study Friend', 'صديق مذاكرة')) + '"></span>' +
          '</div>' +
          '<div class="wa-conv-body">' +
            '<div class="wa-conv-top">' +
              '<span class="wa-conv-name"><span class="nm">' + esc(nm) + '</span>' + (p.is_verified === true ? verifiedBadgeHTML() : '') + '</span>' +
              '<span class="wa-conv-time num-tab">' + esc(timeTxt) + '</span>' +
            '</div>' +
            '<div class="wa-conv-bot">' +
              '<span class="wa-conv-prev">' +
                (isMine ? '<i data-lucide="check-check" class="ico"></i>' : '') +
                '<span class="txt">' + esc(prevTxt) + '</span>' +
              '</span>' +
              '<span class="wa-conv-meta">' +
                (isPinned ? '<span class="wa-pin-ico"><i data-lucide="pin" class="ico"></i></span>' : '') +
                (unread > 0 ? '<span class="wa-unread-pill num-tab">' + nfmt(unread) + '</span>' : '') +
              '</span>' +
            '</div>' +
          '</div>' +
        '</button>';
      }).join('');
      refreshIcons(listEl);
    }

    function renderPeerHeader(p) {
      var head = $('chatPeerHeader');
      if (!head) return;
      if (!p) {
        head.innerHTML = '<div class="wa-peer-tx"><div class="wa-peer-name">' + esc(L('Select a conversation', 'اختار محادثة')) + '</div></div>';
        return;
      }
      var nm = profileName(p);
      var streak = Number(p.streak) || 0;
      var xp = Number(p.xp) || 0;
      var isTyping = !!(p.id && typingByFriend[p.id]);
      var statusTxt = isTyping
        ? L('typing…', 'يكتب الآن…')
        : (streak > 0
          ? L('🔥 ' + nfmt(streak) + 'd streak · ' + nfmt(xp) + ' XP', '🔥 سلسلة ' + nfmt(streak) + ' يوم · ' + nfmt(xp) + ' XP')
          : (profileAcad(p) || L('Study Circle Member', 'عضو في دائرة المذاكرة')));

      head.innerHTML = '<div class="wa-av">' + avatarHTML(p, nm) + '<span class="wa-av-dot' + (streak > 0 ? ' streak' : '') + '"></span></div>' +
        '<div class="wa-peer-tx">' +
          '<div class="wa-peer-name"><span class="nm">' + esc(nm) + '</span>' + (p.is_verified === true ? verifiedBadgeHTML() : '') + '</div>' +
          '<div class="wa-peer-status"' + (isTyping ? ' style="color:var(--pr);font-weight:700"' : '') + '>' + esc(statusTxt) + '</div>' +
        '</div>';
      refreshIcons(head);
    }

    function renderBubbleContent(raw, friendProfile) {
      var parsed = parseMessageContent(raw);
      var out = '';

      if (parsed.reply) {
        out += '<div class="wa-quote-block"><strong>' + esc(parsed.reply.author) + '</strong><span>' + esc(parsed.reply.snippet) + '</span></div>';
      }

      if (parsed.card) {
        if (parsed.card.type === 'pomodoro') {
          out += '<div class="wa-study-card">' +
            '<div class="wa-study-card-head"><i data-lucide="timer" class="ico"></i><span>' + esc(L('Focus Session Invite', 'دعوة لجلسة تركيز')) + '</span></div>' +
            '<div class="wa-study-card-body">' + esc(L('Join a ' + parsed.card.mins + '-minute deep work Pomodoro sprint together.', 'انضم لجلسة تركيز بومودورو لمدة ' + parsed.card.mins + ' دقيقة معاً.')) + '</div>' +
            '<a class="wa-study-card-cta" href="dashboard.html#focus"><i data-lucide="play" class="ico"></i> ' + esc(L('Open Focus Timer', 'افتح مؤقت التركيز')) + '</a>' +
          '</div>';
          return out;
        }
        if (parsed.card.type === 'streak') {
          out += '<div class="wa-study-card">' +
            '<div class="wa-study-card-head"><i data-lucide="flame" class="ico"></i><span>' + esc(L('Study Milestone', 'إنجاز دراسي')) + '</span></div>' +
            '<div class="wa-study-card-body">' + esc(L('Level ' + parsed.card.level + ' · ' + parsed.card.streak + 'd Streak · ' + parsed.card.xp + ' XP', 'المستوى ' + parsed.card.level + ' · سلسلة ' + parsed.card.streak + ' يوم · ' + parsed.card.xp + ' XP')) + '</div>' +
          '</div>';
          return out;
        }
      }

      /* Render ```code``` blocks cleanly */
      var txt = parsed.text;
      var parts = txt.split(/(```[\s\S]*?```)/g);
      out += parts.map(function (part) {
        if (part.indexOf('```') === 0 && part.lastIndexOf('```') > 2) {
          var code = part.replace(/^```[^\n]*\n?/, '').replace(/```$/, '');
          return '<pre class="wa-code-block"><code>' + esc(code) + '</code></pre>';
        }
        return esc(part);
      }).join('');
      return out;
    }

    function renderPinnedBanner() {
      var bar = $('waPinnedBar');
      var txtEl = $('waPinnedText');
      if (!bar || !txtEl) return;
      var pin = activeChatFriendId ? chatMeta.pinnedMsgs[activeChatFriendId] : null;
      if (!pin) {
        bar.hidden = true;
        return;
      }
      bar.hidden = false;
      txtEl.textContent = pin.text;
    }

    function renderChatMessages() {
      var box = $('chatMessages');
      if (!box) return;
      if (!activeChatFriendId) {
        box.innerHTML = '<div class="wa-empty-state">' +
          '<div class="wa-empty-ico"><i data-lucide="message-square" class="ico"></i></div>' +
          '<strong style="font-size:15px">' + esc(L('KHATAT Study Messenger', 'محادثات خطّاط')) + '</strong>' +
          '<span style="font-size:13px;max-width:300px">' + esc(L('Select a friend from the left to share notes, Pomodoro invites, or code snippets.', 'اختار صديق من القائمة علشان تتبادلوا الرسائل والملاحظات ودعوات جلسات التركيز والأكواد.')) + '</span>' +
        '</div>';
        refreshIcons(box);
        return;
      }

      if (!chatTableReady) {
        box.innerHTML = '<div class="wa-empty-state">' +
          '<div class="wa-empty-ico"><i data-lucide="database" class="ico"></i></div>' +
          '<strong>' + esc(L('Chat table not found in Supabase', 'جدول المحادثات مش موجود في قاعدة البيانات')) + '</strong>' +
          '<span style="font-size:12.5px">' + esc(L('Create the friend_messages table to enable live messaging.', 'أنشئ جدول friend_messages علشان تفعّل المحادثات المباشرة.')) + '</span>' +
        '</div>';
        refreshIcons(box);
        return;
      }

      var msgs = messagesByFriend[activeChatFriendId] || [];
      if (!msgs.length) {
        var p = profilesMap[activeChatFriendId];
        box.innerHTML = '<div class="wa-empty-state">' +
          '<div class="wa-empty-ico"><i data-lucide="sparkles" class="ico"></i></div>' +
          '<strong>' + esc(L('Say hello to ' + profileName(p) + '!', 'ابدأ كلامك مع ' + profileName(p) + '!')) + '</strong>' +
          '<span style="font-size:12.5px">' + esc(L('Send a message or tap ⚡ below for quick study prompts.', 'ابعت رسالة، أو استخدم ⚡ علشان تبعت اقتراح سريع للمذاكرة.')) + '</span>' +
        '</div>';
        refreshIcons(box);
        return;
      }

      var uid = currentUser && currentUser.id;
      var peer = profilesMap[activeChatFriendId];
      var q = inChatSearchQuery.trim().toLowerCase();
      var hits = 0;
      var lastDay = '';

      var html = msgs.map(function (m) {
        var dayLbl = fmtDateLabel(m.created_at);
        var divider = '';
        if (dayLbl && dayLbl !== lastDay) {
          lastDay = dayLbl;
          divider = '<div class="wa-date-divider">' + esc(dayLbl) + '</div>';
        }

        var isOut = m.sender_id === uid;
        var plain = formatPreviewText(m.content).toLowerCase();
        var isHit = q && plain.indexOf(q) > -1;
        if (isHit) hits++;

        var msgReacts = chatMeta.reactions[m.id] || {};
        var reactKeys = Object.keys(msgReacts).filter(function (e) { return msgReacts[e] && msgReacts[e].length; });
        var reactsHTML = reactKeys.length
          ? '<div class="wa-reactions">' + reactKeys.map(function (em) {
              var arr = msgReacts[em];
              var mine = arr.indexOf(uid) > -1;
              return '<button type="button" class="wa-react-chip' + (mine ? ' mine' : '') + '" data-react-msg="' + esc(m.id) + '" data-react-emoji="' + esc(em) + '">' +
                '<span>' + esc(em) + '</span>' + (arr.length > 1 ? '<span class="num-tab">' + arr.length + '</span>' : '') +
              '</button>';
            }).join('') + '</div>'
          : '';

        var quickReactBtns = QUICK_REACTS.slice(0, 3).map(function (em) {
          return '<button type="button" class="wa-act-btn" data-react-msg="' + esc(m.id) + '" data-react-emoji="' + esc(em) + '" title="' + esc(em) + '">' + em + '</button>';
        }).join('');

        var actionsHTML = '<div class="wa-msg-actions">' +
          quickReactBtns +
          '<button type="button" class="wa-act-btn" data-msg-act="reply" data-msg-id="' + esc(m.id) + '" title="' + esc(L('Reply', 'رد')) + '"><i data-lucide="reply" class="ico"></i></button>' +
          '<button type="button" class="wa-act-btn" data-msg-act="copy" data-msg-id="' + esc(m.id) + '" title="' + esc(L('Copy', 'نسخ')) + '"><i data-lucide="copy" class="ico"></i></button>' +
          '<button type="button" class="wa-act-btn" data-msg-act="pin" data-msg-id="' + esc(m.id) + '" title="' + esc(L('Pin', 'تثبيت')) + '"><i data-lucide="pin" class="ico"></i></button>' +
          (isOut ? '<button type="button" class="wa-act-btn danger" data-msg-act="delete" data-msg-id="' + esc(m.id) + '" title="' + esc(L('Delete', 'حذف')) + '"><i data-lucide="trash-2" class="ico"></i></button>' : '') +
        '</div>';

        var ticks = isOut
          ? '<span class="wa-ticks" title="' + esc(String(m.id).indexOf('tmp_') === 0 ? L('Sending…', 'جارٍ الإرسال…') : L('Sent', 'تم الإرسال')) + '"><i data-lucide="' + (String(m.id).indexOf('tmp_') === 0 ? 'check' : 'check-check') + '" class="ico"></i></span>'
          : '';

        return divider +
          '<div class="wa-msg-row ' + (isOut ? 'out' : 'in') + (isHit ? ' search-hit' : '') + '" data-msg-row="' + esc(m.id) + '">' +
            '<div class="wa-bubble-wrap">' +
              '<div class="wa-bubble">' +
                renderBubbleContent(m.content, peer) +
                '<span class="wa-bubble-meta num-tab">' + esc(fmtTime(m.created_at)) + ticks + '</span>' +
              '</div>' +
              actionsHTML +
            '</div>' +
            reactsHTML +
          '</div>';
      }).join('');

      box.innerHTML = html;
      refreshIcons(box);

      if ($('waSearchCount')) {
        $('waSearchCount').textContent = q ? (hits + ' ' + L('matches', 'نتائج')) : '';
      }
      if (q) {
        var firstHit = box.querySelector('.wa-msg-row.search-hit');
        if (firstHit) firstHit.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
    }

    function setInfoDrawerOpen(open) {
      infoDrawerOpen = !!open;
      var shell = $('chatWorkspace');
      if (shell) shell.setAttribute('data-info-open', infoDrawerOpen ? 'true' : 'false');
      if ($('chatInfoToggle')) {
        $('chatInfoToggle').setAttribute('aria-expanded', infoDrawerOpen ? 'true' : 'false');
        $('chatInfoToggle').classList.toggle('on', infoDrawerOpen);
      }
    }

    function renderChatInfoPane() {
      var pane = $('chatInfoPane');
      if (!pane) return;
      var p = activeChatFriendId ? profilesMap[activeChatFriendId] : null;
      if (!p) {
        pane.innerHTML = '<div class="wa-empty-state" style="padding:20px">' +
          '<div class="wa-empty-ico"><i data-lucide="user" class="ico"></i></div>' +
          '<span style="font-size:12.5px">' + esc(L('Friend details appear here', 'تفاصيل الصديق هتظهر هنا')) + '</span>' +
        '</div>';
        refreshIcons(pane);
        return;
      }

      var nm = profileName(p);
      var rawId = p.public_id != null ? p.public_id : p.short_id;
      var sid = rawId != null ? parseInt(rawId, 10) : null;
      var xp = Number(p.xp) || 0;
      var lvl = Number(p.level) || (Math.floor(xp / 500) + 1);
      var streak = Number(p.streak) || 0;
      var isPinned = !!chatMeta.pinnedChats[p.id];
      var msgs = messagesByFriend[p.id] || [];
      var rel = relationFor(p.id);
      var since = rel && rel.created_at ? fmtDateLabel(rel.created_at) : '—';

      pane.innerHTML =
        '<div class="wa-info-top">' +
          '<span>' + esc(L('Contact Info', 'معلومات الصديق')) + '</span>' +
          '<button type="button" class="wa-icon-btn wa-info-close" id="waCloseInfoBtn" aria-label="' + esc(L('Close', 'إغلاق')) + '"><i data-lucide="x" class="ico"></i></button>' +
        '</div>' +
        '<div class="wa-info-hero">' +
          '<div class="wa-av">' + avatarHTML(p, nm) + '</div>' +
          '<div class="wa-info-name"><span>' + esc(nm) + '</span>' + (p.is_verified === true ? verifiedBadgeHTML() : '') + '</div>' +
          (sid && sid > 0 ? '<span class="id-pill num-tab" dir="ltr">ID #' + esc(sid) + '</span>' : '') +
          '<div class="wa-info-sub">' + esc(profileAcad(p) || L('طالب في خطّاط', 'طالب في خطّاط')) + '</div>' +
        '</div>' +
        '<div class="wa-info-card">' +
          '<h4>' + esc(L('Study Stats', 'إحصائيات المذاكرة')) + '</h4>' +
          '<div class="wa-info-grid">' +
            '<div class="wa-info-stat"><strong class="num-tab">' + nfmt(lvl) + '</strong><small>' + esc(L('Level', 'المستوى')) + '</small></div>' +
            '<div class="wa-info-stat"><strong class="num-tab">' + nfmt(xp) + '</strong><small>XP</small></div>' +
            '<div class="wa-info-stat"><strong class="num-tab">' + nfmt(streak) + ' ' + esc(L('d', 'ي')) + '</strong><small>' + esc(L('Streak', 'سلسلة')) + '</small></div>' +
          '</div>' +
        '</div>' +
        '<div class="wa-info-card">' +
          '<h4>' + esc(L('Quick Actions', 'إجراءات سريعة')) + '</h4>' +
          '<div class="wa-info-actions">' +
            '<button type="button" class="wa-info-btn" id="waPinChatBtn">' +
              '<i data-lucide="pin" class="ico"></i>' +
              '<span>' + esc(isPinned ? L('Unpin Chat', 'إلغاء تثبيت المحادثة') : L('Pin Chat to Top', 'تثبيت المحادثة بالأعلى')) + '</span>' +
            '</button>' +
            '<button type="button" class="wa-info-btn" id="waQuickFocusBtn">' +
              '<i data-lucide="timer" class="ico"></i>' +
              '<span>' + esc(L('Send Focus Invite', 'إرسال دعوة تركيز')) + '</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="wa-info-card">' +
          '<h4>' + esc(L('Chat Info', 'معلومات المحادثة')) + '</h4>' +
          '<div class="wa-info-row"><span>' + esc(L('Status', 'الحالة')) + '</span><strong>' + esc(L('Connected', 'متصل')) + '</strong></div>' +
          '<div class="wa-info-row"><span>' + esc(L('Messages', 'الرسائل')) + '</span><strong class="num-tab">' + nfmt(msgs.length) + '</strong></div>' +
          '<div class="wa-info-row"><span>' + esc(L('Friends since', 'أصدقاء منذ')) + '</span><strong>' + esc(since) + '</strong></div>' +
        '</div>';

      refreshIcons(pane);

      var closeInfoBtn = $('waCloseInfoBtn');
      if (closeInfoBtn) {
        closeInfoBtn.onclick = function (e) {
          e.stopPropagation();
          setInfoDrawerOpen(false);
        };
      }

      var pinBtn = $('waPinChatBtn');
      if (pinBtn) {
        pinBtn.onclick = function () {
          if (chatMeta.pinnedChats[p.id]) {
            delete chatMeta.pinnedChats[p.id];
            toast(L('Chat unpinned', 'تم إلغاء تثبيت المحادثة'));
          } else {
            chatMeta.pinnedChats[p.id] = true;
            toast(L('Chat pinned to top', 'تم تثبيت المحادثة'));
          }
          saveChatMeta();
          renderChatList();
          renderChatInfoPane();
        };
      }

      var focusBtn = $('waQuickFocusBtn');
      if (focusBtn) {
        focusBtn.onclick = function () {
          sendChatMessage('[[card|pomodoro|25]]');
        };
      }
    }

    function renderChatWorkspace() {
      var friends = acceptedFriendProfiles();
      if (!activeChatFriendId && friends.length) {
        activeChatFriendId = friends[0].profile.id;
        loadConversation(activeChatFriendId);
      }
      var peer = activeChatFriendId ? profilesMap[activeChatFriendId] : null;
      renderChatList();
      renderPeerHeader(peer);
      renderPinnedBanner();
      renderChatMessages();
      renderChatInfoPane();
      var composer = $('chatComposerWrap');
      if (composer) composer.style.display = activeChatFriendId ? '' : 'none';
    }

    function renderContent() {
      var box = $('friendsContent');
      var chat = $('chatWorkspace');
      var discForm = $('discoverForm');

      if (activeTab === 'chat') {
        if (box) box.hidden = true;
        if (discForm) discForm.hidden = true;
        if (chat) {
          chat.hidden = false;
          chat.setAttribute('data-info-open', infoDrawerOpen ? 'true' : 'false');
        }
        if ($('chatInfoToggle')) {
          $('chatInfoToggle').setAttribute('aria-expanded', infoDrawerOpen ? 'true' : 'false');
          $('chatInfoToggle').classList.toggle('on', infoDrawerOpen);
        }
        renderChatWorkspace();
        return;
      }

      if (chat) chat.hidden = true;
      if (box) box.hidden = false;
      if (discForm) discForm.hidden = activeTab !== 'discover';

      if (activeTab === 'friends') box.innerHTML = renderFriendsTab();
      else if (activeTab === 'requests') box.innerHTML = renderRequestsTab();
      else if (activeTab === 'discover') box.innerHTML = renderDiscoverTab();
      refreshIcons(box);
    }

    function renderAll() {
      renderKPIs();
      renderNotifications();
      renderContent();
    }

    function switchTab(tab) {
      activeTab = tab;
      root.classList.toggle('friends-chat-mode', tab === 'chat');
      document.querySelectorAll('#friendsTabs button').forEach(function (b) {
        var on = b.getAttribute('data-ftab') === tab;
        b.classList.toggle('on', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      if (tab === 'discover' && !discoverList.length) {
        searchProfiles(discoverQuery);
        return;
      }
      renderContent();
    }

    /* ==================== 10. REPLY & POPOVERS ==================== */
    function setReplyTarget(msgId) {
      if (!activeChatFriendId) return;
      var msgs = messagesByFriend[activeChatFriendId] || [];
      var m = msgs.find(function (x) { return String(x.id) === String(msgId); });
      if (!m) return;
      var uid = currentUser && currentUser.id;
      var author = m.sender_id === uid ? L('You', 'أنت') : profileName(profilesMap[activeChatFriendId]);
      var snippet = formatPreviewText(m.content);
      replyTarget = { id: m.id, author: author, snippet: snippet };
      $('waReplyAuthor').textContent = author;
      $('waReplySnippet').textContent = snippet;
      $('waReplyBar').hidden = false;
      if ($('chatInput')) $('chatInput').focus();
    }

    function clearReplyTarget() {
      replyTarget = null;
      if ($('waReplyBar')) $('waReplyBar').hidden = true;
    }

    function buildEmojiPicker() {
      var pop = $('waEmojiPop');
      if (!pop) return;
      pop.innerHTML = EMOJI_LIST.map(function (em) {
        return '<button type="button" class="wa-emoji-btn" data-emoji="' + esc(em) + '">' + em + '</button>';
      }).join('');
    }

    function closePopovers() {
      if ($('waEmojiPop')) $('waEmojiPop').hidden = true;
      if ($('waAttachPop')) $('waAttachPop').hidden = true;
    }

    /* ==================== 11. SHELL & SIDEBAR CONTROLS (IMMEDIATE BINDING) ==================== */
    function setMobileSideOpen(open) {
      var side = $('side');
      var backdrop = $('sideBackdrop');
      var burger = $('burger');
      root.classList.toggle('side-open', !!open);
      document.body.classList.toggle('side-open', !!open);
      if (side) side.classList.toggle('open', !!open);
      if (backdrop) backdrop.classList.toggle('open', !!open);
      if (burger) burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    function bindShellEvents() {
      var burger = $('burger');
      var side = $('side');
      var backdrop = $('sideBackdrop');

      if (burger) {
        burger.onclick = function (e) {
          e.stopPropagation();
          var isOpen = root.classList.contains('side-open') || document.body.classList.contains('side-open') || (side && side.classList.contains('open'));
          setMobileSideOpen(!isOpen);
        };
      }

      if (backdrop) {
        backdrop.onclick = function () {
          setMobileSideOpen(false);
        };
      }

      if (side) {
        side.addEventListener('click', function (e) {
          var link = e.target.closest('a.n');
          if (link && window.innerWidth <= 1024) {
            setMobileSideOpen(false);
          }
        });
      }

      var sideCollapse = $('sideCollapseBtn');
      if (sideCollapse) {
        sideCollapse.onclick = function () {
          var next = !root.classList.contains('side-collapsed');
          root.classList.toggle('side-collapsed', next);
          try {
            localStorage.setItem('brand_sidebar_collapsed', next ? '1' : '0');
            localStorage.setItem('brand_side_collapsed', next ? '1' : '0');
          } catch (e) {}
        };
      }

      var logoutBtn = $('logoutBtn');
      if (logoutBtn) {
        logoutBtn.onclick = async function () {
          if (sb && sb.auth) await sb.auth.signOut();
          location.replace(loginPage);
        };
      }

      window.addEventListener('resize', function () {
        if (window.innerWidth > 1024) {
          setMobileSideOpen(false);
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          setMobileSideOpen(false);
        }
      });
    }

    /* ==================== 12. EVENT BINDINGS ==================== */
    function bindEvents() {
      /* Notifications Popover */
      var notifBtn = $('notifBtn');
      var notifPop = $('notifPop');
      if (notifBtn && notifPop) {
        notifBtn.onclick = function (e) {
          e.stopPropagation();
          notifPop.classList.toggle('open');
        };
        if ($('closeNotif')) {
          $('closeNotif').onclick = function () { notifPop.classList.remove('open'); };
        }
        notifPop.onclick = function (e) {
          var btn = e.target.closest('[data-act="accept"]');
          if (btn) acceptRequest(btn.getAttribute('data-fid'));
        };
      }

      /* Top Search with Debounce, ID lookup & '/' Shortcut */
      var topSearch = $('friendSearchTop');
      var qClear = $('qClear');
      var searchIco = $('searchIco');

      function runTopDiscoverSearch() {
        if (!topSearch) return;
        topFilter = topSearch.value.trim();
        if (qClear) qClear.hidden = !topFilter;
        discoverQuery = topFilter;
        if ($('discoverInput')) $('discoverInput').value = topFilter;
        if (activeTab !== 'discover') {
          activeTab = 'discover';
          root.classList.remove('friends-chat-mode');
          document.querySelectorAll('#friendsTabs button').forEach(function (b) {
            var on = b.getAttribute('data-ftab') === 'discover';
            b.classList.toggle('on', on);
            b.setAttribute('aria-selected', on ? 'true' : 'false');
          });
        }
        searchProfiles(discoverQuery);
      }

      if (topSearch) {
        topSearch.addEventListener('input', function () {
          topFilter = topSearch.value.trim();
          if (qClear) qClear.hidden = !topFilter;
          clearTimeout(searchTimer);
          searchTimer = setTimeout(function () {
            if (activeTab === 'discover') {
              discoverQuery = topFilter;
              if ($('discoverInput')) $('discoverInput').value = topFilter;
              searchProfiles(discoverQuery);
            } else if (extractNumericId(topFilter) !== null) {
              runTopDiscoverSearch();
            } else {
              renderContent();
            }
          }, 220);
        });
        topSearch.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') {
            e.preventDefault();
            clearTimeout(searchTimer);
            runTopDiscoverSearch();
          }
        });
      }
      if (searchIco && topSearch) {
        searchIco.onclick = function () {
          if (!topSearch.value.trim()) {
            topSearch.focus();
          } else {
            clearTimeout(searchTimer);
            runTopDiscoverSearch();
          }
        };
      }
      if (qClear && topSearch) {
        qClear.onclick = function () {
          topSearch.value = '';
          topFilter = '';
          qClear.hidden = true;
          if (activeTab === 'discover') {
            discoverQuery = '';
            if ($('discoverInput')) $('discoverInput').value = '';
            searchProfiles('');
          } else {
            renderContent();
          }
          topSearch.focus();
        };
      }

      document.addEventListener('keydown', function (e) {
        if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
          e.preventDefault();
          if (activeTab === 'chat' && $('chatFilterInput')) $('chatFilterInput').focus();
          else if (topSearch) topSearch.focus();
        } else if (e.key === 'Escape') {
          closePopovers();
          if (notifPop) notifPop.classList.remove('open');
          if (infoDrawerOpen && window.innerWidth <= 1180) setInfoDrawerOpen(false);
        }
      });

      /* Tabs */
      var tabs = $('friendsTabs');
      if (tabs) {
        tabs.onclick = function (e) {
          var btn = e.target.closest('[data-ftab]');
          if (btn) switchTab(btn.getAttribute('data-ftab'));
        };
      }

      var goDiscover = $('goDiscoverBtn');
      if (goDiscover) {
        goDiscover.onclick = function () {
          switchTab('discover');
          if ($('discoverInput')) $('discoverInput').focus();
        };
      }

      /* Discover Form */
      var discForm = $('discoverForm');
      var discInp = $('discoverInput');
      if (discForm) {
        discForm.onsubmit = function (e) {
          e.preventDefault();
          discoverQuery = (discInp && discInp.value.trim()) || '';
          topFilter = discoverQuery;
          if (topSearch) topSearch.value = discoverQuery;
          if (qClear) qClear.hidden = !discoverQuery;
          searchProfiles(discoverQuery);
        };
      }
      if (discInp) {
        discInp.addEventListener('input', function () {
          clearTimeout(searchTimer);
          searchTimer = setTimeout(function () {
            discoverQuery = discInp.value.trim();
            topFilter = discoverQuery;
            if (topSearch) topSearch.value = discoverQuery;
            if (qClear) qClear.hidden = !discoverQuery;
            searchProfiles(discoverQuery);
          }, 240);
        });
      }

      /* Friends / Requests / Discover Card Actions */
      var content = $('friendsContent');
      if (content) {
        content.onclick = function (e) {
          var btn = e.target.closest('[data-act]');
          if (!btn) return;
          var act = btn.getAttribute('data-act');
          var fid = btn.getAttribute('data-fid');
          var uid = btn.getAttribute('data-uid');
          if (act === 'add' && uid) sendFriendRequest(uid);
          else if (act === 'accept' && fid) acceptRequest(fid);
          else if (act === 'decline' && fid) removeFriendship(fid, L('Request declined', 'تم رفض طلب الصداقة'));
          else if (act === 'cancel' && fid) removeFriendship(fid, L('Request cancelled', 'تم إلغاء طلب الصداقة'));
          else if (act === 'remove' && fid) removeFriendship(fid, L('Friend removed', 'تم حذف الصديق من قائمتك'));
          else if (act === 'chat' && uid) openChatWith(uid);
        };
      }

      /* WhatsApp Chat Workspace Events */
      if ($('waExitChatBtn')) {
        $('waExitChatBtn').onclick = function () { switchTab('friends'); };
      }

      if ($('chatNewBtn')) {
        $('chatNewBtn').onclick = function () {
          if (acceptedFriendProfiles().length && $('chatFilterInput')) {
            $('chatFilterInput').focus();
          } else {
            switchTab('discover');
          }
        };
      }

      if ($('chatFilterInput')) {
        $('chatFilterInput').addEventListener('input', function (e) {
          chatFilterQuery = e.target.value || '';
          renderChatList();
        });
      }

      document.querySelectorAll('.wa-pill[data-ctab]').forEach(function (pill) {
        pill.onclick = function () {
          chatFilterMode = pill.getAttribute('data-ctab') || 'all';
          document.querySelectorAll('.wa-pill[data-ctab]').forEach(function (p) {
            var on = p === pill;
            p.classList.toggle('on', on);
            p.setAttribute('aria-selected', on ? 'true' : 'false');
          });
          renderChatList();
        };
      });

      if ($('chatConvList')) {
        $('chatConvList').onclick = function (e) {
          var item = e.target.closest('[data-chat-id]');
          if (!item) return;
          activeChatFriendId = item.getAttribute('data-chat-id');
          enterMobileThread();
          loadConversation(activeChatFriendId);
        };
      }

      if ($('chatBackBtn')) {
        $('chatBackBtn').onclick = function () {
          leaveMobileThread();
        };
      }


      if ($('chatInfoToggle')) {
        $('chatInfoToggle').onclick = function (e) {
          e.stopPropagation();
          setInfoDrawerOpen(!infoDrawerOpen);
        };
      }

      /* Tap the contact header (like WhatsApp) to open / close the details drawer */
      if ($('chatPeerHeader')) {
        $('chatPeerHeader').addEventListener('click', function () {
          if (!activeChatFriendId) return;
          setInfoDrawerOpen(!infoDrawerOpen);
        });
      }

      /* Keep drawer state sane when the window crosses the 1180px breakpoint */
      var wasWideChat = window.innerWidth > 1180;
      window.addEventListener('resize', function () {
        var wide = window.innerWidth > 1180;
        if (wide !== wasWideChat) {
          wasWideChat = wide;
          setInfoDrawerOpen(wide);
        }
        if (!isPhoneLayout()) {
          var sh = $('chatWorkspace');
          if (sh) sh.classList.remove('mobile-thread');
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && window.innerWidth <= 1180 && infoDrawerOpen && activeTab === 'chat') {
          setInfoDrawerOpen(false);
        }
      });

      /* Keyboard opening on phones: keep the latest message in view */
      if ($('chatInput')) {
        $('chatInput').addEventListener('focus', function () {
          setTimeout(scrollChatToBottom, 300);
        });
      }

      if ($('chatInfoPane')) {
        $('chatInfoPane').addEventListener('click', function (e) {
          e.stopPropagation();
        });
      }

      /* In-Thread Search */
      if ($('waThreadSearchBtn')) {
        $('waThreadSearchBtn').onclick = function () {
          var bar = $('waInChatSearch');
          if (!bar) return;
          bar.hidden = !bar.hidden;
          $('waThreadSearchBtn').classList.toggle('on', !bar.hidden);
          if (!bar.hidden && $('waInChatSearchInput')) {
            $('waInChatSearchInput').focus();
          } else {
            inChatSearchQuery = '';
            if ($('waInChatSearchInput')) $('waInChatSearchInput').value = '';
            renderChatMessages();
          }
        };
      }

      if ($('waInChatSearchInput')) {
        $('waInChatSearchInput').addEventListener('input', function (e) {
          inChatSearchQuery = e.target.value || '';
          renderChatMessages();
        });
      }

      if ($('waInChatSearchClose')) {
        $('waInChatSearchClose').onclick = function () {
          if ($('waInChatSearch')) $('waInChatSearch').hidden = true;
          if ($('waThreadSearchBtn')) $('waThreadSearchBtn').classList.remove('on');
          inChatSearchQuery = '';
          if ($('waInChatSearchInput')) $('waInChatSearchInput').value = '';
          renderChatMessages();
        };
      }

      /* Pinned Banner */
      if ($('waPinnedBar')) {
        $('waPinnedBar').onclick = function (e) {
          if (e.target.closest('#waUnpinBtn')) return;
          var pin = activeChatFriendId && chatMeta.pinnedMsgs[activeChatFriendId];
          if (!pin) return;
          var row = document.querySelector('[data-msg-row="' + pin.id + '"]');
          if (row) row.scrollIntoView({ block: 'center', behavior: 'smooth' });
        };
      }

      if ($('waUnpinBtn')) {
        $('waUnpinBtn').onclick = function () {
          if (activeChatFriendId && chatMeta.pinnedMsgs[activeChatFriendId]) {
            delete chatMeta.pinnedMsgs[activeChatFriendId];
            saveChatMeta();
            renderPinnedBanner();
          }
        };
      }

      /* Scroll to Bottom Button */
      var msgBox = $('chatMessages');
      if (msgBox) {
        msgBox.addEventListener('scroll', function () {
          var btn = $('waScrollBottomBtn');
          if (!btn) return;
          var dist = msgBox.scrollHeight - msgBox.scrollTop - msgBox.clientHeight;
          btn.hidden = dist < 140;
        });

        msgBox.onclick = function (e) {
          /* Touch screens have no hover: tap a bubble to open its action toolbar */
          if (window.matchMedia && window.matchMedia('(hover: none)').matches && !e.target.closest('.wa-msg-actions')) {
            var tapBubble = e.target.closest('.wa-bubble');
            var tapRow = tapBubble && tapBubble.closest('.wa-msg-row');
            var wasOpen = !!(tapRow && tapRow.classList.contains('actions-open'));
            msgBox.querySelectorAll('.wa-msg-row.actions-open').forEach(function (r) { r.classList.remove('actions-open'); });
            if (tapRow && !wasOpen && !e.target.closest('a,button,[data-react-msg]')) tapRow.classList.add('actions-open');
          }

          var rBtn = e.target.closest('[data-react-msg]');
          if (rBtn) {
            var mid = rBtn.getAttribute('data-react-msg');
            var em = rBtn.getAttribute('data-react-emoji');
            var uid = currentUser && currentUser.id;
            if (!mid || !em || !uid) return;
            if (!chatMeta.reactions[mid]) chatMeta.reactions[mid] = {};
            var arr = chatMeta.reactions[mid][em] || [];
            var ix = arr.indexOf(uid);
            if (ix > -1) arr.splice(ix, 1);
            else arr.push(uid);
            chatMeta.reactions[mid][em] = arr;
            saveChatMeta();
            renderChatMessages();
            return;
          }

          var actBtn = e.target.closest('[data-msg-act]');
          if (!actBtn) return;
          var act = actBtn.getAttribute('data-msg-act');
          var msgId = actBtn.getAttribute('data-msg-id');
          var msgs = messagesByFriend[activeChatFriendId] || [];
          var msg = msgs.find(function (m) { return String(m.id) === String(msgId); });
          if (!msg) return;
          msgBox.querySelectorAll('.wa-msg-row.actions-open').forEach(function (r) { r.classList.remove('actions-open'); });

          if (act === 'reply') {
            setReplyTarget(msgId);
          } else if (act === 'copy') {
            if (navigator.clipboard) navigator.clipboard.writeText(parseMessageContent(msg.content).text);
            toast(L('Message copied', 'اتنسخت الرسالة'));
          } else if (act === 'pin') {
            chatMeta.pinnedMsgs[activeChatFriendId] = { id: msg.id, text: formatPreviewText(msg.content) };
            saveChatMeta();
            renderPinnedBanner();
            toast(L('Message pinned', 'تم تثبيت الرسالة'));
          } else if (act === 'delete') {
            deleteChatMessage(msg.id);
          }
        };
      }

      if ($('waScrollBottomBtn')) {
        $('waScrollBottomBtn').onclick = scrollChatToBottom;
      }

      if ($('waCancelReply')) {
        $('waCancelReply').onclick = clearReplyTarget;
      }

      /* Composer Popovers & Quick Prompts */
      buildEmojiPicker();

      if ($('waEmojiBtn')) {
        $('waEmojiBtn').onclick = function (e) {
          e.stopPropagation();
          if ($('waAttachPop')) $('waAttachPop').hidden = true;
          if ($('waEmojiPop')) $('waEmojiPop').hidden = !$('waEmojiPop').hidden;
        };
      }

      if ($('waEmojiPop')) {
        $('waEmojiPop').onclick = function (e) {
          e.stopPropagation();
          var btn = e.target.closest('[data-emoji]');
          var inp = $('chatInput');
          if (!btn || !inp) return;
          var em = btn.getAttribute('data-emoji');
          var start = inp.selectionStart || inp.value.length;
          inp.value = inp.value.slice(0, start) + em + inp.value.slice(inp.selectionEnd || start);
          inp.focus();
          inp.dispatchEvent(new Event('input'));
        };
      }

      if ($('waAttachBtn')) {
        $('waAttachBtn').onclick = function (e) {
          e.stopPropagation();
          if ($('waEmojiPop')) $('waEmojiPop').hidden = true;
          if ($('waAttachPop')) $('waAttachPop').hidden = !$('waAttachPop').hidden;
        };
      }

      if ($('waAttachPop')) {
        $('waAttachPop').onclick = function (e) {
          e.stopPropagation();
          var btn = e.target.closest('[data-share-type]');
          if (!btn) return;
          var type = btn.getAttribute('data-share-type');
          closePopovers();
          if (type === 'pomodoro') {
            sendChatMessage('[[card|pomodoro|25]]');
          } else if (type === 'streak') {
            var prof = currentProfile || {};
            var xp = Number(prof.xp) || 0;
            var lvl = Number(prof.level) || (Math.floor(xp / 500) + 1);
            var streak = Number(prof.streak) || 0;
            sendChatMessage('[[card|streak|' + lvl + '|' + xp + '|' + streak + ']]');
          } else if (type === 'code') {
            var inp = $('chatInput');
            if (inp) {
              inp.value = '```js\n// Paste code here\n```';
              inp.focus();
              inp.dispatchEvent(new Event('input'));
            }
          }
        };
      }

      if ($('chatToggleChips')) {
        $('chatToggleChips').onclick = function () {
          var chips = $('chatQuickChips');
          if (!chips) return;
          chips.hidden = !chips.hidden;
          $('chatToggleChips').classList.toggle('on', !chips.hidden);
        };
      }

      if ($('chatQuickChips')) {
        $('chatQuickChips').onclick = function (e) {
          var btn = e.target.closest('[data-quick-msg]');
          if (!btn) return;
          sendChatMessage(btn.textContent);
          $('chatQuickChips').hidden = true;
          if ($('chatToggleChips')) $('chatToggleChips').classList.remove('on');
        };
      }

      /* Composer Submit + Auto-resize */
      var chatForm = $('chatForm');
      var chatInput = $('chatInput');
      if (chatInput) {
        chatInput.addEventListener('input', function () {
          chatInput.style.height = 'auto';
          chatInput.style.height = Math.min(chatInput.scrollHeight, 120) + 'px';
          if (liveChatChannel && currentUser && activeChatFriendId) {
            var now = Date.now();
            if (now - lastTypingSentAt > 1200) {
              lastTypingSentAt = now;
              try {
                liveChatChannel.send({ type: 'broadcast', event: 'typing', payload: { from: currentUser.id, to: activeChatFriendId, typing: true } });
              } catch (e) {}
            }
            clearTimeout(typingClearTimer);
            var targetFid = activeChatFriendId;
            typingClearTimer = setTimeout(function () {
              if (liveChatChannel && currentUser) {
                try {
                  liveChatChannel.send({ type: 'broadcast', event: 'typing', payload: { from: currentUser.id, to: targetFid, typing: false } });
                } catch (e) {}
              }
            }, 2200);
          }
        });
        chatInput.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (chatForm) chatForm.requestSubmit();
          }
        });
      }

      if (chatForm) {
        chatForm.onsubmit = function (e) {
          e.preventDefault();
          if (!chatInput) return;
          var val = chatInput.value;
          if (!val.trim()) return;
          chatInput.value = '';
          chatInput.style.height = 'auto';
          closePopovers();
          sendChatMessage(val);
        };
      }

      document.addEventListener('click', function () {
        closePopovers();
        if (notifPop) notifPop.classList.remove('open');
        if (infoDrawerOpen && window.innerWidth <= 1180) setInfoDrawerOpen(false);
      });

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

    /* ==================== 13. BOOT ==================== */
    document.addEventListener('DOMContentLoaded', async function () {
      applyThemeFromStorage();
      applyI18n();
      refreshIcons();
      bindShellEvents();
      guardSupportFab();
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
        try {
          var urlChatId = new URLSearchParams(location.search).get('chat');
          if (urlChatId && profilesMap[urlChatId]) openChatWith(urlChatId);
        } catch (e) {}
      });

      bindEvents();
      renderOwnHeader();

      await Promise.all([
        syncRemoteUserSettings(currentUser.id),
        loadFriendships(),
        loadRecentMessagesSummary()
      ]);

      renderAll();

      function handleIncomingMessage(m) {
        if (!m || !currentUser) return;
        var uid = currentUser.id;
        if (m.sender_id !== uid && m.receiver_id !== uid) return;
        var fid = m.sender_id === uid ? m.receiver_id : m.sender_id;
        lastMsgByFriend[fid] = m;
        if (!messagesByFriend[fid]) messagesByFriend[fid] = [];

        var exists = messagesByFriend[fid].some(function (x) { return String(x.id) === String(m.id); });
        if (!exists) {
          messagesByFriend[fid].push(m);
        } else {
          return;
        }

        if (m.sender_id !== uid && typingByFriend[fid]) {
          clearTimeout(typingByFriend[fid]);
          delete typingByFriend[fid];
          if (activeTab === 'chat' && activeChatFriendId === fid && profilesMap[fid]) {
            renderPeerHeader(profilesMap[fid]);
          }
        }

        if (m.sender_id !== uid && (activeTab !== 'chat' || activeChatFriendId !== fid)) {
          chatMeta.unread[fid] = (Number(chatMeta.unread[fid]) || 0) + 1;
          saveChatMeta();
          updateTabCounts();
        }
        if (activeTab === 'chat') {
          renderChatList();
          if (activeChatFriendId === fid) {
            var msgBox = $('chatMessages');
            var nearBottom = !msgBox || (msgBox.scrollHeight - msgBox.scrollTop - msgBox.clientHeight < 160);
            renderChatMessages();
            if (nearBottom || m.sender_id === uid) scrollChatToBottom();
          }
        }
      }

      function handleDeletedMessage(oldId) {
        if (!oldId) return;
        var changed = false;
        Object.keys(messagesByFriend).forEach(function (fid) {
          var before = (messagesByFriend[fid] || []).length;
          messagesByFriend[fid] = (messagesByFriend[fid] || []).filter(function (m) { return String(m.id) !== String(oldId); });
          if (messagesByFriend[fid].length !== before) changed = true;
        });
        if (changed && activeTab === 'chat') {
          renderChatList();
          renderChatMessages();
        }
      }

      async function silentChatSync() {
        if (!sb || !currentUser || chatSyncBusy || document.visibilityState !== 'visible') return;
        chatSyncBusy = true;
        try {
          var uid = currentUser.id;
          if (activeTab === 'chat' && activeChatFriendId) {
            var fid = activeChatFriendId;
            var res = await sb
              .from('friend_messages')
              .select('id,sender_id,receiver_id,content,created_at')
              .or('and(sender_id.eq.' + uid + ',receiver_id.eq.' + fid + '),and(sender_id.eq.' + fid + ',receiver_id.eq.' + uid + ')')
              .order('created_at', { ascending: true })
              .limit(250);
            if (!res.error && res.data) {
              var prevList = (messagesByFriend[fid] || []).filter(function (m) { return String(m.id).indexOf('tmp_') !== 0; });
              var prevIds = prevList.map(function (m) { return String(m.id); }).join(',');
              var nextIds = res.data.map(function (m) { return String(m.id); }).join(',');
              if (prevIds !== nextIds) {
                var hadNew = res.data.length > prevList.length;
                var msgBox = $('chatMessages');
                var nearBottom = !msgBox || (msgBox.scrollHeight - msgBox.scrollTop - msgBox.clientHeight < 160);
                messagesByFriend[fid] = res.data;
                if (res.data.length) lastMsgByFriend[fid] = res.data[res.data.length - 1];
                renderChatList();
                renderChatMessages();
                if (hadNew && nearBottom) scrollChatToBottom();
              }
            }
          } else {
            var sumRes = await sb
              .from('friend_messages')
              .select('id,sender_id,receiver_id,content,created_at')
              .or('sender_id.eq.' + uid + ',receiver_id.eq.' + uid)
              .order('created_at', { ascending: false })
              .limit(30);
            if (!sumRes.error && sumRes.data) {
              sumRes.data.slice().reverse().forEach(function (m) {
                var fid = m.sender_id === uid ? m.receiver_id : m.sender_id;
                var prevLast = lastMsgByFriend[fid];
                if (!prevLast || String(prevLast.id) !== String(m.id)) {
                  handleIncomingMessage(m);
                }
              });
            }
          }
        } catch (e) {} finally {
          chatSyncBusy = false;
        }
      }

      if (sb && currentUser) {
        liveChatChannel = sb.channel('friends-realtime', { config: { broadcast: { self: false } } })
          .on('postgres_changes', { event: '*', schema: 'public', table: 'friendships' }, function () {
            loadFriendships().then(renderAll);
          })
          .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'friend_messages' }, function (payload) {
            handleIncomingMessage(payload && payload.new);
          })
          .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'friend_messages' }, function (payload) {
            handleDeletedMessage(payload && payload.old && payload.old.id);
          })
          .on('broadcast', { event: 'new_msg' }, function (payload) {
            handleIncomingMessage(payload && payload.payload && payload.payload.msg);
          })
          .on('broadcast', { event: 'del_msg' }, function (payload) {
            var p = payload && payload.payload;
            if (!p || !currentUser) return;
            if (p.sender_id === currentUser.id || p.receiver_id === currentUser.id) {
              handleDeletedMessage(p.id);
            }
          })
          .on('broadcast', { event: 'typing' }, function (payload) {
            var p = payload && payload.payload;
            if (!p || !currentUser || p.to !== currentUser.id || !p.from) return;
            if (typingByFriend[p.from]) {
              clearTimeout(typingByFriend[p.from]);
              delete typingByFriend[p.from];
            }
            if (p.typing) {
              typingByFriend[p.from] = setTimeout(function () {
                delete typingByFriend[p.from];
                if (activeTab === 'chat' && activeChatFriendId === p.from && profilesMap[p.from]) {
                  renderPeerHeader(profilesMap[p.from]);
                }
              }, 2600);
            }
            if (activeTab === 'chat' && activeChatFriendId === p.from && profilesMap[p.from]) {
              renderPeerHeader(profilesMap[p.from]);
            }
          })
          .subscribe();

        clearInterval(chatSyncTimer);
        chatSyncTimer = setInterval(silentChatSync, 2500);
        document.addEventListener('visibilitychange', function () {
          if (document.visibilityState === 'visible') silentChatSync();
        });
      }
    });
  })();
