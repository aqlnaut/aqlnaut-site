(function(){
var C=null;try{if(window.parent!==window&&window.parent.AQ_PREVIEW)C=window.parent.AQ_PREVIEW}catch(e){}
C=C||window.AQC;if(!C)return;window.AQC=C;
function esc(s){return String(s==null?"":s)}
function ea(s){return esc(s).replace(/"/g,"&quot;")}
var sec=document.getElementById("projects");
if(sec&&C.projects&&C.projects.length){
 var wrap=sec.querySelector(".wrap"),old=wrap.querySelector(".trial span"),trial=old?old.innerHTML:"";
 wrap.querySelectorAll("article.proj").forEach(function(x){x.remove()});
 C.projects.forEach(function(p){
  var k="pc_"+p.id,a=p.ar||{},img=p.image||"",im;
  if(img.indexOf("img:")==0)im='<img data-img="'+ea(img.slice(4))+'" alt="'+ea(p.alt)+'" loading="lazy">';
  else im='<img src="'+ea(img)+'" alt="'+ea(p.alt)+'" loading="lazy">';
  var el=document.createElement("article");el.className="proj reveal";el.dataset.pid=p.id;
  el.innerHTML='<div class="proj-media">'+(p.localhost?'<span class="addr">localhost</span>':'')+im+'</div><div class="proj-body">'
   +'<span class="tag" data-status="'+ea(p.status)+'" data-i18n="'+k+'_tag">'+esc(a.tag)+'</span>'
   +'<div class="nm"><h3 data-i18n="'+k+'_t">'+esc(a.title)+'</h3>'+(p.mode?'<span class="mode m-'+(p.mode=="online"?"on":"off")+'" dir="ltr">'+(p.mode=="online"?"Online / أونلاين":"Local / محلي")+'</span>':'')+'</div>'
   +'<p class="sub" data-i18n="'+k+'_s">'+esc(a.sub)+'</p>'
   +'<p data-i18n="'+k+'_d">'+esc(a.desc)+'</p>'
   +'<p class="trial"><i></i><span data-i18n="pj1_trial">'+trial+'</span></p>'
   +'<ul class="chips">'+(p.chips||[]).map(function(c){return"<li>"+esc(c)+"</li>"}).join("")+'</ul>'
   +'<div class="actions"><a class="btn dark" href="#contact" data-i18n="'+k+'_b" data-proj="'+ea(p.form||p.id)+'">'+esc(a.btn)+'</a></div></div>';
  wrap.appendChild(el)});
 var sel=document.querySelector("#lead select[name=project]");
 if(sel){var first=sel.options[0],last=sel.options[sel.options.length-1];sel.innerHTML="";sel.appendChild(first);
  C.projects.forEach(function(p){var o=document.createElement("option");o.value=p.form||p.id;o.dataset.o="po_"+p.id;o.textContent=(p.ar&&(p.ar.option||p.ar.title))||p.id;sel.appendChild(o)});sel.appendChild(last)}
}
var t=(C.text&&C.text.ar)||{};
Object.keys(t).forEach(function(k){document.querySelectorAll('[data-i18n="'+k+'"]').forEach(function(e){e.innerHTML=t[k]});document.querySelectorAll('[data-o="'+k+'"]').forEach(function(e){e.textContent=t[k]})});
})();
