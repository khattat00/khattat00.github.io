/* =====================================================================
   KHATAT — contact.js (Formspree Feedback & Contact Handler)
   ===================================================================== */
(function () {
  "use strict";

  var D = {
    en: {
      skip: "Skip to content",
      "a.menu": "Open menu",
      "a.notif": "Notifications",
      "a.collapse": "Collapse sidebar",
      "notif.title": "Notifications",
      "notif.clear": "Clear",
      "top.pill": "Beta v1.0 Feedback",
      "nav.command": "Main Menu",
      "nav.dash": "Dashboard",
      "nav.planner": "Smart Planner",
      "nav.goals": "SMART Goals",
      "nav.habits": "Habits",
      "nav.focus": "Focus Mode",
      "nav.analytics": "Analytics",
      "nav.reviews": "Reviews",
      "nav.workspace": "Workspace",
      "nav.notes": "Notes",
      "nav.code": "Code Hub",
      "nav.community": "Community",
      "nav.friends": "Friends",
      "nav.leaderboards": "Leaderboards",
      "nav.shop": "Shop",
      "nav.contact": "Feedback",
      "nav.collapse": "Collapse",
      "nav.settings": "Settings",
      "nav.logout": "Sign out",
      "lvl.word": "Level",
      "me": "Student",
      "hero.badge": "KHATAT Beta v1.0",
      "hero.title": "Send Us Your Feedback",
      "hero.sub": "Have a feature idea, found a bug, or want to share your experience? Every message helps us make KHATAT better.",
      "hero.back": "Back to Dashboard",
      "form.heading": "Write a Message",
      "form.hint": "Delivered directly via Formspree",
      "form.catLabel": "Message Type",
      "cat.suggestion": "Suggestion",
      "cat.bug": "Bug Report",
      "cat.performance": "Performance",
      "cat.general": "General",
      "form.name": "Your Name",
      "form.email": "Email Address",
      "form.subject": "Subject",
      "form.message": "Message",
      "form.send": "Send Message",
      "form.sending": "Sending…",
      "ph.name": "Youssef Mahmoud",
      "ph.email": "you@example.com",
      "ph.subject": "Short summary of your message",
      "ph.message": "Tell us what you noticed, what worked well, or what we should improve...",
      "tips.title": "Tips for Fast Help",
      "tips.t1": "Mention the page name (e.g., Planner, Shop, Friends, Code Hub).",
      "tips.t2": "Describe the steps that caused the issue if you are reporting a bug.",
      "tips.t3": "Share your device or browser if it is a layout or display issue.",
      "hist.title": "Your Recent Messages",
      "hist.sub": "Messages sent from this browser appear here for your reference.",
      "hist.empty": "No messages sent yet.",
      "err.fields": "Please fill in your name, a valid email, subject, and message.",
      "err.formspreeId": "Replace YOUR_FORMSPREE_ID in contact.html with your Formspree form ID first.",
      "err.fail": "Could not send your message right now. Please try again.",
      "ok.sent": "Your message has been sent! Thank you for helping us improve KHATAT."
    },
    ar: {
      skip: "تخطي إلى المحتوى",
      "a.menu": "فتح القائمة",
      "a.notif": "الإشعارات",
      "a.collapse": "تصغير القائمة",
      "notif.title": "الإشعارات",
      "notif.clear": "مسح",
      "top.pill": "ملاحظات الإصدار التجريبي v1.0",
      "nav.command": "القائمة",
      "nav.dash": "لوحة التحكم",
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
      "nav.leaderboards": "لوحات الترتيب",
      "nav.shop": "المتجر",
      "nav.contact": "تواصل معنا",
      "nav.collapse": "تصغير القائمة",
      "nav.settings": "الإعدادات",
      "nav.logout": "تسجيل الخروج",
      "lvl.word": "المستوى",
      "me": "طالب",
      "hero.badge": "خطّاط · Beta v1.0",
      "hero.title": "ابعتلنا رأيك أو ملاحظاتك",
      "hero.sub": "عندك اقتراح لميزة جديدة، واجهت مشكلة، أو حابب تشاركنا تجربتك؟ كل رسالة بتساعدنا نطوّر خطّاط للأفضل.",
      "hero.back": "الرجوع للوحة التحكم",
      "form.heading": "اكتب رسالتك",
      "form.hint": "بتوصل مباشرة عبر Formspree",
      "form.catLabel": "نوع الرسالة",
      "cat.suggestion": "اقتراح ميزة",
      "cat.bug": "إبلاغ عن مشكلة",
      "cat.performance": "مشكلة أداء",
      "cat.general": "استفسار عام",
      "form.name": "الاسم",
      "form.email": "البريد الإلكتروني",
      "form.subject": "عنوان الرسالة",
      "form.message": "تفاصيل الرسالة",
      "form.send": "إرسال الرسالة",
      "form.sending": "جاري الإرسال…",
      "ph.name": "يوسف محمود",
      "ph.email": "you@example.com",
      "ph.subject": "ملخص سريع لرسالتك",
      "ph.message": "احكيلنا عن المشكلة أو الاقتراح أو تجربتك مع المنصة...",
      "tips.title": "نصائح لرد أسرع",
      "tips.t1": "اذكر اسم الصفحة (زي المخطط، المتجر، الأصدقاء، مساحة البرمجة).",
      "tips.t2": "اشرح الخطوات اللي حصلت قبل المشكلة لو بتبلغ عن خطأ.",
      "tips.t3": "وضّح نوع الجهاز أو المتصفح لو المشكلة في الشكل أو العرض.",
      "hist.title": "رسائلك الأخيرة",
      "hist.sub": "الرسائل اللي بعتها من المتصفح ده بتظهر هنا كمرجع ليك.",
      "hist.empty": "لسه ما بعتش أي رسائل.",
      "err.fields": "من فضلك املأ الاسم وبريد إلكتروني صحيح والعنوان والرسالة.",
      "err.formspreeId": "بدّل YOUR_FORMSPREE_ID في ملف contact.html بكود الفورم الخاص بيك من Formspree الأول.",
      "err.fail": "تعذّر إرسال الرسالة دلوقتي. جرّب تاني بعد شوية.",
      "ok.sent": "تم إرسال رسالتك بنجاح! شكراً لمساعدتك في تطوير خطّاط."
    }
  };

  function getLang() {
    var l = (document.documentElement.lang || localStorage.getItem("lang") || "en").toLowerCase();
    return l.indexOf("ar") === 0 ? "ar" : "en";
  }

  function t(key) {
    var lang = getLang();
    return (D[lang] && D[lang][key]) || D.en[key] || key;
  }

  function applyI18n() {
    var lang = getLang();
    var dict = D[lang] || D.en;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-ph");
      if (dict[k]) el.setAttribute("placeholder", dict[k]);
    });
    document.querySelectorAll("[data-i18n-label]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-label");
      if (dict[k]) el.setAttribute("data-label", dict[k]);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-aria");
      if (dict[k]) el.setAttribute("aria-label", dict[k]);
    });
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  function wireShell() {
    var burger = document.getElementById("burger");
    var side = document.getElementById("side");
    var scrim = document.getElementById("scrim");
    var collapseBtn = document.getElementById("sideCollapseBtn");

    function setMobileSide(open) {
      if (!side) return;
      side.classList.toggle("open", open);
      if (scrim) scrim.classList.toggle("open", open);
      if (burger) burger.setAttribute("aria-expanded", String(Boolean(open)));
    }

    if (burger) {
      burger.setAttribute("aria-expanded", "false");
      burger.addEventListener("click", function () {
        setMobileSide(!side || !side.classList.contains("open"));
      });
    }
    if (scrim) {
      scrim.addEventListener("click", function () { setMobileSide(false); });
    }
    if (side) {
      side.addEventListener("click", function (e) {
        if (e.target.closest("a.n")) setMobileSide(false);
      });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && side && side.classList.contains("open")) {
        setMobileSide(false);
      }
    });
    if (window.matchMedia) {
      var mq = window.matchMedia("(min-width: 961px)");
      var onDesktop = function (ev) { if (ev.matches) setMobileSide(false); };
      if (typeof mq.addEventListener === "function") mq.addEventListener("change", onDesktop);
    }

    if (collapseBtn) {
      collapseBtn.addEventListener("click", function () {
        var next = !document.documentElement.classList.contains("side-collapsed");
        document.documentElement.classList.toggle("side-collapsed", next);
        try {
          localStorage.setItem("brand_sidebar_collapsed", next ? "1" : "0");
          localStorage.setItem("brand_side_collapsed", next ? "1" : "0");
        } catch (e) {}
      });
    }

    var notifBtn = document.getElementById("notifBtn");
    var notifPop = document.getElementById("notifPop");
    if (notifBtn && notifPop) {
      notifBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        notifPop.classList.toggle("open");
      });
      document.addEventListener("click", function (e) {
        if (notifPop.classList.contains("open") && !notifPop.contains(e.target) && !notifBtn.contains(e.target)) {
          notifPop.classList.remove("open");
        }
      });
      var closeNotif = document.getElementById("closeNotif");
      if (closeNotif) {
        closeNotif.addEventListener("click", function () { notifPop.classList.remove("open"); });
      }
    }

    var outBtn = document.getElementById("logoutBtn");
    if (outBtn) {
      outBtn.addEventListener("click", async function () {
        try {
          if (window.sb && window.sb.auth) await window.sb.auth.signOut();
        } catch (e) {}
        try { localStorage.removeItem("sp_guest_session"); } catch (e) {}
        window.location.href = "login.html";
      });
    }
  }

  async function hydrateUser() {
    var cfg = window.__KHATAT_CONFIG__ || {};
    var url = cfg.SUPABASE_URL || "https://dpnwniwtkkskyyvktzts.supabase.co";
    var key = cfg.SUPABASE_ANON_KEY || "";
    var sb = window.sb;
    if (!sb && window.supabase && typeof window.supabase.createClient === "function" && key) {
      sb = window.supabase.createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true } });
      window.sb = sb;
    }
    if (!sb || !sb.auth) return;

    try {
      var sesRes = await sb.auth.getSession();
      var user = sesRes && sesRes.data && sesRes.data.session && sesRes.data.session.user;
      if (!user) return;

      var cName = document.getElementById("cName");
      var cEmail = document.getElementById("cEmail");
      var navAva = document.getElementById("userAvatar");
      var navUname = document.getElementById("userDisplayName");

      if (cEmail && !cEmail.value && user.email) cEmail.value = user.email;

      var res = await sb.from("profiles").select("full_name,xp,level").eq("id", user.id).maybeSingle();
      var prof = res && res.data;
      var displayName = (prof && prof.full_name) || (user.user_metadata && (user.user_metadata.full_name || user.user_metadata.display_name)) || (user.email ? user.email.split("@")[0] : "Student");

      if (cName && !cName.value) cName.value = displayName;
      if (navUname) navUname.textContent = displayName;
      if (navAva) navAva.textContent = String(displayName).trim().charAt(0).toUpperCase() || "K";

      if (prof) {
        var lvl = Math.max(1, Number(prof.level) || 1);
        var xp = Math.max(0, Number(prof.xp) || 0);
        var xpInLvl = xp % 50;
        var pct = Math.min(100, Math.round((xpInLvl / 50) * 100));
        var nEl = document.getElementById("lvlNum");
        var lEl = document.getElementById("lvlTxt");
        var xEl = document.getElementById("xpSub");
        var rEl = document.getElementById("lvlRing");
        if (nEl) nEl.textContent = lvl;
        if (lEl) lEl.textContent = t("lvl.word") + " " + lvl;
        if (xEl) xEl.textContent = xpInLvl + " / 50 XP";
        if (rEl) rEl.style.setProperty("--p", pct);
      }
    } catch (e) {}
  }

  var HIST_KEY = "khatat_contact_history_v1";

  function loadHistory() {
    try {
      var raw = localStorage.getItem(HIST_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveHistoryItem(item) {
    try {
      var list = loadHistory();
      list.unshift(item);
      localStorage.setItem(HIST_KEY, JSON.stringify(list.slice(0, 5)));
    } catch (e) {}
  }

  function renderHistory() {
    var wrap = document.getElementById("sentHistory");
    if (!wrap) return;
    var list = loadHistory();
    if (!list.length) {
      wrap.innerHTML = '<div class="hist-empty">' + t("hist.empty") + "</div>";
      return;
    }
    wrap.innerHTML = "";
    list.forEach(function (item) {
      var div = document.createElement("div");
      div.className = "hist-item";
      var strong = document.createElement("strong");
      strong.textContent = item.subject || "-";
      var meta = document.createElement("div");
      meta.className = "hist-meta";
      var catSpan = document.createElement("span");
      catSpan.textContent = t("cat." + (item.category || "general"));
      var timeSpan = document.createElement("span");
      timeSpan.textContent = item.date || "";
      meta.appendChild(catSpan);
      meta.appendChild(timeSpan);
      div.appendChild(strong);
      div.appendChild(meta);
      wrap.appendChild(div);
    });
  }

  function wireForm() {
    var form = document.getElementById("contactForm");
    var catChips = document.getElementById("catChips");
    var catInput = document.getElementById("catInput");
    var msgBox = document.getElementById("cMessage");
    var charCount = document.getElementById("charCount");
    var statusEl = document.getElementById("formStatus");
    var sendBtn = document.getElementById("sendBtn");
    var sendBtnTxt = document.getElementById("sendBtnTxt");

    if (catChips && catInput) {
      catChips.addEventListener("click", function (e) {
        var btn = e.target.closest(".cat-chip");
        if (!btn) return;
        var val = btn.getAttribute("data-cat") || "suggestion";
        catInput.value = val;
        catChips.querySelectorAll(".cat-chip").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
      });
    }

    if (msgBox && charCount) {
      msgBox.addEventListener("input", function () {
        charCount.textContent = msgBox.value.length + " / 1500";
      });
    }

    function showStatus(msg, isOk) {
      if (!statusEl) return;
      statusEl.hidden = false;
      statusEl.className = "form-status " + (isOk ? "ok" : "err");
      statusEl.textContent = msg;
    }

    if (!form) return;
    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      if (statusEl) statusEl.hidden = true;

      var name = (document.getElementById("cName").value || "").trim();
      var email = (document.getElementById("cEmail").value || "").trim();
      var subject = (document.getElementById("cSubject").value || "").trim();
      var message = (msgBox.value || "").trim();
      var category = catInput ? catInput.value : "general";

      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !subject || !message) {
        showStatus(t("err.fields"), false);
        return;
      }

      var actionUrl = form.getAttribute("action") || "";
      if (actionUrl.indexOf("YOUR_FORMSPREE_ID") !== -1) {
        showStatus(t("err.formspreeId"), false);
        return;
      }

      if (sendBtn) sendBtn.disabled = true;
      if (sendBtnTxt) sendBtnTxt.textContent = t("form.sending");

      try {
        var fd = new FormData(form);
        var resp = await fetch(actionUrl, {
          method: "POST",
          body: fd,
          headers: { Accept: "application/json" }
        });

        if (resp.ok) {
          showStatus(t("ok.sent"), true);
          saveHistoryItem({
            subject: subject,
            category: category,
            date: new Date().toLocaleDateString(getLang() === "ar" ? "ar-EG" : "en-US")
          });
          renderHistory();
          document.getElementById("cSubject").value = "";
          msgBox.value = "";
          if (charCount) charCount.textContent = "0 / 1500";
        } else {
          showStatus(t("err.fail"), false);
        }
      } catch (err) {
        showStatus(t("err.fail"), false);
      } finally {
        if (sendBtn) sendBtn.disabled = false;
        if (sendBtnTxt) sendBtnTxt.textContent = t("form.send");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyI18n();
    refreshIcons();
    wireShell();
    wireForm();
    renderHistory();
    hydrateUser();
  });
})();
