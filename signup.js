/* AQLNAUT site: subscription form (v38). Drop-in, no framework.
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
    st.textContent = "#aq-signup{max-width:720px;margin:48px auto 0;padding:0 16px;text-align:start}" +
      "#aq-signup h2{margin:0 0 6px;font-size:1.6rem;text-align:center}" +
      "#aq-signup .aq-sub{margin:0 0 20px;text-align:center;opacity:.7}" +
      "#aq-signup .aq-prices{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:0 0 24px}" +
      "#aq-signup .aq-price{padding:16px;border:1px solid rgba(0,0,0,.12);border-radius:16px;background:#fff;text-align:center}" +
      "#aq-signup .aq-price b{display:block;font-size:1.7rem;margin-top:4px;color:#ff5e00}" +
      "#aq-signup form{display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:26px;border:1px solid rgba(0,0,0,.12);border-radius:22px;background:#fff;box-shadow:0 12px 40px rgba(0,0,0,.06)}" +
      "#aq-signup label{min-width:0;display:flex;flex-direction:column;gap:6px;font-size:.88rem;font-weight:600}" +
      "#aq-signup input,#aq-signup select{width:100%;box-sizing:border-box;min-width:0;padding:12px 14px;border-radius:12px;border:1px solid rgba(0,0,0,.18);font:inherit;background:#fff;color:inherit}" +
      "#aq-signup input:focus,#aq-signup select:focus{outline:none;border-color:#ff8a2b;box-shadow:0 0 0 3px rgba(255,138,43,.22)}" +
      "#aq-signup button{grid-column:1/-1;padding:14px;border:0;border-radius:999px;font:inherit;font-weight:700;color:#fff;cursor:pointer;background:linear-gradient(135deg,#ff8a2b,#ff5e00);box-shadow:0 10px 30px rgba(255,106,0,.3)}" +
      "#aq-signup button:disabled{opacity:.6;cursor:wait}" +
      "#aq-signup #aq-msg{grid-column:1/-1;margin:0;color:#c0392b;min-height:0}" +
      "#aq-signup #aq-done{padding:28px;border:1px solid rgba(0,0,0,.12);border-radius:22px;background:#fff;text-align:center}" +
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

  fetch(API + "/public/signup/info").then(function (r) { return r.json(); }).then(function (info) {
    if (!info.open || !info.plans || !info.plans.length) return;
    root.innerHTML = "";
    root.setAttribute("dir", "rtl");
    var title = el("h2", { text: "اشترك في AQLNAUT DINE" });
    var sub = el("p", { "class": "aq-sub", text: "سجّل بياناتك، حوّل قيمة الباقة، ونفتحلك حسابك أول ما التحويل يوصل." });
    var prices = el("div", { "class": "aq-prices" }, info.plans.map(function (p) {
      return el("div", { "class": "aq-price" }, [el("span", { text: p.name_ar || p.name_en }),
        el("b", { text: money(p.price_cents) + " ج" }), el("span", { text: "في الشهر", style: "font-size:.8rem;opacity:.65" })]);
    }));
    var form = el("form", { id: "aq-form", novalidate: "novalidate" });
    var field = function (name, label, type, req) {
      var i = el("input", { name: name, type: type || "text", id: "aq-" + name, autocomplete: "off" });
      if (req) i.required = true;
      return el("label", { "for": "aq-" + name }, [el("span", { text: label }), i]);
    };
    var sel = el("select", { name: "plan_code", id: "aq-plan", required: "required" });
    info.plans.forEach(function (p) {
      var o = el("option", { value: p.code, text: (p.name_ar || p.name_en) + " - " + money(p.price_cents) + " ج/شهر" });
      sel.appendChild(o);
    });
    var pre = new URLSearchParams(location.search).get("plan");
    if (pre) sel.value = pre;
    var trap = el("div", { style: "position:absolute;left:-9999px;height:0;overflow:hidden", "aria-hidden": "true" },
      [el("label", {}, [el("span", { text: "Website" }), el("input", { name: "website", tabindex: "-1", autocomplete: "off" })])]);
    var msg = el("p", { id: "aq-msg", role: "alert" });
    var btn = el("button", { type: "submit", text: "ابعت الطلب" });
    [field("restaurant_name", "اسم المطعم", "text", 1), field("owner_name", "اسمك", "text", 1),
     field("email", "الإيميل", "email", 1), field("phone", "رقم التليفون", "tel", 1), field("city", "المدينة", "text", 0),
     el("label", { "for": "aq-plan" }, [el("span", { text: "الباقة" }), sel]), trap, msg, btn
    ].forEach(function (c) { form.appendChild(c); });
    root.appendChild(title); root.appendChild(sub); root.appendChild(prices); root.appendChild(form);

    form.addEventListener("submit", function (e) {
      e.preventDefault(); msg.textContent = ""; btn.disabled = true;
      var data = {}; new FormData(form).forEach(function (v, k) { data[k] = String(v).trim(); });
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
          var box = el("div", { id: "aq-done" }, [
            el("h2", { text: "وصلنا طلبك" }),
            el("p", { text: "حوّل " + money(res.b.amount_cents || 0) + " جنيه، واكتب الكود ده في التحويل:" }),
            el("p", { id: "aq-ref", dir: "ltr", text: res.b.ref_code, style: "font-size:1.6em;font-weight:700;text-align:center" })
          ]);
          if (pay.instapay) box.appendChild(el("p", { text: "إنستا باي: " + pay.instapay }));
          if (pay.vodafone_cash) box.appendChild(el("p", { text: "فودافون كاش: " + pay.vodafone_cash }));
          box.appendChild(el("p", { text: "أول ما نتأكد إن التحويل وصل، هنبعتلك لينك تختار بيه الباسورد وتدخل." }));
          root.appendChild(box);
        })
        .catch(function () { btn.disabled = false; msg.textContent = "مفيش اتصال. جرب تاني."; });
    });
  }).catch(function () { /* server unreachable: show nothing */ });
})();
