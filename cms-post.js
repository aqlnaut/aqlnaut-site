(function(){var C=window.AQC;if(!C||!window.T)return;
var en=T.en;
Object.keys((C.text&&C.text.en)||{}).forEach(function(k){en[k]=C.text.en[k]});
(C.projects||[]).forEach(function(p){var k="pc_"+p.id,e=p.en||{};en[k+"_tag"]=e.tag;en[k+"_t"]=e.title;en[k+"_s"]=e.sub;en[k+"_d"]=e.desc;en[k+"_b"]=e.btn;en["po_"+p.id]=e.option||e.title});
if(localStorage.lang=="en"&&window.setLang)setLang("en");
})();
