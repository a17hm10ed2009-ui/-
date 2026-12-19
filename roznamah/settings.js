/* ============================================================
   إعدادات روزنامة — محفوظة في المتصفح
   ============================================================ */
(function(){
"use strict";
var AR='٠١٢٣٤٥٦٧٨٩';
function ad(n){return String(n).replace(/[0-9]/g,function(d){return AR[+d]})}
var KEY='roznamah.settings';
var METHODS=[
 {id:'egypt',name:'الهيئة المصرية العامة للمساحة',fajr:19.5,isha:17.5,note:'الفجر ١٩٫٥° — العشاء ١٧٫٥°'},
 {id:'mwl',name:'رابطة العالم الإسلامي',fajr:18,isha:17,note:'الفجر ١٨° — العشاء ١٧°'},
 {id:'umm',name:'أم القرى (مكة)',fajr:18.5,ishaMin:90,note:'الفجر ١٨٫٥° — العشاء بعد المغرب ٩٠ دقيقة'}
];
var THEMES=[
 {id:'light',name:'فاتح'},
 {id:'blue',name:'أزرق فاتح'},
 {id:'sand',name:'بيج دافئ'},
 {id:'dark',name:'داكن'}
];
var SET={method:'egypt',fajrOff:0,ishaOff:0,notify:false,lead:10,theme:'light'};
try{var sv=JSON.parse(localStorage.getItem(KEY)||'null');if(sv&&typeof sv==='object')for(var k in SET)if(sv[k]!==undefined)SET[k]=sv[k]}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(SET))}catch(e){}}
function method(){for(var i=0;i<METHODS.length;i++)if(METHODS[i].id===SET.method)return METHODS[i];return METHODS[0]}
function applyTheme(){document.documentElement.setAttribute('data-theme',SET.theme||'light')}
window.ROZ_SET=SET;
window.ROZ_METHOD=method();
window.ROZ_applyTheme=applyTheme;
window.ROZ_recompute=function(){};

function settingsHTML(){
  var m=method();
  var mh='';
  METHODS.forEach(function(x){
    mh+='<button class="opt'+(SET.method===x.id?' on':'')+'" data-m="'+x.id+'"><span class="onm">'+x.name+'</span><span class="onote">'+x.note+'</span></button>';
  });
  var th='';
  THEMES.forEach(function(x){
    th+='<button class="opt'+(SET.theme===x.id?' on':'')+'" data-th="'+x.id+'"><span class="onm">'+x.name+'</span></button>';
  });
  var leads=[5,10,15,20].map(function(n){return '<option value="'+n+'"'+(SET.lead===n?' selected':'')+'>'+ad(n)+' دقيقة</option>'}).join('');
  return '<div class="card"><div class="ttl">المدينة</div>'+
    '<button class="btn ghost" id="setCity" style="width:100%">المدينة الحالية: '+window.ROZ.CITY.name+'</button>'+
    '<div class="muted" style="margin-top:8px">كل المواقيت محسوبة على إحداثيات المدينة دي.</div></div>'+
   '<div class="card"><div class="ttl">طريقة حساب المواقيت</div><div class="optlist" id="setMethods">'+mh+'</div>'+
    '<div class="row"><label>تعديل الفجر (دقايق)</label><input id="setFajrOff" inputmode="numeric" value="'+(SET.fajrOff||0)+'"></div>'+
    '<div class="row"><label>تعديل العشاء (دقايق)</label><input id="setIshaOff" inputmode="numeric" value="'+(SET.ishaOff||0)+'"></div>'+
    '<div class="muted">أي تغيير هنا بيحسب مواقيت النهارده فورًا. الأرقام بالسالب معناها تقديم الوقت.</div></div>'+
   '<div class="card"><div class="ttl">تنبيه قبل الأذان</div>'+
    '<label class="sw"><input type="checkbox" id="setNotify"'+(SET.notify?' checked':'')+'><span>تشغيل التنبيه</span></label>'+
    '<div class="row"><label>قبل الأذان بـ</label><select id="setLead">'+leads+'</select></div>'+
    '<div class="muted">التنبيه بيظهر والتطبيق مفتوح في المتصفح بس. مفيش تنبيه في الخلفية ولا لما التطبيق مقفول — ده محدودية في المتصفح نفسه.</div></div>'+
   '<div class="card"><div class="ttl">الخلفية والمظهر</div><div class="optlist" id="setThemes">'+th+'</div></div>'+
   '<div class="card"><div class="ttl">عن التطبيق</div>'+
    '<div class="muted">روزنامة — مواقيت الصلاة والتاريخ الهجري والتقويم والأدوات، عربي بالكامل وبيشتغل من غير إنترنت بعد أول فتح.</div>'+
    '<div class="ttl" style="margin-top:12px">المصادر</div>'+
    '<div class="muted">• المواقيت: محسوبة في الجهاز بمعادلات فلكية (زوايا الفجر والعشاء حسب الطريقة اللي فوق). طريقة الهيئة المصرية الافتراضية اتأكدنا منها مقابل Aladhan API (method=5) لمحافظة بني سويف والقاهرة.<br>'+
    '• التاريخ الهجري: تقويم أم القرى من قاعدة بيانات المتصفح (Intl / islamic-umalqura).<br>'+
    '• اتجاه القبلة: حساب دائرة عظمى من إحداثيات المدينة إلى إحداثيات الكعبة (٢١٫٤٢٢٥، ٣٩٫٨٢٦٢).<br>'+
    '• أي نص قرآني أو حديث هيتضاف هنا بمصدره وطبعته قبل ما يظهر في التطبيق.</div></div>';
}

function bindSettings(root){
  var city=root.querySelector('#setCity');
  if(city)city.onclick=function(){var s=document.getElementById('citySheet');if(s)s.hidden=false};
  [].forEach.call(root.querySelectorAll('[data-m]'),function(b){
    b.onclick=function(){
      SET.method=b.getAttribute('data-m');save();window.ROZ_METHOD=method();
      window.ROZ_recompute();
    };
  });
  [].forEach.call(root.querySelectorAll('[data-th]'),function(b){
    b.onclick=function(){SET.theme=b.getAttribute('data-th');save();applyTheme();
      [].forEach.call(root.querySelectorAll('[data-th]'),function(x){x.classList.toggle('on',x===b)})};
  });
  var fo=root.querySelector('#setFajrOff'),io=root.querySelector('#setIshaOff');
  function applyOff(){SET.fajrOff=parseInt(fo.value||'0',10)||0;SET.ishaOff=parseInt(io.value||'0',10)||0;save();window.ROZ_recompute()}
  if(fo)fo.onchange=applyOff;if(io)io.onchange=applyOff;
  var nb=root.querySelector('#setNotify'),ld=root.querySelector('#setLead');
  if(ld)ld.onchange=function(){SET.lead=+ld.value;save()};
  if(nb)nb.onchange=function(){
    if(nb.checked){
      if(!('Notification' in window)){nb.checked=false;alert('المتصفح ده مش بيدعم التنبيهات.');return}
      Notification.requestPermission().then(function(p){
        SET.notify=(p==='granted');nb.checked=SET.notify;save();
        if(!SET.notify)alert('لازم توافق على التنبيهات من المتصفح عشان تشتغل.');
      });
    }else{SET.notify=false;save()}
  };
}

/* ---------- تنبيه الأذان (والتطبيق مفتوح) ---------- */
var fired={};
function notifierTick(){
  if(!SET.notify)return;
  if(!('Notification' in window)||Notification.permission!=='granted')return;
  var t=window.ROZ_times?window.ROZ_times():null;
  if(!t)return;
  var now=new Date(),nowMin=now.getHours()*60+now.getMinutes();
  var day=now.getFullYear()+'-'+(now.getMonth()+1)+'-'+now.getDate();
  var names={fajr:'الفجر',dhuhr:'الظهر',asr:'العصر',maghrib:'المغرب',isha:'العشاء'};
  ['fajr','dhuhr','asr','maghrib','isha'].forEach(function(k){
    var at=t[k],lead=+SET.lead||0,id=day+'-'+k;
    if(fired[id])return;
    if(nowMin>=at-lead&&nowMin<=at){
      fired[id]=1;
      try{new Notification('روزنامة — قرب الأذان',{body:'باقي '+(at-nowMin)+' دقيقة على '+names[k],tag:id})}catch(e){}
    }
  });
}
setInterval(notifierTick,30000);
window.ROZ_settingsHTML=settingsHTML;
window.ROZ_bindSettings=bindSettings;
applyTheme();
})();
