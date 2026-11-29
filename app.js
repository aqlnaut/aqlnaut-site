// Set before publishing: WhatsApp number (digits, intl format) and Facebook page URL
window.AQ_WA="201500630506";var CONFIG={whatsapp:"201500630506",facebook:"https://www.facebook.com/profile.php?id=61596987721212",email:"aqlnaut@gmail.com",social:{facebook:"",instagram:"",tiktok:""},plans:[]};
var T={en:{n_features:"Features",
  n_screens:"Screens",
  n_how:"How it works",
  n_contact:"Contact",
  eyebrow:"AQLNAUT — management for cafes, restaurants and more",
  h1:"Your whole venue.<br>One system.",
  lead:"From the guest's QR order to the profit report. Calm, fast, and Arabic from the ground up.",
  cta1:"Request a demo",
  cta2:"See the system",
  k1:"role-based screens",
  k2:"Arabic and English",
  k3:"for every table",
  k4:"system for everything",
  kick_f:"Features",
  h_features:"Everything you need, none of the clutter",
  f1t:"QR ordering",
  f1d:"Every table has a QR. Guests open the menu in Arabic or English and order from their phone, no waiting.",
  f2t:"Separate kitchen and bar",
  f2d:"Food goes to the kitchen screen and drinks to the bar automatically, with sound alerts.",
  f3t:"Cashier and receipts",
  f3d:"Shifts, discounts, coupons, cash payment and printable receipts.",
  f4t:"Stock and recipes",
  f4d:"Recipe costing, purchasing and suppliers, so you know the profit on each item.",
  f5t:"Reservations and delivery orders",
  f5d:"Table reservations, plus delivery and takeaway orders from the cashier with a delivery fee, order status and the courier's name.",
  f6t:"Offers and loyalty",
  f6d:"Large image offer banners, loyalty points and a scratch card.",
  f7t:"Reports",
  f7d:"Profit per item, staff performance, daily sales and simple accounting.",
  f8t:"Aria assistant",
  f8d:"A menu assistant that suggests items by mood, budget and party size. Works offline.",
  kick_s:"Inside the system",
  h_screens:"A screen for every role",
  t1:"Tables and QR",
  t2:"Kitchen",
  t3:"Guest menu",
  demo_note:"Screenshots from a demo with sample data.",
  kick_h:"Getting started",
  h_how:"Up and running in 3 steps",
  s1t:"Install",
  s1:"We install the system on a device at your venue.",
  s2t:"Set up",
  s2:"We add your menu, tables and staff.",
  s3t:"Launch",
  s3:"Print the QR codes and start taking orders.",
  note:"Runs on your venue's local network. Online card payment is not connected yet.",
  h_contact:"Let us show you the system at your venue",
  contact_d:"Send us a message. We will run a demo and find what fits your place.",
  wa:"Chat on WhatsApp",
  fbl:"Our Facebook page",
  foot_tag:"Complete management for cafes, restaurants and more.",
  terms:"Terms of Use",
  privacy:"Privacy Policy",
  rights:"All rights reserved.",
  form_s:"Fill in your details and we will contact you with a demo that fits your venue.",
  l_name:"Contact name",
  l_phone:"Phone number",
  l_venue:"Venue name",
  l_type:"Business type",
  l_branches:"Number of branches",
  l_city:"City",
  l_msg:"Notes (optional)",
  e_req:"This field is required",
  e_phone:"Enter a valid Egyptian phone number",
  th_t:"Your request is ready",
  th_d:"Tap the button below to open WhatsApp and confirm sending. We will reply as soon as we can.",
  th_b:"Open WhatsApp",
  th_a:"New request",
  n_adv:"Advertise",
  kick_a:"Advertising",
  h_adv:"Advertise with us",
  adv_d:"Show your brand on the menu screens inside cafes, restaurants and more, and on our website. A real audience at the moment of choice.",
  adv_b:"Ask about advertising",
  o5:"Advertising",
  eyebrow:"AQLNAUT — complete management for cafes, restaurants and more",
  h1:"Every detail of your venue.<br>One system.",
  lead:"From the guest's QR order to the profit report. Calm, fast, and built in Arabic from the ground up.",
  cta1:"Request a demo",
  cta2:"Explore the system",
  n_pricing:"Plans",
  kick_p:"Subscriptions",
  h_pricing:"Plans that fit your venue",
  plans_note:"Prices are monthly, in Egyptian pounds.",
  ex1:"Each additional branch: 299 EGP (one-time, per branch)",
  ex2:"One-time installation, setup and system launch fee: 3,000 EGP (first time only)",
  form_t:"Register your interest",
  form_b:"Send request",
  form_n:"When you press Send request, your details go to our email via FormSubmit, then WhatsApp opens with a ready message for you to confirm yourself. We use your details only to reply to your request, and we send offers only if you opted in above. See our <a href='privacy.html'>Privacy Policy</a>.",
  form_c:"I agree to receive offers and marketing messages from AQLNAUT (optional, and you can withdraw consent at any time).",
  ph_name:"Name",
  ph_venue:"Venue name",
  ph_phone:"Phone number",
  ph_city:"City",
  ph_msg:"Your message (optional)",
  o1:"Cafe",
  o2:"Restaurant",
  o3:"Cafe and restaurant",
  o4:"Other"}};
var ar={};document.querySelectorAll("[data-i18n]").forEach(function(e){ar[e.dataset.i18n]=e.innerHTML});document.querySelectorAll("[data-o]").forEach(function(e){ar[e.dataset.o]=e.textContent});T.ar=ar;
function setLang(l){document.documentElement.lang=l;document.documentElement.dir=l=="ar"?"rtl":"ltr";
document.querySelectorAll("[data-i18n]").forEach(function(e){e.innerHTML=T[l][e.dataset.i18n]});
document.querySelectorAll("[data-o]").forEach(function(e){e.textContent=T[l][e.dataset.o]});document.getElementById("lang").textContent=l=="ar"?"EN":"عربي";localStorage.lang=l}
document.getElementById("lang").onclick=function(){setLang(document.documentElement.lang=="ar"?"en":"ar")};
if(localStorage.lang=="en")setLang("en");
var wa=document.getElementById("wa"),fb=document.getElementById("fb");
if(CONFIG.whatsapp)wa.href="https://wa.me/"+CONFIG.whatsapp;else wa.style.display="none";
if(CONFIG.facebook)fb.href=CONFIG.facebook;else fb.style.display="none";
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12});
document.querySelectorAll(".reveal").forEach(function(e){io.observe(e)});

document.querySelectorAll(".tile").forEach(function(t){t.addEventListener("mousemove",function(e){var r=t.getBoundingClientRect();t.style.setProperty("--mx",(e.clientX-r.left)+"px");t.style.setProperty("--my",(e.clientY-r.top)+"px")})});
var tabs=document.querySelectorAll(".tabs button"),panes=document.querySelectorAll(".pane");
tabs.forEach(function(b){b.onclick=function(){tabs.forEach(function(x){x.classList.remove("on")});panes.forEach(function(x){x.classList.remove("on")});b.classList.add("on");panes[b.dataset.t].classList.add("on")}});
var tilt=document.getElementById("tilt"),rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
if(tilt&&!rm)addEventListener("scroll",function(){var p=Math.min(scrollY/500,1);tilt.style.transform="perspective(1600px) rotateX("+(10-10*p)+"deg) translateY("+(-30*p)+"px)"},{passive:true});

/* footer icons */
(function(){var w=document.getElementById("s-wa");w.href="https://wa.me/"+CONFIG.whatsapp;
[["s-fb",CONFIG.facebook||CONFIG.social.facebook],["s-ig",CONFIG.social.instagram],["s-tt",CONFIG.social.tiktok]].forEach(function(p){if(p[1]){var el=document.getElementById(p[0]);el.href=p[1];el.hidden=false}})})();
/* contact form, email, pricing */
var adv=document.getElementById("adv");adv.addEventListener("click",function(e){e.preventDefault();var en=document.documentElement.lang=="en";location.href="https://wa.me/"+CONFIG.whatsapp+"?text="+encodeURIComponent(en?"Hello, I would like to ask about advertising with AQLNAUT.":"مرحبًا، أود الاستفسار عن الإعلان مع AQLNAUT.")});
(function(){var f=document.getElementById("lead"),th=document.getElementById("thanks");
function en(){return document.documentElement.lang=="en"}
function ok(el){var v=el.value.trim();if(el.name=="phone"){return /^(\+?20|0)?1[0125]\d{8}$/.test(v.replace(/[\s-]/g,""))}return el.required?v.length>1:true}
function mark(el){var g=el.closest(".fld");if(!g)return true;var good=ok(el);g.classList.toggle("bad",!good);return good}
f.querySelectorAll("input,textarea").forEach(function(el){el.addEventListener("blur",function(){if(el.value||el.closest(".fld").classList.contains("bad"))mark(el)});el.addEventListener("input",function(){if(el.closest(".fld").classList.contains("bad"))mark(el)})});
f.addEventListener("submit",function(e){e.preventDefault();var bad=null;f.querySelectorAll("input").forEach(function(el){if(!mark(el)&&!bad)bad=el});if(bad){bad.focus();return}
 var v=function(n){return f.elements[n].value.trim()};var mk=f.elements.marketing&&f.elements.marketing.checked;
 var m="طلب تسجيل اهتمام - AQLNAUT\nالاسم: "+v("name")+"\nالهاتف: "+v("phone")+"\nالمكان: "+v("venue")+" ("+v("type")+")\nعدد الفروع: "+v("branches")+"\nالمدينة: "+v("city")+(v("msg")?"\nملاحظات: "+v("msg"):"")+(mk?"\nموافق على استقبال العروض التسويقية: نعم":"");
 var url="https://wa.me/"+CONFIG.whatsapp+"?text="+encodeURIComponent(m);
 try{fetch("https://formsubmit.co/ajax/"+CONFIG.email,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:"AQLNAUT: طلب جديد من "+v("name"),_template:"table",_captcha:"false",name:v("name"),phone:v("phone"),venue:v("venue"),type:v("type"),branches:v("branches"),city:v("city"),notes:v("msg"),marketing_consent:(mk?"نعم Yes":"لا No")})}).catch(function(){})}catch(x){}
 document.getElementById("thwa").href=url;f.hidden=true;th.hidden=false;th.scrollIntoView({block:"center",behavior:"smooth"})});
document.getElementById("again").onclick=function(){f.reset();th.hidden=true;f.hidden=false}})();
if(CONFIG.email){var ml=document.getElementById("mail");ml.href="mailto:"+CONFIG.email;ml.textContent=CONFIG.email;document.getElementById("mailrow").hidden=false}
var PLANS=[
{c:"starter",n:["ستارتر","Starter"],i:[["نقطة البيع والفواتير","الطاولات وقائمة QR","تقارير أساسية"],["Cashier and receipts","Tables and QR menu","Basic reports"]]},
{c:"pro",pop:1,n:["برو","Pro"],i:[["كل مزايا ستارتر","شاشتا المطبخ والبار","المخزون والوصفات","الحجوزات وطلبات التوصيل","العروض والولاء"],["Everything in Starter","Kitchen and bar screens","Stock and recipes","Reservations and delivery orders","Offers and loyalty"]]},
{c:"business",n:["بزنس","Business"],i:[["كل مزايا برو","مساعدة Aria","دعم بأولوية","إعداد وتدريب"],["Everything in Pro","Aria assistant","Priority support","Setup and training"]]},
{c:"share",n:["نسبة من المبيعات","Share of sales"],i:[["بدون اشتراك ثابت","تدفع نسبة من مبيعاتك عبر النظام","كل مزايا برو","مناسبة للأماكن الجديدة"],["No fixed subscription","Pay a share of sales made through the system","Everything in Pro","Good for new venues"]]}];
window.AQ_PERIOD=window.AQ_PERIOD||"m";
function renderToggle(en){var ps=document.getElementById("plans"),t=document.getElementById("period");if(!t){t=document.createElement("div");t.id="period";t.className="period reveal in";t.setAttribute("role","tablist");ps.parentNode.insertBefore(t,ps)}
t.innerHTML="<button type='button' data-p='m' role='tab'>"+(en?"Monthly":"شهري")+"</button><button type='button' data-p='y' role='tab'>"+(en?"Yearly":"سنوي")+(window.AQ_MAXSAVE>0?" <i>"+(en?"Save up to ":"وفّر لحد ")+Number(window.AQ_MAXSAVE).toLocaleString(en?"en":"ar-EG")+"%</i>":"")+"</button>";
[].forEach.call(t.children,function(b){var on=b.getAttribute("data-p")===window.AQ_PERIOD;b.className=on?"on":"";b.setAttribute("aria-selected",on?"true":"false");b.onclick=function(){if(window.AQ_PERIOD===b.getAttribute("data-p"))return;window.AQ_PERIOD=b.getAttribute("data-p");renderPlans();window.dispatchEvent(new Event("aq-period"))}});
var n=document.getElementById("plans_note_el")||document.querySelector("[data-i18n=plans_note]");if(n)n.textContent=window.AQ_PERIOD==="y"?(en?"Prices are yearly, in Egyptian pounds.":"الأسعار سنوية بالجنيه المصري."):(en?"Prices are monthly, in Egyptian pounds.":"الأسعار شهرية بالجنيه المصري.")}
window.addEventListener("aq-period-set",function(){renderPlans()});
function renderPlans(){var en=document.documentElement.lang=="en",k=en?1:0,ps=document.getElementById("plans");ps.innerHTML="";window.AQ_MAXSAVE=Math.max.apply(null,[0].concat(PLANS.map(function(q){return q.dp||0})));renderToggle(en);
PLANS.forEach(function(p){var d=document.createElement("article");d.className="plan in"+(p.pop?" pop":"");
var price=p.pr===0?"<p class='price'><b>"+(en?"Free":"مجاني")+"</b></p>":(p.pr?"<p class='price'><b>"+p.pr.toLocaleString(en?"en":"ar-EG")+"</b> "+(en?"EGP / month":"ج / شهر")+"</p>":(p.c&&p.c!=="share"?"<p class='price'><b style='font-size:1.15rem'>"+(en?"Ask for the price":"اسأل عن السعر")+"</b></p>":""));
if(p.c==="share"&&p.sp){price="<p class='price'><b>"+Number(p.sp).toLocaleString(en?"en":"ar-EG")+"%</b> "+(en?"of sales":"من المبيعات")+"</p>"}
var Y=window.AQ_PERIOD==="y",hasY=PLANS.some(function(q){return q.py>0}),L=function(n){return Number(n).toLocaleString(en?"en":"ar-EG")};
if(Y&&p.pr>0){if(p.py>0){price="<p class='price'><b>"+L(p.py)+"</b> "+(en?"EGP / year":"ج / سنة")+(p.dp>0?" <span class='save'>"+(en?"Save ":"وفّر ")+L(p.dp)+"%</span>":"")+"</p><p class='yearly'>"+(en?"instead of ":"بدل ")+L(p.pr*12)+(en?" EGP":" ج")+" ("+L(p.pr)+(en?" EGP / month":" ج / شهر")+")</p>"}else{price+="<p class='yearly'>"+(en?"Yearly price: ask us":"السعر السنوي: اسألنا")+"</p>"}}
d.innerHTML="<h3>"+p.n[k]+"</h3>"+price+"<ul>"+p.i[k].map(function(x){return"<li>"+x+"</li>"}).join("")+"</ul><a class='btn ghost ask' href='https://wa.me/"+CONFIG.whatsapp+"?text="+encodeURIComponent((en?"Hello, I would like to ask about the plan: ":"مرحبًا، أود الاستفسار عن باقة: ")+p.n[k])+"'>"+(p.pr>0?(en?"Subscribe":"اشترك الآن"):(p.pr===0?(en?"Get started":"ابدأ الآن"):(en?"Ask for details":"اسأل عن التفاصيل")))+"</a>";
if(p.c){d.querySelector(".ask").addEventListener("click",function(e){
 var go=function(){var sel=document.getElementById("aq-plan");if(sel&&[].some.call(sel.options,function(o){return o.value==p.c}))sel.value=p.c,sel.dispatchEvent(new Event("change"));document.getElementById("aq-signup").scrollIntoView({behavior:"smooth",block:"start"})};
 if(!window.AQ_SIGNUP_API)return;e.preventDefault();window.AQ_PENDING_PLAN=p.c;
 if(document.getElementById("aq-form")){go();return}
 /* the form is still loading: go there, and if it never appears (signup closed) fall back to WhatsApp */
 document.getElementById("aq-signup").scrollIntoView({behavior:"smooth",block:"start"});var href=d.querySelector(".ask").href;
 setTimeout(function(){if(document.getElementById("aq-form"))go();else location.href=href},2500)})}
ps.appendChild(d)})}
function syncPrices(){PLANS.forEach(function(p){if(p.c==="share")p.sp=window.AQ_SHARE_PCT||""});(window.AQ_LIVE_PLANS||[]).forEach(function(lp){PLANS.forEach(function(p){if(p.c===lp.code&&lp.price_cents>=0)p.pr=lp.price_cents/100;if(p.c===lp.code){p.py=lp.price_yearly_cents>0?lp.price_yearly_cents/100:0;p.dp=lp.discount_pct||0}})});renderPlans()}
window.addEventListener("aq-plans",syncPrices);if(window.AQ_LIVE_PLANS)syncPrices();
renderPlans();var _s2=setLang;setLang=function(l){_s2(l);renderPlans()};
document.getElementById("pricing").hidden=false;document.getElementById("npr").hidden=false;

/* motion v3 */
(function(){
var rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
var bar=document.querySelector(".progress");
addEventListener("scroll",function(){var h=document.documentElement;bar.style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+"%"},{passive:true});
if(rm)return;
// word-by-word headline
var h1=document.querySelector("h1");
function splitH1(){h1.innerHTML=h1.innerHTML.split("<br>").map(function(line){return line.trim().split(/\s+/).map(function(w,i){return '<span class="word" style="animation-delay:'+(0.25+i*0.09)+'s">'+w+'</span>'}).join(" ")}).join("<br>")}
splitH1();
var _set=setLang;setLang=function(l){_set(l);splitH1()};
// mouse state
var mx=innerWidth/2,my=innerHeight/2,gx=mx,gy=my,glow=document.querySelector(".cursor-glow");
addEventListener("mousemove",function(e){mx=e.clientX;my=e.clientY;glow.classList.add("on")});
document.addEventListener("mouseleave",function(){glow.classList.remove("on")});
// particle fields
var fields=[];
document.querySelectorAll(".fx").forEach(function(sec){
 var c=document.createElement("canvas");sec.insertBefore(c,sec.firstChild);
 var f={sec:sec,c:c,x:c.getContext("2d"),p:[],w:0,h:0};
 function size(){var r=sec.getBoundingClientRect();f.w=c.width=r.width;f.h=c.height=r.height;
  var n=Math.round(f.w*f.h/14000);f.p=[];for(var i=0;i<n;i++)f.p.push({x:Math.random()*f.w,y:Math.random()*f.h,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,r:Math.random()*1.4+.4,o:Math.random()*.5+.2,ph:Math.random()*6.28})}
 size();addEventListener("resize",size);f.size=size;fields.push(f)});
function frame(t){
 gx+=(mx-gx)*.12;gy+=(my-gy)*.12;
 glow.style.transform="translate("+gx+"px,"+gy+"px)";
 fields.forEach(function(f){
  var r=f.sec.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
  if(Math.abs(r.height-f.h)>2||Math.abs(r.width-f.w)>2)f.size();
  var x=f.x,lx=mx-r.left,ly=my-r.top;x.clearRect(0,0,f.w,f.h);
  for(var i=0;i<f.p.length;i++){var p=f.p[i];
   var dx=p.x-lx,dy=p.y-ly,d=Math.sqrt(dx*dx+dy*dy);
   if(d<180&&d>0){var k=(1-d/180)*.9;p.vx+=dx/d*k*.12;p.vy+=dy/d*k*.12}
   p.vx*=.985;p.vy*=.985;p.vx+=(Math.random()-.5)*.01;p.vy+=(Math.random()-.5)*.01;
   p.x+=p.vx;p.y+=p.vy;if(p.x<0)p.x=f.w;if(p.x>f.w)p.x=0;if(p.y<0)p.y=f.h;if(p.y>f.h)p.y=0;
   var near=d<180?1-d/180:0,tw=.6+.4*Math.sin(t/700+p.ph);
   x.fillStyle="rgba("+(255)+","+(150+Math.round(near*60))+","+(60+Math.round(near*40))+","+Math.min(1,(p.o*tw+near*.6))+")";
   x.beginPath();x.arc(p.x,p.y,p.r+near*1.8,0,6.283);x.fill();
   if(near>0){for(var j=i+1;j<f.p.length;j++){var q=f.p[j],ex=q.x-p.x,ey=q.y-p.y,e=ex*ex+ey*ey;
    if(e<5500){var qd=Math.hypot(q.x-lx,q.y-ly);if(qd<200){x.strokeStyle="rgba(255,150,50,"+(0.35*(1-e/5500)*near)+")";x.lineWidth=.7;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}}}
  }});
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
// magnetic buttons
document.querySelectorAll(".btn,.lang").forEach(function(b){
 b.addEventListener("mousemove",function(e){var r=b.getBoundingClientRect();b.style.transform="translate("+((e.clientX-r.left-r.width/2)*.25)+"px,"+((e.clientY-r.top-r.height/2)*.35)+"px)"});
 b.addEventListener("mouseleave",function(){b.style.transform=""})});
// 3D tilt tiles
document.querySelectorAll(".tile,.steps li").forEach(function(t){
 t.addEventListener("mousemove",function(e){var r=t.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
  t.style.transform="perspective(900px) rotateY("+(px*-8)+"deg) rotateX("+(py*8)+"deg) translateY(-6px)"});
 t.addEventListener("mouseleave",function(){t.style.transform=""})});
// hero parallax with mouse
var aura=document.querySelector(".aura"),logo=document.querySelector(".hero-logo");
addEventListener("mousemove",function(e){var px=e.clientX/innerWidth-.5,py=e.clientY/innerHeight-.5;
 aura.style.marginLeft=(px*80)+"px";aura.style.marginTop=(py*60)+"px"});
})();

/* back-to-top arrow: appears after scrolling down, bottom corner, away from contact buttons */
(function(){
var b=document.createElement("button");b.type="button";b.id="totop";b.setAttribute("aria-label","Back to top");b.title="↑";
b.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
var st=document.createElement("style");
st.textContent="#totop{position:fixed;bottom:22px;inset-inline-start:18px;z-index:60;width:46px;height:46px;border-radius:50%;border:1px solid rgba(255,255,255,.18);background:rgba(15,15,17,.88);color:#ff8a2b;display:grid;place-items:center;cursor:pointer;box-shadow:0 8px 26px rgba(0,0,0,.45),0 0 0 1px rgba(255,138,43,.25);backdrop-filter:blur(8px);opacity:0;transform:translateY(12px);pointer-events:none;transition:opacity .25s,transform .25s,background .2s}#totop.on{opacity:1;transform:none;pointer-events:auto}#totop:hover{background:#ff6a00;color:#fff}#totop:focus-visible{outline:2px solid #ff8a2b;outline-offset:3px}";
document.head.appendChild(st);document.body.appendChild(b);
var tick=false;function upd(){tick=false;b.classList.toggle("on",window.scrollY>700)}
addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});upd();
b.addEventListener("click",function(){var rm=matchMedia("(prefers-reduced-motion:reduce)").matches;window.scrollTo({top:0,behavior:rm?"auto":"smooth"})});
})();

/* AQLNAUT site interaction layer: ripple, magnetic buttons, spotlight, tilt, scroll progress, sticky glass nav */
(function(){
var rm=matchMedia("(prefers-reduced-motion:reduce)").matches,fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
var sp=document.createElement("div");sp.id="sp";document.body.appendChild(sp);
var nav=document.querySelector(".nav"),tick=false;
function upd(){tick=false;var h=document.documentElement.scrollHeight-innerHeight;sp.style.transform="scaleX("+(h>0?Math.min(scrollY/h,1):0)+")";if(nav)nav.classList.toggle("stuck",scrollY>60)}
addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});upd();
var io=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;io.unobserve(en.target);var t=en.target,m=t.textContent.match(/^(\D*)(\d+)(\D*)$/);if(!m||rm)return;var n=+m[2],t0=performance.now();(function f(now){var k=Math.min((now-t0)/1200,1);t.textContent=m[1]+Math.round(n*(1-Math.pow(1-k,3)))+m[3];if(k<1)requestAnimationFrame(f)})(t0)})},{threshold:.6});
[].forEach.call(document.querySelectorAll(".strip b"),function(b){io.observe(b)});
var SEL=".btn,.tabs button,.tile,.steps li,.plan,.social a,.lang,.strip-in>div";
if(rm)return;
document.addEventListener("pointerdown",function(e){
 var t=e.target.closest&&e.target.closest(SEL);if(!t)return;
 var r=t.getBoundingClientRect(),d=Math.max(r.width,r.height)*2.2,s=document.createElement("span");
 s.className="rp";s.style.cssText="width:"+d+"px;height:"+d+"px;left:"+(e.clientX-r.left-d/2)+"px;top:"+(e.clientY-r.top-d/2)+"px";
 if(getComputedStyle(t).position==="static")t.style.position="relative";
 t.appendChild(s);setTimeout(function(){s.remove()},800);
 var g=document.createElement("i");g.className="ring";g.style.left=e.clientX+"px";g.style.top=e.clientY+"px";document.body.appendChild(g);setTimeout(function(){g.remove()},650);
},{passive:true});
if(!fine)return;
document.addEventListener("pointermove",function(e){
 var c=e.target.closest&&e.target.closest(".tile,.steps li,.plan");
 if(c){var r=c.getBoundingClientRect();c.style.setProperty("--mx",(e.clientX-r.left)+"px");c.style.setProperty("--my",(e.clientY-r.top)+"px");c.style.setProperty("--ry",(((e.clientX-r.left)/r.width-.5)*10)+"deg");c.style.setProperty("--rx",(-((e.clientY-r.top)/r.height-.5)*8)+"deg")}
 var b=e.target.closest&&e.target.closest(".btn");
 if(b){var q=b.getBoundingClientRect();b.style.setProperty("--tx",((e.clientX-q.left-q.width/2)*.3)+"px");b.style.setProperty("--ty",((e.clientY-q.top-q.height/2)*.4)+"px")}
 var f=e.target.closest&&e.target.closest(".pane.on.frame,.pane.phone");
 if(f){var z=f.getBoundingClientRect(),x=(e.clientX-z.left)/z.width-.5,y=(e.clientY-z.top)/z.height-.5;f.style.transform="perspective(1400px) rotateY("+(x*7)+"deg) rotateX("+(-y*6)+"deg) translateY(-6px)"}
},{passive:true});
document.addEventListener("pointerout",function(e){
 var b=e.target.closest&&e.target.closest(".btn");if(b&&!b.contains(e.relatedTarget)){b.style.removeProperty("--tx");b.style.removeProperty("--ty")}
 var f=e.target.closest&&e.target.closest(".pane.on.frame,.pane.phone");if(f&&!f.contains(e.relatedTarget))f.style.transform="";
},{passive:true});
})();

document.querySelectorAll("[data-img]").forEach(function(e){if(window.IMG[e.dataset.img])e.src=IMG[e.dataset.img]});
