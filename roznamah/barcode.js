/* ============================================================
   روزنامة — مولّد الباركود (JsBarcode مدمج محليًا، MIT)
   ============================================================ */
(function(){
"use strict";
var FORMATS=[
  ['CODE128','Code 128 (أي حروف وأرقام)'],
  ['EAN13','EAN-13 (١٣ رقم)'],
  ['UPC','UPC-A (١٢ رقم)'],
  ['CODE39','Code 39 (حروف كبيرة وأرقام)'],
  ['ITF14','ITF-14 (١٤ رقم)']
];
function html(){
  var opts=FORMATS.map(function(f){return '<option value="'+f[0]+'">'+f[1]+'</option>'}).join('');
  return '<div class="card"><div class="ttl">مولّد الباركود</div>'+
    '<div class="row"><label>النوع</label><select id="bcFmt">'+opts+'</select></div>'+
    '<div class="row"><label>البيانات</label><input id="bcVal" value="123456789012" dir="ltr"></div>'+
    '<button class="btn" id="bcGo" style="width:100%;margin-top:8px">اعمل الباركود</button>'+
    '<div id="bcBox" style="margin-top:12px;background:#fff;border-radius:14px;padding:8px;display:flex;justify-content:center"><svg id="bcSvg"></svg></div>'+
    '<div id="bcMsg" class="muted" style="margin-top:8px"></div>'+
    '<div class="muted" style="margin-top:10px">الباركود بيترسم على الجهاز من غير إنترنت. الأرقام جوه الباركود لاتينية لأنها بيانات الجهاز نفسه (زي رقم المنتج) — ده الطبيعي في الباركود.</div></div>';
}
function bind(){
  var v=document.getElementById('bcVal'),f=document.getElementById('bcFmt'),b=document.getElementById('bcGo'),
      svg=document.getElementById('bcSvg'),msg=document.getElementById('bcMsg');
  if(!b)return;
  function draw(){
    if(!window.JsBarcode){msg.textContent='مكتبة الباركود لسه بتتحمّل…';return}
    var val=(v.value||'').trim();
    if(!val){msg.textContent='اكتب البيانات الأول.';return}
    try{
      window.JsBarcode(svg,val,{format:f.value,displayValue:true,lineColor:'#123833',background:'#ffffff',
        width:2,height:80,margin:8,fontSize:16,font:'monospace',valid:function(ok){if(!ok)throw new Error('bad')}});
      msg.textContent='اتعمل: '+f.options[f.selectedIndex].textContent;
    }catch(e){
      msg.textContent='البيانات مش مناسبة للنوع ده — '+ (f.value==='EAN13'?'EAN-13 عايز ١٢ أو ١٣ رقم':(f.value==='UPC'?'UPC-A عايز ١١ أو ١٢ رقم':(f.value==='ITF14'?'ITF-14 عايز ١٣ أو ١٤ رقم':'جرّب حروف وأرقام إنجليزي بدون رموز')));
      svg.innerHTML='';
    }
  }
  b.onclick=draw;
  v.onchange=draw;
  f.onchange=draw;
  setTimeout(draw,60);
}
window.ROZ_TOOLS.push({id:'barcode',name:'مولّد الباركود',cat:'adawat',
  icon:'<path d="M4 6v12M7 6v12M10 6v12M13 6v12M16 6v12M20 6v12"/>',
  render:html,bind:bind});
})();
