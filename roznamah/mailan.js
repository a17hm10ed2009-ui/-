/* ============================================================
   روزنامة — الميلان: ميزان ميلان + حاسبة ميل
   ============================================================ */
(function(){
"use strict";
var AR='٠١٢٣٤٥٦٧٨٩';
function ad(n){return String(n).replace(/[0-9]/g,function(d){return AR[+d]})}
function f1(v){return ad((Math.round(v*10)/10).toFixed(1).replace('.','٫'))}
function html(){
  return '<div class="card"><div class="ttl">الميلان</div>'+
    '<div class="seg" id="mlSeg" dir="rtl" style="margin-bottom:10px"><button data-m="lvl" style="order:1" class="on">ميزان الميلان</button><button data-m="calc" style="order:2">حاسبة الميل</button></div>'+
    '<div id="mlLevel">'+
      '<div class="mlbub"><div class="mlcross"></div><div class="mldot" id="mlDot"></div></div>'+
      '<div class="zline"><span>الميل الأمامي/الخلفي</span><b id="mlBeta">٠٫٠°</b></div>'+
      '<div class="zline"><span>الميل الجانبي</span><b id="mlGamma">٠٫٠°</b></div>'+
      '<button class="btn ghost" id="mlStart" style="width:100%;margin-top:8px">شغّل الحساس</button>'+
      '<div class="muted" id="mlMsg" style="margin-top:8px">حط الموبايل على السطح اللي عايز تقيسه ودوس «شغّل الحساس». لو الجهاز مش فيه حساس أو الإذن مرفوض، استخدم حاسبة الميل.</div>'+
    '</div>'+
    '<div id="mlCalc" hidden>'+
      '<div class="row"><label>الارتفاع (سم)</label><input id="mlRise" data-num="1" inputmode="decimal" value="10"></div>'+
      '<div class="row"><label>المسافة الأفقية (سم)</label><input id="mlRun" data-num="1" inputmode="decimal" value="100"></div>'+
      '<div class="zline"><span>نسبة الميل</span><b id="mlPct">—</b></div>'+
      '<div class="zline"><span>الزاوية بالدرجات</span><b id="mlDeg">—</b></div>'+
      '<div class="zline"><span>النسبة</span><b id="mlRatio">—</b></div>'+
    '</div>'+
    '<div class="muted" style="margin-top:10px">ميزان الميلان بيقيس ميل الموبايل نفسه على السطح. حاسبة الميل بتحسب من الارتفاع والمسافة: نسبة الميل هي الارتفاع مقسوم على المسافة مضروب في مئة، والزاوية هي قوس ظل النسبة.</div></div>';
}
function bind(){
  var seg=document.getElementById('mlSeg');
  if(!seg)return;
  var lvl=document.getElementById('mlLevel'),clc=document.getElementById('mlCalc');
  [].forEach.call(seg.querySelectorAll('[data-m]'),function(b){
    b.onclick=function(){
      var m=b.getAttribute('data-m');
      [].forEach.call(seg.querySelectorAll('[data-m]'),function(x){x.classList.toggle('on',x===b)});
      lvl.hidden=(m!=='lvl');clc.hidden=(m!=='calc');
      if(m==='calc')calcRun();
    };
  });
  // حاسبة الميل
  var rise=document.getElementById('mlRise'),run=document.getElementById('mlRun');
  if(window.ROZ_numInput){window.ROZ_numInput(rise);window.ROZ_numInput(run)}
  function calcRun(){
    var r=(rise.__val?rise.__val():parseFloat(rise.value)||0),d=(run.__val?run.__val():parseFloat(run.value)||0);
    var p=document.getElementById('mlPct'),g=document.getElementById('mlDeg'),ra=document.getElementById('mlRatio');
    if(d<=0){p.textContent='—';g.textContent='—';ra.textContent='—';return}
    var pct=r/d*100,deg=Math.atan(r/d)*180/Math.PI;
    p.textContent=f1(pct)+'٪';
    g.textContent=f1(deg)+'°';
    ra.setAttribute('dir','ltr');ra.style.unicodeBidi='isolate';
    ra.textContent='١ : '+f1(d/Math.abs(r||1));
  }
  if(rise)rise.addEventListener('input',calcRun);
  if(run)run.addEventListener('input',calcRun);
  calcRun();
  // ميزان الميلان
  var dot=document.getElementById('mlDot'),bEl=document.getElementById('mlBeta'),gEl=document.getElementById('mlGamma'),
      msg=document.getElementById('mlMsg'),start=document.getElementById('mlStart'),started=false,timer=null;
  function onOrient(e){
    var beta=e.beta,gamma=e.gamma;
    if(beta===null&&gamma===null)return;
    if(timer){clearTimeout(timer);timer=null}
    bEl.setAttribute('data-live','1');
    bEl.textContent=f1(beta||0)+'°';
    gEl.textContent=f1(gamma||0)+'°';
    var cx=Math.max(-1,Math.min(1,(gamma||0)/45)),cy=Math.max(-1,Math.min(1,(beta||0)/45));
    dot.style.transform='translate('+(cx*54)+'px,'+(cy*54)+'px)';
    msg.textContent='بيقرا من حساس الموبايل — خلّي الموبايل على السطح.';
  }
  function fail(t){
    msg.textContent=t;
    [].forEach.call(seg.querySelectorAll('[data-m]'),function(x){x.classList.toggle('on',x.getAttribute('data-m')==='calc')});
    lvl.hidden=true;clc.hidden=false;calcRun();
  }
  if(start)start.onclick=function(){
    if(started)return;
    if(!('DeviceOrientationEvent' in window)){fail('الجهاز أو المتصفح مش بيدعم حساس الميلان — استخدم حاسبة الميل.');return}
    function listen(){
      started=true;
      window.addEventListener('deviceorientation',onOrient);
      msg.textContent='مستني قراية من الحساس… حرّك الموبايل شوية.';
      timer=setTimeout(function(){
        if(!started)return;
        if(bEl.getAttribute('data-live')!=='1')fail('مفيش قراية من الحساس (يمكن الإذن مرفوض أو الجهاز مش فيه حساس) — استخدم حاسبة الميل.');
      },2500);
    }
    if(typeof DeviceOrientationEvent.requestPermission==='function'){
      DeviceOrientationEvent.requestPermission().then(function(r){
        if(r==='granted')listen();else fail('الإذن مرفوض — استخدم حاسبة الميل.');
      }).catch(function(){fail('مش قادر أطلب إذن الحساس — استخدم حاسبة الميل.')});
    }else listen();
  };
}
window.ROZ_TOOLS.push({id:'mailan',name:'الميلان',cat:'adawat',
  icon:'<path d="M3 17l6-6 4 4 7-7"/><path d="M14 8h6v6"/>',
  render:html,bind:bind});
})();
