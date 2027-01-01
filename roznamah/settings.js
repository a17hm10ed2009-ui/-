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
var DEF={bg:'#e6f1f6',card:'#fffdf5',accent:'#157f6f'};
var PRESETS=[
 {id:'light',name:'فاتح',bg:'#e6f1f6',card:'#fffdf5',accent:'#157f6f',text:'#142f2b',muted:'#5f7f79',line:'#d3e6df'},
 {id:'blue',name:'أزرق فاتح',bg:'#ddedf7',card:'#f8fcff',accent:'#1567a0',text:'#12314a',muted:'#5a7691',line:'#cfe3ef'},
 {id:'dark',name:'داكن',bg:'#08251f',card:'#0d3a31',accent:'#4ed3a8',text:'#f2f7f4',muted:'#9db8b1',line:'#2a5a4e'},
 {id:'loz',name:'لوزي',bg:'#f4e9d8',card:'#fffaf2',accent:'#a9713f',text:'#3a2a1a',muted:'#7a6553',line:'#e7d6c2'},
 {id:'goz',name:'جوزي',bg:'#ece0d0',card:'#fdf8f1',accent:'#6b4a2f',text:'#2f2118',muted:'#74604d',line:'#dccbb8'},
 {id:'bondok',name:'بندق',bg:'#f0e2cf',card:'#fff9ef',accent:'#8f5a29',text:'#35251a',muted:'#7b6450',line:'#e2cfb8'},
 {id:'fosto2',name:'فستق',bg:'#eef3dd',card:'#fbfdf2',accent:'#557425',text:'#25301a',muted:'#64715a',line:'#dbe5c4'},
 {id:'kago',name:'كاجو',bg:'#f8f0df',card:'#fffcf4',accent:'#a9782f',text:'#3b2c14',muted:'#7e6c4e',line:'#ebdcc0'},
 {id:'kastana',name:'كستناء',bg:'#e8d9c6',card:'#fbf4ea',accent:'#7a4526',text:'#33200f',muted:'#77604a',line:'#d9c4ac'},
 {id:'erfa',name:'قرفة',bg:'#f0dcc9',card:'#fff7ee',accent:'#8f3f1d',text:'#3a1f12',muted:'#82634f',line:'#e5cbb6'},
 {id:'asali',name:'عسلي',bg:'#f8ecc4',card:'#fffbea',accent:'#94660c',text:'#3b2c07',muted:'#77642f',line:'#ecdca8'},
 {id:'beige',name:'بيج دافئ',bg:'#f7eeda',card:'#fffdf3',accent:'#2f6f5f',text:'#33260f',muted:'#74654a',line:'#e9dcc2'},
 {id:'red',name:'أحمر دافئ',bg:'#f7e2dd',card:'#fff7f5',accent:'#a32a1c',text:'#3a1512',muted:'#7d5a54',line:'#eccfc8'},
 {id:'yellow',name:'أصفر دافئ',bg:'#f6ecc8',card:'#fffdf0',accent:'#8a5a06',text:'#33280a',muted:'#7a6836',line:'#e9dda8'},
 {id:'orange',name:'برتقالي',bg:'#fbe6d2',card:'#fffaf3',accent:'#b4530c',text:'#3b2110',muted:'#82664c',line:'#efd7bf'}
];
var SET={method:'egypt',fajrOff:0,ishaOff:0,notify:false,lead:10,bg:DEF.bg,card:DEF.card,accent:DEF.accent,text:'',muted:'',line:''};
try{var sv=JSON.parse(localStorage.getItem(KEY)||'null');if(sv&&typeof sv==='object')for(var k in SET)if(sv[k]!==undefined&&sv[k]!==null)SET[k]=sv[k]}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(SET))}catch(e){}}
function method(){for(var i=0;i<METHODS.length;i++)if(METHODS[i].id===SET.method)return METHODS[i];return METHODS[0]}

/* ---------- ألوان ---------- */
function h2r(h){h=String(h||'').replace('#','');if(h.length===3)h=h.split('').map(function(c){return c+c}).join('');return [parseInt(h.slice(0,2),16)||0,parseInt(h.slice(2,4),16)||0,parseInt(h.slice(4,6),16)||0]}
function r2h(a){return '#'+a.map(function(v){v=Math.max(0,Math.min(255,Math.round(v)));return ('0'+v.toString(16)).slice(-2)}).join('')}
function relLum(rgb){var a=rgb.map(function(v){v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*a[0]+0.7152*a[1]+0.0722*a[2]}
function contrast(a,b){var l1=relLum(h2r(a)),l2=relLum(h2r(b));if(l1<l2){var t=l1;l1=l2;l2=t}return (l1+0.05)/(l2+0.05)}
function mix(a,b,t){var A=h2r(a),B=h2r(b);return r2h(A.map(function(v,i){return v+(B[i]-v)*t}))}
function isDark(h){return relLum(h2r(h))<0.42}
function applyColors(){
  var bg=SET.bg||DEF.bg,card=SET.card||DEF.card,accent=SET.accent||DEF.accent;
  var dark=isDark(bg);
  // لو اللون الأساسي قريب من الكروت، نغمقه/نفتحه لحد ما يبان
  var accentUse=accent;
  for(var i=0;i<6&&contrast(accentUse,card)<3;i++){
    accentUse=mix(accentUse,isDark(card)?'#ffffff':'#000000',0.32);
  }
  var text=SET.text||(dark?'#f2f7f4':'#142f2b');
  if(contrast(text,card)<4.5)text=dark?'#f2f7f4':'#142f2b';
  var textStrong=SET.text?(dark?'#ffffff':mix(text,'#000000',0.3)):(dark?'#ffffff':'#0d2723');
  var gold=dark?'#e6c169':'#8a6516';
  var r=document.documentElement.style;
  r.setProperty('--bg',bg);
  r.setProperty('--bg2',mix(bg,dark?'#000000':'#efe6cf',0.45));
  r.setProperty('--bg3',mix(bg,dark?'#000000':'#ffffff',0.35));
  r.setProperty('--card',card);
  r.setProperty('--cardHi',mix(card,'#ffffff',dark?0.12:0.45));
  r.setProperty('--card2',mix(card,dark?'#000000':'#efe6cf',0.25));
  r.setProperty('--field',mix(card,dark?'#000000':'#f2e8ce',dark?0.3:0.35));
  r.setProperty('--line',SET.line||mix(card,text,0.16));
  r.setProperty('--line2',mix(card,text,0.09));
  r.setProperty('--lineStrong',mix(card,text,0.32));
  r.setProperty('--text',text);
  r.setProperty('--textStrong',textStrong);
  var muted=SET.muted||mix(text,bg,0.42);
  if(contrast(muted,card)<3)muted=mix(text,card,0.08);
  r.setProperty('--muted',muted);
  r.setProperty('--accent',accentUse);
  r.setProperty('--gold',gold);
  r.setProperty('--gold2',gold);
  r.setProperty('--onGold','#2c2205');
  r.setProperty('--tint',mix(card,accentUse,0.12));
  r.setProperty('--tintGold',mix(card,gold,0.16));
  r.setProperty('--danger',dark?'#ff9a9a':'#b3402f');
  document.documentElement.setAttribute('data-dark',dark?'1':'0');
  return {bg:bg,card:card,accent:accent,accentUse:accentUse,dark:dark};
}
function warnings(){
  var w=[];
  var cAcc=contrast(SET.accent||DEF.accent,SET.card||DEF.card);
  var cCard=contrast(SET.card||DEF.card,SET.bg||DEF.bg);
  if(cAcc<3)w.push('اللون الأساسي اللي اخترته قريب أوي من لون الكروت، فظبطناه لوحده لحد ما يبان. اختار لون تاني لو مش عاجبك.');
  if(cCard<1.08)w.push('لون الكروت قريب أوي من لون الخلفية — الكروت مش هتفرق. غيّر واحد منهم.');
  if(SET.text&&contrast(SET.text,SET.card||DEF.card)<4.5)w.push('لون الخط في الثيم ده ماكانش مقروء على الكروت، فظبطناه لوحده.');
  return w;
}
window.ROZ_SET=SET;
window.ROZ_METHOD=method();
window.ROZ_applyTheme=applyColors;
window.ROZ_applyColors=applyColors;
window.ROZ_recompute=function(){};

function settingsHTML(){
  var m=method(),w=warnings();
  var mh='';
  METHODS.forEach(function(x){
    mh+='<button class="opt'+(SET.method===x.id?' on':'')+'" data-m="'+x.id+'"><span class="onm">'+x.name+'</span><span class="onote">'+x.note+'</span></button>';
  });
  var ps='';
  PRESETS.forEach(function(p){
    var on=(SET.bg===p.bg&&SET.card===p.card&&SET.accent===p.accent);
    ps+='<button data-p="'+p.id+'"'+(on?' class="on"':'')+'><span class="dot" style="background:'+p.bg+';border-color:'+p.accent+'"></span>'+p.name+'</button>';
  });
  var leads=[0,5,10,15,20].map(function(n){return '<option value="'+n+'"'+(SET.lead===n?' selected':'')+'>'+(n?ad(n)+' دقيقة':'في الميعاد بالظبط')+'</option>'}).join('');
  return '<div class="card"><div class="ttl">المدينة</div>'+
    '<button class="btn ghost" id="setCity" style="width:100%">المدينة الحالية: '+window.ROZ.CITY.name+'</button>'+
    '<div class="muted" style="margin-top:8px">كل المواقيت محسوبة على إحداثيات المدينة دي.</div></div>'+
   '<div class="card"><div class="ttl">طريقة حساب المواقيت</div><div class="optlist" id="setMethods">'+mh+'</div>'+
    '<div class="row"><label>تعديل الفجر (دقايق)</label><input id="setFajrOff" inputmode="numeric" value="'+(SET.fajrOff||0)+'"></div>'+
    '<div class="row"><label>تعديل العشاء (دقايق)</label><input id="setIshaOff" inputmode="numeric" value="'+(SET.ishaOff||0)+'"></div>'+
    '<div class="muted">أي تغيير هنا بيحسب مواقيت النهارده فورًا. الأرقام بالسالب معناها تقديم الوقت.</div></div>'+
   '<div class="card"><div class="ttl">الإشعارات</div>'+
    '<div class="ntstate" id="ntState">—</div>'+
    '<label class="sw"><input type="checkbox" id="ntOn"><span>تشغيل الإشعارات</span></label>'+
    '<div class="nthelp" id="ntHelp" hidden></div>'+
    '<button class="btn ghost" id="ntTest" style="width:100%;margin-top:10px">جرّب تنبيه دلوقتي</button>'+
    '<div id="ntBox">'+
      '<div class="ntgrp">'+
        '<label class="sw"><input type="checkbox" id="ntAdhan"><span>١) الأذان — عند دخول وقت الصلاة</span></label>'+
        '<div class="row"><label>صوت الأذان</label><select id="ntVoice"></select></div>'+
        '<div class="qsrc" id="ntVoiceSrc"></div>'+
        '<button class="btn ghost" id="ntTestAdhan" style="width:100%;margin-top:9px">جرّب الأذان</button>'+
        '<div class="ntres" id="ntAdhanRes" hidden></div>'+
        '<label class="sw sub"><input type="checkbox" id="ntSound"><span>تشغيل الصوت مع إشعار الأذان</span></label>'+
      '</div>'+
      '<div class="ntgrp">'+
        '<label class="sw"><input type="checkbox" id="ntSalat"><span>٢) الصلاة — تذكير قبل الوقت وبعد الأذان</span></label>'+
        '<div class="row"><label>قبل الأذان بـ</label><select id="ntLead">'+[0,5,10,15,20,30].map(function(n){return '<option value="'+n+'">'+(n?ad(n)+' دقيقة':'في الميعاد بالظبط')+'</option>'}).join('')+'</select></div>'+
        '<label class="sw sub"><input type="checkbox" id="ntAfter"><span>تذكير بأذكار بعد كل صلاة</span></label>'+
      '</div>'+
      '<div class="ntgrp">'+
        '<label class="sw"><input type="checkbox" id="ntDhikr"><span>٣) الذكر — أذكار الصباح والمساء</span></label>'+
        '<div class="row"><label>وقت الصباح</label><input type="time" id="ntDhikrM"></div>'+
        '<div class="row"><label>وقت المساء</label><input type="time" id="ntDhikrE"></div>'+
      '</div>'+
      '<div class="ntgrp">'+
        '<label class="sw"><input type="checkbox" id="ntTasbih"><span>٤) التسبيح — تذكير واحد في اليوم</span></label>'+
        '<div class="row"><label>وقت التذكير</label><input type="time" id="ntTasbihT"></div>'+
      '</div>'+
    '</div>'+
    '<button class="btn ghost" id="ntIcs" style="width:100%;margin-top:10px">نزّل مواقيت الصلاة كملف تقويم (.ics)</button>'+
    '<div class="qsrc" id="ntIcsInfo">٦٠ يوم جايين، كل صلاة كحدث بمنبه قبلها ٥ دقايق — بيشتغل والتطبيق مقفول.</div>'+
    '<div class="warn">الإشعارات بتوصل والتطبيق مفتوح أو في الخلفية قريب. لو التطبيق مقفول خالص، المتصفح بيوقف المؤقتات، فالتنبيه ممكن يتأخر لحد ما تفتحه تاني — وده قيد المتصفح نفسه مش التطبيق.</div>'+
   '</div>'+
   '<div class="card"><div class="ttl">تشغيل الإشعارات على الآيفون</div>'+
    '<div class="muted">١) افتح التطبيق في سفاري.<br>٢) دوس زرار المشاركة تحت.<br>٣) اختار «إضافة إلى الشاشة الرئيسية».<br>٤) افتح التطبيق من الأيقونة الجديدة، وبعدها اسمح بالإشعارات من هنا.</div>'+
    '<div class="muted" style="margin-top:6px;color:var(--gold2);font-weight:800">على الآيفون الإشعارات بتشتغل للتطبيق المضاف للشاشة الرئيسية بس، ومش بتشتغل من تاب سفاري عادي.</div></div>'+
   '<div class="card"><div class="ttl">الألوان</div>'+
    '<div class="colrow"><label>لون الخلفية</label><input type="color" id="colBg" value="'+(SET.bg||DEF.bg)+'"></div>'+
    '<div class="colrow"><label>لون الكروت</label><input type="color" id="colCard" value="'+(SET.card||DEF.card)+'"></div>'+
    '<div class="colrow"><label>اللون الأساسي</label><input type="color" id="colAccent" value="'+(SET.accent||DEF.accent)+'"></div>'+
    '<div class="presets" id="colPresets">'+ps+'</div>'+
    '<button class="btn ghost" id="colReset" style="width:100%;margin-top:9px">رجّع ألوان روزنمكس</button>'+
    '<div id="colWarn">'+(w.length?'<div class="warn">'+w.join('<br>')+'</div>':'')+'</div>'+
    '<div class="muted" style="margin-top:8px">لون الخط بيتظبط لوحده حسب الخلفية (غامق على الفاتح، فاتح على الغامق) عشان مايحصلش نص مش مقروء. الألوان بتتحفظ على الجهاز وبتشتغل في كل الشاشات والألعاب.</div></div>'+
   '<div class="card"><div class="ttl">عن التطبيق</div>'+
    '<div class="muted">روزنمكس — مواقيت الصلاة والتاريخ الهجري والتقويم والأدوات، عربي بالكامل.</div>'+
    '<div class="muted" style="margin-top:4px">النسخة: <span dir="ltr" style="unicode-bidi:isolate">v120</span></div>'+
    '<div class="muted" style="margin-top:6px">بيشتغل من غير إنترنت بعد أول فتح: التطبيق وأدواته والألعاب متخزنين على الجهاز، والقرآن هيتخزن معاهم لما ينزل.</div>'+
    '<div class="ttl" style="margin-top:12px">المصادر</div>'+
    '<div class="muted">• المواقيت: محسوبة في الجهاز بمعادلات فلكية (زوايا الفجر والعشاء حسب الطريقة اللي فوق). طريقة الهيئة المصرية الافتراضية اتأكدنا منها مقابل Aladhan API (method=5) لبني سويف والقاهرة.<br>'+
    '• التاريخ الهجري: تقويم أم القرى من قاعدة بيانات المتصفح (Intl / islamic-umalqura).<br>'+
    '• اتجاه القبلة: حساب دائرة عظمى من إحداثيات المدينة إلى إحداثيات الكعبة (٢١٫٤٢٢٥، ٣٩٫٨٢٦٢).<br>'+
    '• أي نص قرآني أو حديث هيتضاف هنا بمصدره وطبعته قبل ما يظهر في التطبيق.</div></div>';
}

function bindSettings(root){
  var city=root.querySelector('#setCity');
  if(city)city.onclick=function(){var s=document.getElementById('citySheet');if(s)s.hidden=false};
  [].forEach.call(root.querySelectorAll('[data-m]'),function(b){
    b.onclick=function(){SET.method=b.getAttribute('data-m');save();window.ROZ_METHOD=method();window.ROZ_recompute()};
  });
  function repaintWarn(){
    var w=warnings(),el=root.querySelector('#colWarn');
    if(el)el.innerHTML=w.length?'<div class="warn">'+w.join('<br>')+'</div>':'';
  }
  var bg=root.querySelector('#colBg'),cd=root.querySelector('#colCard'),ac=root.querySelector('#colAccent');
  function onPick(){SET.bg=bg.value;SET.card=cd.value;SET.accent=ac.value;SET.text='';SET.muted='';SET.line='';save();applyColors();repaintWarn();
    if(window.ROZ_PREF&&window.ROZ_PREF.mode==='device'&&window.ROZ_setPresetMode)window.ROZ_setPresetMode(isDark(SET.bg)?'dark':'light');
    [].forEach.call(root.querySelectorAll('[data-p]'),function(x){x.classList.remove('on')})}
  if(bg)bg.oninput=onPick;if(cd)cd.oninput=onPick;if(ac)ac.oninput=onPick;
  [].forEach.call(root.querySelectorAll('[data-p]'),function(b){
    b.onclick=function(){
      var id=b.getAttribute('data-p'),p=null;
      PRESETS.forEach(function(x){if(x.id===id)p=x});
      if(!p)return;
      SET.bg=p.bg;SET.card=p.card;SET.accent=p.accent;
      SET.text=p.text||'';SET.muted=p.muted||'';SET.line=p.line||'';
      save();applyColors();
      if(window.ROZ_setPresetMode)window.ROZ_setPresetMode(id);
      if(bg)bg.value=p.bg;if(cd)cd.value=p.card;if(ac)ac.value=p.accent;
      [].forEach.call(root.querySelectorAll('[data-p]'),function(x){x.classList.toggle('on',x===b)});
      repaintWarn();
    };
  });
  var rs=root.querySelector('#colReset');
  if(rs)rs.onclick=function(){
    SET.bg=DEF.bg;SET.card=DEF.card;SET.accent=DEF.accent;
    SET.text='';SET.muted='';SET.line='';
    save();applyColors();
    if(window.ROZ_setPresetMode)window.ROZ_setPresetMode('light');
    [].forEach.call(root.querySelectorAll('[data-p]'),function(x){x.classList.toggle('on',x.getAttribute('data-p')==='light')});
    if(bg)bg.value=DEF.bg;if(cd)cd.value=DEF.card;if(ac)ac.value=DEF.accent;
    repaintWarn();
  };
  var fo=root.querySelector('#setFajrOff'),io=root.querySelector('#setIshaOff');
  function applyOff(){SET.fajrOff=parseInt(fo.value||'0',10)||0;SET.ishaOff=parseInt(io.value||'0',10)||0;save();window.ROZ_recompute()}
  if(fo)fo.onchange=applyOff;if(io)io.onchange=applyOff;
  bindAlerts(root);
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
      try{new Notification('روزنمكس — قرب الأذان',{body:'باقي '+(at-nowMin)+' دقيقة على '+names[k],tag:id})}catch(e){}
    }
  });
}
/* التنبيهات بقت في محرك ROZ_ALERT في index.html */

function bindAlerts(root){
  var A=window.ROZ_ALERT;if(!A)return;
  var q=function(id){return root.querySelector('#'+id)};
  var on=q('ntOn'),ad=q('ntAdhan'),sd=q('ntSound'),sl=q('ntSalat'),ld=q('ntLead'),af=q('ntAfter'),
      dh=q('ntDhikr'),dm=q('ntDhikrM'),de=q('ntDhikrE'),tb=q('ntTasbih'),tt=q('ntTasbihT'),
      st=q('ntState'),hp=q('ntHelp'),box=q('ntBox'),
      vc=q('ntVoice'),ta=q('ntTestAdhan'),ar=q('ntAdhanRes');
  var vsrc=q('ntVoiceSrc');
  function paintVoices(){
    if(!vc)return;
    var list=A.adhans||[],cur=A.S.adhanVoice||'';
    vc.innerHTML=list.map(function(v){return '<option value="'+v.id+'">'+v.name+'</option>'}).join('');
    if(cur)vc.value=cur;
    if(vsrc){var v=A.adhanVoice?A.adhanVoice():null;vsrc.textContent=(v&&v.note)?v.note:'التسجيلات موجودة جوه التطبيق.'}
  }
  function adhanResult(ok,msg){
    if(!ar)return;
    ar.hidden=false;
    ar.textContent=msg;
    ar.className='ntres '+(ok?'ok':'bad');
  }
  function paint(){
    var p=A.perm(),S=A.S;
    if(on)on.checked=!!S.on;
    if(ad)ad.checked=!!S.adhan;
    if(sd)sd.checked=!!S.sound;
    if(sl)sl.checked=!!S.salat;
    if(ld)ld.value=String(S.salatLead||0);
    if(af)af.checked=!!S.salatAfter;
    if(dh)dh.checked=!!S.dhikr;
    if(dm)dm.value=S.dhikrM||'06:00';
    if(de)de.value=S.dhikrE||'18:00';
    if(tb)tb.checked=!!S.tasbih;
    if(tt)tt.value=S.tasbihT||'20:00';
    paintVoices();
    var txt,col,help=false;
    if(p==='granted'&&S.on){txt='الإشعارات شغالة';col='var(--accent)'}
    else if(p==='granted'){txt='الصلاحية موجودة، بس الإشعارات مقفولة من جوه التطبيق — شغّلها من السويتش اللي تحت';col='var(--gold2)'}
    else if(p==='denied'){txt='الإشعارات مقفولة من المتصفح — مش هتوصل غير لما تسمح بيها';col='#c0392b';help=true}
    else if(p==='unsupported'){txt='المتصفح ده مش بيدعم الإشعارات';col='#c0392b'}
    else {txt='لسه ما اخترتش — دوس «تشغيل الإشعارات» ووافق على السماح';col='var(--gold2)'}
    if(st){st.textContent=txt;st.style.color=col}
    if(hp){
      if(help){hp.textContent='عشان تفتحها: دوس على القفل (أو أيقونة الإعدادات) جنب عنوان الموقع في المتصفح ← «الإشعارات» ← «السماح»، وبعدين اعمل تحديث للصفحة وارجع هنا.';hp.hidden=false}
      else hp.hidden=true;
    }
    if(box)box.style.opacity=(S.on&&p==='granted')?'1':'.6';
  }
  function save(){A.save()}
  if(on)on.onchange=function(){
    if(on.checked){A.ask().then(function(){paint()}).catch(function(){paint()})}
    else{A.S.on=false;save();paint()}
  };
  [[ad,'adhan'],[sd,'sound'],[sl,'salat'],[af,'salatAfter'],[dh,'dhikr'],[tb,'tasbih']].forEach(function(x){
    if(x[0])x[0].onchange=function(){A.S[x[1]]=x[0].checked;save();paint()};
  });
  if(ld)ld.onchange=function(){A.S.salatLead=+ld.value||0;save()};
  if(dm)dm.onchange=function(){A.S.dhikrM=dm.value;save()};
  if(de)de.onchange=function(){A.S.dhikrE=de.value;save()};
  if(tt)tt.onchange=function(){A.S.tasbihT=tt.value;save()};
  if(vc)vc.onchange=function(){A.S.adhanVoice=vc.value;save();paint()};
  if(ta)ta.onclick=function(){
    if(A.perm()!=='granted'){
      A.ask().then(function(r){
        if(r!=='granted'){adhanResult(false,'لازم تسمح بالإشعارات من المتصفح الأول');paint();return}
        var res=A.testAdhan?A.testAdhan():{ok:false,msg:'مش متاح'};
        adhanResult(res.ok,res.msg);paint();
      });
      return;
    }
    var res=A.testAdhan?A.testAdhan():{ok:false,msg:'مش متاح'};
    adhanResult(res.ok,res.msg);
    paint();
  };
  var ib=q('ntIcs'),ii=q('ntIcsInfo');
  if(ib)ib.onclick=function(){
    if(!window.ROZ_ICS){if(ii)ii.textContent='مش متاح دلوقتي، جرّب تاني.';return}
    var r=window.ROZ_ICS.download();
    if(ii)ii.textContent='اتنزّل '+r.fileName+' — '+ad(r.count)+' حدث. استورده في تقويم موبايلك.';
  };
  var t=q('ntTest');if(t)t.onclick=function(){
    if(A.perm()!=='granted'){A.ask().then(function(r){if(r==='granted')A.test();paint()})}
    else A.test();
  };
  paint();
}
window.ROZ_settingsHTML=settingsHTML;
window.ROZ_bindSettings=bindSettings;
window.ROZ_syncPresetUI=function(){
  [].forEach.call(document.querySelectorAll('[data-p]'),function(x){
    var id=x.getAttribute('data-p'),p=null;
    PRESETS.forEach(function(y){if(y.id===id)p=y});
    if(p)x.classList.toggle('on',SET.bg===p.bg&&SET.card===p.card&&SET.accent===p.accent);
  });
};
applyColors();
})();
