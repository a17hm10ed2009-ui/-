/* ============================================================
   روزنامة — مسجل العبادات (محفوظ على الجهاز)
   ============================================================ */
(function(){
"use strict";
var AR='٠١٢٣٤٥٦٧٨٩';
function ad(n){return String(n).replace(/[0-9]/g,function(d){return AR[+d]})}
var KEY='roznamah.worship';
var PRAYERS=[['fajr','الفجر'],['dhuhr','الظهر'],['asr','العصر'],['maghrib','المغرب'],['isha','العشاء']];
var EXTRA=[['fast','صيام'],['quran','ورد القرآن'],['night','قيام الليل']];
function key(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function doneCount(day){var n=0;for(var i=0;i<PRAYERS.length;i++){if(day&&day[PRAYERS[i][0]])n++}return n}
function streak(){
  var w=load(),n=0,d=new Date();
  for(var i=0;i<400;i++){
    var k=key(d);
    if(doneCount(w[k])===5)n++; else { if(i>0)break; }
    d.setDate(d.getDate()-1);
  }
  return n;
}
function html(){
  var w=load(),t=key(new Date()),day=w[t]||{};
  var n=doneCount(day), pct=Math.round(n/5*100);
  var rows=PRAYERS.map(function(p){
    var on=day[p[0]]?' on':'';
    return '<button class="wbit'+on+'" data-w="'+p[0]+'"><span class="wdot">'+(day[p[0]]?'✓':'')+'</span>'+p[1]+'</button>';
  }).join('');
  var ex=EXTRA.map(function(p){
    var on=day[p[0]]?' on':'';
    return '<button class="wbit'+on+'" data-w="'+p[0]+'"><span class="wdot">'+(day[p[0]]?'✓':'')+'</span>'+p[1]+'</button>';
  }).join('');
  var week='',d2=new Date();
  for(var i=6;i>=0;i--){
    var dd=new Date(); dd.setDate(dd.getDate()-i);
    var c=doneCount(w[key(dd)]);
    week+='<div class="wday"><div class="wbar"><i style="height:'+Math.round(c/5*100)+'%"></i></div><span>'+ad(c)+'</span></div>';
  }
  return '<div class="card"><div class="ttl">مسجل العبادات</div>'+
    '<div class="wtop"><div class="wpct">'+ad(pct)+'٪</div><div class="wsub">'+(n===5?'الصلوات الخمس كاملة النهاردة':'فاضل '+ad(5-n)+' من الصلوات الخمس')+'</div></div>'+
    '<div class="wbar2"><i style="width:'+pct+'%"></i></div>'+
    '<div class="wgrid">'+rows+'</div>'+
    '<div class="ttl" style="font-size:13px;margin:14px 0 6px">كمان النهاردة</div>'+
    '<div class="wgrid">'+ex+'</div>'+
    '<div class="wstreak">أطول سلسلة متتابعة: <b>'+ad(streak())+' يوم</b> — اليوم بيتحسب كامل لما تسجل الصلوات الخمس.</div>'+
    '<div class="ttl" style="font-size:13px;margin:14px 0 6px">آخر ٧ أيام</div>'+
    '<div class="wweek">'+week+'</div>'+
    '<div class="muted" style="margin-top:10px">كل حاجة محفوظة على جهازك بس، مفيش سيرفر بيستقبل حاجة.</div></div>';
}
function bind(){
  var grid=document.querySelectorAll('.wbit');
  if(!grid.length)return;
  [].forEach.call(grid,function(b){
    b.onclick=function(){
      var k=b.getAttribute('data-w'),w=load(),t=key(new Date());
      w[t]=w[t]||{};
      if(w[t][k])delete w[t][k]; else w[t][k]=1;
      save(w);
      window.ROZ_goTool('worship');
    };
  });
}
window.ROZ_TOOLS.push({id:'worship',name:'مسجل العبادات',cat:'islamiyat',
  icon:'<path d="M5 4h14v16H5z"/><path d="M9 9l2 2 4-4"/>',
  render:html,bind:bind});
})();
