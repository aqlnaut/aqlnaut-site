/* AQLNAUT site: one signup form (v40: packages, share of sales, or trial). Drop-in, no framework.
   1) Put <div id="aq-signup"></div> where the form should appear.
   2) Set window.AQ_SIGNUP_API = "https://your-server" BEFORE loading this file.
      Left empty, nothing is shown (safe default: the site stays as it is).
   3) The server must list this site's address in AQLOR_PUBLIC_SITE_ORIGINS.
   The form only shows when the server says signup is open. It never asks for a password. */
(function () {
  var API = (window.AQ_SIGNUP_API || "").replace(/\/$/, "");
  var root = document.getElementById("aq-signup");
  if (!API || !root) return;

  if (!document.getElementById("aq-signup-css")) {
    var st = document.createElement("style"); st.id = "aq-signup-css";
    st.textContent = "#aq-signup{max-width:720px;margin:56px auto 0;padding:0 4px;text-align:start;color:#fff}" +
      "#aq-signup h2{margin:0 0 6px;font-size:1.7rem;text-align:center;color:#fff}" +
      "#aq-signup .aq-sub{margin:0 0 22px;text-align:center;color:#a8a39a}" +
      "body.aq-has-form .lead-wrap{display:none}" +
      "#aq-signup form,#aq-signup #aq-done{display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:28px;border:1px solid rgba(255,255,255,.12);border-radius:22px;background:#0f0f11;box-shadow:0 12px 50px rgba(0,0,0,.5)}" +
      "#aq-signup label{min-width:0;display:flex;flex-direction:column;gap:6px;font-size:.88rem;font-weight:600;color:#e9e6e0}" +
      "#aq-signup .aq-full{grid-column:1/-1}" +
      "#aq-signup input,#aq-signup select,#aq-signup textarea{width:100%;box-sizing:border-box;min-width:0;padding:12px 14px;border-radius:12px;border:1px solid rgba(255,255,255,.18);font:inherit;background:#1a1a1d;color:#fff;color-scheme:dark}" +
      "#aq-signup textarea{resize:vertical;min-height:70px}" +
      "#aq-signup input:focus,#aq-signup select:focus,#aq-signup textarea:focus{outline:none;border-color:#ff8a2b;box-shadow:0 0 0 3px rgba(255,138,43,.28)}" +
      "#aq-signup button{grid-column:1/-1;padding:14px;border:0;border-radius:999px;font:inherit;font-weight:700;color:#fff;cursor:pointer;background:linear-gradient(135deg,#ff8a2b,#ff5e00);box-shadow:0 10px 30px rgba(255,106,0,.35)}" +
      "#aq-signup button:disabled{opacity:.6;cursor:wait}" +
      "#aq-signup #aq-msg{grid-column:1/-1;margin:0;color:#ff7b6b;min-height:0}" +
      "#aq-signup #aq-hint{grid-column:1/-1;margin:0;font-size:.85rem;color:#ffb35c}" +
      "#aq-signup #aq-done{display:block;text-align:center}#aq-signup #aq-done p{color:#d8d4cc}" +
      "#pricing.aq-dark{background:#000;color:#fff}#pricing.aq-dark .note{color:#8c877e}" +
      "#pricing.aq-dark .plan{background:#0f0f11;border-color:rgba(255,255,255,.12);color:#fff}" +
      "#pricing.aq-dark .plan.pop{border-color:#ff7a1a;box-shadow:0 20px 60px rgba(255,122,26,.25)}" +
      "#pricing.aq-dark .plan .ask{color:#fff;border-color:rgba(255,255,255,.3)}" +
      "@media(max-width:600px){#aq-signup form{grid-template-columns:1fr;padding:18px}}";
    document.head.appendChild(st);
  }
  var el = function (t, a, kids) {
    var n = document.createElement(t);
    Object.keys(a || {}).forEach(function (k) { k === "text" ? (n.textContent = a[k]) : n.setAttribute(k, a[k]); });
    (kids || []).forEach(function (c) { n.appendChild(c); });
    return n;
  };
  var money = function (c) { return (c / 100).toLocaleString("ar-EG", { maximumFractionDigits: 2 }); };

  /* if his server is switched off or unreachable the form still shows; it then sends the request through WhatsApp instead */
  var OFFLINE = { open: true, inquiry: true, offline: true, plans: [
    { code: "starter", name_ar: "ستارتر", name_en: "Starter", price_cents: null },
    { code: "pro", name_ar: "برو", name_en: "Pro", price_cents: null },
    { code: "business", name_ar: "بزنس", name_en: "Business", price_cents: null }] };
  var getInfo = function () { return fetch(API + "/public/signup/info").then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.json(); }); };
  /* one retry after a short pause, so a hiccup does not switch the visitor to the WhatsApp path */
  getInfo().catch(function (e1) { return new Promise(function (ok) { setTimeout(ok, 1500); }).then(getInfo).catch(function (e2) { try { console.warn("AQLNAUT: could not reach the platform:", String(e2 && e2.message || e2)); } catch (x) {} throw e2; }); })
    .catch(function () { return OFFLINE; }).then(function (info) {
    if (!info.open || !info.plans || !info.plans.length) return;
    /* the server owns the real prices: let the cards on the page show the same numbers */
    if (!info.offline) { window.AQ_LIVE_PLANS = info.plans; window.AQ_SHARE_PCT = info.share_percent || ""; window.dispatchEvent(new CustomEvent("aq-plans")); }
    root.innerHTML = "";
    root.setAttribute("dir", "rtl");
    var pr = document.getElementById("pricing"); if (pr) pr.classList.add("aq-dark");
    document.body.classList.add("aq-has-form");
    [].forEach.call(document.querySelectorAll('a[href="#contact"].btn'), function (a) { a.setAttribute("href", "#aq-signup"); });
    var title = el("h2", { text: "ابدأ مع AQLNAUT DINE" });
    var sub = el("p", { "class": "aq-sub", text: "اختار باقة، أو النسبة من المبيعات، أو اطلب تجربة بس. سجّل بياناتك وهنتواصل معاك." });
    var form = el("form", { id: "aq-form", novalidate: "novalidate" });
    /* modes: p = a priced package, s = share of sales, t = trial. req: modes where it is required. */
    var rows = [];
    var reg = function (lab, ctl, modes, req) { lab.setAttribute("data-modes", modes); lab._ctl = ctl; lab._req = req || ""; rows.push(lab); return lab; };
    var field = function (name, label, type, modes, req) {
      var i = el("input", { name: name, type: type || "text", id: "aq-" + name, autocomplete: "off" });
      return reg(el("label", { "for": "aq-" + name }, [el("span", { text: label }), i]), i, modes, req);
    };
    var choice = function (name, label, opts, modes) {
      var c = el("select", { name: name, id: "aq-" + name });
      opts.forEach(function (o) { c.appendChild(el("option", { value: o, text: o })); });
      return reg(el("label", { "for": "aq-" + name }, [el("span", { text: label }), c]), c, modes, "");
    };
    var modeOf = function (v) { return v === "trial" ? "t" : v === "share" ? "s" : "p"; };
    var applyMode = function (v) {
      var m = modeOf(v);
      rows.forEach(function (l) {
        var on = l.getAttribute("data-modes").indexOf(m) > -1;
        l.hidden = !on; l.style.display = on ? "" : "none";
        l._ctl.disabled = !on;
        l._on = on;
      });
    };
    var sel = el("select", { name: "plan_code", id: "aq-plan", required: "required" });
    info.plans.forEach(function (p) {
      var o = el("option", { value: p.code, text: (p.name_ar || p.name_en) + " - " + (p.price_cents === 0 ? "مجاني" : p.price_cents == null ? "اسأل عن السعر" : money(p.price_cents) + " ج/شهر") });
      o._p = p; sel.appendChild(o);
    });
    /* share and trial are always offered; an older server (no "inquiry") gets them through WhatsApp instead */
    {
      sel.appendChild(el("option", { value: "share", text: "نسبة من المبيعات (بدون اشتراك ثابت)" }));
      sel.appendChild(el("option", { value: "trial", text: "عايز تجربة بس (بدون دفع)" }));
    }
    var per = el("select", { name: "billing_period", id: "aq-period" }, [el("option", { value: "monthly", text: "شهري" }), el("option", { value: "yearly", text: "سنوي (بسعر أقل)" })]);
    var perL = el("label", { "for": "aq-period", "class": "aq-full" }, [el("span", { text: "نظام الدفع" }), per]);
    var yearlyOf = function (v) { var p = info.plans.filter(function (x) { return x.code === v; })[0]; return p && p.price_yearly_cents > 0 ? p : null; };
    var relabel = function () {
      var yr = window.AQ_PERIOD === "y";
      [].forEach.call(sel.options, function (o) {
        var p = o._p; if (!p) return;
        var price = p.price_cents === 0 ? "مجاني" : p.price_cents == null ? "اسأل عن السعر" : (yr && p.price_yearly_cents > 0) ? money(p.price_yearly_cents) + " ج/سنة" : money(p.price_cents) + " ج/شهر";
        o.textContent = (p.name_ar || p.name_en) + " - " + price;
      });
    };
    var syncPer = function () {
      relabel();
      var v = sel.value, paid = v !== "trial" && v !== "share" && !info.offline, y = paid && yearlyOf(v);
      perL.style.display = y ? "" : "none";
      per.value = (y && window.AQ_PERIOD === "y") ? "yearly" : "monthly";
    };
    per.addEventListener("change", function () { window.AQ_PERIOD = per.value === "yearly" ? "y" : "m"; window.dispatchEvent(new Event("aq-period-set")); setHint(); });
    window.addEventListener("aq-period", function () { syncPer(); setHint(); });
    var hint = el("p", { id: "aq-hint" });
    var setHint = function () {
      var v = sel.value;
      applyMode(v); syncPer();
      if (v === "trial") hint.textContent = "مفيش دفع دلوقتي. هنتواصل معاك نجهزلك تجربة.";
      else if (v === "share") hint.textContent = (window.AQ_SHARE_PCT ? "مفيش اشتراك ثابت. النسبة " + window.AQ_SHARE_PCT + "% من المبيعات. " : "مفيش اشتراك ثابت. ") + "هنكلمك نشرحلك كل حاجة قبل أي خطوة.";
      else if (info.offline) hint.textContent = "تعذّر الاتصال بالسيرفر دلوقتي، فالطلب هيتبعت عبر واتساب.";
      else {
        var p = info.plans.filter(function (x) { return x.code === v; })[0];
        var yr = per.value === "yearly" && p && p.price_yearly_cents > 0; hint.textContent = !p ? "" : (p.price_cents === 0 ? "الباقة مجانية دلوقتي. هنتواصل معاك نفعّل حسابك." : "بعد الإرسال هتحوّل " + money(yr ? p.price_yearly_cents : p.price_cents) + (yr ? " جنيه (اشتراك سنوي)" : " جنيه (اشتراك شهري)") + " وتكتب الكود في التحويل.") + (p ? " رسوم التركيب والإعداد 3000 جنيه مرة واحدة، وكل فرع إضافي 299 جنيه مرة واحدة." : "");
      }
    };
    sel.addEventListener("change", setHint);
    var pre = new URLSearchParams(location.search).get("plan");
    if (window.AQ_PENDING_PLAN) pre = window.AQ_PENDING_PLAN;
    if (pre) sel.value = pre;
    syncPer();
    var noteIn = el("textarea", { name: "note", id: "aq-note", maxlength: "500", rows: "2" });
    var trap = el("div", { style: "position:absolute;left:-9999px;height:0;overflow:hidden", "aria-hidden": "true" },
      [el("label", {}, [el("span", { text: "Website" }), el("input", { name: "website", tabindex: "-1", autocomplete: "off" })])]);
    var msg = el("p", { id: "aq-msg", role: "alert" });
    var btn = el("button", { type: "submit", text: "ابعت الطلب" });
    var fld = function (l, full) { if (full) l.className = "aq-full"; return l; };
    [fld(reg(el("label", { "for": "aq-plan", "class": "aq-full" }, [el("span", { text: "اختيارك" }), sel]), sel, "pst", ""), 0), reg(perL, per, "p", ""), hint,
     field("restaurant_name", "اسم المطعم / الكافيه", "text", "pst", "pst"),
     field("owner_name", "اسمك", "text", "pst", "pst"),
     field("phone", "رقم التليفون (واتساب لو أمكن)", "tel", "pst", "pst"),
     field("email", "الإيميل", "email", "ps", "ps"),
     field("email_t", "الإيميل (اختياري)", "email", "t", ""),
     field("city", "المدينة / العنوان", "text", "pst", "pst"),
     choice("x_type", "نوع النشاط", ["كافيه", "مطعم", "كافيه ومطعم", "حاجة تانية"], "st"),
     choice("x_branches", "عدد الفروع", ["1", "2 - 3", "4 أو أكتر"], "pst"),
     choice("x_sales", "المبيعات الشهرية التقريبية", ["أقل من ٥٠ ألف جنيه", "من ٥٠ لـ ١٥٠ ألف", "أكتر من ١٥٠ ألف"], "s"),
     reg(el("label", { "for": "aq-note", "class": "aq-full" }, [el("span", { text: "ملاحظات (اختياري)" }), noteIn]), noteIn, "pst", ""),
     trap, msg, btn
    ].forEach(function (c) { form.appendChild(c); });
    root.appendChild(title); root.appendChild(sub); root.appendChild(form); setHint();

    /* replacing the form with a shorter message shrinks the page; without this the browser jumps to the top */
    var keepView = function () { root.scrollIntoView({ behavior: "auto", block: "start" }); };
    form.addEventListener("submit", function (e) {
      e.preventDefault(); msg.textContent = ""; btn.disabled = true;
      var m = modeOf(sel.value), bad = null;
      rows.forEach(function (l) { if (!bad && l._on && l._req.indexOf(m) > -1 && !String(l._ctl.value || "").trim()) bad = l; });
      if (bad) { msg.textContent = "املا الحقل ده: " + bad.firstChild.textContent; btn.disabled = false; bad._ctl.focus(); return; }
      var data = {}; new FormData(form).forEach(function (v, k) { data[k] = String(v).trim(); });
      if (data.email_t) { data.email = data.email_t; } delete data.email_t;
      var extra = [];
      if (data.x_type) extra.push("النشاط: " + data.x_type);
      if (data.x_branches) extra.push("الفروع: " + data.x_branches);
      if (data.x_sales) extra.push("المبيعات: " + data.x_sales);
      delete data.x_type; delete data.x_branches; delete data.x_sales;
      if (extra.length) data.note = (extra.join(" | ") + (data.note ? "\n" + data.note : "")).slice(0, 500);
      var viaWA = info.offline || ((sel.value === "trial" || sel.value === "share") && !info.inquiry);
      if (viaWA) {
        var nm = sel.options[sel.selectedIndex].text;
        var txt = "طلب اشتراك من الموقع\nالاختيار: " + nm + "\nالمطعم: " + (data.restaurant_name || "") + "\nالاسم: " + (data.owner_name || "") +
          "\nالتليفون: " + (data.phone || "") + "\nالإيميل: " + (data.email || "-") + "\nالمدينة: " + (data.city || "") + (data.note ? "\n" + data.note : "");
        var url = "https://wa.me/" + (window.AQ_WA || "201500630506") + "?text=" + encodeURIComponent(txt);
        root.innerHTML = "";
        var wb = el("a", { href: url, target: "_blank", rel: "noopener", text: "افتح واتساب وابعت الطلب", style: "display:inline-block;margin-top:10px;padding:14px 28px;border-radius:999px;background:linear-gradient(135deg,#ff8a2b,#ff5e00);color:#fff;font-weight:700;text-decoration:none" });
        root.appendChild(el("div", { id: "aq-done" }, [el("h2", { text: "طلبك جاهز" }), el("p", { text: "اضغط الزر عشان تبعته لنا على واتساب، وهنرد عليك في أقرب وقت." }), wb]));
        keepView(); try { window.open(url, "_blank"); } catch (e2) {}
        return;
      }
      fetch(API + "/public/signup", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })
        .then(function (r) { return r.json().then(function (b) { return { ok: r.ok, b: b }; }); })
        .then(function (res) {
          btn.disabled = false;
          if (!res.ok) {
            var d = res.b && res.b.detail;
            msg.textContent = (d && d.message) || (typeof d === "string" ? d : "راجع البيانات وجرب تاني.");
            return;
          }
          var pay = res.b.payment || info.payment || {};
          root.innerHTML = "";
          if (res.b.kind === "inquiry") {
            var tr = res.b.plan_code === "trial";
            root.appendChild(el("div", { id: "aq-done" }, [
              el("h2", { text: "وصلنا طلبك" }),
              el("p", { text: tr ? "هنتواصل معاك قريب نجهزلك تجربة. مفيش أي دفع مطلوب." : "هنتواصل معاك قريب نشرحلك نظام النسبة من المبيعات." }),
              el("p", { id: "aq-ref", dir: "ltr", text: res.b.ref_code, style: "font-size:1.6em;font-weight:700;text-align:center;color:#fff" })
            ])); keepView();
            return;
          }
          if (!(res.b.amount_cents > 0)) {
            root.appendChild(el("div", { id: "aq-done" }, [
              el("h2", { text: "وصلنا طلبك" }),
              el("p", { text: "الباقة مجانية دلوقتي، مفيش تحويل مطلوب. هنتواصل معاك نفعّل حسابك ونتفق على التركيب (رسوم التركيب والتشغيل 3000 جنيه مرة واحدة)." }),
              el("p", { id: "aq-ref", dir: "ltr", text: res.b.ref_code, style: "font-size:1.6em;font-weight:700;text-align:center;color:#fff" })
            ])); keepView();
            return;
          }
          var box = el("div", { id: "aq-done" }, [
            el("h2", { text: "وصلنا طلبك" }),
            el("p", { text: "حوّل " + money(res.b.amount_cents || 0) + " جنيه، واكتب الكود ده في التحويل:" }),
            el("p", { id: "aq-ref", dir: "ltr", text: res.b.ref_code, style: "font-size:1.6em;font-weight:700;text-align:center;color:#fff" })
          ]);
          if (pay.instapay) box.appendChild(el("p", { text: "إنستا باي: " + pay.instapay }));
          if (pay.vodafone_cash) box.appendChild(el("p", { text: "فودافون كاش: " + pay.vodafone_cash }));
          box.appendChild(el("p", { text: "أول ما نتأكد إن التحويل وصل، هنبعتلك لينك تختار بيه الباسورد وتدخل." }));
          root.appendChild(box); keepView();
        })
        .catch(function () { btn.disabled = false; msg.textContent = "مفيش اتصال. جرب تاني."; });
    });
  }).catch(function () { /* server unreachable: show nothing */ });
})();
