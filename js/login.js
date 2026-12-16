/* StudyHub — login.js : bilingual UI + theme sync + Supabase email/password auth + email-link password reset */
(function () {
  "use strict";

  /* ================= CONFIG ================= */
  var CFG = window.APP_CONFIG || {};
  var CONFIG = {
    SUPABASE_URL: CFG.SUPABASE_URL || "https://dpnwniwtkkskyyvktzts.supabase.co",
    SUPABASE_ANON_KEY: CFG.SUPABASE_ANON_KEY || "sb_publishable_1_yQJ4HNHSVU2LoJix0lIg_GBev-9wd",
    REDIRECT_TO: "dashboard.html",
    BRAND: CFG.APP_NAME || "KHATAT",
    MIN_PASS_LOGIN: 1,
    MIN_PASS_SIGNUP: 8,
    SDK_URLS: [
      "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2",
      "https://unpkg.com/@supabase/supabase-js@2"
    ]
  };
  /* ========================================== */

  var sbPromise = null;
  function makeClient() {
    if (window.sb) return window.sb;
    if (window.supabase && typeof window.supabase.createClient === "function") {
      try {
        return window.supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY, {
          auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
        });
      } catch (e) {}
    }
    return null;
  }
  function loadScript(url, ms) {
    return new Promise(function (resolve) {
      var s = document.createElement("script"), settled = false;
      function end(ok) { if (settled) return; settled = true; clearTimeout(timer); if (!ok) s.remove(); resolve(ok); }
      var timer = setTimeout(function () { end(false); }, ms);
      s.src = url; s.async = true;
      s.onload = function () { end(true); };
      s.onerror = function () { end(false); };
      document.head.appendChild(s);
    });
  }
  function getSb() {
    if (sbPromise) return sbPromise;
    sbPromise = (async function () {
      var c = makeClient();
      for (var i = 0; !c && i < CONFIG.SDK_URLS.length; i++) {
        await loadScript(CONFIG.SDK_URLS[i], 8000);
        c = makeClient();
      }
      if (!c) sbPromise = null;
      return c;
    })();
    return sbPromise;
  }

  /* ---------- Translations ---------- */
  var T = {
    en: {
      title_login: "Welcome back", title_signup: "Create your account",
      sub_login: "Log in and pick up where you left off.", sub_signup: "Join in seconds and start planning your semester.",
      tab_login: "Log in", tab_signup: "Sign up",
      l_name: "Full name", p_name: "Your full name", l_email: "Email", p_email: "name@example.com", l_pass: "Password",
      p_pass_login: "Enter your password", p_pass_signup: "At least 8 characters",
      forgot: "Forgot password?", cta_login: "Log in", cta_signup: "Create account", guest: "Try as a guest",
      t1: "By continuing you agree to our", t2: "Terms of use", t3: "and", t4: "Privacy policy",
      back: "Back to home", foot: "© {y} {brand}. Plan, study and level up.",
      art_t: "Everything your semester needs, in one place.", art_p: "Plan tasks, track your progress and study with focus.",
      loading_login: "Signing you in…", loading_signup: "Creating your account…", ok: "Signed in. Redirecting…", caps: "Caps Lock is on.",
      e_email: "Enter a valid email address.", e_pass_login: "Enter your password.", e_pass_signup: "Use at least 8 characters.", e_name: "Enter your full name.",
      e_cred: "Incorrect email or password.", e_exists: "An account with this email already exists. Try logging in.", e_rate: "Too many attempts. Wait a minute and try again.",
      e_confirm: "Account created. Check your email and confirm your address, then log in.",
      e_unconfirmed: "Confirm your email first. We sent you a link when you signed up.",
      e_weak: "That password is too easy to guess. Try a longer one.",
      e_generic: "Something went wrong. Please try again.", e_net: "Can't reach the server. Check your connection.",
      e_sb: "Can't reach the login service. Check your connection and try again.",
      forgot_sending: "Sending reset link…",
      forgot_ok: "Reset link sent! Check your email and click the link to set a new password.",
      rst_badge: "Password Recovery",
      rst_title: "Reset your password",
      rst_sub_1: "Enter your email and we'll send you a password reset link.",
      rst_sub_2: "Choose a new password for your account.",
      rst_send: "Send reset link",
      rst_new_lbl: "New password",
      rst_update: "Update password",
      rst_back: "Back to log in",
      rst_verifying: "Updating password…",
      rst_done: "Password updated! Redirecting…",
      s1: "Weak", s2: "Fair", s3: "Good", s4: "Strong", show: "Show password", hide: "Hide password",
      aria_lang: "Switch language", aria_theme: "Toggle theme", aria_mode: "Log in or sign up",
      page_login: "Log in", page_signup: "Sign up"
    },
    ar: {
      title_login: "أهلًا بعودتك!", title_signup: "أنشئ حسابك",
      sub_login: "سجّل دخولك وتابع من حيث توقفت.", sub_signup: "انضم في ثوانٍ وابدأ بتنظيم فصلك الدراسي.",
      tab_login: "تسجيل الدخول", tab_signup: "حساب جديد",
      l_name: "الاسم الكامل", p_name: "أدخل اسمك الكامل", l_email: "البريد الإلكتروني", p_email: "name@example.com", l_pass: "كلمة المرور",
      p_pass_login: "أدخل كلمة المرور", p_pass_signup: "8 أحرف على الأقل",
      forgot: "هل نسيت كلمة المرور؟", cta_login: "تسجيل الدخول", cta_signup: "إنشاء الحساب", guest: "التجربة كزائر",
      t1: "بالمتابعة، فإنك توافق على", t2: "شروط الاستخدام", t3: "و", t4: "سياسة الخصوصية",
      back: "العودة إلى الرئيسية", foot: "© {y} {brand}. خطّط، ذاكر، وارتقِ بمستواك.",
      art_t: "كل ما يحتاجه فصلك الدراسي في مكان واحد.", art_p: "نظّم مهامك، وتابع تقدّمك، وادرس بتركيز.",
      loading_login: "جارٍ تسجيل الدخول…", loading_signup: "جارٍ إنشاء حسابك…", ok: "تم تسجيل الدخول بنجاح. جارٍ التحويل…", caps: "مفتاح الأحرف الكبيرة (Caps Lock) مفعّل.",
      e_email: "يرجى إدخال بريد إلكتروني صحيح.", e_pass_login: "يرجى إدخال كلمة المرور.", e_pass_signup: "يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.", e_name: "يرجى إدخال اسمك الكامل.",
      e_cred: "البريد الإلكتروني أو كلمة المرور غير صحيحة.", e_exists: "يوجد حساب مسجّل بهذا البريد الإلكتروني بالفعل. جرّب تسجيل الدخول.", e_rate: "عدد المحاولات كبير جدًا. يرجى الانتظار دقيقة والمحاولة مرة أخرى.",
      e_confirm: "تم إنشاء حسابك. تفقد بريدك الإلكتروني لتأكيد عنوانك، ثم سجّل دخولك.",
      e_unconfirmed: "يرجى تأكيد بريدك الإلكتروني أولًا عبر الرابط المرسل إليك عند التسجيل.",
      e_weak: "كلمة المرور ضعيفة وسهلة التخمين. اختر كلمة أطول وأقوى.",
      e_generic: "حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.", e_net: "تعذّر الاتصال بالخادم. تحقّق من اتصالك بالإنترنت.",
      e_sb: "تعذّر الوصول إلى خدمة تسجيل الدخول. تحقّق من اتصالك وحاول مجددًا.",
      forgot_sending: "جارٍ إرسال رابط إعادة التعيين…",
      forgot_ok: "تم إرسال رابط الاستعادة! تفقد بريدك الإلكتروني واضغط على الرابط لتعيين كلمة مرور جديدة.",
      rst_badge: "استعادة كلمة المرور",
      rst_title: "إعادة تعيين كلمة المرور",
      rst_sub_1: "أدخل بريدك الإلكتروني وسنرسل إليك رابطًا لإعادة تعيين كلمة المرور.",
      rst_sub_2: "اختر كلمة مرور جديدة لحسابك.",
      rst_send: "إرسال رابط إعادة التعيين",
      rst_new_lbl: "كلمة المرور الجديدة",
      rst_update: "تحديث كلمة المرور",
      rst_back: "العودة إلى تسجيل الدخول",
      rst_verifying: "جارٍ تحديث كلمة المرور…",
      rst_done: "تم تحديث كلمة المرور بنجاح! جارٍ التحويل…",
      s1: "ضعيفة", s2: "مقبولة", s3: "جيدة", s4: "قوية", show: "إظهار كلمة المرور", hide: "إخفاء كلمة المرور",
      aria_lang: "تغيير اللغة", aria_theme: "تبديل المظهر", aria_mode: "تسجيل الدخول أو إنشاء حساب",
      page_login: "تسجيل الدخول", page_signup: "حساب جديد"
    }
  };

  var $ = function (s) { return document.querySelector(s); };
  var card = $("#card"), lang = "en", mode = initialMode();
  try {
    var sv = localStorage.getItem("lang");
    if (sv === "ar" || sv === "en") lang = sv;
    else if ((navigator.language || "").toLowerCase().indexOf("ar") === 0) lang = "ar";
  } catch (e) {}
  function getBrand() {
    if (window.SITE_BRAND && window.SITE_BRAND.name) {
      return window.SITE_BRAND.name[lang] || window.SITE_BRAND.name.en || CONFIG.BRAND;
    }
    return CONFIG.BRAND;
  }
  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }
  function initialMode() { return location.hash === "#signup" ? "signup" : "login"; }

  /* ---------- Theme Toggle (Synced with index.js) ---------- */
  var themeToggle = $("#themeToggle");
  function syncThemeButton() {
    if (!themeToggle) return;
    var isLight = document.documentElement.getAttribute("data-theme") !== "dark";
    themeToggle.setAttribute("aria-pressed", String(isLight));
  }
  function applyTheme(theme) {
    var next = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("khatat_landing_theme", next); } catch (e) {}
    if (window.KHATAT_PREFS && typeof window.KHATAT_PREFS.save === "function") {
      window.KHATAT_PREFS.save({ theme: next });
    }
    syncThemeButton();
    if (typeof window.applyBrand === "function") window.applyBrand();
  }
  if (themeToggle) {
    syncThemeButton();
    themeToggle.addEventListener("click", function () {
      var cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(cur === "dark" ? "light" : "dark");
    });
  }

  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var working = false;
  var recoveryMode = location.hash.indexOf("type=recovery") > -1 || location.search.indexOf("type=recovery") > -1;

  var msgEl = $("#msg"), fields = { name: $("#name"), email: $("#email"), pass: $("#pass") };
  var status = { msg: null, type: "", errs: {} };

  function renderMsg(anim) {
    if (!msgEl) return;
    msgEl.textContent = status.msg ? t(status.msg) : "";
    msgEl.className = "msg" + (status.type ? " " + status.type : "");
    if (anim && status.msg && !reduce && msgEl.animate) {
      msgEl.animate([{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: "cubic-bezier(.22,.8,.24,1)" });
    }
  }
  function setMsg(key, type) { status.msg = key || null; status.type = type || ""; renderMsg(true); }

  function renderFieldErr(key) {
    var i = fields[key], e = $("#err-" + key), k = status.errs[key];
    if (i) { if (k) i.setAttribute("aria-invalid", "true"); else i.removeAttribute("aria-invalid"); }
    if (e) e.textContent = k ? t(k) : "";
  }
  function setErr(key, k) {
    status.errs[key] = k || null;
    renderFieldErr(key);
    var i = fields[key];
    if (k && i && !reduce) { i.classList.remove("shake"); void i.offsetWidth; i.classList.add("shake"); }
  }
  function clearStatus() {
    status.msg = null; status.type = ""; status.errs = {};
    renderMsg(false);
    Object.keys(fields).forEach(renderFieldErr);
  }
  function setWorking(on) {
    working = on;
    if (card) card.classList.toggle("busy", on);
    var b = $("#submit"); if (b) b.setAttribute("aria-busy", String(on));
  }

  function apply(anim, keepStatus) {
    var h = document.documentElement, year = String(new Date().getFullYear());
    h.lang = lang; h.dir = lang === "ar" ? "rtl" : "ltr";
    if (card) card.classList.toggle("signup", mode === "signup");
    if ($("#tabs")) $("#tabs").dataset.mode = mode;
    document.querySelectorAll("[data-i18n]").forEach(function (e) {
      var k = e.dataset.i18n; if (e.hasAttribute("data-m")) k += "_" + mode;
      var nt = t(k).replace("{y}", year).replace("{brand}", getBrand());
      if (anim && !reduce && e.hasAttribute("data-m") && e.animate && e.textContent !== nt) {
        e.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 420, easing: "cubic-bezier(.22,.8,.24,1)" });
      }
      e.textContent = nt;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (e) {
      var k = e.dataset.i18nPh;
      e.placeholder = t(k === "p_pass" ? "p_pass_" + mode : k);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (e) { e.setAttribute("aria-label", t(e.dataset.i18nAria)); });
    document.querySelectorAll(".tab").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.mode === mode)); });
    if ($("#ll")) $("#ll").textContent = lang === "ar" ? "English" : "العربية";
    if ($("#ll")) $("#ll").lang = lang === "ar" ? "en" : "ar";
    if (fields.pass) fields.pass.autocomplete = mode === "signup" ? "new-password" : "current-password";
    if (fields.email) fields.email.autocomplete = mode === "signup" ? "email" : "username";
    var eye = $("#eye");
    if (eye && fields.pass) eye.setAttribute("aria-label", t(fields.pass.type === "password" ? "show" : "hide"));
    var resetEye = $("#resetEye"), newPass = $("#newPass");
    if (resetEye && newPass) resetEye.setAttribute("aria-label", t(newPass.type === "password" ? "show" : "hide"));
    if (resetStep2 && !resetStep2.hidden && resetSub) resetSub.textContent = t("rst_sub_2");
    document.title = getBrand() + " | " + t("page_" + mode);
    if (typeof window.applyBrand === "function") window.applyBrand();
    meter(fields.pass, $("#meter"), $("#meterTxt"));
    meter(newPass, $("#resetMeter"), $("#resetMeterTxt"));
    if (keepStatus) { renderMsg(false); Object.keys(fields).forEach(renderFieldErr); } else clearStatus();
  }

  function meter(inputEl, meterEl, txtEl) {
    if (!inputEl || !meterEl) return;
    var v = inputEl.value, s = 0;
    if (v.length >= 8) s++;
    if (v.length >= 12) s++;
    if (/[a-z]/.test(v) && /[A-Z]/.test(v) || /\d/.test(v) && /[a-zA-Z]/.test(v)) s++;
    if (/[^A-Za-z0-9]/.test(v) && v.length >= 8) s++;
    if (!v) s = 0;
    meterEl.dataset.s = s;
    if (txtEl) txtEl.textContent = s ? t("s" + s) : "";
  }

  if (fields.pass) {
    fields.pass.addEventListener("input", function () {
      meter(fields.pass, $("#meter"), $("#meterTxt"));
      if (status.errs.pass) setErr("pass", null);
    });
    var caps = function (e) { if (e.getModifierState && $("#caps")) $("#caps").hidden = !e.getModifierState("CapsLock"); };
    fields.pass.addEventListener("keyup", caps);
    fields.pass.addEventListener("keydown", caps);
    fields.pass.addEventListener("blur", function () { if ($("#caps")) $("#caps").hidden = true; });
  }
  ["email", "name"].forEach(function (k) {
    if (fields[k]) fields[k].addEventListener("input", function () { if (status.errs[k]) setErr(k, null); });
  });

  function safe(r) {
    if (typeof r !== "string") return CONFIG.REDIRECT_TO;
    r = r.trim();
    var ok = /^[a-z0-9][a-z0-9_\-\/.]*(\?[a-z0-9_\-=&%.]*)?(#[a-z0-9_\-]*)?$/i.test(r) && r.indexOf("//") < 0 && r.indexOf("..") < 0;
    return ok ? r : CONFIG.REDIRECT_TO;
  }
  function target() {
    try { var n = new URLSearchParams(location.search).get("next"); if (n) return safe(n); } catch (e) {}
    return CONFIG.REDIRECT_TO;
  }
  function done(okKey) {
    if (card) { card.classList.remove("busy"); card.classList.add("done"); }
    setMsg(okKey || "ok", "ok");
    var go = target();
    setTimeout(function () { if (card) card.classList.add("leaving"); }, reduce ? 0 : 450);
    setTimeout(function () { location.replace(go); }, reduce ? 200 : 900);
  }

  function mapAuthError(err) {
    var m = ((err && err.message) || "").toLowerCase(), code = ((err && err.code) || "").toLowerCase(), st = err && err.status;
    if (code === "email_not_confirmed" || m.indexOf("not confirmed") > -1) return "e_unconfirmed";
    if (m.indexOf("invalid login") > -1 || m.indexOf("invalid credentials") > -1) return "e_cred";
    if (m.indexOf("already registered") > -1 || m.indexOf("already exists") > -1 || code === "user_already_exists") return "e_exists";
    if (st === 429 || m.indexOf("rate limit") > -1 || m.indexOf("too many") > -1) return "e_rate";
    if (code === "weak_password" || m.indexOf("weak") > -1 || m.indexOf("should be at least") > -1) return "e_weak";
    if (m.indexOf("network") > -1 || m.indexOf("fetch") > -1) return "e_net";
    return "e_generic";
  }

  /* ---------- Email / password submit ---------- */
  var formEl = $("#formEl");
  if (formEl) {
    formEl.addEventListener("submit", async function (e) {
      e.preventDefault();
      if (working) return;
      clearStatus();
      var signup = mode === "signup";
      var name = fields.name ? fields.name.value.trim().replace(/\s+/g, " ") : "";
      var email = fields.email ? fields.email.value.trim().toLowerCase() : "";
      var pass = fields.pass ? fields.pass.value : "";
      var first = null;

      if (signup && name.length < 2) { setErr("name", "e_name"); first = first || fields.name; }
      if (!EMAIL_RE.test(email)) { setErr("email", "e_email"); first = first || fields.email; }
      if (pass.length < (signup ? CONFIG.MIN_PASS_SIGNUP : CONFIG.MIN_PASS_LOGIN)) { setErr("pass", signup ? "e_pass_signup" : "e_pass_login"); first = first || fields.pass; }
      if (first) return first.focus();

      setWorking(true); setMsg(signup ? "loading_signup" : "loading_login");
      try {
        var sb = await getSb();
        if (!sb) { setWorking(false); return setMsg("e_sb", "err"); }
        var res;
        if (signup) {
          res = await sb.auth.signUp({ email: email, password: pass, options: { data: { full_name: name, display_name: name } } });
          if (res.error) { setWorking(false); return setMsg(mapAuthError(res.error), "err"); }
          var u = res.data && res.data.user;
          if (u && Array.isArray(u.identities) && u.identities.length === 0) { setWorking(false); return setMsg("e_exists", "err"); }
          if (!res.data || !res.data.session) { setWorking(false); return setMsg("e_confirm", "ok"); }
          try { localStorage.removeItem("sp_guest_session"); } catch (e2) {}
          return done();
        }
        res = await sb.auth.signInWithPassword({ email: email, password: pass });
        if (res.error) { setWorking(false); return setMsg(mapAuthError(res.error), "err"); }
        try { localStorage.removeItem("sp_guest_session"); } catch (e2) {}
        return done();
      } catch (err) {
        setWorking(false);
        setMsg("e_net", "err");
      }
    });
  }

  function bindEye(btnId, inputEl) {
    var btn = $(btnId);
    if (!btn || !inputEl) return;
    btn.addEventListener("click", function () {
      var show = inputEl.type === "password";
      inputEl.type = show ? "text" : "password";
      this.classList.toggle("on", show);
      this.setAttribute("aria-label", t(show ? "hide" : "show"));
    });
  }
  bindEye("#eye", fields.pass);
  bindEye("#resetEye", $("#newPass"));

  /* ---------- In-Page Password Recovery (Email Link Flow) ---------- */
  var authView = $("#authView"), resetView = $("#resetView");
  var resetStep1 = $("#resetStep1"), resetStep2 = $("#resetStep2");
  var resetEmailEl = $("#resetEmail"), newPassEl = $("#newPass");
  var resetMsg1 = $("#resetMsg1"), resetMsg2 = $("#resetMsg2"), resetSub = $("#resetSub");

  function setResetMsg(el, key, type) {
    if (!el) return;
    el.textContent = key ? t(key) : "";
    el.className = "msg" + (type ? " " + type : "");
  }

  function openResetView(prefillEmail) {
    if (!authView || !resetView) return;
    authView.hidden = true;
    resetView.hidden = false;
    resetStep1.hidden = false;
    resetStep2.hidden = true;
    if (resetSub) resetSub.textContent = t("rst_sub_1");
    setResetMsg(resetMsg1, null);
    setResetMsg(resetMsg2, null);
    if ($("#err-resetEmail")) $("#err-resetEmail").textContent = "";
    if (resetEmailEl) {
      resetEmailEl.value = prefillEmail || "";
      resetEmailEl.focus();
    }
  }

  function openNewPasswordView() {
    if (!authView || !resetView) return;
    recoveryMode = true;
    authView.hidden = true;
    resetView.hidden = false;
    resetStep1.hidden = true;
    resetStep2.hidden = false;
    if (resetSub) resetSub.textContent = t("rst_sub_2");
    setResetMsg(resetMsg1, null);
    setResetMsg(resetMsg2, null);
    if ($("#err-newPass")) $("#err-newPass").textContent = "";
    if (newPassEl) {
      newPassEl.value = "";
      meter(newPassEl, $("#resetMeter"), $("#resetMeterTxt"));
      newPassEl.focus();
    }
  }

  function closeResetView() {
    if (!authView || !resetView) return;
    recoveryMode = false;
    resetView.hidden = true;
    authView.hidden = false;
  }

  async function sendResetEmail(email) {
    if (working) return;
    setWorking(true);
    setResetMsg(resetMsg1, "forgot_sending");
    try {
      var sb = await getSb();
      if (!sb) { setWorking(false); return setResetMsg(resetMsg1, "e_sb", "err"); }
      var opts = {};
      if (location.protocol === "http:" || location.protocol === "https:") {
        opts.redirectTo = location.origin + location.pathname;
      }
      var res = await sb.auth.resetPasswordForEmail(email, opts);
      setWorking(false);
      if (res.error) {
        console.error("[KHATAT Reset Email]", res.error);
        return setResetMsg(resetMsg1, mapAuthError(res.error), "err");
      }
      setResetMsg(resetMsg1, "forgot_ok", "ok");
    } catch (err) {
      setWorking(false);
      setResetMsg(resetMsg1, "e_net", "err");
    }
  }

  if ($("#forgot")) {
    $("#forgot").addEventListener("click", function () {
      var email = fields.email ? fields.email.value.trim().toLowerCase() : "";
      openResetView(EMAIL_RE.test(email) ? email : "");
    });
  }

  if ($("#backToLogin")) {
    $("#backToLogin").addEventListener("click", closeResetView);
  }

  if (resetStep1) {
    resetStep1.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = resetEmailEl ? resetEmailEl.value.trim().toLowerCase() : "";
      var errEl = $("#err-resetEmail");
      if (!EMAIL_RE.test(email)) {
        if (errEl) errEl.textContent = t("e_email");
        return resetEmailEl && resetEmailEl.focus();
      }
      if (errEl) errEl.textContent = "";
      sendResetEmail(email);
    });
  }

  if (newPassEl) {
    newPassEl.addEventListener("input", function () {
      meter(newPassEl, $("#resetMeter"), $("#resetMeterTxt"));
      if ($("#err-newPass")) $("#err-newPass").textContent = "";
    });
  }

  if (resetStep2) {
    resetStep2.addEventListener("submit", async function (e) {
      e.preventDefault();
      if (working) return;
      var newPass = newPassEl ? newPassEl.value : "";
      var errNew = $("#err-newPass");

      if (newPass.length < CONFIG.MIN_PASS_SIGNUP) {
        if (errNew) errNew.textContent = t("e_pass_signup");
        return newPassEl && newPassEl.focus();
      }
      if (errNew) errNew.textContent = "";

      setWorking(true);
      setResetMsg(resetMsg2, "rst_verifying");
      try {
        var sb = await getSb();
        if (!sb) { setWorking(false); return setResetMsg(resetMsg2, "e_sb", "err"); }

        var upd = await sb.auth.updateUser({ password: newPass });
        if (upd.error) {
          setWorking(false);
          return setResetMsg(resetMsg2, mapAuthError(upd.error), "err");
        }

        try { localStorage.removeItem("sp_guest_session"); } catch (e2) {}
        recoveryMode = false;
        try { history.replaceState(null, "", location.pathname + location.search); } catch (e3) {}
        setResetMsg(resetMsg2, "rst_done", "ok");
        done("rst_done");
      } catch (err) {
        setWorking(false);
        setResetMsg(resetMsg2, "e_net", "err");
      }
    });
  }

  /* ---------- Guest mode ---------- */
  if ($("#guestBtn")) {
    $("#guestBtn").addEventListener("click", function () {
      if (working) return;
      working = true;
      try {
        localStorage.setItem("sp_guest_session", JSON.stringify({
          id: "guest-local-user", isGuest: true, full_name: lang === "ar" ? "زائر" : "Guest",
          username: "guest", avatar_url: "assets/avatar/avatar-01.svg", coins: 500, xp: 0, level: 1
        }));
      } catch (e) {}
      if (card) card.classList.add("leaving");
      setTimeout(function () { location.replace(target()); }, reduce ? 0 : 380);
    });
  }

  /* ---------- Language + mode switching ---------- */
  function setMode(m, push) {
    if (m === mode) return;
    mode = m;
    if (push) history.replaceState(null, "", location.pathname + location.search + "#" + mode);
    apply(true);
  }
  if ($("#lang")) {
    $("#lang").addEventListener("click", function () {
      lang = lang === "ar" ? "en" : "ar";
      try { localStorage.setItem("lang", lang); } catch (e) {}
      if (card) card.classList.add("switching");
      setTimeout(function () { apply(false, true); if (card) card.classList.remove("switching"); }, reduce ? 0 : 200);
    });
  }
  document.querySelectorAll(".tab").forEach(function (b) {
    b.addEventListener("click", function () { setMode(b.dataset.mode, true); });
  });
  addEventListener("hashchange", function () {
    var h = location.hash;
    if (h === "#signup" || h === "#login" || h === "") setMode(h === "#signup" ? "signup" : "login", false);
  });

  addEventListener("pageshow", function (e) {
    if (e.persisted && card) { card.classList.remove("leaving", "done", "busy", "switching"); working = false; }
  });

  getSb().then(function (sb) {
    if (!sb) return;
    sb.auth.onAuthStateChange(function (event) {
      if (event === "PASSWORD_RECOVERY") {
        openNewPasswordView();
      }
    });
    return sb.auth.getSession().then(function (r) {
      if (recoveryMode) {
        openNewPasswordView();
      } else if (r && r.data && r.data.session) {
        location.replace(target());
      }
    });
  }).catch(function () {});

  apply();
  requestAnimationFrame(function () { requestAnimationFrame(function () { document.documentElement.classList.remove("pending"); }); });
})();
