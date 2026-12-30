/* ============================================================
   روزنامة — آية وحديث (النصوص من مصادرها بالسند)
   ============================================================ */
(function(){
"use strict";
var AR='٠١٢٣٤٥٦٧٨٩';
function ad(n){return String(n).replace(/[0-9]/g,function(d){return AR[+d]})}
var vi=0, hi=0, started=false;
function dayIdx(len){var n=new Date();var d=Math.floor((n-new Date(n.getFullYear(),0,0))/86400000);return d%len}
function html(){
  var V=window.ROZ_AYAH||[], H=window.ROZ_HADITH||[];
  if(!started){vi=dayIdx(V.length||1);hi=dayIdx(H.length||1);started=true}
  var v=V[vi%V.length]||{}, h=H[hi%H.length]||{};
  return '<div class="card"><div class="ttl">آية وحديث</div>'+
    '<div class="ayahbox"><div class="ayahtext">'+v.text+'</div><div class="ayahref">'+v.surah+' · الآية '+ad(+v.ref.split(':')[1])+'</div></div>'+
    '<button class="btn ghost" id="nextAyah" style="width:100%;margin-top:10px">آية تانية</button>'+
    '<div class="ttl" style="font-size:13px;margin:16px 0 6px">حديث</div>'+
    '<div class="hbox"><div class="htext">'+h.text+'</div>'+
    '<div class="href"><b>المرجع:</b> '+h.ref+'<br><b>الدرجة:</b> '+(h.grade||'—')+(h.attribution?('<br><b>رواه:</b> '+h.attribution):'')+'</div></div>'+
    '<button class="btn ghost" id="nextHadith" style="width:100%;margin-top:10px">حديث تاني</button>'+
    '<div class="muted" style="margin-top:12px">الآيات بالرسم العثماني من api.alquran.cloud. الأحاديث من الموسوعة الحديثية hadeethenc.com بنصها ودرجتها وإسنادها زي ما هم منشورين.</div></div>';
}
function bind(){
  var a=document.getElementById('nextAyah'),h=document.getElementById('nextHadith');
  if(a)a.onclick=function(){vi++;window.ROZ_goTool('ayahadith')};
  if(h)h.onclick=function(){hi++;window.ROZ_goTool('ayahadith')};
}
window.ROZ_TOOLS.push({id:'ayahadith',name:'آية وحديث',cat:'islamiyat',
  icon:'<path d="M4 5h7v14H4zM13 5h7v14h-7z"/><path d="M6 9h3M15 9h3"/>',
  render:html,bind:bind});
})();
