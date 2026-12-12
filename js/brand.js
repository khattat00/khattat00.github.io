// js/brand.js — Centralized brand & single-logo manager for KHATAT
// (Leaves all text colors strictly controlled by the active CSS theme)
const UNIFIED_LOGO_URL = '';
const SINGLE_LOGO_PATH = 'assets/Logo/Bp.png';
const BASE_LOGO_IS_DARK = true; // true لو اللوجو الأساسي غامق/أسود (زي Bp.png)، false لو أبيض

const SITE_BRAND = {
  name: {
    ar: 'KHATTAT',
    en: 'KHATTAT'
  },
  logos: {
    single: SINGLE_LOGO_PATH,
    lightBg: SINGLE_LOGO_PATH,
    darkBg: SINGLE_LOGO_PATH,
    full: SINGLE_LOGO_PATH,
    icon: SINGLE_LOGO_PATH,
    app: 'assets/Logo/BOp.png',
    text: 'assets/Logo/LBp.png'
  },
  favicon: 'assets/Logo/logo2.png'
};

function getPagePrefix() {
  const s = document.querySelector('script[src*="brand.js"]');
  const src = s ? (s.getAttribute('src') || '') : '';
  return src.startsWith('../') ? '../' : '';
}

function resolveBrandPath(path) {
  if (!path) return '';
  const p = String(path).trim();
  if (/^(https?:\/\/|data:|blob:|\/|\.{1,2}\/)/i.test(p)) {
    return p;
  }
  return getPagePrefix() + p;
}

function getCurrentLang() {
  return (
    document.documentElement.lang ||
    localStorage.getItem('lang') ||
    'en'
  ).toLowerCase().startsWith('ar')
    ? 'ar'
    : 'en';
}

function isDarkThemeActive() {
  const root = document.documentElement;
  const shopScheme = root.getAttribute('data-shop-scheme');
  if (shopScheme === 'dark') return true;
  if (shopScheme === 'light') return false;

  const theme = root.getAttribute('data-theme');
  if (theme === 'dark') return true;
  if (theme === 'light') return false;
  if (theme === 'auto' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  return false;
}

function parseColorToken(str) {
  if (!str || str === 'transparent' || str === 'none') return null;
  const s = str.trim();

  const rgbMatch = s.match(/rgba?\(\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*[,\s]\s*([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)/i);
  if (rgbMatch) {
    let a = 1;
    if (rgbMatch[4] !== undefined) {
      a = rgbMatch[4].endsWith('%')
        ? parseFloat(rgbMatch[4]) / 100
        : parseFloat(rgbMatch[4]);
    }
    return {
      r: parseFloat(rgbMatch[1]),
      g: parseFloat(rgbMatch[2]),
      b: parseFloat(rgbMatch[3]),
      a: Math.max(0, Math.min(1, isNaN(a) ? 1 : a))
    };
  }

  const hexMatch = s.match(/^#([0-9a-f]{3,8})$/i);
  if (hexMatch) {
    let hex = hexMatch[1];
    if (hex.length === 3 || hex.length === 4) {
      hex = hex.split('').map((c) => c + c).join('');
    }
    if (hex.length === 6 || hex.length === 8) {
      const r = parseInt(hex.slice(0, 2), 16);
      const g = parseInt(hex.slice(2, 4), 16);
      const b = parseInt(hex.slice(4, 6), 16);
      const a = hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1;
      return { r, g, b, a };
    }
  }

  return null;
}

function compositeOver(fg, bg) {
  const a = fg.a;
  return {
    r: fg.r * a + bg.r * (1 - a),
    g: fg.g * a + bg.g * (1 - a),
    b: fg.b * a + bg.b * (1 - a),
    a: 1
  };
}

function extractGradientAvgColor(bgImage) {
  if (!bgImage || bgImage === 'none') return null;
  const tokens = bgImage.match(/rgba?\([^)]+\)|#[0-9a-f]{3,8}/gi);
  if (!tokens || !tokens.length) return null;

  let rSum = 0, gSum = 0, bSum = 0, aSum = 0, count = 0;
  for (const tok of tokens) {
    const c = parseColorToken(tok);
    if (c && c.a > 0.02) {
      rSum += c.r;
      gSum += c.g;
      bSum += c.b;
      aSum += c.a;
      count++;
    }
  }
  if (!count) return null;
  return {
    r: rSum / count,
    g: gSum / count,
    b: bSum / count,
    a: aSum / count
  };
}

function getPerceptualLuminance(rgb) {
  return (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
}

function getEffectiveBgColor(el, cache) {
  if (cache && cache.has(el)) {
    return cache.get(el);
  }

  let base = isDarkThemeActive()
    ? { r: 14, g: 14, b: 20, a: 1 }
    : { r: 255, g: 255, b: 255, a: 1 };

  const parent = el.parentElement;
  if (parent && parent.nodeType === 1) {
    base = getEffectiveBgColor(parent, cache);
  }

  let current = base;
  try {
    const cs = window.getComputedStyle(el);
    const bgCol = parseColorToken(cs.backgroundColor);
    if (bgCol && bgCol.a > 0.01) {
      current = compositeOver(bgCol, current);
    }
    const gradCol = extractGradientAvgColor(cs.backgroundImage);
    if (gradCol && gradCol.a > 0.01) {
      current = compositeOver(gradCol, current);
    }
  } catch (e) {}

  if (cache) cache.set(el, current);
  return current;
}

function isElementOnDarkBg(el, cache) {
  const bg = getEffectiveBgColor(el, cache);
  return getPerceptualLuminance(bg) < 0.52;
}

function injectStaticLogoStyle() {
  let style = document.getElementById('brand-static-logo-style');
  if (!style) {
    style = document.createElement('style');
    style.id = 'brand-static-logo-style';
    (document.head || document.documentElement).appendChild(style);
  }
  style.textContent = `
    /* Keep logo completely static (no hover rotation/scale) */
    .logo, .logo:hover, .logo:focus, .logo:active,
    .brand, .brand:hover, .brand:focus, .brand:active,
    .art-brand, .art-brand:hover, .art-brand:focus, .art-brand:active,
    .logo .mark, .logo:hover .mark, .logo:focus .mark, .logo:active .mark,
    .logo img[data-brand-logo], .logo:hover img[data-brand-logo],
    .brand img, .brand:hover img,
    .art-brand img, .art-brand:hover img,
    img[data-brand-logo], img[data-brand-logo]:hover {
      transform: none !important;
      animation: none !important;
      transition: filter 0.2s ease !important;
    }

    /* Hide wordmark image & KHATAT text next to logo */
    img[data-brand-logo="text"],
    .brand-wordmark,
    [data-brand-name],
    #brandName {
      display: none !important;
    }
  `;
}

function getAdaptiveFilter(darkBg) {
  if (BASE_LOGO_IS_DARK) {
    return darkBg ? 'brightness(0) invert(1)' : 'none';
  }
  return darkBg ? 'none' : 'brightness(0)';
}

function adaptTextContrast() {
  // Intentionally a no-op: keep CSS theme text colors untouched
  if (!document.body) return;
  document.querySelectorAll('[data-adaptive-color]').forEach((el) => {
    el.removeAttribute('data-adaptive-color');
    el.style.removeProperty('color');
  });
}

function applyBrand() {
  const lang = getCurrentLang();
  const brandName = SITE_BRAND.name[lang] || SITE_BRAND.name.en;
  const unifiedUrl = (UNIFIED_LOGO_URL || '').trim();
  const logoSource = resolveBrandPath(unifiedUrl || SINGLE_LOGO_PATH);
  const bgCache = new WeakMap();

  injectStaticLogoStyle();
  adaptTextContrast();

  // Clear visible brand name text next to the logo
  document.querySelectorAll('[data-brand-name], #brandName').forEach((el) => {
    el.textContent = '';
  });

  // Apply the single logo to every logo target and adapt its color to the background behind it
  const logoTargets = document.querySelectorAll(
    'img[data-brand-logo]:not([data-brand-logo="text"]), .logo img:not(.brand-wordmark), .brand img:not(.brand-wordmark), .art-brand img:not(.brand-wordmark), img.brand-img'
  );

  logoTargets.forEach((img) => {
    if (img.getAttribute('data-brand-src-set') !== logoSource) {
      img.src = logoSource;
      img.setAttribute('data-brand-src-set', logoSource);
    }
    img.alt = brandName;

    const darkBg = isElementOnDarkBg(img, bgCache);
    img.setAttribute('data-logo-bg', darkBg ? 'dark' : 'light');
    img.style.setProperty('filter', getAdaptiveFilter(darkBg), 'important');
  });

  // Update document title if it contains {{BRAND}}
  if (document.title.includes('{{BRAND}}')) {
    document.title = document.title.replaceAll('{{BRAND}}', brandName);
  }

  // Update favicon
  const fav = unifiedUrl || SITE_BRAND.favicon;
  if (fav) {
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = resolveBrandPath(fav);
  }
}

let brandRafId = 0;
let brandTimerId = 0;
function scheduleApplyBrand() {
  if (brandRafId) cancelAnimationFrame(brandRafId);
  brandRafId = requestAnimationFrame(() => {
    applyBrand();
    if (brandTimerId) clearTimeout(brandTimerId);
    brandTimerId = setTimeout(applyBrand, 180);
  });
}

if (document.readyState !== 'loading') {
  applyBrand();
}
document.addEventListener('DOMContentLoaded', applyBrand);
window.addEventListener('load', applyBrand);
window.addEventListener('storage', scheduleApplyBrand);

if (typeof MutationObserver !== 'undefined') {
  const themeAttrFilter = ['data-theme', 'data-shop-theme', 'data-preview-theme', 'data-shop-scheme', 'class', 'style'];
  try {
    new MutationObserver(scheduleApplyBrand).observe(document.documentElement, {
      attributes: true,
      attributeFilter: themeAttrFilter
    });
  } catch (e) {}

  document.addEventListener('DOMContentLoaded', () => {
    if (document.body) {
      try {
        new MutationObserver(scheduleApplyBrand).observe(document.body, {
          attributes: true,
          attributeFilter: themeAttrFilter
        });
      } catch (e) {}
    }
  });
}

if (window.matchMedia) {
  try {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', scheduleApplyBrand);
  } catch (e) {}
}

window.applyBrand = applyBrand;
window.adaptTextContrast = adaptTextContrast;
window.SITE_BRAND = SITE_BRAND;
window.UNIFIED_LOGO_URL = UNIFIED_LOGO_URL;
