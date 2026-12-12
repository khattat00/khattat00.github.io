/* =====================================================================
   KHATAT — js/prefs.js
   Global synchronous preferences loader (Zero-flicker Language, Theme,
   Density, Motion & Cross-page sync across all pages)
   ===================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'khatat_prefs_v1';
  var root = document.documentElement;

  // Hide body briefly until page i18n translates text so user never sees wrong-language flash
  var style = document.createElement('style');
  style.id = 'khatat-anti-flash';
  style.textContent = 'html.khatat-i18n-wait body{opacity:0!important}' +'html[data-motion="reduce"],html[data-motion="reduce"] body{scroll-behavior:auto!important;}' +'html[data-motion="reduce"] *,html[data-motion="reduce"] *::before,html[data-motion="reduce"] *::after{animation:none!important;transition-duration:0.01ms!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;}' +'html[data-motion="reduce"] .ambient-bg,html[data-motion="reduce"] .glow{display:none!important;}' +'html[data-motion="reduce"] .reveal{opacity:1!important;transform:none!important;}' +'html[data-motion="reduce"] .bar i{width:var(--w)!important;}';
  (document.head || root).appendChild(style);
  root.classList.add('khatat-i18n-wait');
  setTimeout(function () { root.classList.remove('khatat-i18n-wait'); }, 450);

  function readPrefs() {
    var saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {};
    } catch (e) { saved = {}; }

    var lang = saved.lang;
    try {
      if (lang !== 'ar' && lang !== 'en') {
        lang = localStorage.getItem('lang') || localStorage.getItem('brand-lang');
      }
      if (lang !== 'ar' && lang !== 'en') {
        lang = (navigator.language || '').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en';
      }
    } catch (e) { lang = 'en'; }

    var theme = saved.theme;
    try {
      if (theme !== 'light' && theme !== 'dark' && theme !== 'auto') {
        theme = localStorage.getItem('theme') || localStorage.getItem('db_theme') || localStorage.getItem('db-theme') || 'light';
      }
    } catch (e) { theme = 'light'; }

    var density = saved.density;
    try {
      if (density !== 'compact' && density !== 'normal') {
        density = localStorage.getItem('khatat_density') === 'compact' ? 'compact' : 'normal';
      }
    } catch (e) { density = 'normal'; }

    var motion = saved.motion;
    try {
      if (motion !== 'reduce' && motion !== 'normal') {
        motion = localStorage.getItem('khatat_motion') === 'reduce' ? 'reduce' : 'normal';
      }
    } catch (e) { motion = 'normal'; }

    return {
      lang: lang,
      theme: theme,
      density: density,
      motion: motion,
      weeklyGoal: Number(saved.weeklyGoal) || 20,
      dailyHours: Number(saved.dailyHours) || 4,
      startHour: saved.startHour || '09:00',
      strategy: saved.strategy || 'balanced',
      focusMin: Number(saved.focusMin) || 25,
      plannerView: saved.plannerView || 'list',
      notifications: !!saved.notifications
    };
  }

  function applyPrefs(p) {
    root.lang = p.lang;
    root.dir = p.lang === 'ar' ? 'rtl' : 'ltr';
    root.setAttribute('data-theme', p.theme || 'light');

    if (p.density === 'compact') root.setAttribute('data-density', 'compact');
    else root.removeAttribute('data-density');

    if (p.motion === 'reduce') root.setAttribute('data-motion', 'reduce');
    else root.removeAttribute('data-motion');

    try {
      var uid = localStorage.getItem('brand_last_uid') || '';
      var raw = uid ? localStorage.getItem('brand_shop_state_v1_' + uid) : null;
      if (!raw) {
        for (var i = 0; i < localStorage.length; i++) {
          var k = localStorage.key(i);
          if (k && k.indexOf('brand_shop_state_v1_') === 0) {
            raw = localStorage.getItem(k);
            break;
          }
        }
      }
      var st = raw ? JSON.parse(raw) : null;
      if (st && st.equipped && st.equipped.theme) {
        root.setAttribute('data-shop-theme', st.equipped.theme);
      } else {
        root.removeAttribute('data-shop-theme');
      }
    } catch (e) {}
  }

  function savePrefs(next) {
    var cur = readPrefs();
    var merged = Object.assign({}, cur, next || {});
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      localStorage.setItem('lang', merged.lang);
      localStorage.setItem('brand-lang', merged.lang);
      localStorage.setItem('theme', merged.theme);
      localStorage.setItem('db_theme', merged.theme);
      localStorage.setItem('khatat_density', merged.density);
      localStorage.setItem('khatat_motion', merged.motion);
    } catch (e) {}

    applyPrefs(merged);

    try {
      window.dispatchEvent(new CustomEvent('khatat:prefs-updated', { detail: merged }));
      window.dispatchEvent(new CustomEvent('brand:prefs-updated', { detail: merged }));
    } catch (e) {}

    return merged;
  }


  // Ensure shop-cosmetics.js is loaded on every page so shop themes apply site-wide
  if (!window.BrandShopCosmetics && !document.querySelector('script[src*="shop-cosmetics.js"]')) {
    try {
      var prefsScript = document.currentScript || document.querySelector('script[src*="prefs.js"]');
      var base = prefsScript && prefsScript.getAttribute('src')
        ? prefsScript.getAttribute('src').replace(/prefs\.js(\?.*)?$/, '')
        : '../js/';
      var s = document.createElement('script');
      s.src = base + 'shop-cosmetics.js';
      s.defer = true;
      (document.head || root).appendChild(s);
    } catch (e) {}
  }

  var initial = readPrefs();
  try { localStorage.setItem('lang', initial.lang); } catch (e) {}
  applyPrefs(initial);

  document.addEventListener('DOMContentLoaded', function () {
    // Release anti-flash once DOM scripts have had a tick to translate
    requestAnimationFrame(function () {
      root.classList.remove('khatat-i18n-wait');
    });
  });

  window.addEventListener('storage', function (e) {
    if (e.key === STORAGE_KEY || e.key === 'lang' || e.key === 'theme' || e.key === 'khatat_density' || e.key === 'khatat_motion') {
      var updated = readPrefs();
      applyPrefs(updated);
      try {
        window.dispatchEvent(new CustomEvent('khatat:prefs-updated', { detail: updated }));
        window.dispatchEvent(new CustomEvent('brand:prefs-updated', { detail: updated }));
      } catch (err) {}
    }
  });


  function syncMotionButtons(p) {
    var reduced = (p && p.motion) === 'reduce';
    var isAr = (p && p.lang) === 'ar' || root.lang === 'ar';
    document.querySelectorAll('#motionToggle, [data-motion-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(reduced));
      btn.classList.toggle('is-fast', reduced);
      var lbl = btn.querySelector('.motion-lbl');
      if (lbl) {
        lbl.textContent = reduced
          ? (isAr ? 'الوضع السريع: مفعّل' : 'Fast Mode: On')
          : (isAr ? 'إلغاء الأنيميشن' : 'Fast Mode');
      }
      btn.title = isAr
        ? (reduced ? 'إرجاع الأنيميشنز' : 'إلغاء الأنيميشنز لتسريع الموقع')
        : (reduced ? 'Restore animations' : 'Disable animations for faster performance');
    });
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('#motionToggle, [data-motion-toggle]');
    if (!btn) return;
    var cur = readPrefs();
    var nextMotion = cur.motion === 'reduce' ? 'normal' : 'reduce';
    if (nextMotion === 'reduce' && window.lenis && typeof window.lenis.destroy === 'function') {
      try { window.lenis.destroy(); window.lenis = null; } catch (err) {}
    }
    var updated = savePrefs({ motion: nextMotion });
    syncMotionButtons(updated);
  });

  document.addEventListener('DOMContentLoaded', function () {
    syncMotionButtons(readPrefs());
  });
  window.addEventListener('khatat:prefs-updated', function (e) {
    syncMotionButtons((e && e.detail) || readPrefs());
  });

  window.KhatatPrefs = {
    get: readPrefs,
    save: savePrefs,
    apply: function () { applyPrefs(readPrefs()); },
    ready: function () { root.classList.remove('khatat-i18n-wait'); }
  };

  window.BrandPrefs = {
    get: function () { return { prefs: readPrefs(), profile: {} }; },
    save: function (obj) { return savePrefs((obj && obj.prefs) || obj || {}); }
  };
})();