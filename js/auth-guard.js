/* =====================================================================
   KHATAT — auth-guard.js
   1) Blocks direct URL access to protected pages unless logged in (or guest).
   2) Loads & applies user theme + shop cosmetics directly from Supabase
      (instead of browser localStorage) before revealing the page.
   3) In Guest Mode, locks all interactive actions & prompts user to log in.
   Include <script src="../js/auth-guard.js"></script> in <head> of protected pages.
   ===================================================================== */
(function () {
  "use strict";

  var PUBLIC_PAGES = ["index.html", "login.html", "terms.html", "privacy.html", ""];
  var pageName = (location.pathname.split("/").pop() || "").toLowerCase();
  if (PUBLIC_PAGES.indexOf(pageName) !== -1) return;

  var CFG = window.APP_CONFIG || {};
  var SUPABASE_URL = CFG.SUPABASE_URL || "https://dpnwniwtkkskyyvktzts.supabase.co";
  var SUPABASE_ANON_KEY = CFG.SUPABASE_ANON_KEY || "sb_publishable_1_yQJ4HNHSVU2LoJix0lIg_GBev-9wd";
  var SDK_URLS = [
    "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2",
    "https://unpkg.com/@supabase/supabase-js@2"
  ];

  /* Hide protected page immediately until auth & theme check resolves */
  var guardStyle = document.createElement("style");
  guardStyle.id = "khatat-guard-style";
  guardStyle.textContent = "html.khatat-auth-pending body{visibility:hidden!important;}";
  document.head.appendChild(guardStyle);
  document.documentElement.classList.add("khatat-auth-pending");

  function getLang() {
    try {
      return localStorage.getItem("lang") === "ar" ? "ar" : "en";
    } catch (e) {
      return "en";
    }
  }

  function redirectToLogin() {
    var current = pageName + location.search + location.hash;
    location.replace("login.html?next=" + encodeURIComponent(current));
  }

  function revealPage() {
    document.documentElement.classList.remove("khatat-auth-pending");
  }

  function hasGuestSession() {
    try {
      var raw = localStorage.getItem("sp_guest_session");
      if (!raw) return false;
      var parsed = JSON.parse(raw);
      return Boolean(parsed && parsed.isGuest);
    } catch (e) {
      return false;
    }
  }

  function loadScript(url) {
    return new Promise(function (resolve) {
      var s = document.createElement("script");
      s.src = url;
      s.async = true;
      s.onload = function () { resolve(true); };
      s.onerror = function () { s.remove(); resolve(false); };
      document.head.appendChild(s);
    });
  }

  async function getSupabaseClient() {
    if (window.sb) return window.sb;
    for (var i = 0; !window.supabase && i < SDK_URLS.length; i++) {
      await loadScript(SDK_URLS[i]);
    }
    if (window.supabase && typeof window.supabase.createClient === "function") {
      window.sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        auth: { persistSession: true, autoRefreshToken: true }
      });
      return window.sb;
    }
    return null;
  }

  /* ===================== SUPABASE THEME & COSMETICS SYNC ===================== */
  async function loadAndApplyRemoteTheme(sb, user) {
    if (!sb || !user || !user.id) return;
    try {
      var res = await Promise.race([
        sb.from("user_state").select("data").eq("user_id", user.id).maybeSingle(),
        new Promise(function (resolve) { setTimeout(function () { resolve(null); }, 2500); })
      ]);

      var data = res && res.data && res.data.data ? res.data.data : null;
      window.__KHATAT_USER_STATE = data;

      var remoteTheme = (data && data.settings && data.settings.theme) ? String(data.settings.theme) : "";
      var remoteShop = (data && data.shop && typeof data.shop === "object") ? data.shop : null;

      var hasRemoteShop = !!(remoteShop && (
        (Array.isArray(remoteShop.owned) && remoteShop.owned.length > 0) ||
        (remoteShop.equipped && (remoteShop.equipped.theme || remoteShop.equipped.frame || remoteShop.equipped.badge || remoteShop.equipped.name)) ||
        (remoteShop.freezesCount > 0) ||
        (Array.isArray(remoteShop.wishlist) && remoteShop.wishlist.length > 0)
      ));

      if (!hasRemoteShop) {
        try {
          var legacyRaw = localStorage.getItem("brand_shop_state_v1_" + user.id) || localStorage.getItem("brand_shop_state_v1");
          if (legacyRaw) {
            var legacyShop = JSON.parse(legacyRaw);
            if (legacyShop && typeof legacyShop === "object" && (
              (Array.isArray(legacyShop.owned) && legacyShop.owned.length > 0) ||
              (legacyShop.equipped && (legacyShop.equipped.theme || legacyShop.equipped.frame || legacyShop.equipped.badge || legacyShop.equipped.name))
            )) {
              remoteShop = legacyShop;
              var mergedData = (data && typeof data === "object") ? Object.assign({}, data) : {};
              mergedData.shop = legacyShop;
              data = mergedData;
              window.__KHATAT_USER_STATE = data;
              sb.from("user_state").upsert(
                { user_id: user.id, data: mergedData, updated_at: new Date().toISOString() },
                { onConflict: "user_id" }
              ).then(function () {}, function () {});
            }
          }
        } catch (e) {}
      }

      var remoteEq = (remoteShop && remoteShop.equipped && typeof remoteShop.equipped === "object") ? remoteShop.equipped : {};

      window.__KHATAT_REMOTE_THEME = remoteTheme;
      window.__KHATAT_REMOTE_SHOP = remoteShop;

      var root = document.documentElement;
      if (remoteTheme) {
        root.setAttribute("data-theme", remoteTheme);
      } else if (!remoteEq.theme) {
        root.setAttribute("data-theme", "light");
      }

      if (remoteEq.theme) {
        root.setAttribute("data-shop-theme", remoteEq.theme);
      } else {
        root.removeAttribute("data-shop-theme");
      }

      if (window.BrandShopCosmetics && typeof window.BrandShopCosmetics.apply === "function") {
        window.BrandShopCosmetics.apply(user.id, remoteEq);
      }
    } catch (e) {}
  }

  /* ===================== GUEST MODE LOCK ===================== */
  function enableGuestLock() {
    var isAr = getLang() === "ar";
    var copy = isAr ? {
      banner: "بتتصفح كزائر. سجّل دخولك علشان تحفظ تغييراتك وتستخدم كل المميزات.",
      cta: "تسجيل الدخول",
      title: "سجّل دخولك للمتابعة",
      desc: "أنت بتتصفح كزائر. سجّل دخولك أو أنشئ حساب مجاني علشان تقدر تعدّل وتحفظ وتستخدم الميزة دي.",
      loginBtn: "سجّل دخولك دلوقتي",
      closeBtn: "كمّل التصفح"
    } : {
      banner: "Guest Mode (Read-Only) — Log in to save changes and unlock all features",
      cta: "Log in",
      title: "Sign in required",
      desc: "You are browsing in Guest Mode. Log in or create a free account to edit, save progress, and use this feature.",
      loginBtn: "Log in now",
      closeBtn: "Continue browsing"
    };

    function injectGuestUI() {
      if (document.getElementById("khatatGuestStyles")) return;

      var st = document.createElement("style");
      st.id = "khatatGuestStyles";
      st.textContent =
        "#khatat-guest-banner{position:fixed;bottom:16px;inset-inline:16px;max-width:680px;margin-inline:auto;z-index:9998;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 16px;border-radius:14px;background:#11101B;border:1px solid rgba(167,139,250,0.4);color:#F8FAFC;box-shadow:0 18px 42px rgba(0,0,0,0.55);font-family:system-ui,-apple-system,sans-serif;font-size:13.5px;}" +
        "#khatat-guest-banner .kg-btn{background:linear-gradient(135deg,#7C3AED,#9333EA);color:#fff;border:0;border-radius:999px;padding:7px 16px;font-weight:700;font-size:13px;cursor:pointer;white-space:nowrap;text-decoration:none;}" +
        "#khatat-guest-modal{position:fixed;inset:0;z-index:9999;display:none;place-items:center;padding:16px;background:rgba(7,6,11,0.78);backdrop-filter:blur(8px);}" +
        "#khatat-guest-modal.open{display:grid;}" +
        ".kg-dialog{width:min(420px,100%);background:#11101B;border:1px solid rgba(167,139,250,0.38);border-radius:20px;padding:24px;color:#F8FAFC;box-shadow:0 24px 60px rgba(0,0,0,0.65);text-align:center;font-family:system-ui,-apple-system,sans-serif;}" +
        ".kg-dialog h3{font-size:19px;margin-bottom:8px;}" +
        ".kg-dialog p{font-size:14px;color:#9EA4BA;line-height:1.6;margin-bottom:20px;}" +
        ".kg-actions{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;}" +
        ".kg-primary{background:linear-gradient(135deg,#7C3AED,#9333EA);color:#fff;border:0;border-radius:999px;padding:10px 22px;font-weight:700;font-size:14px;cursor:pointer;text-decoration:none;}" +
        ".kg-secondary{background:rgba(255,255,255,0.06);color:#F8FAFC;border:1px solid rgba(255,255,255,0.14);border-radius:999px;padding:10px 18px;font-size:14px;cursor:pointer;}";
      document.head.appendChild(st);

      var banner = document.createElement("div");
      banner.id = "khatat-guest-banner";
      banner.innerHTML =
        "<span>" + copy.banner + "</span>" +
        '<a href="login.html" class="kg-btn" id="kgBannerLogin">' + copy.cta + "</a>";
      document.body.appendChild(banner);

      var modal = document.createElement("div");
      modal.id = "khatat-guest-modal";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.innerHTML =
        '<div class="kg-dialog">' +
        "<h3>" + copy.title + "</h3>" +
        "<p>" + copy.desc + "</p>" +
        '<div class="kg-actions">' +
        '<a href="login.html" class="kg-primary" id="kgModalLogin">' + copy.loginBtn + "</a>" +
        '<button type="button" class="kg-secondary" id="kgModalClose">' + copy.closeBtn + "</button>" +
        "</div></div>";
      document.body.appendChild(modal);

      function goLogin(e) {
        e.preventDefault();
        try { localStorage.removeItem("sp_guest_session"); } catch (err) {}
        redirectToLogin();
      }
      document.getElementById("kgBannerLogin").addEventListener("click", goLogin);
      document.getElementById("kgModalLogin").addEventListener("click", goLogin);
      document.getElementById("kgModalClose").addEventListener("click", function () {
        modal.classList.remove("open");
      });
      modal.addEventListener("click", function (e) {
        if (e.target === modal) modal.classList.remove("open");
      });
    }

    function showGuestModal() {
      var modal = document.getElementById("khatat-guest-modal");
      if (modal) modal.classList.add("open");
    }

    function isAllowedInGuest(target) {
      if (!target || !target.closest) return false;
      if (target.closest("#khatat-guest-banner") || target.closest("#khatat-guest-modal")) return true;
      var anchor = target.closest("a[href]");
      if (anchor) {
        var href = anchor.getAttribute("href") || "";
        if (href && href !== "#") return true;
      }
      return false;
    }

    function blockGuestAction(e) {
      if (isAllowedInGuest(e.target)) return;
      var interactive = e.target.closest("button, input, select, textarea, form, [role='button'], [contenteditable='true']");
      if (!interactive) return;
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") e.stopImmediatePropagation();
      if (typeof interactive.blur === "function") interactive.blur();
      showGuestModal();
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", injectGuestUI);
    } else {
      injectGuestUI();
    }

    ["click", "submit", "change", "input"].forEach(function (evt) {
      document.addEventListener(evt, blockGuestAction, true);
    });
  }


  /* ===================== GLOBAL MESSAGE NOTIFICATIONS ===================== */
  function startGlobalMessageNotifier(sb, user) {
    if (!sb || !user || !user.id) return;
    if (window.__KHATAT_MSG_NOTIFIER_ACTIVE) return;
    window.__KHATAT_MSG_NOTIFIER_ACTIVE = true;

    var uid = user.id;
    var seenToastIds = {};
    var senderCache = {};
    var unreadMsgs = [];
    var readMapKey = "khatat_msg_read_map_" + uid;
    var lastCheckIso = new Date(Date.now() - 7 * 86400000).toISOString();
    var livePollIso = new Date().toISOString();
    var syncingNotifs = false;

    function getReadMap() {
      try {
        return JSON.parse(localStorage.getItem(readMapKey) || "{}") || {};
      } catch (e) {
        return {};
      }
    }

    function saveReadMap(map) {
      try {
        localStorage.setItem(readMapKey, JSON.stringify(map));
      } catch (e) {}
    }

    function isMessageRead(m) {
      if (!m || !m.sender_id || !m.created_at) return true;
      var map = getReadMap();
      var readTs = Number(map[m.sender_id] || map.__all__ || 0);
      var msgTs = Date.parse(m.created_at) || 0;
      return msgTs <= readTs;
    }

    function markSenderRead(senderId) {
      var map = getReadMap();
      map[senderId] = Date.now();
      saveReadMap(map);
      unreadMsgs = unreadMsgs.filter(function (m) { return m.sender_id !== senderId; });
      renderBellNotifications();
    }

    function markAllMessagesRead() {
      var map = getReadMap();
      map.__all__ = Date.now();
      saveReadMap(map);
      unreadMsgs = [];
      renderBellNotifications();
    }

    window.__KHATAT_MARK_SENDER_READ = markSenderRead;

    function escHtml(s) {
      return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
      });
    }

    function formatPreview(raw) {
      var s = String(raw || "").trim();
      var isAr = getLang() === "ar";
      if (s.indexOf("[[card|pomodoro|") === 0) return isAr ? "دعوة لجلسة تركيز" : "Focus session invite";
      if (s.indexOf("[[card|streak|") === 0) return isAr ? "شارك معك إنجازه وسلسلة التزامه" : "Shared their streak & XP";
      s = s.replace(/\[\[reply\|[^\]]*\]\]\s*/g, "").trim();
      if (s.length > 68) s = s.slice(0, 68) + "…";
      return s || (isAr ? "رسالة جديدة" : "New message");
    }

    function fmtShortTime(iso) {
      if (!iso) return "";
      try {
        var loc = getLang() === "ar" ? "ar-EG" : "en-US";
        return new Intl.DateTimeFormat(loc, { hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
      } catch (e) {
        return "";
      }
    }

    async function preloadSenders(ids) {
      var missing = ids.filter(function (id) { return id && !senderCache[id]; });
      if (!missing.length) return;
      try {
        var res = await sb.from("profiles").select("id,display_name,full_name").in("id", missing);
        if (!res.error && res.data) {
          res.data.forEach(function (p) {
            senderCache[p.id] = p.display_name || p.full_name || (getLang() === "ar" ? "صديق" : "A friend");
          });
        }
      } catch (e) {}
    }

    async function getSenderName(senderId) {
      if (senderCache[senderId]) return senderCache[senderId];
      await preloadSenders([senderId]);
      return senderCache[senderId] || (getLang() === "ar" ? "صديق" : "A friend");
    }

    function ensureBellStyles() {
      if (document.getElementById("khatatGlobalMsgStyle")) return;
      var st = document.createElement("style");
      st.id = "khatatGlobalMsgStyle";
      st.textContent =
        "#khatat-global-msg-wrap{position:fixed;bottom:20px;inset-inline-end:20px;z-index:10050;display:flex;flex-direction:column;gap:10px;max-width:min(360px,calc(100vw - 28px));pointer-events:none;}" +
        ".kgm-toast{pointer-events:auto;display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:16px;background:var(--surface,#151726);color:var(--tx,#F8FAFC);border:1px solid color-mix(in srgb,var(--pr,#5B5FEF) 45%,var(--bd,rgba(255,255,255,.14)));box-shadow:0 16px 38px rgba(0,0,0,.28);cursor:pointer;text-decoration:none;transform:translateY(14px);opacity:0;transition:transform .24s ease,opacity .24s ease;}" +
        ".kgm-toast.show{transform:translateY(0);opacity:1;}" +
        ".kgm-ic{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;flex-shrink:0;background:color-mix(in srgb,var(--pr,#5B5FEF) 16%,transparent);color:var(--pr,#5B5FEF);}" +
        ".kgm-body{min-width:0;flex:1;display:flex;flex-direction:column;gap:2px;}" +
        ".kgm-title{font-size:13px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}" +
        ".kgm-sub{font-size:12px;color:var(--tx2,#94A3B8);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}" +
        ".kgm-close{background:transparent;border:0;color:var(--tx2,#94A3B8);cursor:pointer;padding:4px;font-size:16px;line-height:1;border-radius:8px;}" +
        ".kgm-close:hover{color:var(--tx,#fff);background:rgba(148,163,184,.14);}" +
        ".kgm-bell-sec{display:flex;flex-direction:column;gap:6px;margin-bottom:8px;padding-bottom:8px;border-bottom:1px solid var(--bd,rgba(148,163,184,.2));}" +
        ".kgm-bell-head{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11.5px;font-weight:800;color:var(--pr,#5B5FEF);padding:2px 4px;}" +
        ".kgm-bell-clear{background:transparent;border:0;color:var(--tx2,#94A3B8);font-size:11px;font-weight:700;cursor:pointer;padding:2px 6px;border-radius:6px;}" +
        ".kgm-bell-clear:hover{color:var(--tx,#fff);background:rgba(148,163,184,.14);}" +
        ".kgm-bell-item{display:flex;align-items:center;gap:10px;width:100%;text-align:start;padding:9px 10px;border-radius:12px;border:1px solid color-mix(in srgb,var(--pr,#5B5FEF) 24%,var(--bd,rgba(148,163,184,.2)));background:color-mix(in srgb,var(--pr,#5B5FEF) 8%,var(--surface,transparent));color:var(--tx,#fff);cursor:pointer;transition:background .15s;}" +
        ".kgm-bell-item:hover{background:color-mix(in srgb,var(--pr,#5B5FEF) 15%,var(--surface,transparent));}" +
        ".kgm-bell-dot{width:8px;height:8px;border-radius:999px;background:var(--pr,#5B5FEF);flex-shrink:0;}" +
        ".kgm-bell-tx{min-width:0;flex:1;display:flex;flex-direction:column;gap:2px;}" +
        ".kgm-bell-tx strong{font-size:12.5px;font-weight:800;display:flex;justify-content:space-between;gap:6px;}" +
        ".kgm-bell-tx small{font-size:11.5px;color:var(--tx2,#94A3B8);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}";
      document.head.appendChild(st);
    }

    function renderBellNotifications() {
      ensureBellStyles();
      var listEl = document.getElementById("notifList");
      var countEl = document.getElementById("notifCount");
      var btnEl = document.getElementById("notifBtn");
      if (!listEl) return;

      var bySender = {};
      unreadMsgs.forEach(function (m) {
        if (isMessageRead(m)) return;
        var sid = m.sender_id;
        if (!bySender[sid]) {
          bySender[sid] = { latest: m, count: 1 };
        } else {
          bySender[sid].count++;
          if ((m.created_at || "") > (bySender[sid].latest.created_at || "")) {
            bySender[sid].latest = m;
          }
        }
      });

      var groups = Object.keys(bySender).map(function (sid) { return bySender[sid]; });
      groups.sort(function (a, b) {
        return String(b.latest.created_at || "").localeCompare(String(a.latest.created_at || ""));
      });

      var totalUnread = groups.reduce(function (acc, g) { return acc + g.count; }, 0);

      var slot = document.getElementById("kgmBellSlot");
      if (!groups.length) {
        if (slot) slot.remove();
      } else {
        if (!slot) {
          slot = document.createElement("div");
          slot.id = "kgmBellSlot";
          slot.className = "kgm-bell-sec";
          var onlyEmpty = listEl.children.length === 1 && listEl.firstElementChild && listEl.firstElementChild.classList.contains("db-empty");
          if (onlyEmpty) listEl.innerHTML = "";
          listEl.insertBefore(slot, listEl.firstChild);
        }
        var isAr = getLang() === "ar";
        var html = '<div class="kgm-bell-head"><span>' + escHtml(isAr ? "رسائل جديدة (" + totalUnread + ")" : "New Messages (" + totalUnread + ")") + '</span>' +
          '<button type="button" class="kgm-bell-clear" id="kgmClearAllBtn">' + escHtml(isAr ? "تحديد الكل كمقروء" : "Mark all read") + '</button></div>';

        groups.forEach(function (g) {
          var m = g.latest;
          var nm = senderCache[m.sender_id] || (isAr ? "صديق" : "Friend");
          var badge = g.count > 1 ? (" (" + g.count + ")") : "";
          html += '<button type="button" class="kgm-bell-item" data-kgm-sender="' + escHtml(m.sender_id) + '">' +
            '<span class="kgm-bell-dot"></span>' +
            '<span class="kgm-bell-tx">' +
              '<strong><span>' + escHtml(nm + badge) + '</span><span style="font-weight:600;opacity:.75">' + escHtml(fmtShortTime(m.created_at)) + '</span></strong>' +
              '<small>' + escHtml(formatPreview(m.content)) + '</small>' +
            '</span>' +
          '</button>';
        });

        slot.innerHTML = html;
        var clearBtn = document.getElementById("kgmClearAllBtn");
        if (clearBtn) {
          clearBtn.onclick = function (e) {
            e.stopPropagation();
            markAllMessagesRead();
          };
        }
        slot.querySelectorAll("[data-kgm-sender]").forEach(function (b) {
          b.onclick = function (e) {
            e.stopPropagation();
            var sid = b.getAttribute("data-kgm-sender");
            markSenderRead(sid);
            location.href = "friends.html?chat=" + encodeURIComponent(sid);
          };
        });
      }

      if (countEl) {
        var otherItems = Array.prototype.filter.call(listEl.children, function (el) {
          return el.id !== "kgmBellSlot" && !el.classList.contains("db-empty");
        }).length;
        var combined = totalUnread + otherItems;
        countEl.textContent = String(combined);
        countEl.style.display = combined > 0 ? "" : "none";
      }
      if (btnEl) {
        btnEl.classList.toggle("has-dot", totalUnread > 0 || (countEl && Number(countEl.textContent) > 0));
      }
    }

    function ensureToastContainer() {
      ensureBellStyles();
      var wrap = document.getElementById("khatat-global-msg-wrap");
      if (wrap) return wrap;
      wrap = document.createElement("div");
      wrap.id = "khatat-global-msg-wrap";
      wrap.setAttribute("aria-live", "polite");
      document.body.appendChild(wrap);
      return wrap;
    }

    function playGentleChime() {
      try {
        var Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        var ctx = new Ctx();
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(740, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(980, ctx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.23);
      } catch (e) {}
    }

    async function handleIncomingMessage(m, showPopup) {
      if (!m || !m.id || m.receiver_id !== uid || m.sender_id === uid) return;
      if (isMessageRead(m)) return;

      if (pageName === "friends.html" && window.__KHATAT_ACTIVE_CHAT_FRIEND_ID === m.sender_id) {
        markSenderRead(m.sender_id);
        return;
      }

      if (!unreadMsgs.some(function (x) { return String(x.id) === String(m.id); })) {
        unreadMsgs.push(m);
      }
      if (m.created_at && m.created_at > livePollIso) livePollIso = m.created_at;

      var senderName = await getSenderName(m.sender_id);
      renderBellNotifications();

      if (!showPopup) return;
      var key = String(m.id);
      if (seenToastIds[key]) return;
      seenToastIds[key] = true;

      var isAr = getLang() === "ar";
      var title = isAr ? ("رسالة جديدة من " + senderName) : ("New message from " + senderName);
      var preview = formatPreview(m.content);

      var wrap = ensureToastContainer();
      var card = document.createElement("div");
      card.className = "kgm-toast";
      card.innerHTML =
        '<div class="kgm-ic"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div>' +
        '<div class="kgm-body">' +
          '<div class="kgm-title">' + escHtml(title) + '</div>' +
          '<div class="kgm-sub">' + escHtml(preview) + '</div>' +
        '</div>' +
        '<button type="button" class="kgm-close" aria-label="Close">&times;</button>';

      card.addEventListener("click", function (e) {
        if (e.target.closest(".kgm-close")) {
          e.stopPropagation();
          card.classList.remove("show");
          setTimeout(function () { card.remove(); }, 240);
          return;
        }
        markSenderRead(m.sender_id);
        location.href = "friends.html?chat=" + encodeURIComponent(m.sender_id);
      });

      wrap.appendChild(card);
      requestAnimationFrame(function () { card.classList.add("show"); });
      playGentleChime();

      setTimeout(function () {
        card.classList.remove("show");
        setTimeout(function () { if (card.parentNode) card.remove(); }, 260);
      }, 6500);
    }

    async function loadStoredUnreadFromSupabase() {
      if (syncingNotifs) return;
      syncingNotifs = true;
      try {
        var res = await sb
          .from("friend_messages")
          .select("id,sender_id,receiver_id,content,created_at")
          .eq("receiver_id", uid)
          .gt("created_at", lastCheckIso)
          .order("created_at", { ascending: false })
          .limit(40);

        if (!res.error && res.data && res.data.length) {
          var unread = res.data.filter(function (m) { return !isMessageRead(m); });
          var senderIds = unread.map(function (m) { return m.sender_id; });
          await preloadSenders(senderIds);
          unreadMsgs = unread;
          if (res.data[0] && res.data[0].created_at > livePollIso) {
            livePollIso = res.data[0].created_at;
          }
          renderBellNotifications();
        }
      } catch (e) {} finally {
        syncingNotifs = false;
      }
    }

    function attachListeners() {
      var listEl = document.getElementById("notifList");
      if (listEl && window.MutationObserver) {
        var obsLock = false;
        var obs = new MutationObserver(function () {
          if (obsLock) return;
          if (unreadMsgs.length && !document.getElementById("kgmBellSlot")) {
            obsLock = true;
            renderBellNotifications();
            setTimeout(function () { obsLock = false; }, 50);
          }
        });
        obs.observe(listEl, { childList: true });
      }

      loadStoredUnreadFromSupabase();

      try {
        var chName = pageName === "friends.html" ? "friends-global-notif" : "friends-realtime";
        sb.channel(chName)
          .on("postgres_changes", { event: "INSERT", schema: "public", table: "friend_messages", filter: "receiver_id=eq." + uid }, function (payload) {
            handleIncomingMessage(payload && payload.new, true);
          })
          .on("broadcast", { event: "new_msg" }, function (payload) {
            handleIncomingMessage(payload && payload.payload && payload.payload.msg, true);
          })
          .subscribe();
      } catch (e) {}

      setInterval(async function () {
        if (document.visibilityState !== "visible") return;
        try {
          var res = await sb
            .from("friend_messages")
            .select("id,sender_id,receiver_id,content,created_at")
            .eq("receiver_id", uid)
            .gt("created_at", livePollIso)
            .order("created_at", { ascending: true })
            .limit(10);
          if (!res.error && res.data && res.data.length) {
            for (var i = 0; i < res.data.length; i++) {
              await handleIncomingMessage(res.data[i], true);
            }
          }
        } catch (e) {}
      }, 4000);
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", attachListeners);
    } else {
      attachListeners();
    }
  }


  /* ===================== FIRST-TIME WELCOME MODAL ===================== */
  function showFirstTimeWelcomeModal(sb, user) {
    if (!user || !user.id) return;
    var uid = String(user.id);
    var storageKey = "khatat_welcome_v1_seen_" + uid;

    try {
      if (localStorage.getItem(storageKey) === "1") return;
    } catch (e) {}

    if (user.user_metadata && user.user_metadata.khatat_welcome_v1_seen) {
      try { localStorage.setItem(storageKey, "1"); } catch (e) {}
      return;
    }

    var COPY = {
      ar: {
        dir: "rtl",
        badge: "KHATAT · Beta v1.0",
        langBtn: "English",
        closeAria: "إغلاق",
        title: "أهلاً بيك في خطّاط (KHATAT) – الإصدار الأول v1.0",
        p1: "سعداء بانضمامك لخطّاط، مساحتك المتكاملة اللي بتجمع كل الأدوات اللي محتاجها علشان تنظّم دراستك، وتدير مهامك، وتتابع تطوّرك الأكاديمي والشخصي من مكان واحد.",
        p2: "خطّاط معمول علشان يساعدك تذاكر بشكل أذكى، وتنظّم وقتك بكفاءة أكبر، وتحول أهدافك اليومية لإنجازات حقيقية.",
        listHeading: "إيه اللي تقدر تعمله على خطّاط؟",
        items: [
          ["نظّم وقتك وأولوياتك:", " خطّط ليومك وأسبوعك، وحدد أهدافك، وتابع عاداتك، ونظّم جلسات التركيز والمراجعة."],
          ["ذاكر واتعلّم بطريقتك:", " اجمع محاضراتك وأفكارك في مساحة الملاحظات، واستخدم Code Hub لتنظيم تدريباتك ومشروعاتك البرمجية."],
          ["تابع تقدّمك وكافئ إنجازاتك:", " اجمع نقاط الخبرة (XP) والعملات الافتراضية مع كل مهمة تنجزها، وارفع مستواك وافتح ثيمات وإضافات جديدة من المتجر."],
          ["اتواصل ونافس أصحابك:", " اتواصل مع أصحابك، وتابع ترتيبك في لوحة المتصدرين، وشاركهم تجربة دراسية أكتر تفاعلاً وتحفيزًا."]
        ],
        noteTitle: "ملاحظة مهمة بخصوص الإصدار الحالي",
        noteLines: [
          "خطّاط حاليًا في إصداره الأول (Beta v1.0)، ودي البداية اللي بنبني عليها علشان نقدم تجربة أفضل وأكثر تكاملاً.",
          "لسه شغالين على تطوير المنصة وتحسين أدائها وإضافة مميزات جديدة بشكل مستمر. علشان كده، ممكن تلاحظ بعض القيود في الأداء أو تلاقي مميزات لسه تحت التطوير.",
          "رأيك يفرق معانا. أي ملاحظة أو اقتراح منك بيساعدنا نفهم احتياجاتك بشكل أفضل، ونكتشف إيه اللي محتاج يتطور، ونبني تجربة تستحق تكون جزء من يومك الدراسي."
        ],
        closingTitle: "ابدأ رحلتك مع خطّاط",
        closingLines: [
          "ابدأ بإضافة أول مهمة ليك، واستكشف الأدوات المتاحة، وظبّط ملفك الشخصي علشان تكون جاهز تبدأ رحلتك.",
          "إحنا بنوفّرلك الأدوات، وإنت بتصنع تقدّمك.",
          "نتمنالك تجربة مميزة ومليانة إنجازات."
        ],
        sign: "فريق KHATAT — We Make Progress Happen.",
        cta: "ابدأ رحلتك الآن"
      },
      en: {
        dir: "ltr",
        badge: "KHATAT · Beta v1.0",
        langBtn: "العربية",
        closeAria: "Close",
        title: "Welcome to KHATAT – First Release v1.0",
        p1: "We're glad to have you on KHATAT, your all-in-one digital space designed to help you organize your studies, manage your tasks, and track your academic and personal progress — all in one place.",
        p2: "KHATAT is built to help you study smarter, manage your time more effectively, and turn your daily goals into meaningful achievements.",
        listHeading: "What can you do with KHATAT?",
        items: [
          ["Organize Your Time & Priorities:", " Plan your days and weeks, set goals, track your habits, and manage your focus and revision sessions."],
          ["Study & Learn Your Way:", " Keep your lectures and ideas organized in your Notes workspace, and use Code Hub to manage your coding exercises and programming projects."],
          ["Track Your Progress & Earn Rewards:", " Earn Experience Points (XP) and virtual coins as you complete tasks, level up, and unlock new themes and add-ons from the Store."],
          ["Connect & Compete with Friends:", " Stay connected with your friends, track your position on the Leaderboard, and enjoy a more interactive and motivating study experience together."]
        ],
        noteTitle: "Important Notice About This Release",
        noteLines: [
          "KHATAT is currently running its first release (Beta v1.0). This is the foundation we're building on to deliver a better and more complete experience.",
          "We're continuously working to improve the platform, enhance its performance, and introduce new features. As a result, you may experience certain performance limitations or find some features that are still under development.",
          "Your feedback matters. Every suggestion and observation helps us better understand your needs, identify areas for improvement, and build an experience that truly deserves a place in your daily academic life."
        ],
        closingTitle: "Your Journey with KHATAT Starts Here",
        closingLines: [
          "Start by adding your first task, explore the available tools, and complete your profile to get ready.",
          "We provide the tools. You make the progress.",
          "We wish you a productive experience and a journey full of achievements."
        ],
        sign: "KHATAT Team — We Make Progress Happen.",
        cta: "Start Your Journey"
      }
    };

    function getActiveLang() {
      var l = (document.documentElement.lang || localStorage.getItem("lang") || "en").toLowerCase();
      return l.indexOf("ar") === 0 ? "ar" : "en";
    }

    function markSeen() {
      try { localStorage.setItem(storageKey, "1"); } catch (e) {}
      try {
        if (sb && sb.auth && typeof sb.auth.updateUser === "function") {
          sb.auth.updateUser({ data: { khatat_welcome_v1_seen: true } }).catch(function () {});
        }
      } catch (e) {}
    }

    function ensureFontsLoaded() {
      if (!document.querySelector('link[href*="fonts.css"]')) {
        var lnk = document.createElement("link");
        lnk.rel = "stylesheet";
        lnk.href = "../css/fonts.css";
        document.head.appendChild(lnk);
      }
    }

    function renderModal() {
      if (document.getElementById("khatatWelcomeModal")) return;
      ensureFontsLoaded();

      if (!document.getElementById("khatat-welcome-style")) {
        var st = document.createElement("style");
        st.id = "khatat-welcome-style";
        st.textContent =
          "@keyframes kwmItemIn{from{opacity:0;transform:translate3d(0,12px,0);}to{opacity:1;transform:none;}}" +
          "#khatatWelcomeModal{position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;padding:18px;background:radial-gradient(circle at 50% 25%,rgba(124,58,237,.22),rgba(7,6,11,.82) 65%);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);opacity:0;transition:opacity .32s cubic-bezier(.22,1,.36,1);}" +
          "#khatatWelcomeModal.open{opacity:1;}" +
          ".kwm-card{width:min(660px,100%);max-height:90vh;overflow-y:auto;background:var(--surface,#11101B);color:var(--tx,var(--ink,#F8FAFC));border:1px solid var(--bd,rgba(255,255,255,.12));border-top-color:rgba(167,139,250,.38);border-radius:24px;padding:28px 28px 24px;box-shadow:0 32px 80px rgba(0,0,0,.58),inset 0 1px 0 rgba(255,255,255,.08);position:relative;transform:translate3d(0,22px,0) scale(.96);opacity:0;transition:transform .42s cubic-bezier(.22,1,.36,1),opacity .34s cubic-bezier(.22,1,.36,1);}" +
          "#khatatWelcomeModal.open .kwm-card{transform:translate3d(0,0,0) scale(1);opacity:1;}" +
          ".kwm-card[data-lang='en']{font-family:var(--font-ui,system-ui,-apple-system,'Segoe UI',sans-serif);line-height:1.68;}" +
          ".kwm-card[data-lang='ar']{font-family:'Thmanyah Serif Display','Noto Naskh Arabic',var(--font-ui,system-ui,sans-serif);line-height:1.85;}" +
          ".kwm-card[data-lang='ar'] *{letter-spacing:0 !important;}" +
          ".kwm-title,.kwm-subhead,.kwm-closing strong{font-family:'Butler','Thmanyah Serif Display',Georgia,'Noto Naskh Arabic',serif;}" +
          ".kwm-card[data-lang='ar'] .kwm-title,.kwm-card[data-lang='ar'] .kwm-subhead,.kwm-card[data-lang='ar'] .kwm-closing strong{font-family:'Thmanyah Serif Display','Noto Naskh Arabic',Georgia,serif;}" +
          "#khatatWelcomeModal.open .kwm-anim{animation:kwmItemIn .48s cubic-bezier(.22,1,.36,1) both;animation-delay:var(--d,0s);}" +
          "html[data-motion='reduce'] #khatatWelcomeModal,html[data-motion='reduce'] .kwm-card,html[data-motion='reduce'] .kwm-anim{animation:none !important;transition:none !important;transform:none !important;opacity:1 !important;}" +
          "@media (prefers-reduced-motion:reduce){#khatatWelcomeModal,.kwm-card,.kwm-anim{animation:none !important;transition:none !important;transform:none !important;opacity:1 !important;}}" +
          ".kwm-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:16px;}" +
          ".kwm-top-actions{display:flex;align-items:center;gap:8px;}" +
          ".kwm-badge{display:inline-flex;align-items:center;gap:6px;padding:5px 13px;border-radius:999px;font-size:12px;font-weight:700;background:var(--prs,rgba(124,58,237,.16));color:var(--pr,#A78BFA);border:1px solid color-mix(in srgb,var(--pr,#7C3AED) 32%,transparent);}" +
          ".kwm-lang{height:34px;padding:0 12px;border-radius:10px;border:1px solid var(--bd,rgba(255,255,255,.12));background:var(--surface-2,rgba(255,255,255,.04));color:inherit;font-size:12.5px;font-weight:600;cursor:pointer;transition:border-color .18s,background-color .18s;}" +
          ".kwm-lang:hover{border-color:var(--pr,#7C3AED);background:var(--prs,rgba(124,58,237,.14));}" +
          ".kwm-close{width:34px;height:34px;border-radius:10px;border:1px solid var(--bd,rgba(255,255,255,.12));background:var(--surface-2,rgba(255,255,255,.04));color:var(--tx2,inherit);cursor:pointer;display:grid;place-items:center;transition:background-color .18s,border-color .18s,color .18s,transform .22s cubic-bezier(.22,1,.36,1);}" +
          ".kwm-close svg{width:16px;height:16px;display:block;transition:transform .22s cubic-bezier(.22,1,.36,1);}" +
          ".kwm-close:hover{background:var(--prs,rgba(124,58,237,.16));border-color:var(--pr,#7C3AED);color:var(--tx,#fff);}" +
          ".kwm-close:hover svg{transform:rotate(90deg);}" +
          ".kwm-title{font-size:clamp(1.2rem,2.4vw,1.55rem);font-weight:800;margin:0 0 12px;line-height:1.4;}" +
          ".kwm-p{margin:0 0 10px;font-size:14px;color:var(--tx2,var(--muted,#CBD5E1));}" +
          ".kwm-subhead{font-size:15px;font-weight:700;margin:14px 0 8px;color:var(--tx,var(--ink,#F8FAFC));}" +
          ".kwm-list{margin:0 0 16px;padding-inline-start:20px;display:flex;flex-direction:column;gap:8px;font-size:13.8px;color:var(--tx2,var(--muted,#CBD5E1));}" +
          ".kwm-list li strong{color:var(--tx,var(--ink,#F8FAFC));}" +
          ".kwm-note{background:var(--surface-2,rgba(255,255,255,.04));border:1px solid var(--bd,rgba(255,255,255,.1));border-inline-start:3px solid var(--pr,#7C3AED);border-radius:14px;padding:14px 16px;margin-bottom:16px;}" +
          ".kwm-note h4{margin:0 0 6px;font-size:14px;font-weight:800;color:var(--pr,#A78BFA);}" +
          ".kwm-note p{margin:0 0 6px;font-size:13.2px;color:var(--tx2,var(--muted,#CBD5E1));}" +
          ".kwm-note p:last-child{margin-bottom:0;}" +
          ".kwm-closing{font-size:13.8px;margin-bottom:18px;color:var(--tx2,var(--muted,#CBD5E1));}" +
          ".kwm-closing strong{display:block;font-size:15px;margin-bottom:6px;color:var(--tx,var(--ink,#F8FAFC));}" +
          ".kwm-sign{display:block;margin-top:8px;font-weight:700;color:var(--pr,#A78BFA);font-size:13.5px;}" +
          ".kwm-actions{display:flex;justify-content:flex-end;}" +
          ".kwm-btn{padding:11px 26px;border:0;border-radius:999px;background:var(--pr,#7C3AED);color:var(--on-pr,#fff);font-size:14px;font-weight:700;cursor:pointer;box-shadow:0 10px 26px rgba(124,58,237,.38);transition:transform .18s cubic-bezier(.22,1,.36,1),filter .18s,box-shadow .18s;}" +
          ".kwm-btn:hover{transform:translateY(-2px);filter:brightness(1.07);box-shadow:0 14px 32px rgba(124,58,237,.48);}";
        document.head.appendChild(st);
      }

      var currentModalLang = getActiveLang();
      var overlay = document.createElement("div");
      overlay.id = "khatatWelcomeModal";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.setAttribute("aria-labelledby", "kwmTitle");

      function buildCardHtml(lang) {
        var c = COPY[lang] || COPY.en;
        var listHtml = c.items.map(function (it, idx) {
          return '<li class="kwm-anim" style="--d:' + (0.16 + idx * 0.05).toFixed(2) + 's"><strong>' + it[0] + '</strong>' + it[1] + '</li>';
        }).join("");
        var noteHtml = c.noteLines.map(function (ln) { return "<p>" + ln + "</p>"; }).join("");
        var closingHtml = c.closingLines.join("<br>");

        return (
          '<div class="kwm-card" data-lang="' + lang + '" dir="' + c.dir + '">' +
            '<div class="kwm-top kwm-anim" style="--d:0.03s">' +
              '<span class="kwm-badge" dir="ltr">' + c.badge + '</span>' +
              '<div class="kwm-top-actions">' +
                '<button type="button" class="kwm-lang" id="kwmLangBtn">' + c.langBtn + '</button>' +
                '<button type="button" class="kwm-close" id="kwmCloseBtn" aria-label="' + c.closeAria + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button>' +
              '</div>' +
            '</div>' +
            '<h2 class="kwm-title kwm-anim" id="kwmTitle" style="--d:0.07s">' + c.title + '</h2>' +
            '<p class="kwm-p kwm-anim" style="--d:0.10s">' + c.p1 + '</p>' +
            '<p class="kwm-p kwm-anim" style="--d:0.12s">' + c.p2 + '</p>' +
            '<h3 class="kwm-subhead kwm-anim" style="--d:0.14s">' + c.listHeading + '</h3>' +
            '<ul class="kwm-list">' + listHtml + '</ul>' +
            '<div class="kwm-note kwm-anim" style="--d:0.36s">' +
              '<h4>' + c.noteTitle + '</h4>' +
              noteHtml +
            '</div>' +
            '<div class="kwm-closing kwm-anim" style="--d:0.42s">' +
              '<strong>' + c.closingTitle + '</strong>' +
              closingHtml +
              '<span class="kwm-sign" dir="auto">' + c.sign + '</span>' +
            '</div>' +
            '<div class="kwm-actions kwm-anim" style="--d:0.47s">' +
              '<button type="button" class="kwm-btn" id="kwmStartBtn">' + c.cta + '</button>' +
            '</div>' +
          '</div>'
        );
      }

      function closeModal() {
        markSeen();
        overlay.classList.remove("open");
        setTimeout(function () {
          if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
        }, 280);
      }

      function bindModalEvents() {
        var startBtn = document.getElementById("kwmStartBtn");
        var closeBtn = document.getElementById("kwmCloseBtn");
        var langBtn = document.getElementById("kwmLangBtn");
        if (startBtn) startBtn.addEventListener("click", closeModal);
        if (closeBtn) closeBtn.addEventListener("click", closeModal);
        if (langBtn) {
          langBtn.addEventListener("click", function () {
            currentModalLang = currentModalLang === "ar" ? "en" : "ar";
            overlay.innerHTML = buildCardHtml(currentModalLang);
            bindModalEvents();
          });
        }
      }

      overlay.innerHTML = buildCardHtml(currentModalLang);
      document.body.appendChild(overlay);
      bindModalEvents();

      requestAnimationFrame(function () {
        overlay.classList.add("open");
      });

      overlay.addEventListener("click", function (e) {
        if (e.target === overlay) closeModal();
      });
      document.addEventListener("keydown", function onKey(e) {
        if (e.key === "Escape") {
          document.removeEventListener("keydown", onKey);
          closeModal();
        }
      });
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", renderModal);
    } else {
      renderModal();
    }
  }


  /* ===================== FLOATING SUPPORT BUTTON ===================== */
  function initFloatingSupportButton() {
    var path = (window.location.pathname || "").toLowerCase();
    var page = path.split("/").pop() || "";
    if (page === "contact.html" || page === "login.html" || page === "index.html" || !page) return;

    function mountFab() {
      if (document.getElementById("khatatSupportFab") || !document.body) return;

      if (!document.getElementById("khatat-support-fab-style")) {
        var st = document.createElement("style");
        st.id = "khatat-support-fab-style";
        st.textContent =
          "#khatatSupportFab{position:fixed;bottom:24px;inset-inline-end:24px;z-index:9500;display:inline-flex;align-items:center;gap:9px;padding:11px 16px;border-radius:999px;background:var(--pr,#5B5FEF);color:var(--on-pr,#fff);text-decoration:none;font-family:var(--font-ui,'Segoe UI',sans-serif);font-size:13px;font-weight:700;box-shadow:0 12px 30px rgba(15,17,26,.28),0 0 0 1px rgba(255,255,255,.16) inset;opacity:0;transform:translate3d(0,16px,0) scale(.92);pointer-events:none;transition:opacity .28s cubic-bezier(.22,1,.36,1),transform .28s cubic-bezier(.22,1,.36,1),filter .18s;}" +
          "#khatatSupportFab.visible{opacity:1;transform:translate3d(0,0,0) scale(1);pointer-events:auto;}" +
          "#khatatSupportFab:hover{filter:brightness(1.08);transform:translate3d(0,-2px,0) scale(1.02);}" +
          "#khatatSupportFab svg{width:18px;height:18px;flex-shrink:0;display:block;}" +
          "@media (max-width:600px){#khatatSupportFab{bottom:18px;inset-inline-end:16px;padding:12px;border-radius:50%;}#khatatSupportFab .ksf-lbl{display:none;}}";
        document.head.appendChild(st);
      }

      var isAr = (document.documentElement.lang || localStorage.getItem("lang") || "").toLowerCase().indexOf("ar") === 0;
      var label = isAr ? "تواصل معنا" : "Support";

      var fab = document.createElement("a");
      fab.id = "khatatSupportFab";
      fab.href = "contact.html";
      fab.setAttribute("aria-label", label);
      fab.setAttribute("title", label);
      fab.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M3 18v-6a9 9 0 0 1 18 0v6"></path>' +
          '<path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path>' +
        '</svg>' +
        '<span class="ksf-lbl">' + label + '</span>';

      document.body.appendChild(fab);

      function checkBottom() {
        var mainEl = document.querySelector(".db-main");
        var winSh = document.documentElement.scrollHeight;
        var winIh = window.innerHeight;
        var winAtBottom = winSh <= winIh + 40 || (window.scrollY + winIh >= winSh - 220);

        var mainAtBottom = false;
        if (mainEl && mainEl.scrollHeight > mainEl.clientHeight + 40) {
          mainAtBottom = mainEl.scrollTop + mainEl.clientHeight >= mainEl.scrollHeight - 220;
        }

        fab.classList.toggle("visible", winAtBottom || mainAtBottom);
      }

      window.addEventListener("scroll", checkBottom, { passive: true });
      window.addEventListener("resize", checkBottom, { passive: true });
      var mainEl = document.querySelector(".db-main");
      if (mainEl) mainEl.addEventListener("scroll", checkBottom, { passive: true });
      setTimeout(checkBottom, 250);
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mountFab);
    } else {
      mountFab();
    }
  }


  /* ===================== ENSURE CONTACT LINK IN SIDEBAR ===================== */
  function ensureContactNavLink() {
    function getContactLabel() {
      var isAr = (document.documentElement.lang || localStorage.getItem("lang") || "").toLowerCase().indexOf("ar") === 0;
      return isAr ? "تواصل معنا" : "Feedback";
    }

    function syncLabel() {
      var link = document.querySelector('#side a[href="contact.html"], .db-side a[href="contact.html"]');
      if (!link) return;
      var lbl = link.querySelector("[data-contact-nav-lbl]");
      if (!lbl) return;
      var text = getContactLabel();
      link.setAttribute("data-label", text);
      lbl.textContent = text;
    }

    function inject() {
      var side = document.getElementById("side") || document.querySelector(".db-side");
      if (!side) return;
      if (side.querySelector('a[href="contact.html"]')) {
        syncLabel();
        return;
      }

      var label = getContactLabel();
      var a = document.createElement("a");
      a.className = "n";
      a.href = "contact.html";
      a.setAttribute("data-label", label);
      a.innerHTML =
        '<span class="n-ic"><svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></span>' +
        '<span class="n-lbl"><span data-contact-nav-lbl="1">' + label + '</span></span>';

      var shopLink = side.querySelector('a[href="shop.html"]');
      if (shopLink && shopLink.parentNode) {
        shopLink.parentNode.insertBefore(a, shopLink.nextSibling);
      } else {
        var spacer = side.querySelector(".sp-flex");
        if (spacer && spacer.parentNode) spacer.parentNode.insertBefore(a, spacer);
        else side.appendChild(a);
      }

      if (typeof MutationObserver !== "undefined" && !document.documentElement.__khatatContactLangObs) {
        document.documentElement.__khatatContactLangObs = true;
        new MutationObserver(syncLabel).observe(document.documentElement, {
          attributes: true,
          attributeFilter: ["lang"]
        });
      }
      window.addEventListener("storage", syncLabel);
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", inject);
    } else {
      inject();
    }
  }



  /* ===================== EXPANDABLE ANIMATED SEARCH (MOBILE / TABLET) ===================== */
  function initExpandableSearch() {
    if (!document.getElementById("khatat-expand-search-css")) {
      var st = document.createElement("style");
      st.id = "khatat-expand-search-css";
      st.textContent =
        "@media (max-width: 900px) {" +
          ".db-nav { overflow: visible; }" +
          ".db-nav > :not(.db-search) {" +
            "transition: flex-basis .28s cubic-bezier(.22,1,.36,1), max-width .28s cubic-bezier(.22,1,.36,1), opacity .2s ease, margin .28s ease, padding .28s ease;" +
          "}" +
          ".db-nav .db-search.is-collapsible {" +
            "transition: flex-basis .34s cubic-bezier(.22,1,.36,1), width .34s cubic-bezier(.22,1,.36,1), max-width .34s cubic-bezier(.22,1,.36,1), min-width .34s cubic-bezier(.22,1,.36,1), padding .28s ease !important;" +
          "}" +
          ".db-nav .db-search.is-collapsible:not(.is-expanded) {" +
            "flex: 0 0 38px !important; width: 38px !important; min-width: 38px !important; max-width: 38px !important;" +
            "height: 38px !important; padding: 0 !important; gap: 0 !important; overflow: hidden !important; cursor: pointer;" +
            "justify-content: center !important; border-radius: 999px !important;" +
          "}" +
          ".db-nav .db-search.is-collapsible:not(.is-expanded) input," +
          ".db-nav .db-search.is-collapsible:not(.is-expanded) input[type='search'] {" +
            "flex: 0 0 0px !important; width: 0 !important; min-width: 0 !important; padding: 0 !important;" +
            "border-color: transparent !important; background: transparent !important; box-shadow: none !important;" +
            "opacity: 0 !important; pointer-events: none !important;" +
          "}" +
          ".db-nav .db-search.is-collapsible:not(.is-expanded) kbd," +
          ".db-nav .db-search.is-collapsible:not(.is-expanded) #qKbd," +
          ".db-nav .db-search.is-collapsible:not(.is-expanded) .q-clear," +
          ".db-nav .db-search.is-collapsible:not(.is-expanded) #qClear {" +
            "display: none !important;" +
          "}" +
          ".db-nav .db-search.is-collapsible:not(.is-expanded) .db-search-btn," +
          ".db-nav .db-search.is-collapsible:not(.is-expanded) #searchIco {" +
            "position: static !important; inset: auto !important; transform: none !important;" +
            "margin: 0 auto !important; flex: 0 0 auto !important;" +
          "}" +
          ".db-nav.search-expanded { gap: 0 !important; }" +
          ".db-nav.search-expanded > :not(.db-search) {" +
            "flex: 0 0 0px !important; width: 0 !important; min-width: 0 !important; max-width: 0px !important;" +
            "opacity: 0 !important; padding-inline: 0 !important; margin: 0 !important;" +
            "border-width: 0 !important; overflow: hidden !important; pointer-events: none !important;" +
          "}" +
          ".db-nav .db-search.is-collapsible.is-expanded {" +
            "flex: 1 1 100% !important; width: 100% !important; min-width: 0 !important; max-width: 100% !important;" +
            "margin-inline: 0 !important; overflow: visible !important;" +
          "}" +
          ".db-nav .db-search.is-collapsible.is-expanded input," +
          ".db-nav .db-search.is-collapsible.is-expanded input[type='search'] {" +
            "flex: 1 1 auto !important; width: 100% !important; opacity: 1 !important; pointer-events: auto !important;" +
            "transition: opacity .24s ease .08s;" +
          "}" +
          ".db-nav .db-search.is-collapsible.is-expanded .db-search-pop {" +
            "width: 100% !important; min-width: 0 !important; inset-inline: 0 !important;" +
          "}" +
        "}" +
        "@media (max-width: 600px) {" +
          ".db-nav .db-search.is-collapsible:not(.is-expanded) { flex: 0 0 34px !important; width: 34px !important; min-width: 34px !important; max-width: 34px !important; height: 34px !important; }" +
        "}" +
        "@media (max-width: 480px) {" +
          ".db-nav .db-search.is-collapsible:not(.is-expanded) { flex: 0 0 32px !important; width: 32px !important; min-width: 32px !important; max-width: 32px !important; height: 32px !important; }" +
        "}";
      document.head.appendChild(st);
    }

    function bind() {
      var box = document.getElementById("searchBox") || document.querySelector(".db-nav .db-search");
      if (!box || box.__khatatExpandBound) return;
      box.__khatatExpandBound = true;
      box.classList.add("is-collapsible");

      var nav = box.closest(".db-nav");
      var input = box.querySelector('input[type="search"], input');
      var btn = box.querySelector("#searchIco, .db-search-btn");
      var clearBtn = box.querySelector("#qClear, .q-clear");
      var blurTimer = 0;

      function isCompact() { return window.innerWidth <= 900; }

      function expand() {
        if (!isCompact()) return;
        clearTimeout(blurTimer);
        box.classList.add("is-expanded");
        if (nav) nav.classList.add("search-expanded");
        if (input) {
          setTimeout(function () {
            try { input.focus(); } catch (e) {}
          }, 70);
        }
      }

      function collapse() {
        clearTimeout(blurTimer);
        box.classList.remove("is-expanded");
        if (nav) nav.classList.remove("search-expanded");
        if (input && document.activeElement === input) {
          try { input.blur(); } catch (e) {}
        }
      }

      window.__khatatCollapseSearch = collapse;

      box.addEventListener("click", function (e) {
        if (isCompact() && !box.classList.contains("is-expanded")) {
          e.preventDefault();
          e.stopPropagation();
          expand();
        }
      });

      if (btn) {
        btn.addEventListener("click", function (e) {
          if (isCompact() && !box.classList.contains("is-expanded")) {
            e.preventDefault();
            e.stopPropagation();
            expand();
          }
        });
      }

      if (clearBtn) {
        clearBtn.addEventListener("click", function () {
          clearTimeout(blurTimer);
        });
      }

      if (input) {
        input.addEventListener("keydown", function (e) {
          if (e.key === "Escape" && isCompact() && box.classList.contains("is-expanded")) {
            collapse();
          } else if (e.key === "Enter" && isCompact() && box.classList.contains("is-expanded")) {
            var pop = box.querySelector(".db-search-pop");
            if (!pop || !pop.classList.contains("open")) {
              setTimeout(collapse, 120);
            }
          }
        });
        input.addEventListener("blur", function () {
          if (!isCompact() || !box.classList.contains("is-expanded")) return;
          clearTimeout(blurTimer);
          blurTimer = setTimeout(function () {
            if (!box.contains(document.activeElement) && !input.value.trim()) {
              collapse();
            }
          }, 180);
        });
      }

      document.addEventListener("click", function (e) {
        if (isCompact() && box.classList.contains("is-expanded") && !box.contains(e.target)) {
          collapse();
        }
      });

      window.addEventListener("resize", function () {
        if (!isCompact() && box.classList.contains("is-expanded")) {
          collapse();
        }
      });
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", bind);
    } else {
      bind();
    }
  }

  /* ===================== PER-PAGE FIRST-VISIT GUIDE MODAL ===================== */
  function showPageGuideModal(user) {
    if (!user || !user.id) return;
    var path = (window.location.pathname || "").toLowerCase();
    var page = path.split("/").pop() || "";
    if (!page || page === "login.html" || page === "index.html" || page === "contact.html") return;

    var uid = String(user.id);
    var storageKey = "khatat_guide_v1_" + uid + "_" + page;
    try {
      if (localStorage.getItem(storageKey) === "1") return;
    } catch (e) {}

    var GUIDES = {
      "dashboard.html": {
        ar: {
          badge: "دليل الصفحة · لوحة التحكم",
          title: "أهلاً بيك في لوحة التحكم",
          desc: "دي مساحتك الرئيسية لمتابعة كل تفاصيل يومك الدراسي، من المهام والأهداف للعادات وجلسات التركيز.",
          how: "إزاي تستخدمها؟",
          steps: [
            "أضف مهامك اليومية السريعة، أو افتح المخطط الذكي (Smart Planner) ونظّم جدولك باستخدام طرق العرض الخمسة المتاحة.",
            "استخدم مؤقت التركيز (Focus Timer) لمتابعة وقت مذاكرتك، واجمع نقاط الخبرة (XP) والعملات مع كل جلسة.",
            "تابع تطوّرك من خلال الأهداف الذكية (SMART Goals) ومتتبع العادات (Habits)، وراجع أداءك في التحليلات (Analytics)."
          ]
        },
        en: {
          badge: "Page Guide · Dashboard",
          title: "Welcome to Your Dashboard",
          desc: "Your central hub for managing your academic life, from daily tasks and goals to habits and focus sessions.",
          how: "How to use it:",
          steps: [
            "Add quick daily tasks or open the Smart Planner to organize your schedule using five available views.",
            "Use the Focus Timer to track your study sessions and earn XP and Coins as you go.",
            "Monitor your progress through SMART Goals and Habits, and review your performance in Analytics."
          ]
        }
      },
      "notes.html": {
        ar: {
          badge: "دليل الصفحة · الملاحظات",
          title: "مساحة الملاحظات الذكية",
          desc: "مكان منظم لحفظ محاضراتك، ملخصاتك، وأفكارك الدراسية والرجوع لها في أي وقت.",
          how: "إزاي تستخدمها؟",
          steps: [
            "اضغط على ملاحظة جديدة واكتب عنوان المادة أو المحاضرة.",
            "نظّم ملاحظاتك بالتصنيفات والألوان عشان تلاقيها بسرعة وقت المراجعة.",
            "استخدم البحث الفوري للوصول لأي كلمة جوه ملاحظاتك."
          ]
        },
        en: {
          badge: "Page Guide · Notes",
          title: "Smart Notes Workspace",
          desc: "A clean space to save your lecture notes, summaries, and study ideas anytime.",
          how: "How to use it:",
          steps: [
            "Click New Note and title it by course or lecture.",
            "Organize notes with tags and colors for quick revision.",
            "Use instant search to find any keyword inside your notes."
          ]
        }
      },
      "code-hub.html": {
        ar: {
          badge: "دليل الصفحة · مساحة البرمجة",
          title: "أهلاً بيك في مساحة البرمجة (Code Hub)",
          desc: "مكتبة مجمعة لأهم مواقع محررات الأكواد الأونلاين والكورسات والمصادر البرمجية اللي هتحتاجها في دراستك.",
          how: "إزاي تستخدمها؟",
          steps: [
            "تصفح أو ابحث عن محررات الأكواد الأونلاين عشان تكتب وتجرّب الكود مباشرة من المتصفح من غير تثبيت برامج.",
            "اكتشف الكورسات والمنصات التعليمية المتاحة حسب المسار أو اللغة اللي بتتعلمها.",
            "افتح أي محرر أو كورس بضغطة واحدة وابدأ تطبيق عملي على طول."
          ]
        },
        en: {
          badge: "Page Guide · Code Hub",
          title: "Welcome to Code Hub",
          desc: "A curated directory of online code editors, sandboxes, and programming courses to support your studies.",
          how: "How to use it:",
          steps: [
            "Browse or search online code editors to write and run code directly in your browser without extra setup.",
            "Explore recommended programming courses and learning platforms by track or language.",
            "Launch any editor or course in one click and start practicing right away."
          ]
        }
      },
      "friends.html": {
        ar: {
          badge: "دليل الصفحة · الأصدقاء",
          title: "دائرة الأصدقاء والشات المباشر",
          desc: "اتواصل مع زملائك، تابع نشاطهم الدراسي، وشجّعوا بعض على الاستمرار.",
          how: "إزاي تستخدمها؟",
          steps: [
            "ابحث عن أصحابك بالاسم أو الـ ID وابعتلهم طلب صداقة.",
            "افتح الشات مع أي صديق للتواصل الفوري (الرسائل بتوصل لايف وإشعاراتها بتظهرلك في أي صفحة).",
            "شاركهم رحلة المذاكرة وتابع حالاتهم اليومية."
          ]
        },
        en: {
          badge: "Page Guide · Friends",
          title: "Friends & Live Chat",
          desc: "Connect with classmates, follow each other's study momentum, and stay motivated together.",
          how: "How to use it:",
          steps: [
            "Search for friends by name or ID and send a friend request.",
            "Open any friend's chat to message in real time with instant notifications across the site.",
            "Stay accountable and share your daily study streak."
          ]
        }
      },
      "leaderboards.html": {
        ar: {
          badge: "دليل الصفحة · لوحات الترتيب",
          title: "لوحات الترتيب والمنافسة",
          desc: "شوف ترتيبك وسط أصحابك أو طلاب كليتك أو كل مستخدمي المنصة.",
          how: "إزاي تستخدمها؟",
          steps: [
            "بدّل بين تبويب الكل، الأصدقاء، أو الكلية عشان تشوف ترتيبك.",
            "رتب القائمة حسب نقاط الـ XP أو أيام الالتزام أو المستوى أو العملات.",
            "تقدر تضيف أصدقاء جدد مباشرة من جوه اللوحة."
          ]
        },
        en: {
          badge: "Page Guide · Leaderboards",
          title: "Leaderboards",
          desc: "See where you rank among your friends, your college, or all KHATAT students.",
          how: "How to use it:",
          steps: [
            "Switch between Global, Friends, and College tabs.",
            "Sort rankings by XP, Streak, Level, or Coins.",
            "Add new friends directly from the leaderboard list."
          ]
        }
      },
      "shop.html": {
        ar: {
          badge: "دليل الصفحة · المتجر",
          title: "متجر المكافآت والثيمات",
          desc: "حوّل تعبك في المذاكرة لمكافآت حقيقية تفتحلك شكل مميز لحسابك.",
          how: "إزاي تستخدمها؟",
          steps: [
            "اجمع عملات (Coins) من إكمال المهام وجلسات التركيز.",
            "اشترِ ثيمات ألوان جديدة، إطارات للصورة، أو شارات تميز (Badges).",
            "فعّل أي عنصر اشتريته بضغطة واحدة عشان يتطبق على الموقع فوراً."
          ]
        },
        en: {
          badge: "Page Guide · Shop",
          title: "Rewards & Themes Shop",
          desc: "Turn your study consistency into rewards that customize your workspace.",
          how: "How to use it:",
          steps: [
            "Earn Coins by completing tasks and focus sessions.",
            "Unlock custom color themes, avatar frames, and profile badges.",
            "Equip any unlocked item in one click to apply it across the site."
          ]
        }
      },
      "profile.html": {
        ar: {
          badge: "دليل الصفحة · الملف الشخصي",
          title: "ملفك الشخصي وإنجازاتك",
          desc: "بطاقتك الدراسية اللي بتعرض مستواك، كليتك، أوسمتك، وإحصائياتك.",
          how: "إزاي تستخدمها؟",
          steps: [
            "عدّل اسمك، كليتك، ونبذتك الشخصية عشان أصحابك يتعرفوا عليك.",
            "انسخ الـ ID الشخصي بتاعك وابعته لأصحابك لإضافتك.",
            "استعرض شاراتك وإطاراتك المفعلة من المتجر."
          ]
        },
        en: {
          badge: "Page Guide · Profile",
          title: "Your Profile & Achievements",
          desc: "Your student card showcasing your level, college, badges, and progress stats.",
          how: "How to use it:",
          steps: [
            "Update your name, college, and bio so classmates can recognize you.",
            "Copy your Personal ID to share with friends.",
            "Showcase your unlocked badges and equipped frames."
          ]
        }
      },
      "settings.html": {
        ar: {
          badge: "دليل الصفحة · الإعدادات",
          title: "إعدادات الحساب والتجربة",
          desc: "خصّص شكل الموقع وسلوكه على مزاجك في كل الصفحات.",
          how: "إزاي تستخدمها؟",
          steps: [
            "بدّل بين العربية والإنجليزية، وبين الوضع الفاتح والغامق.",
            "اتحكم في كثافة العرض ووضع الحركة السريع لو تحب تجربة أخف.",
            "اضبط أهدافك الأسبوعية وساعات المذاكرة اليومية الافتراضية."
          ]
        },
        en: {
          badge: "Page Guide · Settings",
          title: "Account & Experience Settings",
          desc: "Customize how KHATAT looks and behaves across every page.",
          how: "How to use it:",
          steps: [
            "Switch between English and Arabic, or Light and Dark mode.",
            "Adjust Layout Density and Reduced Motion for a faster feel.",
            "Set your default weekly goals and daily study hours."
          ]
        }
      }
    };

    var guideData = GUIDES[page];
    if (!guideData) return;

    function getLang() {
      var l = (document.documentElement.lang || localStorage.getItem("lang") || "en").toLowerCase();
      return l.indexOf("ar") === 0 ? "ar" : "en";
    }

    function markSeen() {
      try { localStorage.setItem(storageKey, "1"); } catch (e) {}
    }

    function openGuide() {
      if (document.getElementById("khatatWelcomeModal")) {
        setTimeout(openGuide, 450);
        return;
      }
      if (document.getElementById("khatatPageGuideModal")) return;

      if (!document.querySelector('link[href*="fonts.css"]')) {
        var lnk = document.createElement("link");
        lnk.rel = "stylesheet";
        lnk.href = "../css/fonts.css";
        document.head.appendChild(lnk);
      }

      if (!document.getElementById("khatat-guide-style")) {
        var st = document.createElement("style");
        st.id = "khatat-guide-style";
        st.textContent =
          "@keyframes kpgItemIn{from{opacity:0;transform:translate3d(0,10px,0);}to{opacity:1;transform:none;}}" +
          "#khatatPageGuideModal{position:fixed;inset:0;z-index:9990;display:flex;align-items:center;justify-content:center;padding:18px;background:radial-gradient(circle at 50% 25%,rgba(124,58,237,.18),rgba(7,6,11,.76) 65%);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);opacity:0;transition:opacity .28s cubic-bezier(.22,1,.36,1);}" +
          "#khatatPageGuideModal.open{opacity:1;}" +
          ".kpg-card{width:min(540px,100%);max-height:88vh;overflow-y:auto;background:var(--surface,#11101B);color:var(--tx,var(--ink,#F8FAFC));border:1px solid var(--bd,rgba(255,255,255,.12));border-top-color:rgba(167,139,250,.36);border-radius:22px;padding:24px 24px 20px;box-shadow:0 28px 70px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.08);position:relative;transform:translate3d(0,18px,0) scale(.96);opacity:0;transition:transform .38s cubic-bezier(.22,1,.36,1),opacity .3s cubic-bezier(.22,1,.36,1);}" +
          "#khatatPageGuideModal.open .kpg-card{transform:translate3d(0,0,0) scale(1);opacity:1;}" +
          ".kpg-card[data-lang='en']{font-family:var(--font-ui,system-ui,-apple-system,'Segoe UI',sans-serif);line-height:1.65;}" +
          ".kpg-card[data-lang='ar']{font-family:'Thmanyah Serif Display','Noto Naskh Arabic',var(--font-ui,system-ui,sans-serif);line-height:1.85;}" +
          ".kpg-card[data-lang='ar'] *{letter-spacing:0 !important;}" +
          ".kpg-title,.kpg-how{font-family:'Butler','Thmanyah Serif Display',Georgia,'Noto Naskh Arabic',serif;}" +
          ".kpg-card[data-lang='ar'] .kpg-title,.kpg-card[data-lang='ar'] .kpg-how{font-family:'Thmanyah Serif Display','Noto Naskh Arabic',Georgia,serif;}" +
          "#khatatPageGuideModal.open .kpg-anim{animation:kpgItemIn .42s cubic-bezier(.22,1,.36,1) both;animation-delay:var(--d,0s);}" +
          "html[data-motion='reduce'] #khatatPageGuideModal,html[data-motion='reduce'] .kpg-card,html[data-motion='reduce'] .kpg-anim{animation:none !important;transition:none !important;transform:none !important;opacity:1 !important;}" +
          ".kpg-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;}" +
          ".kpg-top-actions{display:flex;align-items:center;gap:8px;}" +
          ".kpg-badge{display:inline-flex;align-items:center;gap:6px;padding:4px 12px;border-radius:999px;font-size:12px;font-weight:700;background:var(--prs,rgba(124,58,237,.16));color:var(--pr,#A78BFA);border:1px solid color-mix(in srgb,var(--pr,#7C3AED) 30%,transparent);}" +
          ".kpg-lang{height:32px;padding:0 11px;border-radius:9px;border:1px solid var(--bd,rgba(255,255,255,.12));background:var(--surface-2,rgba(255,255,255,.04));color:inherit;font-size:12px;font-weight:600;cursor:pointer;}" +
          ".kpg-lang:hover{border-color:var(--pr,#7C3AED);background:var(--prs,rgba(124,58,237,.14));}" +
          ".kpg-close{width:32px;height:32px;border-radius:9px;border:1px solid var(--bd,rgba(255,255,255,.12));background:var(--surface-2,rgba(255,255,255,.04));color:var(--tx2,inherit);cursor:pointer;display:grid;place-items:center;transition:background-color .18s,border-color .18s,color .18s;}" +
          ".kpg-close svg{width:15px;height:15px;display:block;transition:transform .22s cubic-bezier(.22,1,.36,1);}" +
          ".kpg-close:hover{background:var(--prs,rgba(124,58,237,.16));border-color:var(--pr,#7C3AED);color:var(--tx,#fff);}" +
          ".kpg-close:hover svg{transform:rotate(90deg);}" +
          ".kpg-title{font-size:clamp(1.15rem,2.2vw,1.4rem);font-weight:800;margin:0 0 8px;}" +
          ".kpg-desc{font-size:13.8px;color:var(--tx2,var(--muted,#CBD5E1));margin:0 0 14px;}" +
          ".kpg-how{font-size:14.5px;font-weight:700;margin:0 0 10px;color:var(--tx,var(--ink,#F8FAFC));}" +
          ".kpg-steps{list-style:none;margin:0 0 18px;padding:0;display:flex;flex-direction:column;gap:9px;}" +
          ".kpg-steps li{display:flex;align-items:flex-start;gap:10px;padding:10px 12px;border-radius:12px;background:var(--surface-2,rgba(255,255,255,.04));border:1px solid var(--bd,rgba(255,255,255,.08));font-size:13.5px;color:var(--tx2,var(--muted,#CBD5E1));}" +
          ".kpg-num{width:22px;height:22px;border-radius:50%;background:var(--pr,#7C3AED);color:var(--on-pr,#fff);font-size:11.5px;font-weight:800;display:grid;place-items:center;flex-shrink:0;margin-top:2px;}" +
          ".kpg-actions{display:flex;justify-content:flex-end;}" +
          ".kpg-btn{padding:10px 22px;border:0;border-radius:999px;background:var(--pr,#7C3AED);color:var(--on-pr,#fff);font-size:13.5px;font-weight:700;cursor:pointer;box-shadow:0 8px 22px rgba(124,58,237,.34);transition:transform .18s,filter .18s;}" +
          ".kpg-btn:hover{transform:translateY(-1px);filter:brightness(1.06);}";
        document.head.appendChild(st);
      }

      var curLang = getLang();
      var overlay = document.createElement("div");
      overlay.id = "khatatPageGuideModal";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.setAttribute("aria-labelledby", "kpgTitle");

      function renderHtml(lang) {
        var g = guideData[lang] || guideData.en;
        var isAr = lang === "ar";
        var stepsHtml = g.steps.map(function (s, idx) {
          return '<li class="kpg-anim" style="--d:' + (0.14 + idx * 0.06).toFixed(2) + 's"><span class="kpg-num">' + (idx + 1) + '</span><span>' + s + '</span></li>';
        }).join("");

        return (
          '<div class="kpg-card" data-lang="' + lang + '" dir="' + (isAr ? "rtl" : "ltr") + '">' +
            '<div class="kpg-top kpg-anim" style="--d:0.03s">' +
              '<span class="kpg-badge">' + g.badge + '</span>' +
              '<div class="kpg-top-actions">' +
                '<button type="button" class="kpg-lang" id="kpgLangBtn">' + (isAr ? "English" : "العربية") + '</button>' +
                '<button type="button" class="kpg-close" id="kpgCloseBtn" aria-label="' + (isAr ? "إغلاق" : "Close") + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button>' +
              '</div>' +
            '</div>' +
            '<h2 class="kpg-title kpg-anim" id="kpgTitle" style="--d:0.06s">' + g.title + '</h2>' +
            '<p class="kpg-desc kpg-anim" style="--d:0.09s">' + g.desc + '</p>' +
            '<h3 class="kpg-how kpg-anim" style="--d:0.12s">' + g.how + '</h3>' +
            '<ul class="kpg-steps">' + stepsHtml + '</ul>' +
            '<div class="kpg-actions kpg-anim" style="--d:0.34s">' +
              '<button type="button" class="kpg-btn" id="kpgOkBtn">' + (isAr ? "فهمت، يلا نبدأ" : "Got it, let's go") + '</button>' +
            '</div>' +
          '</div>'
        );
      }

      function closeGuide() {
        markSeen();
        overlay.classList.remove("open");
        setTimeout(function () {
          if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
        }, 250);
      }

      function bindEvents() {
        var okBtn = document.getElementById("kpgOkBtn");
        var closeBtn = document.getElementById("kpgCloseBtn");
        var langBtn = document.getElementById("kpgLangBtn");
        if (okBtn) okBtn.addEventListener("click", closeGuide);
        if (closeBtn) closeBtn.addEventListener("click", closeGuide);
        if (langBtn) {
          langBtn.addEventListener("click", function () {
            curLang = curLang === "ar" ? "en" : "ar";
            overlay.innerHTML = renderHtml(curLang);
            bindEvents();
          });
        }
      }

      overlay.innerHTML = renderHtml(curLang);
      document.body.appendChild(overlay);
      bindEvents();

      requestAnimationFrame(function () {
        overlay.classList.add("open");
      });

      overlay.addEventListener("click", function (e) {
        if (e.target === overlay) closeGuide();
      });
      document.addEventListener("keydown", function onKey(e) {
        if (e.key === "Escape") {
          document.removeEventListener("keydown", onKey);
          closeGuide();
        }
      });
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", openGuide);
    } else {
      openGuide();
    }
  }

  /* ===================== AUTH CHECK ===================== */
  (async function verifyAccess() {
    try {
      var sb = await getSupabaseClient();
      if (sb) {
        var res = await sb.auth.getSession();
        if (res && res.data && res.data.session) {
          var user = res.data.session.user;
          await loadAndApplyRemoteTheme(sb, user);
          revealPage();
          startGlobalMessageNotifier(sb, user);
          showFirstTimeWelcomeModal(sb, user);
          initFloatingSupportButton();
          ensureContactNavLink();
  initExpandableSearch();
          showPageGuideModal(user);
          sb.auth.onAuthStateChange(function (event) {
            if (event === "SIGNED_OUT" && !hasGuestSession()) {
              window.__KHATAT_USER_STATE = null;
              window.__KHATAT_REMOTE_THEME = "";
              window.__KHATAT_REMOTE_SHOP = null;
              redirectToLogin();
            }
          });
          return;
        }
      }
    } catch (e) {}

    if (hasGuestSession()) {
      revealPage();
      enableGuestLock();
      return;
    }

    redirectToLogin();
  })();
})();
