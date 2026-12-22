/* ============ الرقم — منطق التطبيق ============ */
(function(){
"use strict";
var AR='٠١٢٣٤٥٦٧٨٩';
function ad(n){return String(n).replace(/[0-9]/g,function(d){return AR[+d]})}
function isob(iso){return '<span class="isob">'+String(iso||'').toUpperCase()+'</span>'}

/* code, iso2, name, tz */
var C=[
['20','EG','مصر','Africa/Cairo'],['966','SA','السعودية','Asia/Riyadh'],['971','AE','الإمارات','Asia/Dubai'],
['965','KW','الكويت','Asia/Kuwait'],['974','QA','قطر','Asia/Qatar'],['973','BH','البحرين','Asia/Bahrain'],
['968','OM','عُمان','Asia/Muscat'],['962','JO','الأردن','Asia/Amman'],['961','LB','لبنان','Asia/Beirut'],
['963','SY','سوريا','Asia/Damascus'],['964','IQ','العراق','Asia/Baghdad'],['970','PS','فلسطين','Asia/Hebron'],
['218','LY','ليبيا','Africa/Tripoli'],['216','TN','تونس','Africa/Tunis'],['213','DZ','الجزائر','Africa/Algiers'],
['212','MA','المغرب','Africa/Casablanca'],['222','MR','موريتانيا','Africa/Nouakchott'],['249','SD','السودان','Africa/Khartoum'],
['967','YE','اليمن','Asia/Aden'],['252','SO','الصومال','Africa/Mogadishu'],['90','TR','تركيا','Europe/Istanbul'],
['1','US','أمريكا','America/New_York'],['1','CA','كندا','America/Toronto'],['44','GB','بريطانيا','Europe/London'],
['49','DE','ألمانيا','Europe/Berlin'],['33','FR','فرنسا','Europe/Paris'],['39','IT','إيطاليا','Europe/Rome'],
['34','ES','إسبانيا','Europe/Madrid'],['31','NL','هولندا','Europe/Amsterdam'],['32','BE','بلجيكا','Europe/Brussels'],
['41','CH','سويسرا','Europe/Zurich'],['43','AT','النمسا','Europe/Vienna'],['46','SE','السويد','Europe/Stockholm'],
['47','NO','النرويج','Europe/Oslo'],['45','DK','الدنمارك','Europe/Copenhagen'],['358','FI','فنلندا','Europe/Helsinki'],
['7','RU','روسيا','Europe/Moscow'],['380','UA','أوكرانيا','Europe/Kiev'],['48','PL','بولندا','Europe/Warsaw'],
['40','RO','رومانيا','Europe/Bucharest'],['30','GR','اليونان','Europe/Athens'],['351','PT','البرتغال','Europe/Lisbon'],
['353','IE','أيرلندا','Europe/Dublin'],['86','CN','الصين','Asia/Shanghai'],['81','JP','اليابان','Asia/Tokyo'],
['82','KR','كوريا الجنوبية','Asia/Seoul'],['91','IN','الهند','Asia/Kolkata'],['92','PK','باكستان','Asia/Karachi'],
['880','BD','بنغلاديش','Asia/Dhaka'],['62','ID','إندونيسيا','Asia/Jakarta'],['60','MY','ماليزيا','Asia/Kuala_Lumpur'],
['63','PH','الفلبين','Asia/Manila'],['66','TH','تايلاند','Asia/Bangkok'],['84','VN','فيتنام','Asia/Ho_Chi_Minh'],
['55','BR','البرازيل','America/Sao_Paulo'],['54','AR','الأرجنتين','America/Argentina/Buenos_Aires'],
['52','MX','المكسيك','America/Mexico_City'],['234','NG','نيجيريا','Africa/Lagos'],['254','KE','كينيا','Africa/Nairobi'],
['27','ZA','جنوب أفريقيا','Africa/Johannesburg'],['233','GH','غانا','Africa/Accra'],['251','ET','إثيوبيا','Africa/Addis_Ababa'],
['61','AU','أستراليا','Australia/Sydney'],['64','NZ','نيوزيلندا','Pacific/Auckland'],['31','NL','هولندا','Europe/Amsterdam']
];
/* بادئات مشغّلي مصر (موبايل) */
var EG_MOB={'10':'فودافون','11':'اتصالات (e&)','12':'أورنج','15':'WE'};
/* أكواد المناطق الأرضية في مصر */
var EG_LAND={'2':'القاهرة والجيزة','3':'الإسكندرية','40':'الغربية (طنطا)','45':'البحيرة (دمنهور)','46':'مطروح',
 '48':'المنوفية (شبين الكوم)','50':'الدقهلية (المنصورة)','55':'الشرقية (الزقازيق)','57':'كفر الشيخ',
 '64':'الإسماعيلية','65':'البحر الأحمر (الغردقة)','66':'السويس','68':'جنوب سيناء (شرم الشيخ)','69':'جنوب سيناء',
 '82':'بني سويف','84':'الفيوم','86':'المنيا','88':'أسيوط','92':'الأقصر','95':'الأقصر','97':'سوهاج','98':'أسوان'};
/* بادئات موبايل مشهورة برّه مصر (تقديرية) */
var MOB_PRE={
 '966':{'50':'STC','53':'STC','55':'STC','56':'Mobily','59':'Zain','58':'Zain','54':'Mobily'},
 '971':{'50':'اتصالات','52':'du','55':'du','56':'du','54':'اتصالات'},
 '965':{'5':'Zain/Ooredoo','6':'STC','9':'Ooredoo'},
 '974':{'3':'Ooredoo','5':'Vodafone','6':'Ooredoo','7':'Vodafone'},
 '973':{'3':'Batelco','6':'STC','7':'Zain'},
 '968':{'9':'Omantel','7':'Ooredoo'},
 '962':{'79':'زين','78':'أمنية','77':'أورنج'},
 '20':EG_MOB
};

function clean(s){
  s=String(s||'').trim();
  var ar='٠١٢٣٤٥٦٧٨٩', out='';
  for(var i=0;i<s.length;i++){
    var ch=s[i], k=ar.indexOf(ch);
    if(k>-1)out+=String(k);
    else if('0123456789'.indexOf(ch)>-1)out+=ch;
    else if(ch==='+')out+='+';
    else if(' -()./'.indexOf(ch)>-1)out+='';
    else out+='';
  }
  return out;
}
function parse(raw){
  var s=clean(raw);
  if(!s)return {ok:false,why:'اكتب رقم الأول'};
  var plus=s.charAt(0)==='+';
  var d=s.replace(/\+/g,'');
  if(d.length<4)return {ok:false,why:'الرقم قصير جدًا'};
  var country=null,national='';
  if(plus||d.slice(0,2)==='00'){
    var rest=(d.slice(0,2)==='00')?d.slice(2):d;
    var best=null;
    C.forEach(function(c){if(rest.indexOf(c[0])===0&&(!best||c[0].length>best[0].length))best=c});
    if(!best)return {ok:false,why:'كود الدولة مش معروف'};
    country=best;national=rest.slice(best[0].length);
  }else{
    if(d.charAt(0)==='0'){
      // مصري محلي
      country=C.filter(function(c){return c[1]==='EG'})[0];
      national=d.slice(1);
    }else if(d.length===10&&d.charAt(0)==='1'){
      country=C.filter(function(c){return c[1]==='EG'})[0];
      national=d;
    }else{
      var best2=null;
      C.forEach(function(c){if(d.indexOf(c[0])===0&&(!best2||c[0].length>best2[0].length))best2=c});
      if(best2&&d.length-best2[0].length>=6){country=best2;national=d.slice(best2[0].length)}
      else{country=C.filter(function(c){return c[1]==='EG'})[0];national=d}
    }
  }
  if(!country)return {ok:false,why:'مش عارفين البلد'};
  var e164='+'+country[0]+national;
  var digits=country[0]+national;
  // نوع الخط والمشغّل
  var type='',op='',area='';
  if(country[1]==='EG'){
    if(national.length===10&&national.charAt(0)==='1'){
      type='موبايل';
      var p2=national.slice(0,2);
      op=EG_MOB[p2]||'مشغّل غير معروف';
    }else{
      type='أرضي';
      var code2=national.slice(0,2),code1=national.slice(0,1);
      if(EG_LAND[national.slice(0,1)]&&national.charAt(0)!=='2'){}
      if(national.charAt(0)==='2'){area='القاهرة والجيزة'}
      else if(national.charAt(0)==='3'){area='الإسكندرية'}
      else if(EG_LAND[code2]){area=EG_LAND[code2]}
      else if(EG_LAND[code1]){area=EG_LAND[code1]}
      op='المصرية للاتصالات (أرضي)';
      if(!area)area='مش عارفين المحافظة من الكود ده';
    }
  }else{
    var mp=MOB_PRE[country[0]];
    if(mp){
      var found='';
      for(var k in mp){if(national.indexOf(k)===0&&k.length>found.length)found=k}
      if(found){type='موبايل';op=mp[found]}
    }
    if(!type){
      type=(national.charAt(0)==='0')?'مش واضح (فيه صفر زيادة؟)':'موبايل/غير محدد';
      op='تقديري — مش معروف من البادئة';
    }
  }
  var local='';
  if(country[1]==='EG')local='0'+national;
  else local=national;
  var valid=(country[1]==='EG')?(national.length===10||national.length>=8):(national.length>=6&&national.length<=14);
  var tz='',lt='';
  try{
    tz=country[3];
    lt=new Intl.DateTimeFormat('ar-EG',{timeZone:tz,hour:'2-digit',minute:'2-digit',hour12:true}).format(new Date());
  }catch(e){}
  return {ok:true,valid:valid,country:country,iso:country[1],name:country[2],tz:tz,localTime:lt,
    e164:e164,local:local,national:national,type:type,op:op,area:area,digits:digits};
}
function fmtIntl(e164){
  return e164;
}
window.RAQM_parse=parse;
})();

/* ============ الواجهة ============ */
(function(){
"use strict";
var AR='٠١٢٣٤٥٦٧٨٩';
function ad(n){return String(n).replace(/[0-9]/g,function(d){return AR[+d]})}
function isob(iso){return '<span class="isob">'+String(iso||'').toUpperCase()+'</span>'}
var KEY='raqm.hist.v1';
function hist(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return []}}
function saveHist(a){try{localStorage.setItem(KEY,JSON.stringify(a.slice(0,60)))}catch(e){}}
var input=document.getElementById('num'),out=document.getElementById('out'),histEl=document.getElementById('hist');
var cur=null;

function svg(p){return '<svg viewBox="0 0 24 24">'+p+'</svg>'}
var IC={
 wa:'<path d="M21 12a9 9 0 0 1-13.3 8L3 21l1.1-4.6A9 9 0 1 1 21 12z"/><path d="M8.5 9.5c.6 2.6 2.4 4.4 5 5l1.2-1.3 2 1"/>',
 tg:'<path d="M21 4L3 11l5 2 2 6 3-4 4 3z"/>',
 g:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
 tr:'<path d="M4 6a2 2 0 0 1 2-2h2l2 5-2 1a12 12 0 0 0 6 6l1-2 5 2v2a2 2 0 0 1-2 2A16 16 0 0 1 4 6z"/>',
 fb:'<path d="M14 9h3V6h-3a4 4 0 0 0-4 4v2H8v3h2v6h3v-6h2.5l.5-3H13v-2a1 1 0 0 1 1-1z"/>'
};
function render(r){
  if(!r||!r.ok){
    out.innerHTML='<div class="res"><div class="chip bad">رقم غير صالح</div>'+
      '<div class="kv"><b>السبب</b><span>'+(r&&r.why?r.why:'الرقم مش مفهوم')+'</span></div></div>';
    return;
  }
  var typeChip=r.type==='موبايل'?'chip':'chip gold';
  var h='<div class="res">'+
    '<div style="display:flex;align-items:center;gap:10px;justify-content:space-between">'+
      '<div><div style="font-size:13px;font-weight:900;color:var(--muted)">'+isob(r.iso)+' '+r.name+'</div>'+
      '<div class="big">'+r.e164+'</div></div>'+
      '<div class="'+(r.valid?'chip':'chip bad')+'">'+(r.valid?'صالح':'شكله مش مظبوط')+'</div>'+
    '</div>'+
    '<div class="kv">'+
      '<b>الدولة</b><span>'+r.name+' · '+isob(r.iso)+' · <span dir="ltr">+'+r.country[0]+'</span></span>'+
      '<b>نوع الخط</b><span><span class="'+typeChip+'">'+r.type+'</span></span>'+
      '<b>المشغّل</b><span>'+r.op+'</span>'+
      (r.area?'<b>المحافظة</b><span>'+r.area+'</span>':'')+
      '<b>الصيغة الدولية</b><span style="direction:ltr">'+r.e164+'</span>'+
      '<b>الصيغة المحلية</b><span style="direction:ltr">'+r.local+'</span>'+
      (r.localTime?'<b>التوقيت المحلي</b><span>'+r.localTime+'</span>':'')+
      (r.tz?'<b>المنطقة الزمنية</b><span style="direction:ltr">'+r.tz+'</span>':'')+
    '</div>'+
    '<div class="acts">'+
      '<a class="wa" target="_blank" rel="noopener" href="https://wa.me/'+r.digits+'">'+svg(IC.wa)+'واتساب</a>'+
      '<a class="tg" target="_blank" rel="noopener" href="https://t.me/+'+r.digits+'">'+svg(IC.tg)+'تيليجرام</a>'+
      '<a class="g" target="_blank" rel="noopener" href="https://www.google.com/search?q='+encodeURIComponent(r.e164)+'">'+svg(IC.g)+'ابحث في جوجل</a>'+
      '<a class="tr" target="_blank" rel="noopener" href="https://www.truecaller.com/search/'+r.iso.toLowerCase()+'/'+r.digits+'">'+svg(IC.tr)+'Truecaller</a>'+
      '<a class="fb" target="_blank" rel="noopener" href="https://www.facebook.com/search/top?q='+encodeURIComponent(r.e164)+'">'+svg(IC.fb)+'فيسبوك</a>'+
      '<a class="g" href="tel:'+r.e164+'">'+svg('<path d="M4 6a2 2 0 0 1 2-2h2l2 5-2 1a12 12 0 0 0 6 6l1-2 5 2v2a2 2 0 0 1-2 2A16 16 0 0 1 4 6z"/>')+'اتصل</a>'+
    '</div>'+
    '<div class="note" style="margin-top:12px">البيانات دي تقديرية حسب بادئة الرقم، مش بيانات رسمية، ومفيش هنا اسم صاحب الرقم.</div>'+
  '</div>';
  out.innerHTML=h;
}
function paintHist(){
  var a=hist();
  if(!a.length){histEl.innerHTML='<div class="empty">لسه ما بحثتش عن أي رقم.</div>';return}
  histEl.innerHTML=a.map(function(x,i){
    return '<div class="hist"><div class="hrow"><div><div class="hnum">'+x.e164+'</div>'+
      '<div class="hmeta">'+x.name+' · '+x.type+(x.op?' · '+x.op:'')+' · '+x.when+'</div></div>'+
      '<button class="btn ghost sm" data-again="'+i+'">تاني</button></div>'+
      '<div class="hnote"><input data-note="'+i+'" placeholder="ملاحظة على الرقم…" value="'+(x.note||'').replace(/"/g,'&quot;')+'">'+
      '<button class="btn ghost sm" data-del="'+i+'">حذف</button></div></div>';
  }).join('');
  [].forEach.call(histEl.querySelectorAll('[data-note]'),function(inp){
    inp.onchange=function(){var a=hist(),i=+inp.getAttribute('data-note');a[i].note=inp.value;saveHist(a)};
  });
  [].forEach.call(histEl.querySelectorAll('[data-del]'),function(b){
    b.onclick=function(){var a=hist(),i=+b.getAttribute('data-del');a.splice(i,1);saveHist(a);paintHist()};
  });
  [].forEach.call(histEl.querySelectorAll('[data-again]'),function(b){
    b.onclick=function(){var a=hist(),i=+b.getAttribute('data-again');input.value=a[i].e164;go()};
  });
}
function nowTxt(){try{return new Intl.DateTimeFormat('ar-EG',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}).format(new Date())}catch(e){return ''}}
function go(){
  var r=window.RAQM_parse(input.value);
  render(r);
  if(r&&r.ok){
    cur=r;
    var a=hist().filter(function(x){return x.e164!==r.e164});
    a.unshift({e164:r.e164,name:r.name,type:r.type,op:r.op,when:nowTxt(),note:''});
    saveHist(a);paintHist();
  }
  try{out.scrollIntoView({behavior:'smooth',block:'start'})}catch(e){}
}
document.getElementById('go').onclick=go;
document.getElementById('clear').onclick=function(){input.value='';out.innerHTML='';input.focus()};
document.getElementById('wipe').onclick=function(){
  if(!hist().length)return;
  if(confirm('تمسح السجل كله؟')){saveHist([]);paintHist()}
};
input.addEventListener('keydown',function(e){if(e.key==='Enter')go()});
input.addEventListener('input',function(){
  var v=input.value.trim();
  if(v.replace(/\D/g,'').length>=8){var r=window.RAQM_parse(v);if(r&&r.ok)render(r)}
});
paintHist();
if('serviceWorker' in navigator){try{navigator.serviceWorker.register('./sw.js')}catch(e){}}
})();
