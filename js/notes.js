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
      pageTitle: 'Notes & Journal | {{BRAND}}',
      'nav.main': 'Main Menu',
      'nav.dashboard': 'Dashboard',
      'nav.notes': 'Notes',
      'nav.code': 'Coding Space',
      'nav.profile': 'Profile',
      'nav.community': 'Community',
      'nav.friends': 'Friends',
      'nav.leaderboards': 'Leaderboards',
      'nav.shop': 'Shop',
      'nav.collapse': 'Collapse',
      'nav.expand': 'Expand',
      'nav.settings': 'Settings',
      'nav.logout': 'Sign out',
      'sync.ready': 'Synced',
      'sync.saving': 'Saving…',
      'notes.title': 'My Journal',
      'notes.new': 'New Entry',
      'notes.searchPh': 'Search your journal…',
      'notes.titlePh': "Give today's entry a title…",
      'notes.bodyPh': 'Write freely about your day, thoughts, wins, or anything on your mind…',
      'tb.font': 'Font',
      'font.default': 'Calm Serif (Default)',
      'font.handwriting': 'Handwriting (AR/EN)',
      'font.classic': 'Classic Editorial',
      'font.modern': 'Modern Clean',
      'sz.sm': 'S',
      'sz.md': 'M',
      'sz.lg': 'L',
      'tb.paper': 'Paper',
      'tb.media': 'Photo / Video',
      'tb.lock': 'Lock', 'tb.save': 'Save', 'tb.back': 'Back',
      'tb.unlock': 'Remove Lock',
      'lock.title': 'This entry is locked',
      'lock.sub': 'Enter your password to read or edit this note.',
      'lock.ph': 'Enter password',
      'lock.btn': 'Unlock',
      'lock.setTitle': 'Lock Entry with Password',
      'lock.newPass': 'Password',
      'lock.confirmPass': 'Confirm Password',
      'lock.save': 'Lock Entry',
      'act.cancel': 'Cancel'
    },
    ar: {
      pageTitle: 'الملاحظات واليوميات | {{BRAND}}',
      'nav.main': 'القائمة',
      'nav.dashboard': 'الرئيسية',
      'nav.notes': 'الملاحظات',
      'nav.code': 'مساحة البرمجة',
      'nav.profile': 'ملفي الشخصي',
      'nav.community': 'المجتمع',
      'nav.friends': 'الأصدقاء',
      'nav.leaderboards': 'لوحة المتصدرين',
      'nav.shop': 'المتجر',
      'nav.collapse': 'تصغير القائمة',
      'nav.expand': 'توسيع القائمة',
      'nav.settings': 'الإعدادات',
      'nav.logout': 'تسجيل الخروج',
      'sync.ready': 'متزامن',
      'sync.saving': 'جارٍ الحفظ…',
      'notes.title': 'ملاحظاتي ويومياتي',
      'notes.new': 'ملاحظة جديدة',
      'notes.searchPh': 'دور في ملاحظاتك…',
      'notes.titlePh': 'اكتب عنوان للملاحظة…',
      'notes.bodyPh': 'اكتب أفكارك أو سجّل يومك أو دوّن أي حاجة حابب ترجع لها بعدين…',
      'tb.font': 'الخط',
      'font.default': 'هادئ (الافتراضي)',
      'font.handwriting': 'خط اليد (عربي وإنجليزي)',
      'font.classic': 'كلاسيكي أدبي',
      'font.modern': 'عصري منظم',
      'sz.sm': 'صغير',
      'sz.md': 'متوسط',
      'sz.lg': 'كبير',
      'tb.paper': 'الخلفية',
      'tb.media': 'صورة / فيديو',
      'tb.lock': 'قفل بكلمة سر', 'tb.save': 'حفظ', 'tb.back': 'رجوع',
      'tb.unlock': 'إلغاء القفل',
      'lock.title': 'الملاحظة دي مقفولة',
      'lock.sub': 'اكتب كلمة المرور علشان تفتح الملاحظة وتقدر تقراها أو تعدّلها.',
      'lock.ph': 'اكتب كلمة المرور',
      'lock.btn': 'فتح القفل',
      'lock.setTitle': 'قفل الملاحظة بكلمة سر',
      'lock.newPass': 'كلمة المرور',
      'lock.confirmPass': 'تأكيد كلمة المرور',
      'lock.save': 'تفعيل القفل',
      'act.cancel': 'إلغاء'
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
    toastT = setTimeout(function () { el.classList.remove('show'); }, 2800);
  }

  /* Mobile: the editor is a full-screen sheet over the list, toggled on the workspace */
  function setEditorOpen(open) {
    var ws = document.querySelector('.notes-workspace');
    if (ws) ws.classList.toggle('is-editing', !!open);
  }

  /* ---------- SHA-256 Password Hashing ---------- */
  async function hashPass(pass) {
    var enc = new TextEncoder().encode(pass);
    var buf = await crypto.subtle.digest('SHA-256', enc);
    return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
  }

  /* ---------- IndexedDB for Photos & Videos ---------- */
  var DB_NAME = 'khatat_notes_media_v1';
  var STORE_NAME = 'media';
  function openMediaDB() {
    return new Promise(function (resolve, reject) {
      var req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = function () {
        if (!req.result.objectStoreNames.contains(STORE_NAME)) {
          req.result.createObjectStore(STORE_NAME, { keyPath: 'id' });
        }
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
  var currentUser = null;
  var userState = null;
  var notes = [];
  var activeId = '';
  var unlockedSessionIds = {};
  var searchQuery = '';
  var saveTimer = 0;
  var activeObjectUrls = [];

  function defaultNote() {
    return {
      id: uid(),
      date: todayISO(),
      title: L('My First Journal Entry', 'أول ملاحظة في يومياتي'),
      body: '',
      paper: 'paper-warm',
      font: 'handwriting',
      size: 'md',
      media: [],
      lockHash: '',
      updatedAt: Date.now()
    };
  }

  function activeNote() {
    return notes.find(function (n) { return n.id === activeId; }) || notes[0] || null;
  }

  function isLocked(note) {
    return !!(note && note.lockHash && !unlockedSessionIds[note.id]);
  }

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
    try {
      localStorage.setItem('brand_command_center_v5_' + currentUser.id, JSON.stringify(userState));
    } catch (e) {}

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
    if (window.SITE_BRAND && window.SITE_BRAND.name) {
      return window.SITE_BRAND.name[lang] || window.SITE_BRAND.name.en || 'KHATAT';
    }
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

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      el.placeholder = t(el.dataset.i18nPh);
    });

    syncSidebarLabels();
    if (typeof window.applyBrand === 'function') window.applyBrand();
    renderEntries();
    renderEditor();
  }

  function renderEntries() {
    var q = searchQuery.trim().toLowerCase();
    var filtered = notes.filter(function (n) {
      if (!q) return true;
      var bodyText = isLocked(n) ? '' : (n.body || '');
      return (n.title || '').toLowerCase().indexOf(q) > -1 || bodyText.toLowerCase().indexOf(q) > -1 || (n.date || '').indexOf(q) > -1;
    });

    $('notesCount').textContent = filtered.length + L(' entries', ' تدوينات');
    $('notesEntries').innerHTML = filtered.map(function (n) {
      var locked = !!n.lockHash;
      var preview = locked ? L('Locked entry', 'ملاحظة مقفولة') : ((n.body || '').trim().slice(0, 48) || L('Empty entry…', 'ملاحظة فاضية…'));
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

    if (!note || !note.media || !note.media.length || isLocked(note)) {
      grid.innerHTML = '';
      return;
    }

    var cards = [];
    for (var i = 0; i < note.media.length; i++) {
      var m = note.media[i];
      var rec = await getMediaBlob(m.id);
      if (!rec || !rec.blob) continue;
      var url = URL.createObjectURL(rec.blob);
      activeObjectUrls.push(url);
      var mediaTag = m.kind === 'video'
        ? '<video src="' + url + '" controls></video>'
        : '<img src="' + url + '" alt="Journal media">';
      cards.push(
        '<div class="media-card">' +
          mediaTag +
          '<button type="button" class="media-remove" data-del-media="' + esc(m.id) + '" aria-label="Remove"><svg class="ico"><use href="#i-x"/></svg></button>' +
        '</div>'
      );
    }
    grid.innerHTML = cards.join('');
  }

  function renderEditor() {
    var note = activeNote();
    if (!note) return;
    activeId = note.id;

    var pane = $('editorPane');
    pane.className = 'card notes-editor-pane ' + (note.paper || 'paper-plain') + ' font-' + (note.font || 'default') + ' size-' + (note.size || 'md');

    $('fontSelect').value = note.font || 'default';
    $('sizeSelect').value = note.size || 'md';
    document.querySelectorAll('#paperSwatches .pw-btn').forEach(function (b) {
      b.classList.toggle('on', b.dataset.paper === (note.paper || 'paper-plain'));
    });

    var locked = isLocked(note);
    $('lockOverlay').hidden = !locked;
    $('lockToggleBtn').innerHTML = note.lockHash
      ? '<svg class="ico"><use href="#i-unlock"/></svg><span>' + esc(t('tb.unlock')) + '</span>'
      : '<svg class="ico"><use href="#i-lock"/></svg><span>' + esc(t('tb.lock')) + '</span>';

    $('noteDateInput').value = note.date || todayISO();
    $('noteTitleInput').value = locked ? '' : (note.title || '');
    $('noteBodyInput').value = locked ? '' : (note.body || '');

    var words = (note.body || '').trim() ? (note.body || '').trim().split(/\s+/).length : 0;
    $('wordCount').textContent = words + L(' words', ' كلمة');

    renderMediaGallery(note);
  }

  document.addEventListener('DOMContentLoaded', async function () {
    var colBtn = $('sideCollapseBtn');
    try { if (localStorage.getItem('brand_sidebar_collapsed') === '1' && innerWidth > 1024) document.documentElement.classList.add('side-collapsed'); } catch (e) {}
    syncSidebarLabels();

    if (colBtn) {
      colBtn.addEventListener('click', function () {
        var c = document.documentElement.classList.toggle('side-collapsed');
        try { localStorage.setItem('brand_sidebar_collapsed', c ? '1' : '0'); } catch (e) {}
        syncSidebarLabels();
      });
    }

    function setSideOpen(open) {
      if (window.KhatatSidebar) { window.KhatatSidebar.setOpen(open); return; }
      var s = $('side'); if (s) s.classList.toggle('open', !!open);
      document.documentElement.classList.toggle('side-open', !!open);
      if (document.body) document.body.classList.toggle('side-open', !!open);
    }
    if ($('burger')) {
      $('burger').addEventListener('click', function (e) {
        e.stopPropagation();
        var s = $('side');
        setSideOpen(!(s && s.classList.contains('open')));
      });
    }
    if ($('side')) {
      $('side').addEventListener('click', function (e) {
        if (e.target.closest('a.n') && window.innerWidth <= 1024) setSideOpen(false);
      });
    }

    document.addEventListener('click', function (e) {
      var side = $('side');
      if (side && side.classList.contains('open') && !e.target.closest('#side, #burger')) {
        setSideOpen(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if ($('lockModalBack') && $('lockModalBack').classList.contains('open')) {
          $('lockModalBack').classList.remove('open');
          return;
        }
        if ($('side') && $('side').classList.contains('open')) {
          $('side').classList.remove('open');
        }
      }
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

    $('notesSearch').addEventListener('input', function (e) {
      searchQuery = e.target.value;
      renderEntries();
    });

    $('newNoteBtn').addEventListener('click', function () {
      var n = defaultNote();
      n.title = '';
      notes.unshift(n);
      activeId = n.id;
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
      renderEntries();
      renderEditor();
      setEditorOpen(true);
    });

    $('backToListBtn').addEventListener('click', function () {
      setEditorOpen(false);
      renderEntries();
    });

    $('saveNoteBtn').addEventListener('click', async function () {
      await persistNotes();
      setEditorOpen(false);
      renderEntries();
      toast(L('Saved', 'اتحفظت'));
    });

    $('noteTitleInput').addEventListener('input', function (e) {
      var n = activeNote();
      if (!n || isLocked(n)) return;
      n.title = e.target.value;
      n.updatedAt = Date.now();
      queueSave();
      renderEntries();
    });

    $('noteBodyInput').addEventListener('input', function (e) {
      var n = activeNote();
      if (!n || isLocked(n)) return;
      n.body = e.target.value;
      n.updatedAt = Date.now();
      var words = n.body.trim() ? n.body.trim().split(/\s+/).length : 0;
      $('wordCount').textContent = words + L(' words', ' كلمة');
      queueSave();
    });

    $('noteDateInput').addEventListener('change', function (e) {
      var n = activeNote();
      if (!n || isLocked(n)) return;
      n.date = e.target.value || todayISO();
      queueSave();
      renderEntries();
    });

    $('fontSelect').addEventListener('change', function (e) {
      var n = activeNote();
      if (!n) return;
      n.font = e.target.value;
      queueSave();
      renderEditor();
    });

    $('sizeSelect').addEventListener('change', function (e) {
      var n = activeNote();
      if (!n) return;
      n.size = e.target.value;
      queueSave();
      renderEditor();
    });

    $('paperSwatches').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-paper]');
      var n = activeNote();
      if (!btn || !n) return;
      n.paper = btn.dataset.paper;
      queueSave();
      renderEditor();
    });

    $('mediaUploadInput').addEventListener('change', async function (e) {
      var n = activeNote();
      if (!n || isLocked(n)) return;
      var files = Array.from(e.target.files || []);
      for (var i = 0; i < files.length; i++) {
        var f = files[i];
        var mId = 'm_' + Math.random().toString(36).slice(2, 10);
        var kind = f.type.indexOf('video/') === 0 ? 'video' : 'image';
        await saveMediaBlob(mId, kind, f);
        if (!Array.isArray(n.media)) n.media = [];
        n.media.push({ id: mId, kind: kind, name: f.name });
      }
      e.target.value = '';
      queueSave();
      renderMediaGallery(n);
      toast(L('Media added to your entry', 'تمت إضافة الوسائط للتدوينة'));
    });

    $('noteMediaGrid').addEventListener('click', async function (e) {
      var btn = e.target.closest('[data-del-media]');
      var n = activeNote();
      if (!btn || !n) return;
      var mId = btn.dataset.delMedia;
      n.media = (n.media || []).filter(function (m) { return m.id !== mId; });
      await deleteMediaBlob(mId);
      queueSave();
      renderMediaGallery(n);
    });

    $('lockToggleBtn').addEventListener('click', function () {
      var n = activeNote();
      if (!n) return;
      if (n.lockHash) {
        if (isLocked(n)) { $('unlockPassInput').focus(); return; }
        n.lockHash = '';
        delete unlockedSessionIds[n.id];
        queueSave();
        renderEntries();
        renderEditor();
        toast(L('Lock removed', 'تم إلغاء القفل'));
      } else {
        $('newLockPass').value = '';
        $('confirmLockPass').value = '';
        $('lockModalBack').classList.add('open');
        $('newLockPass').focus();
      }
    });

    $('closeLockModal').onclick = $('cancelLockModal').onclick = function () {
      $('lockModalBack').classList.remove('open');
    };

    $('setLockForm').addEventListener('submit', async function (e) {
      e.preventDefault();
      var p1 = $('newLockPass').value;
      var p2 = $('confirmLockPass').value;
      if (p1 !== p2) {
        toast(L('Passwords do not match', 'كلمتا المرور مش متطابقتين'));
        return;
      }
      var n = activeNote();
      if (!n) return;
      n.lockHash = await hashPass(p1);
      delete unlockedSessionIds[n.id];
      $('lockModalBack').classList.remove('open');
      queueSave();
      renderEntries();
      renderEditor();
      toast(L('Entry locked!', 'تم قفل الملاحظة بكلمة مرور!'));
    });

    $('unlockForm').addEventListener('submit', async function (e) {
      e.preventDefault();
      var n = activeNote();
      if (!n) return;
      var h = await hashPass($('unlockPassInput').value);
      if (h === n.lockHash) {
        unlockedSessionIds[n.id] = true;
        $('unlockPassInput').value = '';
        renderEntries();
        renderEditor();
      } else {
        toast(L('Incorrect password', 'كلمة المرور مش صحيحة'));
      }
    });

    $('deleteNoteBtn').addEventListener('click', function () {
      if (notes.length <= 1) {
        notes[0] = defaultNote();
        notes[0].title = '';
        activeId = notes[0].id;
      } else {
        notes = notes.filter(function (n) { return n.id !== activeId; });
        activeId = notes[0].id;
      }
      queueSave();
      renderEntries();
      renderEditor();
      toast(L('Entry deleted', 'تم حذف التدوينة'));
    });


    
    applyI18n();
    if (window.KhatatPrefs) window.KhatatPrefs.ready();

    // Load Supabase user & notes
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
        else {
          try { userState = JSON.parse(localStorage.getItem('brand_command_center_v5_' + currentUser.id)); } catch (e) {}
        }
      } catch (err) {
        console.error('Notes load error:', err);
      }
    }

    notes = (userState && Array.isArray(userState.notes) && userState.notes.length) ? userState.notes : [defaultNote()];
    activeId = notes[0].id;
    applyI18n();
  });
})();
