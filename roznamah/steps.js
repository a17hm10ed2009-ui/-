/* ============================================================
   روزنامة — حاسبة الخطوات (مسافة وسعرات ووقت)
   ============================================================ */
(function(){
"use strict";
var AR='٠١٢٣٤٥٦٧٨٩';
function ad(n){return String(n).replace(/[0-9]/g,function(d){return AR[+d]})}
function html(){
  return '<div class="card"><div class="ttl">حاسبة الخطوات</div>'+
    '<div class="muted">حوّل عدد خطواتك لمسافة وسعرات ووقت مشي تقريبي.</div>'+
    '<div class="row"><label>عدد الخطوات</label><input id="stN" data-num="1" inputmode="numeric" placeholder="٨٠٠٠"></div>'+
    '<div class="row"><label>الوزن (كجم)</label><input id="stW" data-num="1" inputmode="decimal" placeholder="٧٠"></div>'+
    '<div class="row"><label>الطول (سم)</label><input id="stH" data-num="1" inputmode="numeric" placeholder="١٧٠"></div>'+
    '<button class="btn" id="stGo" style="width:100%;margin-top:8px">احسب</button>'+
    '<div id="stOut" style="margin-top:12px"></div>'+
    '<div class="muted" style="margin-top:10px;font-size:11px">الحساب تقديري: طول الخطوة ≈ ٠٫٤١٣ من الطول، والسعرات ≈ ٠٫٠٠٠٥٧ لكل خطوة لكل كجم، والوقت على سرعة مشي ١٠٠ خطوة في الدقيقة. مش بديل عن قياس أو استشارة دكتور.</div></div>';
}
function bind(){
  var g=document.getElementById('stGo'); if(!g)return;
  ['stN','stW','stH'].forEach(function(id){window.ROZ_numInput(document.getElementById(id))});
  g.onclick=function(){
    var n=window.ROZ_numVal(document.getElementById('stN'));
    var w=window.ROZ_numVal(document.getElementById('stW'));
    var hh=window.ROZ_numVal(document.getElementById('stH'));
    var out=document.getElementById('stOut');
    if(!n){out.innerHTML='<div class="muted">اكتب عدد الخطوات الأول.</div>';return}
    var stride=(hh>0? hh*0.413/100 : 0.72);
    var km=n*stride/1000;
    var kcal=(w>0? n*0.00057*w : n*0.04);
    var mins=n/100;
    out.innerHTML='<div style="font-size:13px;font-weight:800;line-height:2.2">'+
      'المسافة: <b style="color:var(--gold2)">'+ad(km.toFixed(2))+' كم</b><br>'+
      'السعرات: <b style="color:var(--gold2)">'+ad(Math.round(kcal))+' سعر</b><br>'+
      'وقت المشي: <b style="color:var(--gold2)">'+ad(Math.round(mins))+' دقيقة</b> تقريبًا</div>';
  };
}
window.ROZ_TOOLS.push({id:'steps',name:'حاسبة الخطوات',cat:'seha',
  icon:'<path d="M7 4c2 0 2 3 2 5s-1 4-2 4-2-2-2-4 0-5 2-5z"/><path d="M15 8c2 0 2 3 2 5s-1 4-2 4-2-2-2-4 0-5 2-5z"/>',
  render:html,bind:bind});
})();
