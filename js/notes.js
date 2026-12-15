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
      'sz.sm': 'S', 'sz.md': 'M', 'sz.lg': 'L', 'tb.paper': 'Paper', 'tb.save': 'Save',
      'br.pen': 'Pen', 'br.pencil': 'Pencil', 'br.marker': 'Marker',
      'br.highlighter': 'Highlight', 'br.calligraphy': 'Calligraphy', 'br.eraser': 'Eraser',
      'br.opacity': 'Alpha',
      'sh.free': 'Freehand', 'sh.line': 'Line', 'sh.rect': 'Rectangle', 'sh.circle': 'Circle', 'sh.arrow': 'Arrow',
      'ls.solid': 'Solid', 'ls.dashed': 'Dashed', 'ls.dotted': 'Dotted',
      'cw.light': 'Lightness',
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
      'sz.sm': 'صغير', 'sz.md': 'متوسط', 'sz.lg': 'كبير', 'tb.paper': 'الورقة', 'tb.save': 'حفظ',
      'br.pen': 'حبر', 'br.pencil': 'رصاص', 'br.marker': 'ماركر',
      'br.highlighter': 'تحديد', 'br.calligraphy': 'خط عربي', 'br.eraser': 'ممحاة',
      'br.opacity': 'شفافية',
      'sh.free': 'حر', 'sh.line': 'خط', 'sh.rect': 'مستطيل', 'sh.circle': 'دائرة', 'sh.arrow': 'سهم',
      'ls.solid': 'متصل', 'ls.dashed': 'متقطع', 'ls.dotted': 'منقط',
      'cw.light': 'الإضاءة',
      'lock.title': 'الملاحظة دي مقفولة',
      'lock.sub': 'اكتب كلمة المرور علشان تفتح الملاحظة.',
      'lock.ph': 'اكتب كلمة المرور', 'lock.btn': 'فتح القفل',
      'lock.setTitle': 'قفل الملاحظة بكلمة سر', 'lock.newPass': 'كلمة المرور',
      'lock.confirmPass': 'تأكيد كلمة المرور', 'lock.save': 'تفعيل القفل', 'act.cancel': 'إلغاء'
    }
  };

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
    var ws = document.querySelector('.notes-workspace');
    if (ws) ws.classList.toggle('is-editing', !!open);
    if (open) setTimeout(resizeDrawCanvas, 60);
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

  /* ---------- Drawing Studio State ---------- */
  var drawState = {
    brush: 'pen',
    shape: 'free',
    lineStyle: 'solid',
    color: '#17192B',
    hue: 230,
    sat: 30,
    light: 13,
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
    if (!Array.isArray(n.pages) || !n.pages.length) {
      n.pages = [makePage(n.body || '', n.drawing || '')];
    }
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

  function applyI18n() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('pageTitle').replace('{{BRAND}}', getBrandName());
    $('langLbl').textContent = lang === 'ar' ? 'English' : 'العربية';
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) { el.placeholder = t(el.dataset.i18nPh); });
    syncSidebarLabels();
    if (typeof window.applyBrand === 'function') window.applyBrand();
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
    var canvas = $('drawCanvas');
    var stage = $('pageStage');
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
    img.onload = function () {
      ctx.drawImage(img, 0, 0, canvas.width / dpr, canvas.height / dpr);
    };
    img.src = page.drawing;
  }

  function saveCanvasToPage() {
    var canvas = $('drawCanvas');
    var page = activePage();
    var note = activeNote();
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
    img.onload = function () {
      ctx.drawImage(img, 0, 0, canvas.width / dpr, canvas.height / dpr);
      saveCanvasToPage();
    };
    img.src = url;
  }

  function getCanvasPt(e) {
    var canvas = $('drawCanvas');
    var r = canvas.getBoundingClientRect();
    var p = (typeof e.pressure === 'number' && e.pressure > 0) ? e.pressure : 0.5;
    return { x: e.clientX - r.left, y: e.clientY - r.top, p: p };
  }

  function applyBrushCtx(ctx, pressure) {
    var b = drawState.brush;
    var baseSize = drawState.size;
    ctx.lineCap = b === 'calligraphy' ? 'butt' : 'round';
    ctx.lineJoin = 'round';
    ctx.setLineDash(
      drawState.lineStyle === 'dashed' ? [baseSize * 2.5, baseSize * 1.5]
      : drawState.lineStyle === 'dotted' ? [1, baseSize * 1.8]
      : []
    );

    if (b === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.globalAlpha = 1;
      ctx.strokeStyle = '#000';
      ctx.lineWidth = Math.max(8, baseSize * 2.4);
    } else if (b === 'highlighter') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = Math.min(0.36, drawState.opacity * 0.36);
      ctx.strokeStyle = drawState.color;
      ctx.lineWidth = Math.max(12, baseSize * 3.2);
      ctx.lineCap = 'butt';
    } else if (b === 'marker') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = drawState.opacity * 0.92;
      ctx.strokeStyle = drawState.color;
      ctx.lineWidth = Math.max(4, baseSize * 1.6);
    } else if (b === 'pencil') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = drawState.opacity * 0.65;
      ctx.strokeStyle = drawState.color;
      ctx.lineWidth = Math.max(1, baseSize * (0.6 + pressure * 0.7));
    } else if (b === 'calligraphy') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = drawState.opacity;
      ctx.strokeStyle = drawState.color;
      ctx.lineWidth = Math.max(2, baseSize * (0.7 + pressure * 1.1));
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = drawState.opacity;
      ctx.strokeStyle = drawState.color;
      ctx.lineWidth = Math.max(1, baseSize * (0.55 + pressure * 0.95));
    }
  }

  function drawShapePreview(ctx, p0, p1) {
    applyBrushCtx(ctx, 0.5);
    ctx.beginPath();
    if (drawState.shape === 'line') {
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
    } else if (drawState.shape === 'rect') {
      ctx.rect(p0.x, p0.y, p1.x - p0.x, p1.y - p0.y);
    } else if (drawState.shape === 'circle') {
      var rx = Math.abs(p1.x - p0.x) / 2, ry = Math.abs(p1.y - p0.y) / 2;
      ctx.ellipse((p0.x + p1.x) / 2, (p0.y + p1.y) / 2, rx, ry, 0, 0, Math.PI * 2);
    } else if (drawState.shape === 'arrow') {
      var ang = Math.atan2(p1.y - p0.y, p1.x - p0.x);
      var head = Math.max(10, drawState.size * 2.5);
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.lineTo(p1.x - head * Math.cos(ang - Math.PI / 6), p1.y - head * Math.sin(ang - Math.PI / 6));
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p1.x - head * Math.cos(ang + Math.PI / 6), p1.y - head * Math.sin(ang + Math.PI / 6));
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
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
      if (drawState.shape !== 'free') {
        drawState.snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
      }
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

      var pts = drawState.pts;
      var prev = pts[pts.length - 1];
      pts.push(pt);
      applyBrushCtx(ctx, pt.p);

      if (drawState.brush === 'calligraphy') {
        var w = ctx.lineWidth;
        ctx.fillStyle = drawState.color;
        var steps = Math.max(1, Math.ceil(Math.hypot(pt.x - prev.x, pt.y - prev.y) / 2));
        for (var i = 0; i <= steps; i++) {
          var t0 = i / steps;
          var ix = prev.x + (pt.x - prev.x) * t0;
          var iy = prev.y + (pt.y - prev.y) * t0;
          ctx.beginPath();
          ctx.ellipse(ix, iy, w * 0.9, Math.max(1.2, w * 0.25), -0.6, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (drawState.brush === 'pencil') {
        ctx.beginPath();
        ctx.moveTo(prev.x, prev.y);
        ctx.lineTo(pt.x, pt.y);
        ctx.stroke();
        ctx.globalAlpha *= 0.35;
        ctx.beginPath();
        ctx.moveTo(prev.x + 1, prev.y - 1);
        ctx.lineTo(pt.x + 1, pt.y - 1);
        ctx.stroke();
      } else {
        ctx.beginPath();
        if (pts.length >= 3) {
          var p0 = pts[pts.length - 3], p1 = pts[pts.length - 2];
          var m1x = (p0.x + p1.x) / 2, m1y = (p0.y + p1.y) / 2;
          var m2x = (p1.x + pt.x) / 2, m2y = (p1.y + pt.y) / 2;
          ctx.moveTo(m1x, m1y);
          ctx.quadraticCurveTo(p1.x, p1.y, m2x, m2y);
        } else {
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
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

  /* ---------- Interactive Color Wheel ---------- */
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
    document.querySelectorAll('#quickColors .qc-btn').forEach(function (b) {
      b.classList.toggle('on', b.dataset.color.toUpperCase() === hex.toUpperCase());
    });
  }

  function initColorWheel() {
    var cv = $('colorWheelCanvas');
    if (!cv) return;
    var ctx = cv.getContext('2d');
    var r = cv.width / 2;

    function renderWheel() {
      var img = ctx.createImageData(cv.width, cv.height);
      for (var y = 0; y < cv.height; y++) {
        for (var x = 0; x < cv.width; x++) {
          var dx = x - r, dy = y - r;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > r) continue;
          var angle = (Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360;
          var sat = (dist / r) * 100;
          var hex = hslToHex(angle, sat, drawState.light);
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
      var dx = (e.clientX - rect.left) - r;
      var dy = (e.clientY - rect.top) - r;
      var dist = Math.min(r, Math.sqrt(dx * dx + dy * dy));
      drawState.hue = Math.round((Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360);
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

    $('nativeColorInput').addEventListener('input', function (e) {
      setActiveColor(e.target.value);
    });
  }

  function setStudioMode(mode) {
    studioMode = mode === 'draw' ? 'draw' : 'write';
    var pane = $('editorPane');
    if (pane) pane.setAttribute('data-mode', studioMode);
    $('modeWriteBtn').classList.toggle('on', studioMode === 'write');
    $('modeDrawBtn').classList.toggle('on', studioMode === 'draw');
    $('writeSubbar').hidden = studioMode !== 'write';
    $('drawStudioBar').hidden = studioMode !== 'draw';
    if (studioMode === 'draw') resizeDrawCanvas();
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
      queueSave();
      renderEntries();
      renderEditor();
      setEditorOpen(true);
      $('noteTitleInput').focus();
    });

    $('notesEntries').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-note-id]');
      if (!btn) return;
      activeId = btn.dataset.noteId;
      activePageIdx = 0;
      renderEntries();
      renderEditor();
      setEditorOpen(true);
    });

    $('backToListBtn').addEventListener('click', function () { setEditorOpen(false); renderEntries(); });
    $('saveNoteBtn').addEventListener('click', async function () {
      await persistNotes();
      toast(L('Saved', 'اتحفظت'));
    });

    /* Mode Switcher */
    $('modeWriteBtn').addEventListener('click', function () { setStudioMode('write'); });
    $('modeDrawBtn').addEventListener('click', function () { setStudioMode('draw'); });

    /* Multi-Page Controls */
    $('prevPageBtn').addEventListener('click', function () {
      if (activePageIdx > 0) { activePageIdx--; renderEditor(); }
    });
    $('nextPageBtn').addEventListener('click', function () {
      var n = activeNote();
      if (n && activePageIdx < n.pages.length - 1) { activePageIdx++; renderEditor(); }
    });
    $('addPageBtn').addEventListener('click', function () {
      var n = activeNote();
      if (!n || isLocked(n)) return;
      n.pages.push(makePage('', ''));
      activePageIdx = n.pages.length - 1;
      queueSave();
      renderEditor();
      toast(L('New page added', 'تمت إضافة صفحة جديدة'));
    });
    $('delPageBtn').addEventListener('click', function () {
      var n = activeNote();
      if (!n || isLocked(n) || n.pages.length <= 1) return;
      n.pages.splice(activePageIdx, 1);
      if (activePageIdx >= n.pages.length) activePageIdx = n.pages.length - 1;
      queueSave();
      renderEditor();
      toast(L('Page removed', 'تم حذف الصفحة'));
    });

    /* Note Text & Paper Controls */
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
    $('fontSelect').addEventListener('change', function (e) {
      var n = activeNote(); if (!n) return; n.font = e.target.value; queueSave(); renderEditor();
    });
    $('sizeSelect').addEventListener('change', function (e) {
      var n = activeNote(); if (!n) return; n.size = e.target.value; queueSave(); renderEditor();
    });
    $('paperSwatches').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-paper]'), n = activeNote();
      if (!btn || !n) return;
      n.paper = btn.dataset.paper; queueSave(); renderEditor();
    });

    /* Drawing Studio Controls */
    $('drawStudioBar').addEventListener('click', function (e) {
      var toolBtn = e.target.closest('[data-brush]');
      if (toolBtn) {
        drawState.brush = toolBtn.dataset.brush;
        document.querySelectorAll('#drawStudioBar [data-brush]').forEach(function (b) {
          b.classList.toggle('on', b === toolBtn);
        });
        return;
      }
      var qc = e.target.closest('[data-color]');
      if (qc) setActiveColor(qc.dataset.color);
    });
    $('shapeSelect').addEventListener('change', function (e) { drawState.shape = e.target.value; });
    $('lineStyleSelect').addEventListener('change', function (e) { drawState.lineStyle = e.target.value; });
    $('brushSizeInput').addEventListener('input', function (e) {
      drawState.size = Number(e.target.value);
      $('brushSizeVal').textContent = drawState.size + 'px';
      var dot = $('brushSizePreview');
      if (dot) { var d = Math.max(4, Math.min(20, drawState.size)); dot.style.width = d + 'px'; dot.style.height = d + 'px'; }
    });
    $('brushOpacityInput').addEventListener('input', function (e) {
      drawState.opacity = Number(e.target.value) / 100;
      $('brushOpacityVal').textContent = e.target.value + '%';
    });
    $('colorWheelBtn').addEventListener('click', function (e) {
      e.stopPropagation();
      $('colorWheelPop').hidden = !$('colorWheelPop').hidden;
    });
    $('undoDrawBtn').addEventListener('click', function () {
      if (!drawState.history.length) return;
      var canvas = $('drawCanvas');
      try { drawState.redo.push(canvas.toDataURL('image/png')); } catch (e) {}
      restoreDataUrl(drawState.history.pop());
    });
    $('redoDrawBtn').addEventListener('click', function () {
      if (!drawState.redo.length) return;
      var canvas = $('drawCanvas');
      try { drawState.history.push(canvas.toDataURL('image/png')); } catch (e) {}
      restoreDataUrl(drawState.redo.pop());
    });
    $('clearDrawBtn').addEventListener('click', function () {
      pushDrawHistory();
      restoreDataUrl('');
      toast(L('Drawing cleared', 'تم مسح الرسمة'));
    });
    $('exportDrawBtn').addEventListener('click', function () {
      var canvas = $('drawCanvas');
      if (!canvas) return;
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
      e.target.value = '';
      queueSave();
      renderMediaGallery(n);
      toast(L('Media added', 'تمت إضافة الوسائط'));
    });
    $('noteMediaGrid').addEventListener('click', async function (e) {
      var btn = e.target.closest('[data-del-media]'), n = activeNote();
      if (!btn || !n) return;
      var mId = btn.dataset.delMedia;
      n.media = (n.media || []).filter(function (m) { return m.id !== mId; });
      await deleteMediaBlob(mId);
      queueSave();
      renderMediaGallery(n);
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
      $('lockModalBack').classList.remove('open');
      queueSave(); renderEntries(); renderEditor(); toast(L('Entry locked!', 'تم قفل الملاحظة!'));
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
      activePageIdx = 0;
      queueSave(); renderEntries(); renderEditor(); toast(L('Entry deleted', 'تم حذف التدوينة'));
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
