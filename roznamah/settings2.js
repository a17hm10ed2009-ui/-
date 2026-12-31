/* ============================================================
   روزنامة — إعدادات الجزء التاني (P0-3)
   المظهر، عناصر الرئيسية، الاختصارات، إعدادات الروزنامة، الدعم
   ============================================================ */
(function(){
"use strict";
var AR='٠١٢٣٤٥٦٧٨٩';
function ad(n){return String(n).replace(/[0-9]/g,function(d){return AR[+d]})}
var K='roznamah.prefs';
var DEF={cal:1,pray:1,hidj:1,greg:1,count:1,quick:1};
var P={mode:'light',nums:'ar',time:24,asr:'shafi',hijri:0,iqama:0,name:'',
  home:{cal:1,pray:1,hidj:1,greg:1,count:1,quick:1},
  quick:['','','','']};
try{
  var s=JSON.parse(localStorage.getItem(K)||'null');
  if(s&&typeof s==='object'){
    for(var k in P){if(s[k]!==undefined&&s[k]!==null)P[k]=s[k]}
    if(!P.home||typeof P.home!=='object')P.home={cal:1,pray:1,hidj:1,greg:1,count:1,quick:1};
    for(var h in DEF){if(P.home[h]===undefined)P.home[h]=DEF[h]}
    if(!P.quick||P.quick.length!==4)P.quick=['','','',''];
  }
}catch(e){}
function save(){try{localStorage.setItem(K,JSON.stringify(P))}catch(e){}}
window.ROZ_PREF=P;

/* ---------- المظهر: فاتح / غامق / حسب الجهاز ---------- */
var LIGHT={bg:'#e6f1f6',card:'#fffdf5',accent:'#157f6f',text:'#142f2b',muted:'#5f7f79',line:'#d3e6df'};
var DARK={bg:'#08251f',card:'#0d3a31',accent:'#4ed3a8',text:'#f2f7f4',muted:'#9db8b1',line:'#2a5a4e'};
function mq(){try{return window.matchMedia('(prefers-color-scheme: dark)')}catch(e){return null}}
function paintTheme(m){
  var t=(m==='dark')?DARK:LIGHT,SET=window.ROZ_SET;
  if(!SET)return;
  SET.bg=t.bg;SET.card=t.card;SET.accent=t.accent;SET.text=t.text;SET.muted=t.muted;SET.line=t.line;
  if(window.ROZ_applyColors)window.ROZ_applyColors();
  try{localStorage.setItem('roznamah.settings',JSON.stringify(SET))}catch(e){}
}
/* الوضع بيلوّن بس لما المستخدم يختار «حسب الجهاز».
   لو مختار بريست ألوان، البريست هو اللي يكسب ومحدش يكتب فوقه. */
function applyMode(){
  if(P.mode!=='device')return;
  var q=mq();paintTheme((q&&q.matches)?'dark':'light');
}
function syncModeUI(){
  [].forEach.call(document.querySelectorAll('[data-mode]'),function(x){
    x.classList.toggle('on',x.getAttribute('data-mode')===P.mode);
  });
}
window.ROZ_applyMode=applyMode;
window.ROZ_syncModeUI=syncModeUI;
/* بينادى من كارت الألوان: اختيار بريست يظبط الوضع عشان يفضل ثابت بعد الريلواد */
window.ROZ_setPresetMode=function(id){
  P.mode=(id==='dark')?'dark':'light';save();
  if(window.ROZ_syncModeUI)window.ROZ_syncModeUI();
};
(function(){var q=mq();if(q&&q.addEventListener)q.addEventListener('change',function(){if(P.mode==='device')applyMode()})})();

/* ---------- التاريخ الهجري المزحزح ---------- */
window.ROZ_hijriDate=function(d){var o=+P.hijri||0;return o?new Date(d.getTime()+o*86400000):d};

/* ---------- إخفاء عناصر الرئيسية ---------- */
function applyHome(){
  var b=document.body;if(!b)return;
  b.classList.toggle('rzh-cal',!P.home.cal);
  b.classList.toggle('rzh-pray',!P.home.pray);
  b.classList.toggle('rzh-hidj',!P.home.hidj);
  b.classList.toggle('rzh-greg',!P.home.greg);
  b.classList.toggle('rzh-count',!P.home.count);
  b.classList.toggle('rzh-quick',!P.home.quick);
}
window.ROZ_applyHome=applyHome;

/* ---------- ستايل ---------- */
var CSS=''+
'.rzh-cal .bigcal{display:none!important}'+
'.rzh-pray #prow{display:none!important}'+
'.rzh-hidj #hijriDate{display:none!important}'+
'.rzh-greg #gregDate{display:none!important}'+
'.rzh-count .countline{display:none!important}'+
'.rzh-quick #quickRow{display:none!important}'+
'#quickRow{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin:12px 0 2px}'+
'#quickRow button{border:1px solid var(--line);background:var(--card);color:var(--text);border-radius:14px;padding:9px 4px;font-family:inherit;font-size:10.5px;font-weight:800;cursor:pointer;line-height:1.3;box-shadow:none}'+
'#quickRow .qi{display:block;font-size:15px;margin-bottom:3px;color:var(--gold)}'+
'.seg{display:flex;gap:6px;margin-top:2px}'+
'.seg button{flex:1;border:1px solid var(--line);background:var(--field);color:var(--text);border-radius:12px;font-family:inherit;font-size:12px;font-weight:800;padding:9px 4px;cursor:pointer}'+
'.seg button.on{border-color:var(--gold);background:var(--tintGold);color:var(--gold2)}'+
'.stepper{display:flex;align-items:center;gap:8px}'+
'.stepper button{width:34px;height:32px;border-radius:10px;border:1px solid var(--line);background:var(--field);color:var(--text);font-size:16px;font-weight:900;cursor:pointer}'+
'.stepper span{min-width:28px;text-align:center;font-weight:900}'+
'.pi{font-size:9.5px;color:var(--muted);margin-top:2px}'+
'html[data-dark="1"] #quickRow button,html[data-dark="1"] .seg button,html[data-dark="1"] .stepper button{background:var(--card2);border-color:var(--line);color:var(--text)}'+
'html[data-dark="1"] .seg button.on{background:rgba(230,193,105,.16);border-color:var(--gold);color:var(--gold2)}'+
'html[data-dark="1"] .warn{background:rgba(230,193,105,.13);color:#e6c169;border-color:rgba(230,193,105,.35)}'+
'html[data-dark="1"] .presets button{background:var(--card2);border-color:var(--line);color:var(--text)}'+
'html[data-dark="1"] .presets button.on{background:rgba(230,193,105,.14);border-color:var(--gold);color:var(--gold2)}'+
'html[data-dark="1"] input[type=time],html[data-dark="1"] input[type=date]{color-scheme:dark}';
try{var st=document.createElement('style');st.id='rzp3';st.textContent=CSS;(document.head||document.documentElement).appendChild(st)}catch(e){}

/* ---------- الاختصارات السريعة ---------- */
function allTools(){return (window.ROZ_TOOLS||[]).concat(window.ROZ_GAMES||[])}
function findTool(id){var l=allTools();for(var i=0;i<l.length;i++)if(l[i].id===id)return l[i];return null}
function quickOptions(sel){
  var out='<option value="">— فاضي —</option>';
  allTools().forEach(function(t){
    out+='<option value="'+t.id+'"'+(sel===t.id?' selected':'')+'>'+t.name+'</option>';
  });
  return out;
}
function renderQuick(){
  var el=document.getElementById('quickRow');
  if(!el){
    el=document.createElement('div');el.id='quickRow';
    var hero=document.getElementById('hero')||document.querySelector('.app');
    if(!hero)return;
    hero.appendChild(el);
  }
  var out='';
  (P.quick||[]).forEach(function(id){
    if(!id)return;
    var t=findTool(id);if(!t)return;
    out+='<button data-go="'+id+'"><span class="qi">✦</span>'+t.name+'</button>';
  });
  el.innerHTML=out;
  el.style.display=out?'grid':'none';
  [].forEach.call(el.querySelectorAll('[data-go]'),function(b){
    b.onclick=function(){if(window.ROZ_goTool)window.ROZ_goTool(b.getAttribute('data-go'))};
  });
}
window.ROZ_renderQuick=renderQuick;

/* ---------- كروت الإعدادات الجديدة ---------- */
var HOMEITEMS=[
  ['cal','الروزنامة (الكارت الكبير)'],
  ['pray','مواقيت الصلاة'],
  ['hidj','التاريخ الهجري'],
  ['greg','التاريخ الميلادي'],
  ['count','العد التنازلي للصلاة الجاية'],
  ['quick','الاختصارات السريعة']
];
function hijLabel(){var v=+P.hijri||0;if(!v)return 'بدون تصحيح';return (v>0?'+'+ad(v):'−'+ad(-v))+' يوم'}
function cardsHead(){
  var modes=[['device','حسب الجهاز'],['light','فاتح'],['dark','غامق']].map(function(m){
    return '<button data-mode="'+m[0]+'"'+(P.mode===m[0]?' class="on"':'')+'>'+m[1]+'</button>';
  }).join('');
  var home=HOMEITEMS.map(function(it){
    return '<label class="sw"><input type="checkbox" data-home="'+it[0]+'"'+(P.home[it[0]]?' checked':'')+'><span>'+it[1]+'</span></label>';
  }).join('');
  var qs='';
  for(var i=0;i<4;i++){
    qs+='<div class="row"><label>خانة '+ad(i+1)+'</label><select data-q="'+i+'">'+quickOptions(P.quick[i]||'')+'</select></div>';
  }
  return '<div class="card"><div class="ttl">الملف الشخصي</div>'+
      '<div class="row"><label>الاسم</label><input id="s2name" value="'+(P.name||'')+'" placeholder="اسمك (اختياري)"></div>'+
      '<div class="row"><label>لغة التطبيق</label><span class="s2lock">العربية</span></div>'+
      '<div class="muted">اللغة عربية بس دلوقتي — الواجهة والأدوات والألعاب كلها عربي.</div></div>'+
    '<div class="card"><div class="ttl">مظهر التطبيق</div>'+
      '<div class="seg" id="s2mode">'+modes+'</div>'+
      '<div class="muted">«حسب الجهاز» بيتبع الوضع اللي مختاره في موبايلك وبيتغير لوحده لما تبدّله.</div></div>'+
    '<div class="card"><div class="ttl">عناصر الصفحة الرئيسية</div>'+home+
      '<div class="muted">شيل العلامة من أي عنصر عشان يختفي من الرئيسية. باقي عناصر الفيديو (القبلة، مسجل العبادات، أطوار القمر، آية وحديث، أسماء الله) هتتضاف مع الأقسام بتاعتها في المرحلة الجاية.</div></div>'+
    '<div class="card"><div class="ttl">الاختصارات السريعة</div>'+qs+
      '<div class="muted">اختار لحد ٤ أدوات أو ألعاب، وهتظهر تحت الكارت الكبير في الرئيسية.</div></div>'+
    '<div class="card"><div class="ttl">إعدادات الروزنامة</div>'+
      '<div class="row"><label>تصحيح التاريخ الهجري</label><div class="stepper"><button data-hij="-1">−</button><span id="s2hij">'+hijLabel()+'</span><button data-hij="1">+</button></div></div>'+
      '<div class="row"><label>طريقة عرض الوقت</label><select id="s2time"><option value="24"'+(P.time===24?' selected':'')+'>٢٤ ساعة</option><option value="12"'+(P.time===12?' selected':'')+'>١٢ ساعة</option></select></div>'+
      '<div class="row"><label>طريقة كتابة الأرقام</label><select id="s2nums"><option value="ar"'+(P.nums==='ar'?' selected':'')+'>١٢٣ عربية-هندية</option><option value="lat"'+(P.nums==='lat'?' selected':'')+'>123 أرقام لاتينية</option></select></div>'+
      '<div class="row"><label>حساب وقت العصر</label><select id="s2asr"><option value="shafi"'+(P.asr==='shafi'?' selected':'')+'>الشافعي (ظل المثل)</option><option value="hanafi"'+(P.asr==='hanafi'?' selected':'')+'>الحنفي (ظل المثلين)</option></select></div>'+
      '<div class="row"><label>الإقامة بعد الأذان (دقايق)</label><input id="s2iq" inputmode="numeric" value="'+(+P.iqama||0)+'"></div>'+
      '<div class="muted">الإقامة بتظهر تحت وقت كل صلاة في الكارت الكبير. صفر معناها مقفولة.</div></div>';
}
function cardsTail(){
  return '<div class="card"><div class="ttl">فريق روزنامكس</div>'+
      '<button class="btn ghost" id="s2contact" style="width:100%">تواصل معنا</button>'+
      '<button class="btn ghost" id="s2advert" style="width:100%;margin-top:8px">أعلن معنا</button>'+
      '<button class="btn ghost" id="s2idea" style="width:100%;margin-top:8px">إرسال اقتراح أو شكوى</button>'+
      '<div class="muted" id="s2supInfo">الزرار بيفتح مشاركة الموبايل، فتختار انت تبعتها من واتساب أو إيميل أو أي تطبيق. مفيش سيرفر بيستقبل رسايل من التطبيق.</div></div>'+
    '<div class="card"><div class="ttl">الإعلانات</div>'+
      '<div class="muted">مفيش إعلانات في روزنامكس أصلاً — مش محتاج تشيلها. العنوان (المدينة) بتظبطه من كارت «المدينة» فوق.</div></div>';
}
function share(kind){
  var t={contact:'رسالة لروزنمكس',advert:'طلب إعلان في روزنمكس',idea:'اقتراح/شكوى على روزنمكس'}[kind]||'روزنمكس';
  var txt=t+' — روزنمكس\n'+ (P.name?('من: '+P.name+'\n'):'') +'اكتب رسالتك هنا:';
  var info=document.getElementById('s2supInfo');
  if(navigator.share){
    navigator.share({title:'روزنمكس',text:txt}).catch(function(){});
    if(info)info.textContent='فتحت مشاركة الموبايل — اختار التطبيق اللي تحب تبعت منه.';
  }else{
    try{
      navigator.clipboard.writeText(txt);
      if(info)info.textContent='اتنسخ النص — الصقه في واتساب أو إيميل.';
    }catch(e){if(info)info.textContent='المشاركة مش متاحة في المتصفح ده.'}
  }
}

function bindNew(root){
  var name=root.querySelector('#s2name');
  if(name)name.onchange=function(){P.name=name.value.trim();save()};
  [].forEach.call(root.querySelectorAll('[data-mode]'),function(b){
    b.onclick=function(){
      P.mode=b.getAttribute('data-mode');save();
      if(P.mode==='device')applyMode(); else paintTheme(P.mode);
      syncModeUI();
      if(window.ROZ_syncPresetUI)window.ROZ_syncPresetUI();
    };
  });
  [].forEach.call(root.querySelectorAll('[data-home]'),function(c){
    c.onchange=function(){P.home[c.getAttribute('data-home')]=c.checked?1:0;save();applyHome()};
  });
  [].forEach.call(root.querySelectorAll('[data-q]'),function(sel){
    sel.onchange=function(){P.quick[+sel.getAttribute('data-q')]=sel.value;save();renderQuick()};
  });
  [].forEach.call(root.querySelectorAll('[data-hij]'),function(b){
    b.onclick=function(){
      var v=(+P.hijri||0)+(+b.getAttribute('data-hij'));
      if(v<-3)v=-3;if(v>3)v=3;
      P.hijri=v;save();
      var el=root.querySelector('#s2hij');if(el)el.textContent=hijLabel();
      if(window.ROZ_recompute)window.ROZ_recompute();
      setTimeout(function(){location.reload()},150);
    };
  });
  var tm=root.querySelector('#s2time');
  if(tm)tm.onchange=function(){P.time=+tm.value||24;save();if(window.ROZ_recompute)window.ROZ_recompute()};
  var nm=root.querySelector('#s2nums');
  if(nm)nm.onchange=function(){P.nums=nm.value;save();if(window.ROZ_recompute)window.ROZ_recompute();location.reload()};
  var as=root.querySelector('#s2asr');
  if(as)as.onchange=function(){P.asr=as.value;save();if(window.ROZ_recompute)window.ROZ_recompute()};
  var iq=root.querySelector('#s2iq');
  if(iq)iq.onchange=function(){P.iqama=Math.max(0,Math.min(60,parseInt(iq.value||'0',10)||0));save();if(window.ROZ_recompute)window.ROZ_recompute()};
  var c1=root.querySelector('#s2contact'),c2=root.querySelector('#s2advert'),c3=root.querySelector('#s2idea');
  if(c1)c1.onclick=function(){share('contact')};
  if(c2)c2.onclick=function(){share('advert')};
  if(c3)c3.onclick=function(){share('idea')};
}

/* ---------- لفّ شاشة الإعدادات ---------- */
var origHTML=window.ROZ_settingsHTML;
if(origHTML){
  window.ROZ_settingsHTML=function(){
    return cardsHead()+origHTML()+cardsTail();
  };
}
var origBind=window.ROZ_bindSettings;
if(origBind){
  window.ROZ_bindSettings=function(root){
    try{origBind(root)}catch(e){}
    try{bindNew(root)}catch(e){}
  };
}

/* ---------- تشغيل ---------- */
applyMode();applyHome();
function boot(){applyHome();renderQuick()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);
else boot();
setTimeout(boot,1500);
})();
