/* ============================================================
   روزنامة — التقويم العبادي (الهجري، أم القرى)
   ============================================================ */
(function(){
"use strict";
var AR='٠١٢٣٤٥٦٧٨٩';
function ad(n){return String(n).replace(/[0-9]/g,function(d){return AR[+d]})}
var MONTHS=['محرم','صفر','ربيع الأول','ربيع الآخر','جمادى الأولى','جمادى الآخرة','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة'];
var DAYS=['أحد','اثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت'];
var off=0;
function hij(d){
  try{
    var f=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric',year:'numeric'});
    var o={};f.formatToParts(d).forEach(function(p){o[p.type]=p.value});
    return {d:+o.day,m:+o.month,y:+o.year};
  }catch(e){return null}
}
function scan(){
  /* خريطة الشهور الهجرية حوالين النهاردة */
  var map={},today=new Date();today.setHours(12,0,0,0);
  var start=new Date(today);start.setDate(start.getDate()-75);
  for(var i=0;i<260;i++){
    var d=new Date(start);d.setDate(start.getDate()+i);
    var h=hij(d); if(!h)continue;
    var k=h.y+'-'+h.m;
    if(!map[k])map[k]={y:h.y,m:h.m,first:new Date(d),days:0};
    map[k].days++;
  }
  return map;
}
function html(){
  var map=scan(),today=new Date(),h=hij(today);
  if(!h)return '<div class="card"><div class="ttl">التقويم العبادي</div><div class="muted">الحساب الهجري مش متاح على المتصفح ده.</div></div>';
  var baseIdx=h.y*12+(h.m-1)+off;
  var ty=Math.floor(baseIdx/12),tm=(baseIdx%12)+1;
  var k=ty+'-'+tm, mm=map[k];
  if(!mm){
    /* لو الشهر بره المدى، نحسبه بالتقدير */
    return '<div class="card"><div class="ttl">التقويم العبادي</div><div class="muted">الشهر ده بعيد عن النطاق المحسوب. ارجع للشهر الحالي.</div><button class="btn" id="hjToday" style="width:100%;margin-top:8px">الشهر الحالي</button></div>';
  }
  var cells='', firstDow=mm.first.getDay();
  var pad=firstDow; /* العمود الأول = الأحد (getDay=0) */
  for(var i=0;i<pad;i++)cells+='<div class="hjcell empty"></div>';
  for(var d=1;d<=mm.days;d++){
    var gd=new Date(mm.first); gd.setDate(mm.first.getDate()+(d-1));
    var isToday=(gd.toDateString()===today.toDateString());
    cells+='<div class="hjcell'+(isToday?' on':'')+'"><b>'+ad(d)+'</b><span>'+ad(gd.getDate())+'</span></div>';
  }
  var hd=DAYS.map(function(x){return '<div class="hjhead">'+x+'</div>'}).join('');
  return '<div class="card"><div class="ttl">التقويم العبادي</div>'+
    '<div class="hjnav"><button class="hjbtn" data-hj="1">›</button><div class="hjmon">'+MONTHS[tm-1]+' '+ad(ty)+' هـ</div><button class="hjbtn" data-hj="-1">‹</button></div>'+
    '<div class="hjgrid">'+hd+cells+'</div>'+
    '<div class="muted" style="margin-top:10px">النهاردة: '+ad(h.d)+' '+MONTHS[h.m-1]+' '+ad(h.y)+' هـ — والتاريخ الميلادي تحت كل يوم بأرقام صغيرة.</div>'+
    '<div class="muted" style="margin-top:6px">الحساب على تقويم أم القرى (islamic-umalqura) من المتصفح، وممكن يفرق يوم عن الرؤية في مصر.</div>'+
    '<button class="btn ghost" id="hjToday" style="width:100%;margin-top:10px">ارجع للشهر الحالي</button></div>';
}
function bind(){
  [].forEach.call(document.querySelectorAll('[data-hj]'),function(b){
    b.onclick=function(){off+=+b.getAttribute('data-hj');window.ROZ_goTool('hijrical')};
  });
  var t=document.getElementById('hjToday');
  if(t)t.onclick=function(){off=0;window.ROZ_goTool('hijrical')};
}
window.ROZ_TOOLS.push({id:'hijrical',name:'التقويم العبادي',cat:'islamiyat',
  icon:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  render:html,bind:bind});
})();
