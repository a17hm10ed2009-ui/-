/* ============================================================
   روزنامة — برنامج الأسبوع (محفوظ على الجهاز)
   ============================================================ */
(function(){
"use strict";
var AR='٠١٢٣٤٥٦٧٨٩';
function ad(n){return String(n).replace(/[0-9]/g,function(d){return AR[+d]})}
var KEY='roznamah.week';
var DAYS=[['sat','السبت'],['sun','الأحد'],['mon','الاثنين'],['tue','الثلاثاء'],['wed','الأربعاء'],['thu','الخميس'],['fri','الجمعة']];
var cur='sat';
function load(){try{var v=JSON.parse(localStorage.getItem(KEY)||'{}');return (v&&typeof v==='object')?v:{}}catch(e){return {}}}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function html(){
  var chips=DAYS.map(function(d){return '<button class="wkday'+(d[0]===cur?' on':'')+'" data-day="'+d[0]+'">'+d[1]+'</button>'}).join('');
  return '<div class="card"><div class="ttl">برنامج الأسبوع</div>'+
    '<div class="wkdays">'+chips+'</div>'+
    '<div class="row"><label>الموعد (اختياري)</label><input type="time" id="wkTime" value=""></div>'+
    '<div class="row"><label>الحاجة</label><input id="wkNew" placeholder="مثلاً: جيم الساعة ٦"></div>'+
    '<button class="btn" id="wkAdd" style="width:100%;margin-top:8px">ضيف لليوم</button>'+
    '<div id="wkList" style="margin-top:12px"></div>'+
    '<div class="muted" style="margin-top:10px">كل يوم ليه قائمته، والبرنامج محفوظ على جهازك. الوقت بيظهر بنظام ٢٤ ساعة.</div></div>';
}
function bind(){
  var add=document.getElementById('wkAdd');
  if(!add)return;
  var inp=document.getElementById('wkNew'),tm=document.getElementById('wkTime'),list=document.getElementById('wkList');
  function paint(){
    [].forEach.call(document.querySelectorAll('.wkday'),function(b){
      b.classList.toggle('on',b.getAttribute('data-day')===cur);
      b.onclick=function(){cur=b.getAttribute('data-day');paint()};
    });
    var w=load(),items=w[cur]||[];
    if(!items.length)list.innerHTML='<div class="muted">مفيش حاجة في اليوم ده.</div>';
    else list.innerHTML=items.map(function(x,i){
      return '<div class="shitem"><span class="shnm">'+(x.t?('<b style="color:var(--gold2)">'+ad(x.t)+'</b> '):'')+x.name+'</span>'+
        '<button class="shdel" data-d="'+i+'">✕</button></div>';
    }).join('');
    [].forEach.call(list.querySelectorAll('[data-d]'),function(b){
      b.onclick=function(){var w2=load();var i=+b.getAttribute('data-d');w2[cur]=(w2[cur]||[]);w2[cur].splice(i,1);save(w2);paint()};
    });
  }
  add.onclick=function(){
    var name=(inp.value||'').trim();
    if(!name)return;
    var w=load();w[cur]=w[cur]||[];
    w[cur].push({name:name,t:(tm.value||'')});
    w[cur].sort(function(a,b){return (a.t||'99:99')<(b.t||'99:99')?-1:1});
    save(w);inp.value='';tm.value='';paint();inp.focus();
  };
  inp.onkeydown=function(e){if(e.key==='Enter')add.click()};
  paint();
}
window.ROZ_TOOLS.push({id:'weekplan',name:'برنامج الأسبوع',cat:'adawat',
  icon:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  render:html,bind:bind});
})();
