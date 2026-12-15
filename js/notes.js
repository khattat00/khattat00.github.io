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
      pageTitle: 'Notes & Studio | {{BRAND}}',
      'nav.main': 'Main Menu', 'nav.dashboard': 'Dashboard', 'nav.notes': 'Notes',
      'nav.code': 'Coding Space', 'nav.profile': 'Profile', 'nav.community': 'Community',
      'nav.friends': 'Friends', 'nav.leaderboards': 'Leaderboards', 'nav.shop': 'Shop',
      'nav.collapse': 'Collapse', 'nav.expand': 'Expand', 'nav.settings': 'Settings', 'nav.logout': 'Sign out',
      'sync.ready': 'Synced', 'sync.saving': 'Saving…',
      'notes.title': 'My Journal', 'notes.new': 'New Entry',
      'notes.searchPh': 'Search your journal…',
      'notes.titlePh': "Give today's entry a title…",
      'notes.bodyPh': 'Write freely about your day, thoughts, wins, or anything on your mind…',
      'mode.write': 'Write', 'mode.draw': 'Draw',
      'tb.font': 'Font', 'font.default': 'Calm Serif', 'font.handwriting': 'Handwriting (AR/EN)',
      'font.classic': 'Classic Editorial', 'font.modern': 'Modern Clean',
      'sz.sm': 'S', 'sz.md': 'M', 'sz.lg': 'L', 'tb.paper': 'Paper Style', 'tb.save': 'Save',
      'br.size': 'Size', 'br.opacity': 'Alpha', 'cw.title': 'Color Wheel', 'cw.light': 'Light',
      'lock.title': 'This entry is locked',
      'lock.sub': 'Enter your password to read or edit this note.',
      'lock.ph': 'Enter password', 'lock.btn': 'Unlock',
      'lock.setTitle': 'Lock Entry with Password', 'lock.newPass': 'Password',
      'lock.confirmPass': 'Confirm Password', 'lock.save': 'Lock Entry', 'act.cancel': 'Cancel'
    },
    ar: {
      pageTitle: 'الملاحظات والرسم | {{BRAND}}',
      'nav.main': 'القائمة', 'nav.dashboard': 'الرئيسية', 'nav.notes': 'الملاحظات',
      'nav.code': 'مساحة البرمجة', 'nav.profile': 'ملفي الشخصي', 'nav.community': 'المجتمع',
      'nav.friends': 'الأصدقاء', 'nav.leaderboards': 'لوحة المتصدرين', 'nav.shop': 'المتجر',
      'nav.collapse': 'تصغير القائمة', 'nav.expand': 'توسيع القائمة', 'nav.settings': 'الإعدادات', 'nav.logout': 'تسجيل الخروج',
      'sync.ready': 'متزامن', 'sync.saving': 'جارٍ الحفظ…',
      'notes.title': 'ملاحظاتي ويومياتي', 'notes.new': 'ملاحظة جديدة',
      'notes.searchPh': 'دور في ملاحظاتك…',
      'notes.titlePh': 'اكتب عنوان للملاحظة…',
      'notes.bodyPh': 'اكتب أفكارك أو ارسم بحرية…',
      'mode.write': 'كتابة', 'mode.draw': 'رسم',
      'tb.font': 'الخط', 'font.default': 'هادئ', 'font.handwriting': 'خط اليد (عربي/إنجليزي)',
      'font.classic': 'كلاسيكي', 'font.modern': 'عصري',
      'sz.sm': 'صغير', 'sz.md': 'متوسط', 'sz.lg': 'كبير', 'tb.paper': 'شكل الورقة', 'tb.save': 'حفظ',
      'br.size': 'السمك', 'br.opacity': 'الشفافية', 'cw.title': 'عجلة الألوان', 'cw.light': 'الإضاءة',
      'lock.title': 'الملاحظة دي مقفولة',
      'lock.sub': 'اكتب كلمة المرور علشان تفتح الملاحظة.',
      'lock.ph': 'اكتب كلمة المرور', 'lock.btn': 'فتح القفل',
      'lock.setTitle': 'قفل الملاحظة بكلمة سر', 'lock.newPass': 'كلمة المرور',
      'lock.confirmPass': 'تأكيد كلمة المرور', 'lock.save': 'تفعيل القفل', 'act.cancel': 'إلغاء'
    }
  };

  /* 13 Apple/Samsung-Style Pen & Brush Definitions */
  var BRUSHES = [
    { id: 'ballpoint', en: 'Ballpoint', ar: 'حبر جاف', body: '#F1F5F9', tip: 'needle' },
    { id: 'fountain', en: 'Fountain', ar: 'حبر سائل', body: '#1E293B', tip: 'fountain' },
    { id: 'fineliner', en: 'Fineliner', ar: 'هندسي', body: '#E2E8F0', tip: 'fine' },
    { id: 'pencil', en: 'Pencil', ar: 'رصاص', body: '#FDE68A', tip: 'pencil' },
    { id: 'crayon', en: 'Crayon', ar: 'شمع', body: '#E0E7FF', tip: 'crayon' },
    { id: 'watercolor', en: 'Water', ar: 'مائية', body: '#DBEAFE', tip: 'brush' },
    { id: 'acrylic', en: 'Acrylic', ar: 'زيتي', body: '#FCE7F3', tip: 'flat' },
    { id: 'calligraphy', en: 'Qalam', ar: 'خط عربي', body: '#FEF3C7', tip: 'qalam' },
    { id: 'marker', en: 'Marker', ar: 'ماركر', body: '#E2E8F0', tip: 'chisel' },
    { id: 'highlighter', en: 'Highlight', ar: 'تحديد', body: '#FEF08A', tip: 'chisel' },
    { id: 'neon', en: 'Neon', ar: 'نيون', body: '#0F172A', tip: 'glow' },
    { id: 'airbrush', en: 'Spray', ar: 'بخاخ', body: '#CBD5E1', tip: 'spray' },
    { id: 'eraser', en: 'Eraser', ar: 'ممحاة', body: '#FDA4AF', tip: 'eraser' }
  ];

  function penSVG(b) {
    var tipShape = '';
    if (b.tip === 'fountain') {
      tipShape = '<path d="M15 2 L19 14 L15 16 L11 14 Z" fill="var(--ink)"/><circle cx="15" cy="10" r="1.2" fill="#fff"/>';
    } else if (b.tip === 'pencil') {
      tipShape = '<polygon points="15,2 20,14 10,14" fill="#FDBA74"/><polygon points="15,2 17.5,8 12.5,8" fill="var(--ink)"/>';
    } else if (b.tip === 'qalam') {
      tipShape = '<polygon points="12,3 19,6 18,14 11,14" fill="var(--ink)"/>';
    } else if (b.tip === 'chisel') {
      tipShape = '<polygon points="11,4 19,2 19,14 11,14" fill="var(--ink)"/>';
    } else if (b.tip === 'brush' || b.tip === 'flat') {
      tipShape = '<path d="M15 1 C19 6 20 11 18 14 L12 14 C10 11 11 6 15 1 Z" fill="var(--ink)"/>';
    } else if (b.tip === 'eraser') {
      tipShape = '<rect x="10" y="3" width="10" height="12" rx="3" fill="#FB7185"/>';
    } else if (b.tip === 'spray') {
      tipShape = '<rect x="12" y="5" width="6" height="9" rx="1.5" fill="var(--ink)"/><circle cx="15" cy="2" r="1" fill="var(--ink)"/><circle cx="11" cy="3" r="0.8" fill="var(--ink)"/><circle cx="19" cy="3" r="0.8" fill="var(--ink)"/>';
    } else {
      tipShape = '<polygon points="15,2 19,14 11,14" fill="#CBD5E1"/><circle cx="15" cy="3.5" r="2.2" fill="var(--ink)"/>';
    }
    var band = b.tip === 'eraser' ? '#E11D48' : 'var(--ink)';
    return '<svg viewBox="0 0 30 46" aria-hidden="true">' +
      tipShape +
      '<rect x="9.5" y="14" width="11" height="4" rx="1" fill="' + band + '"/>' +
      '<rect x="9.5" y="18" width="11" height="26" rx="2.5" fill="' + b.body + '" stroke="rgba(15,23,42,.2)" stroke-width="1"/>' +
      '<rect x="11.5" y="22" width="2.2" height="18" rx="1" fill="rgba(255,255,255,.45)"/>' +
    '</svg>';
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
  function todayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function uid() { return 'n_' + Math.random().toString(36).slice(2, 10); }

  var toastT = 0;
  function toast(msg) {
    var el = $('toast');
    if (!el) return;
    $('toastMsg').textContent = msg;
    el.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(function () { el.classList.remove('show'); }, 2600);
  }

  function setEditorOpen(open) {
    var ws = $('notesWorkspace');
    if (ws) ws.classList.toggle('is-editing', !!open);
    if (open) setTimeout(resizeDrawCanvas, 70);
  }

  async function hashPass(pass) {
    var enc = new TextEncoder().encode(pass);
    var buf = await crypto.subtle.digest('SHA-256', enc);
    return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
  }

  /* ---------- IndexedDB for Photos & Videos ---------- */
  var DB_NAME = 'khatat_notes_media_v1', STORE_NAME = 'media';
  function openMediaDB() {
    return new Promise(function (resolve, reject) {
      var req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = function () {
        if (!req.result.objectStoreNames.contains(STORE_NAME)) req.result.createObjectStore(STORE_NAME, { keyPath: 'id' });
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error); };
    });
  }
  async function saveMediaBlob(id, type, blob) {
    var db = await openMediaDB();
    return new Promise(function (resolve, reject) {
      var tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put({ id: id, type: type, blob: blob });
      tx.oncomplete = function () { resolve(); };
      tx.onerror = function () { reject(tx.error); };
    });
  }
  async function getMediaBlob(id) {
    var db = await openMediaDB();
    return new Promise(function (resolve) {
      var tx = db.transaction(STORE_NAME, 'readonly');
      var req = tx.objectStore(STORE_NAME).get(id);
      req.onsuccess = function () { resolve(req.result || null); };
      req.onerror = function () { resolve(null); };
    });
  }
  async function deleteMediaBlob(id) {
    var db = await openMediaDB();
    var tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(id);
  }

  /* ---------- State ---------- */
  var currentUser = null, userState = null;
  var notes = [], activeId = '', activePageIdx = 0;
  var unlockedSessionIds = {}, searchQuery = '', saveTimer = 0, activeObjectUrls = [];
  var studioMode = 'write';

  var drawState = {
    brush: 'ballpoint',
    shape: 'free',
    lineStyle: 'solid',
    color: '#17192B',
    hue: 230,
    sat: 30,
    light: 48,
    size: 4,
    opacity: 1,
    drawing: false,
    pts: [],
    startPt: null,
    snapshot: null,
    history: [],
    redo: []
  };

  function makePage(body, drawing) {
    return { id: 'p_' + Math.random().toString(36).slice(2, 9), body: body || '', drawing: drawing || '' };
  }
  function normalizeNote(n) {
    if (!Array.isArray(n.pages) || !n.pages.length) n.pages = [makePage(n.body || '', n.drawing || '')];
    return n;
  }
  function defaultNote() {
    return {
      id: uid(),
      date: todayISO(),
      title: L('My First Journal Entry', 'أول ملاحظة في يومياتي'),
      body: '',
      pages: [makePage('', '')],
      paper: 'paper-warm',
      font: 'handwriting',
      size: 'md',
      media: [],
      lockHash: '',
      updatedAt: Date.now()
    };
  }
  function activeNote() {
    var n = notes.find(function (x) { return x.id === activeId; }) || notes[0] || null;
    return n ? normalizeNote(n) : null;
  }
  function activePage() {
    var n = activeNote();
    if (!n) return null;
    if (activePageIdx < 0) activePageIdx = 0;
    if (activePageIdx >= n.pages.length) activePageIdx = n.pages.length - 1;
    return n.pages[activePageIdx];
  }
  function isLocked(note) { return !!(note && note.lockHash && !unlockedSessionIds[note.id]); }

  function queueSave() {
    $('notesSyncStatus').textContent = t('sync.saving');
    clearTimeout(saveTimer);
    saveTimer = setTimeout(persistNotes, 700);
  }
  async function persistNotes() {
    if (!currentUser) return;
    if (!userState) userState = {};
    userState.notes = notes;
    userState.updatedAt = Date.now();
    try { localStorage.setItem('brand_command_center_v5_' + currentUser.id, JSON.stringify(userState)); } catch (e) {}
    if (sb) {
      try {
        await sb.from('user_state').upsert(
          { user_id: currentUser.id, data: userState, updated_at: new Date().toISOString() },
          { onConflict: 'user_id' }
        );
      } catch (e) {}
    }
    $('notesSyncStatus').textContent = t('sync.ready');
  }

  function getBrandName() {
    if (window.SITE_BRAND && window.SITE_BRAND.name) return window.SITE_BRAND.name[lang] || window.SITE_BRAND.name.en || 'KHATAT';
    return 'KHATAT';
  }

  function syncSidebarLabels() {
    var side = $('side'), btn = $('sideCollapseBtn');
    if (side) {
      side.querySelectorAll('.n').forEach(function (item) {
        if (item === btn) return;
        var span = item.querySelector('.n-lbl span[data-i18n]');
        if (span && span.textContent.trim()) item.setAttribute('data-label', span.textContent.trim());
      });
    }
    if (btn) {
      var collapsed = document.documentElement.classList.contains('side-collapsed');
      var lbl = btn.querySelector('.n-lbl span');
      var txt = collapsed ? t('nav.expand') : t('nav.collapse');
      if (lbl) lbl.textContent = txt;
      btn.setAttribute('data-label', txt);
      btn.setAttribute('aria-label', txt);
      btn.setAttribute('aria-expanded', String(!collapsed));
    }
  }

  function renderPenRack() {
    var rack = $('penRack');
    if (!rack) return;
    rack.style.setProperty('--ink', drawState.color);
    rack.innerHTML = BRUSHES.map(function (b) {
      var label = L(b.en, b.ar);
      return '<button type="button" class="pen-item ' + (drawState.brush === b.id ? 'on' : '') + '" data-brush="' + b.id + '" title="' + esc(label) + '">' +
        penSVG(b) + '<span>' + esc(label) + '</span></button>';
    }).join('');
  }

  function applyI18n() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('pageTitle').replace('{{BRAND}}', getBrandName());
    $('langLbl').textContent = lang === 'ar' ? 'English' : 'العربية';
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) { el.placeholder = t(el.dataset.i18nPh); });
    syncSidebarLabels();
    if (typeof window.applyBrand === 'function') window.applyBrand();
    renderPenRack();
    renderEntries();
    renderEditor();
  }

  function renderEntries() {
    var q = searchQuery.trim().toLowerCase();
    var filtered = notes.filter(function (n) {
      normalizeNote(n);
      if (!q) return true;
      var allText = isLocked(n) ? '' : n.pages.map(function (p) { return p.body || ''; }).join(' ');
      return (n.title || '').toLowerCase().indexOf(q) > -1 || allText.toLowerCase().indexOf(q) > -1 || (n.date || '').indexOf(q) > -1;
    });
    $('notesCount').textContent = filtered.length + L(' entries', ' تدوينات');
    $('notesEntries').innerHTML = filtered.map(function (n) {
      var locked = !!n.lockHash;
      var pgCount = (n.pages && n.pages.length) || 1;
      var preview = locked ? L('Locked entry', 'ملاحظة مقفولة')
        : (((n.pages[0] && n.pages[0].body) || '').trim().slice(0, 42) || (pgCount + L(' pages', ' صفحات')));
      return '<button type="button" class="note-item ' + (n.id === activeId ? 'on' : '') + '" data-note-id="' + esc(n.id) + '">' +
        '<div class="note-item-top"><span>' + esc(n.title || L('Untitled', 'من غير عنوان')) + '</span>' +
        (locked ? '<svg class="ico"><use href="#i-lock"/></svg>' : '') + '</div>' +
        '<div class="note-item-sub"><span class="num-tab">' + esc(n.date || '') + '</span><span>' + esc(preview) + '</span></div>' +
      '</button>';
    }).join('');
  }

  async function renderMediaGallery(note) {
    activeObjectUrls.forEach(function (u) { URL.revokeObjectURL(u); });
    activeObjectUrls = [];
    var grid = $('noteMediaGrid');
    if (!grid) return;
    if (!note || !note.media || !note.media.length || isLocked(note)) { grid.innerHTML = ''; return; }
    var cards = [];
    for (var i = 0; i < note.media.length; i++) {
      var m = note.media[i];
      var rec = await getMediaBlob(m.id);
      if (!rec || !rec.blob) continue;
      var url = URL.createObjectURL(rec.blob);
      activeObjectUrls.push(url);
      var mediaTag = m.kind === 'video' ? '<video src="' + url + '" controls></video>' : '<img src="' + url + '" alt="Journal media">';
      cards.push('<div class="media-card">' + mediaTag + '<button type="button" class="media-remove" data-del-media="' + esc(m.id) + '" aria-label="Remove"><svg class="ico"><use href="#i-x"/></svg></button></div>');
    }
    grid.innerHTML = cards.join('');
  }

  /* ---------- Drawing Canvas Engine ---------- */
  function resizeDrawCanvas() {
    var canvas = $('drawCanvas'), stage = $('pageStage');
    if (!canvas || !stage) return;
    var rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var targetW = Math.round(rect.width * dpr);
    var targetH = Math.round(rect.height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
      var ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      loadPageDrawingToCanvas(activePage());
    }
  }

  function loadPageDrawingToCanvas(page) {
    var canvas = $('drawCanvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawState.history = [];
    drawState.redo = [];
    if (!page || !page.drawing) return;
    var img = new Image();
    img.onload = function () { ctx.drawImage(img, 0, 0, canvas.width / dpr, canvas.height / dpr); };
    img.src = page.drawing;
  }

  function saveCanvasToPage() {
    var canvas = $('drawCanvas'), page = activePage(), note = activeNote();
    if (!canvas || !page || !note || isLocked(note)) return;
    try { page.drawing = canvas.toDataURL('image/png'); } catch (e) {}
    note.updatedAt = Date.now();
    queueSave();
  }

  function pushDrawHistory() {
    var canvas = $('drawCanvas');
    if (!canvas) return;
    try {
      drawState.history.push(canvas.toDataURL('image/png'));
      if (drawState.history.length > 25) drawState.history.shift();
      drawState.redo = [];
    } catch (e) {}
  }

  function restoreDataUrl(url) {
    var canvas = $('drawCanvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!url) { saveCanvasToPage(); return; }
    var img = new Image();
    img.onload = function () { ctx.drawImage(img, 0, 0, canvas.width / dpr, canvas.height / dpr); saveCanvasToPage(); };
    img.src = url;
  }

  function getCanvasPt(e) {
    var r = $('drawCanvas').getBoundingClientRect();
    var p = (typeof e.pressure === 'number' && e.pressure > 0) ? e.pressure : 0.5;
    return { x: e.clientX - r.left, y: e.clientY - r.top, p: p };
  }

  function applyBrushCtx(ctx, pressure) {
    var b = drawState.brush, s = drawState.size;
    ctx.shadowBlur = 0;
    ctx.shadowColor = 'transparent';
    ctx.lineCap = (b === 'calligraphy' || b === 'highlighter' || b === 'marker' || b === 'acrylic') ? 'butt' : 'round';
    ctx.lineJoin = 'round';
    ctx.setLineDash(
      drawState.lineStyle === 'dashed' ? [s * 2.4, s * 1.5]
      : drawState.lineStyle === 'dotted' ? [1, s * 1.8]
      : []
    );

    if (b === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.globalAlpha = 1;
      ctx.strokeStyle = '#000';
      ctx.lineWidth = Math.max(8, s * 2.5);
    } else if (b === 'highlighter') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = Math.min(0.35, drawState.opacity * 0.35);
      ctx.strokeStyle = drawState.color;
      ctx.lineWidth = Math.max(14, s * 3.2);
    } else if (b === 'marker') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = drawState.opacity * 0.92;
      ctx.strokeStyle = drawState.color;
      ctx.lineWidth = Math.max(4, s * 1.65);
    } else if (b === 'watercolor') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = drawState.opacity * 0.24;
      ctx.strokeStyle = drawState.color;
      ctx.shadowColor = drawState.color;
      ctx.shadowBlur = Math.max(4, s * 0.9);
      ctx.lineWidth = Math.max(6, s * (1.8 + pressure * 0.9));
    } else if (b === 'neon') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = drawState.opacity;
      ctx.strokeStyle = '#FFFFFF';
      ctx.shadowColor = drawState.color;
      ctx.shadowBlur = Math.max(10, s * 2.2);
      ctx.lineWidth = Math.max(2, s * 0.9);
    } else if (b === 'fineliner') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = drawState.opacity;
      ctx.strokeStyle = drawState.color;
      ctx.lineWidth = Math.max(1, s * 0.55);
    } else if (b === 'ballpoint') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = drawState.opacity;
      ctx.strokeStyle = drawState.color;
      ctx.lineWidth = Math.max(1.2, s * 0.85);
    } else if (b === 'pencil') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = drawState.opacity * 0.62;
      ctx.strokeStyle = drawState.color;
      ctx.lineWidth = Math.max(1, s * (0.55 + pressure * 0.7));
    } else if (b === 'crayon') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = drawState.opacity * 0.78;
      ctx.strokeStyle = drawState.color;
      ctx.lineWidth = Math.max(3, s * 1.45);
    } else if (b === 'acrylic') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = drawState.opacity * 0.88;
      ctx.strokeStyle = drawState.color;
      ctx.lineWidth = Math.max(5, s * (1.6 + pressure * 0.8));
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = drawState.opacity;
      ctx.strokeStyle = drawState.color;
      ctx.lineWidth = Math.max(1.5, s * (0.55 + pressure * 1.05));
    }
  }

  function resetCtx(ctx) {
    ctx.setLineDash([]);
    ctx.shadowBlur = 0;
    ctx.shadowColor = 'transparent';
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  function drawShapePreview(ctx, p0, p1) {
    applyBrushCtx(ctx, 0.5);
    ctx.beginPath();
    var sh = drawState.shape;
    if (sh === 'line') {
      ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y);
    } else if (sh === 'rect') {
      ctx.rect(p0.x, p0.y, p1.x - p0.x, p1.y - p0.y);
    } else if (sh === 'circle') {
      ctx.ellipse((p0.x + p1.x) / 2, (p0.y + p1.y) / 2, Math.abs(p1.x - p0.x) / 2, Math.abs(p1.y - p0.y) / 2, 0, 0, Math.PI * 2);
    } else if (sh === 'triangle') {
      ctx.moveTo((p0.x + p1.x) / 2, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.lineTo(p0.x, p1.y);
      ctx.closePath();
    } else if (sh === 'star') {
      var cx = (p0.x + p1.x) / 2, cy = (p0.y + p1.y) / 2;
      var rOut = Math.hypot(p1.x - p0.x, p1.y - p0.y) / 2, rIn = rOut * 0.42;
      for (var i = 0; i < 10; i++) {
        var r = i % 2 === 0 ? rOut : rIn;
        var a = (i * Math.PI / 5) - Math.PI / 2;
        if (i === 0) ctx.moveTo(cx + r * Math.cos(a), cy + r * Math.sin(a));
        else ctx.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a));
      }
      ctx.closePath();
    } else if (sh === 'arrow') {
      var ang = Math.atan2(p1.y - p0.y, p1.x - p0.x);
      var head = Math.max(11, drawState.size * 2.5);
      ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y);
      ctx.lineTo(p1.x - head * Math.cos(ang - Math.PI / 6), p1.y - head * Math.sin(ang - Math.PI / 6));
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p1.x - head * Math.cos(ang + Math.PI / 6), p1.y - head * Math.sin(ang + Math.PI / 6));
    }
    ctx.stroke();
    resetCtx(ctx);
  }

  function renderStrokePreview() {
    var cv = $('strokePreviewCanvas');
    if (!cv) return;
    var ctx = cv.getContext('2d');
    ctx.clearRect(0, 0, cv.width, cv.height);
    applyBrushCtx(ctx, 0.7);
    if (drawState.brush === 'eraser') { ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = '#FB7185'; }
    ctx.beginPath();
    ctx.moveTo(16, 32);
    ctx.bezierCurveTo(68, 8, 148, 42, 204, 16);
    ctx.stroke();
    resetCtx(ctx);
  }

  function initDrawEvents() {
    var canvas = $('drawCanvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');

    canvas.addEventListener('pointerdown', function (e) {
      if (studioMode !== 'draw' || e.button > 0) return;
      var note = activeNote();
      if (!note || isLocked(note)) return;
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      pushDrawHistory();
      drawState.drawing = true;
      var pt = getCanvasPt(e);
      drawState.startPt = pt;
      drawState.pts = [pt];
      if (drawState.shape !== 'free') drawState.snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
    });

    canvas.addEventListener('pointermove', function (e) {
      if (!drawState.drawing) return;
      e.preventDefault();
      var pt = getCanvasPt(e);
      if (drawState.shape !== 'free') {
        if (drawState.snapshot) ctx.putImageData(drawState.snapshot, 0, 0);
        drawShapePreview(ctx, drawState.startPt, pt);
        return;
      }

      var pts = drawState.pts, prev = pts[pts.length - 1];
      pts.push(pt);
      applyBrushCtx(ctx, pt.p);
      var b = drawState.brush;

      if (b === 'calligraphy') {
        var w = ctx.lineWidth;
        ctx.fillStyle = drawState.color;
        var steps = Math.max(1, Math.ceil(Math.hypot(pt.x - prev.x, pt.y - prev.y) / 2));
        for (var i = 0; i <= steps; i++) {
          var t0 = i / steps;
          ctx.beginPath();
          ctx.ellipse(prev.x + (pt.x - prev.x) * t0, prev.y + (pt.y - prev.y) * t0, w * 0.92, Math.max(1.2, w * 0.24), -0.65, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (b === 'airbrush') {
        ctx.fillStyle = drawState.color;
        var rad = Math.max(6, drawState.size * 1.8), count = Math.max(12, Math.round(drawState.size * 2.2));
        for (var j = 0; j < count; j++) {
          var ang = Math.random() * Math.PI * 2, r = Math.random() * rad;
          ctx.globalAlpha = drawState.opacity * (0.12 + Math.random() * 0.25);
          ctx.fillRect(pt.x + Math.cos(ang) * r, pt.y + Math.sin(ang) * r, 1.5, 1.5);
        }
      } else if (b === 'crayon') {
        ctx.fillStyle = drawState.color;
        var cw = Math.max(3, drawState.size * 1.4);
        var dist = Math.max(1, Math.ceil(Math.hypot(pt.x - prev.x, pt.y - prev.y) / 2));
        for (var k = 0; k <= dist; k++) {
          var tk = k / dist, bx = prev.x + (pt.x - prev.x) * tk, by = prev.y + (pt.y - prev.y) * tk;
          for (var g = 0; g < 6; g++) {
            ctx.globalAlpha = drawState.opacity * (0.25 + Math.random() * 0.45);
            ctx.fillRect(bx + (Math.random() - 0.5) * cw, by + (Math.random() - 0.5) * cw, 2.2, 2.2);
          }
        }
      } else if (b === 'acrylic') {
        var bw = ctx.lineWidth;
        for (var s = -2; s <= 2; s++) {
          ctx.globalAlpha = drawState.opacity * (s === 0 ? 0.75 : 0.35);
          ctx.lineWidth = Math.max(1.5, bw * 0.28);
          ctx.beginPath();
          ctx.moveTo(prev.x + s * 1.8, prev.y + s * 1.4);
          ctx.lineTo(pt.x + s * 1.8, pt.y + s * 1.4);
          ctx.stroke();
        }
      } else if (b === 'pencil') {
        ctx.beginPath(); ctx.moveTo(prev.x, prev.y); ctx.lineTo(pt.x, pt.y); ctx.stroke();
        ctx.globalAlpha *= 0.35;
        ctx.beginPath(); ctx.moveTo(prev.x + 1, prev.y - 1); ctx.lineTo(pt.x + 1, pt.y - 1); ctx.stroke();
      } else {
        ctx.beginPath();
        if (pts.length >= 3) {
          var p0 = pts[pts.length - 3], p1 = pts[pts.length - 2];
          ctx.moveTo((p0.x + p1.x) / 2, (p0.y + p1.y) / 2);
          ctx.quadraticCurveTo(p1.x, p1.y, (p1.x + pt.x) / 2, (p1.y + pt.y) / 2);
        } else {
          ctx.moveTo(prev.x, prev.y); ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }
      resetCtx(ctx);
    });

    function endStroke() {
      if (!drawState.drawing) return;
      drawState.drawing = false;
      drawState.snapshot = null;
      saveCanvasToPage();
    }
    canvas.addEventListener('pointerup', endStroke);
    canvas.addEventListener('pointercancel', endStroke);
  }

  /* ---------- Interactive Color Wheel + Reticle ---------- */
  function hslToHex(h, s, l) {
    s /= 100; l /= 100;
    var k = function (n) { return (n + h / 30) % 12; };
    var a = s * Math.min(l, 1 - l);
    var f = function (n) {
      var color = l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
      return Math.round(255 * color).toString(16).padStart(2, '0');
    };
    return '#' + f(0) + f(8) + f(4);
  }

  function setActiveColor(hex) {
    drawState.color = hex;
    if ($('activeColorDot')) $('activeColorDot').style.background = hex;
    if ($('colorHexLabel')) $('colorHexLabel').textContent = hex.toUpperCase();
    if ($('nativeColorInput')) $('nativeColorInput').value = hex;
    if ($('brushSizePreview')) $('brushSizePreview').style.background = hex;
    if ($('penRack')) $('penRack').style.setProperty('--ink', hex);
    document.querySelectorAll('#quickColors .qc-btn, #cwPalettes .qc-btn').forEach(function (b) {
      b.classList.toggle('on', b.dataset.color.toUpperCase() === hex.toUpperCase());
    });
    renderStrokePreview();
  }

  function initColorWheel() {
    var cv = $('colorWheelCanvas');
    if (!cv) return;
    var ctx = cv.getContext('2d'), r = cv.width / 2;

    function renderWheel() {
      var img = ctx.createImageData(cv.width, cv.height);
      for (var y = 0; y < cv.height; y++) {
        for (var x = 0; x < cv.width; x++) {
          var dx = x - r, dy = y - r, dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > r) continue;
          var angle = (Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360;
          var hex = hslToHex(angle, (dist / r) * 100, drawState.light);
          var idx = (y * cv.width + x) * 4;
          img.data[idx] = parseInt(hex.slice(1, 3), 16);
          img.data[idx + 1] = parseInt(hex.slice(3, 5), 16);
          img.data[idx + 2] = parseInt(hex.slice(5, 7), 16);
          img.data[idx + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
    }
    renderWheel();

    function pickWheel(e) {
      var rect = cv.getBoundingClientRect();
      var dx = (e.clientX - rect.left) - r, dy = (e.clientY - rect.top) - r;
      var dist = Math.min(r, Math.sqrt(dx * dx + dy * dy));
      var ang = Math.atan2(dy, dx);
      if ($('wheelReticle')) {
        $('wheelReticle').style.left = (r + Math.cos(ang) * dist) + 'px';
        $('wheelReticle').style.top = (r + Math.sin(ang) * dist) + 'px';
      }
      drawState.hue = Math.round((ang * 180 / Math.PI + 360) % 360);
      drawState.sat = Math.round((dist / r) * 100);
      setActiveColor(hslToHex(drawState.hue, drawState.sat, drawState.light));
    }

    var picking = false;
    cv.addEventListener('pointerdown', function (e) { picking = true; cv.setPointerCapture(e.pointerId); pickWheel(e); });
    cv.addEventListener('pointermove', function (e) { if (picking) pickWheel(e); });
    cv.addEventListener('pointerup', function () { picking = false; });

    $('colorLightInput').addEventListener('input', function (e) {
      drawState.light = Number(e.target.value);
      renderWheel();
      setActiveColor(hslToHex(drawState.hue, drawState.sat, drawState.light));
    });
    $('nativeColorInput').addEventListener('input', function (e) { setActiveColor(e.target.value); });
  }

  function setStudioMode(mode) {
    studioMode = mode === 'draw' ? 'draw' : 'write';
    var pane = $('editorPane');
    if (pane) pane.setAttribute('data-mode', studioMode);
    $('modeWriteBtn').classList.toggle('on', studioMode === 'write');
    $('modeDrawBtn').classList.toggle('on', studioMode === 'draw');
    $('writeSubbar').hidden = studioMode !== 'write';
    $('drawSubbar').hidden = studioMode !== 'draw';
    $('drawDock').hidden = studioMode !== 'draw';
    if (studioMode === 'draw') { resizeDrawCanvas(); renderStrokePreview(); }
  }

  function renderEditor() {
    var note = activeNote();
    if (!note) return;
    activeId = note.id;
    var page = activePage();

    var pane = $('editorPane');
    pane.className = 'card notes-editor-pane ' + (note.paper || 'paper-plain') + ' font-' + (note.font || 'default') + ' size-' + (note.size || 'md');
    pane.setAttribute('data-mode', studioMode);

    $('fontSelect').value = note.font || 'default';
    $('sizeSelect').value = note.size || 'md';
    document.querySelectorAll('#paperSwatches .pw-btn').forEach(function (b) {
      b.classList.toggle('on', b.dataset.paper === (note.paper || 'paper-plain'));
    });

    var locked = isLocked(note);
    $('lockOverlay').hidden = !locked;
    $('lockToggleBtn').innerHTML = note.lockHash
      ? '<svg class="ico"><use href="#i-unlock"/></svg>'
      : '<svg class="ico"><use href="#i-lock"/></svg>';

    $('noteDateInput').value = note.date || todayISO();
    $('noteTitleInput').value = locked ? '' : (note.title || '');
    $('noteBodyInput').value = locked ? '' : ((page && page.body) || '');

    var totalPages = note.pages.length;
    $('pageIndicator').textContent = (activePageIdx + 1) + ' / ' + totalPages;
    $('pageBadgeLabel').textContent = L('Page ', 'صفحة ') + (activePageIdx + 1) + ' / ' + totalPages;
    $('prevPageBtn').disabled = activePageIdx <= 0;
    $('nextPageBtn').disabled = activePageIdx >= totalPages - 1;
    $('delPageBtn').disabled = totalPages <= 1;

    var bodyTxt = (page && page.body) || '';
    var words = bodyTxt.trim() ? bodyTxt.trim().split(/\s+/).length : 0;
    $('wordCount').textContent = words + L(' words', ' كلمة');

    resizeDrawCanvas();
    loadPageDrawingToCanvas(locked ? null : page);
    renderMediaGallery(note);
  }

  document.addEventListener('DOMContentLoaded', async function () {
    var colBtn = $('sideCollapseBtn');
    try { if ((localStorage.getItem('brand_sidebar_collapsed') === '1' || localStorage.getItem('brand_side_collapsed') === '1') && innerWidth > 1024) document.documentElement.classList.add('side-collapsed'); } catch (e) {}
    syncSidebarLabels();

    if (colBtn) {
      colBtn.addEventListener('click', function () {
        var c = document.documentElement.classList.toggle('side-collapsed');
        try { localStorage.setItem('brand_sidebar_collapsed', c ? '1' : '0'); localStorage.setItem('brand_side_collapsed', c ? '1' : '0'); } catch (e) {}
        syncSidebarLabels();
      });
    }

    function setSideOpen(open) {
      if (window.KhatatSidebar) { window.KhatatSidebar.setOpen(open); return; }
      var s = $('side'); if (s) s.classList.toggle('open', !!open);
      document.documentElement.classList.toggle('side-open', !!open);
    }
    if ($('burger')) $('burger').addEventListener('click', function (e) { e.stopPropagation(); setSideOpen(!($('side') && $('side').classList.contains('open'))); });

    document.addEventListener('click', function (e) {
      var side = $('side');
      if (side && side.classList.contains('open') && !e.target.closest('#side, #burger')) setSideOpen(false);
      if (!e.target.closest('.wheel-wrap') && $('colorWheelPop')) $('colorWheelPop').hidden = true;
      if (!e.target.closest('.dock-tune-wrap') && $('brushTunePop')) $('brushTunePop').hidden = true;
      if (!e.target.closest('.paper-pop-wrap') && $('paperPopover')) $('paperPopover').hidden = true;
    });

    $('langBtn').addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      if (window.BrandPrefs) {
        var cur = window.BrandPrefs.get();
        cur.prefs.lang = lang;
        window.BrandPrefs.save(cur);
      } else {
        try { localStorage.setItem('lang', lang); localStorage.setItem('brand-lang', lang); } catch (e) {}
      }
      applyI18n();
    });

    $('logoutBtn').addEventListener('click', async function () {
      await persistNotes();
      try { if (sb) await sb.auth.signOut(); } catch (e) {}
      location.replace('login.html');
    });

    $('notesSearch').addEventListener('input', function (e) { searchQuery = e.target.value; renderEntries(); });

    $('newNoteBtn').addEventListener('click', function () {
      var n = defaultNote();
      n.title = '';
      notes.unshift(n);
      activeId = n.id;
      activePageIdx = 0;
      queueSave(); renderEntries(); renderEditor(); setEditorOpen(true);
      $('noteTitleInput').focus();
    });

    $('notesEntries').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-note-id]');
      if (!btn) return;
      activeId = btn.dataset.noteId;
      activePageIdx = 0;
      renderEntries(); renderEditor(); setEditorOpen(true);
    });

    $('backToListBtn').addEventListener('click', function () { setEditorOpen(false); renderEntries(); });
    $('focusCanvasBtn').addEventListener('click', function () {
      var ws = $('notesWorkspace');
      if (!ws) return;
      var focused = ws.classList.toggle('is-focus');
      $('focusCanvasBtn').classList.toggle('on', focused);
      setTimeout(resizeDrawCanvas, 80);
    });
    $('saveNoteBtn').addEventListener('click', async function () { await persistNotes(); toast(L('Saved', 'اتحفظت')); });

    $('modeWriteBtn').addEventListener('click', function () { setStudioMode('write'); });
    $('modeDrawBtn').addEventListener('click', function () { setStudioMode('draw'); });

    $('prevPageBtn').addEventListener('click', function () { if (activePageIdx > 0) { activePageIdx--; renderEditor(); } });
    $('nextPageBtn').addEventListener('click', function () { var n = activeNote(); if (n && activePageIdx < n.pages.length - 1) { activePageIdx++; renderEditor(); } });
    $('addPageBtn').addEventListener('click', function () {
      var n = activeNote(); if (!n || isLocked(n)) return;
      n.pages.push(makePage('', ''));
      activePageIdx = n.pages.length - 1;
      queueSave(); renderEditor(); toast(L('New page added', 'تمت إضافة صفحة جديدة'));
    });
    $('delPageBtn').addEventListener('click', function () {
      var n = activeNote(); if (!n || isLocked(n) || n.pages.length <= 1) return;
      n.pages.splice(activePageIdx, 1);
      if (activePageIdx >= n.pages.length) activePageIdx = n.pages.length - 1;
      queueSave(); renderEditor(); toast(L('Page removed', 'تم حذف الصفحة'));
    });

    $('noteTitleInput').addEventListener('input', function (e) {
      var n = activeNote(); if (!n || isLocked(n)) return;
      n.title = e.target.value; n.updatedAt = Date.now(); queueSave(); renderEntries();
    });
    $('noteBodyInput').addEventListener('input', function (e) {
      var n = activeNote(), p = activePage(); if (!n || !p || isLocked(n)) return;
      p.body = e.target.value;
      if (activePageIdx === 0) n.body = p.body;
      n.updatedAt = Date.now();
      var words = p.body.trim() ? p.body.trim().split(/\s+/).length : 0;
      $('wordCount').textContent = words + L(' words', ' كلمة');
      queueSave();
    });
    $('noteDateInput').addEventListener('change', function (e) {
      var n = activeNote(); if (!n || isLocked(n)) return;
      n.date = e.target.value || todayISO(); queueSave(); renderEntries();
    });
    $('fontSelect').addEventListener('change', function (e) { var n = activeNote(); if (!n) return; n.font = e.target.value; queueSave(); renderEditor(); });
    $('sizeSelect').addEventListener('change', function (e) { var n = activeNote(); if (!n) return; n.size = e.target.value; queueSave(); renderEditor(); });

    $('paperPickerBtn').addEventListener('click', function (e) {
      e.stopPropagation();
      $('paperPopover').hidden = !$('paperPopover').hidden;
    });
    $('paperSwatches').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-paper]'), n = activeNote();
      if (!btn || !n) return;
      n.paper = btn.dataset.paper; queueSave(); renderEditor();
    });

    /* Shapes & Line Styles */
    $('shapeGroup').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-shape]');
      if (!btn) return;
      drawState.shape = btn.dataset.shape;
      document.querySelectorAll('#shapeGroup .sp-btn').forEach(function (b) { b.classList.toggle('on', b === btn); });
    });
    $('lineStyleGroup').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-lstyle]');
      if (!btn) return;
      drawState.lineStyle = btn.dataset.lstyle;
      document.querySelectorAll('#lineStyleGroup .sp-btn').forEach(function (b) { b.classList.toggle('on', b === btn); });
    });

    /* Pen Rack & Dock Controls */
    $('penRack').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-brush]');
      if (!btn) return;
      drawState.brush = btn.dataset.brush;
      document.querySelectorAll('#penRack .pen-item').forEach(function (b) { b.classList.toggle('on', b === btn); });
      renderStrokePreview();
    });

    $('drawDock').addEventListener('click', function (e) {
      var qc = e.target.closest('[data-color]');
      if (qc) setActiveColor(qc.dataset.color);
    });

    $('brushTuneBtn').addEventListener('click', function (e) {
      e.stopPropagation();
      $('colorWheelPop').hidden = true;
      $('brushTunePop').hidden = !$('brushTunePop').hidden;
      if (!$('brushTunePop').hidden) renderStrokePreview();
    });
    $('sizePresets').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-sz]');
      if (!btn) return;
      drawState.size = Number(btn.dataset.sz);
      $('brushSizeInput').value = drawState.size;
      $('brushSizeVal').textContent = drawState.size + 'px';
      var dot = $('brushSizePreview');
      if (dot) { var d = Math.max(4, Math.min(18, drawState.size)); dot.style.width = d + 'px'; dot.style.height = d + 'px'; }
      document.querySelectorAll('#sizePresets .sz-dot-btn').forEach(function (b) { b.classList.toggle('on', b === btn); });
      renderStrokePreview();
    });
    $('brushSizeInput').addEventListener('input', function (e) {
      drawState.size = Number(e.target.value);
      $('brushSizeVal').textContent = drawState.size + 'px';
      var dot = $('brushSizePreview');
      if (dot) { var d = Math.max(4, Math.min(18, drawState.size)); dot.style.width = d + 'px'; dot.style.height = d + 'px'; }
      renderStrokePreview();
    });
    $('brushOpacityInput').addEventListener('input', function (e) {
      drawState.opacity = Number(e.target.value) / 100;
      $('brushOpacityVal').textContent = e.target.value + '%';
      renderStrokePreview();
    });
    $('colorWheelBtn').addEventListener('click', function (e) {
      e.stopPropagation();
      $('brushTunePop').hidden = true;
      $('colorWheelPop').hidden = !$('colorWheelPop').hidden;
    });

    $('undoDrawBtn').addEventListener('click', function () {
      if (!drawState.history.length) return;
      try { drawState.redo.push($('drawCanvas').toDataURL('image/png')); } catch (e) {}
      restoreDataUrl(drawState.history.pop());
    });
    $('redoDrawBtn').addEventListener('click', function () {
      if (!drawState.redo.length) return;
      try { drawState.history.push($('drawCanvas').toDataURL('image/png')); } catch (e) {}
      restoreDataUrl(drawState.redo.pop());
    });
    $('clearDrawBtn').addEventListener('click', function () {
      pushDrawHistory(); restoreDataUrl(''); toast(L('Drawing cleared', 'تم مسح الرسمة'));
    });
    $('exportDrawBtn').addEventListener('click', function () {
      var canvas = $('drawCanvas'); if (!canvas) return;
      var a = document.createElement('a');
      a.download = 'khatat-page-' + (activePageIdx + 1) + '.png';
      a.href = canvas.toDataURL('image/png');
      a.click();
    });

    /* Media, Lock, Delete */
    $('mediaUploadInput').addEventListener('change', async function (e) {
      var n = activeNote(); if (!n || isLocked(n)) return;
      var files = Array.from(e.target.files || []);
      for (var i = 0; i < files.length; i++) {
        var f = files[i], mId = 'm_' + Math.random().toString(36).slice(2, 10);
        var kind = f.type.indexOf('video/') === 0 ? 'video' : 'image';
        await saveMediaBlob(mId, kind, f);
        if (!Array.isArray(n.media)) n.media = [];
        n.media.push({ id: mId, kind: kind, name: f.name });
      }
      e.target.value = ''; queueSave(); renderMediaGallery(n); toast(L('Media added', 'تمت إضافة الوسائط'));
    });
    $('noteMediaGrid').addEventListener('click', async function (e) {
      var btn = e.target.closest('[data-del-media]'), n = activeNote();
      if (!btn || !n) return;
      var mId = btn.dataset.delMedia;
      n.media = (n.media || []).filter(function (m) { return m.id !== mId; });
      await deleteMediaBlob(mId); queueSave(); renderMediaGallery(n);
    });
    $('lockToggleBtn').addEventListener('click', function () {
      var n = activeNote(); if (!n) return;
      if (n.lockHash) {
        if (isLocked(n)) { $('unlockPassInput').focus(); return; }
        n.lockHash = ''; delete unlockedSessionIds[n.id];
        queueSave(); renderEntries(); renderEditor(); toast(L('Lock removed', 'تم إلغاء القفل'));
      } else {
        $('newLockPass').value = ''; $('confirmLockPass').value = '';
        $('lockModalBack').classList.add('open'); $('newLockPass').focus();
      }
    });
    $('closeLockModal').onclick = $('cancelLockModal').onclick = function () { $('lockModalBack').classList.remove('open'); };
    $('setLockForm').addEventListener('submit', async function (e) {
      e.preventDefault();
      var p1 = $('newLockPass').value, p2 = $('confirmLockPass').value;
      if (p1 !== p2) { toast(L('Passwords do not match', 'كلمتا المرور مش متطابقتين')); return; }
      var n = activeNote(); if (!n) return;
      n.lockHash = await hashPass(p1); delete unlockedSessionIds[n.id];
      $('lockModalBack').classList.remove('open'); queueSave(); renderEntries(); renderEditor(); toast(L('Entry locked!', 'تم قفل الملاحظة!'));
    });
    $('unlockForm').addEventListener('submit', async function (e) {
      e.preventDefault();
      var n = activeNote(); if (!n) return;
      if (await hashPass($('unlockPassInput').value) === n.lockHash) {
        unlockedSessionIds[n.id] = true; $('unlockPassInput').value = ''; renderEntries(); renderEditor();
      } else {
        toast(L('Incorrect password', 'كلمة المرور مش صحيحة'));
      }
    });
    $('deleteNoteBtn').addEventListener('click', function () {
      if (notes.length <= 1) { notes[0] = defaultNote(); notes[0].title = ''; activeId = notes[0].id; }
      else { notes = notes.filter(function (n) { return n.id !== activeId; }); activeId = notes[0].id; }
      activePageIdx = 0; queueSave(); renderEntries(); renderEditor(); toast(L('Entry deleted', 'تم حذف التدوينة'));
    });

    window.addEventListener('resize', resizeDrawCanvas);
    initDrawEvents();
    initColorWheel();
    applyI18n();
    if (window.KhatatPrefs) window.KhatatPrefs.ready();

    if (sb) {
      try {
        var sess = await sb.auth.getSession();
        currentUser = sess && sess.data && sess.data.session && sess.data.session.user;
        if (!currentUser) { location.replace('login.html'); return; }
        var pRes = await sb.from('profiles').select('display_name,full_name,avatar_id').eq('id', currentUser.id).maybeSingle();
        var prof = (pRes && pRes.data) || {};
        var nm = prof.display_name || prof.full_name || currentUser.email.split('@')[0];
        $('navName').textContent = nm;
        var avNum = String(prof.avatar_id || '01').replace(/[^0-9]/g, '').padStart(2, '0');
        $('navAvatar').innerHTML = '<img src="../assets/avatar/avatar-' + avNum + '.svg" alt="' + esc(nm) + '">';
        var sRes = await sb.from('user_state').select('data').eq('user_id', currentUser.id).maybeSingle();
        if (sRes && sRes.data && sRes.data.data) userState = sRes.data.data;
        else { try { userState = JSON.parse(localStorage.getItem('brand_command_center_v5_' + currentUser.id)); } catch (e) {} }
      } catch (err) { console.error('Notes load error:', err); }
    }

    notes = (userState && Array.isArray(userState.notes) && userState.notes.length) ? userState.notes.map(normalizeNote) : [defaultNote()];
    activeId = notes[0].id;
    activePageIdx = 0;
    applyI18n();
  });
})();
