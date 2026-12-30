/* ============================================================
   روزنامة — السنة الزراعية (التقويم القبطي المصري)
   ============================================================ */
(function(){
"use strict";
var AR='٠١٢٣٤٥٦٧٨٩';
function ad(n){return String(n).replace(/[0-9]/g,function(d){return AR[+d]})}
var MONTHS=['توت','بابة','هاتور','كيهك','طوبة','أمشير','برمهات','برمودة','بشنس','بؤونة','أبيب','مسرى','النسئ'];
var SEASONS=[['الفيضان (أخت)',1,4],['الإنبات (برت)',5,8],['الحصاد (شمو)',9,12]];
function cop(d){
  try{
    var f=new Intl.DateTimeFormat('en-u-ca-coptic',{day:'numeric',month:'numeric',year:'numeric'});
    var o={};f.formatToParts(d).forEach(function(p){o[p.type]=p.value});
    return {d:+o.day,m:+o.month,y:+o.year};
  }catch(e){return null}
}
function nayrouz(cy){
  /* أول توت للعام القبطي cy */
  for(var day=9;day<=13;day++){
    var d=new Date(cy+283,8,day,12);
    var c=cop(d);
    if(c&&c.m===1&&c.d===1)return d;
  }
  return null;
}
function html(){
  var now=new Date(), c=cop(now);
  if(!c)return '<div class="card"><div class="ttl">السنة الزراعية</div><div class="muted">التقويم القبطي مش متاح على المتصفح ده.</div></div>';
  var ny=nayrouz(c.y), nextNy=nayrouz(c.y+1);
  var left=0;
  if(nextNy)left=Math.round((nextNy-now)/86400000);
  var season='';
  for(var i=0;i<SEASONS.length;i++){ if(c.m>=SEASONS[i][1]&&c.m<=SEASONS[i][2]) season=SEASONS[i][0]; }
  var rows='';
  for(var m=1;m<=13;m++){
    var len=(m===13)?((c.y%4===3)?6:5):30;
    var on=(m===c.m)?' class="on"':'';
    rows+='<tr'+on+'><td class="nm">'+MONTHS[m-1]+'</td><td class="muted">'+ad(len)+' يوم</td></tr>';
  }
  return '<div class="card"><div class="ttl">السنة الزراعية</div>'+
    '<div class="farmtop"><div class="farmbig">'+ad(c.d)+' '+MONTHS[c.m-1]+'</div>'+
    '<div class="farmsub">سنة '+ad(c.y)+' قبطية — '+season+'</div></div>'+
    '<div class="frow"><span>النيروز (رأس السنة الزراعية)</span><b>'+(ny?ad(ny.getDate())+'/'+ad(ny.getMonth()+1):'—')+'</b></div>'+
    '<div class="frow"><span>فاضل على السنة الجديدة</span><b>'+ad(left)+' يوم</b></div>'+
    '<div class="ttl" style="font-size:13px;margin:14px 0 6px">شهور السنة الزراعية</div>'+
    '<table class="ptable">'+rows+'</table>'+
    '<div class="muted" style="margin-top:10px">التقويم القبطي هو التقويم الزراعي المصري، وبيبدأ من ١١ سبتمبر (١٢ في السنة الكبيسة). الفصول التلاتة (الفيضان، الإنبات، الحصاد) هي تقسيم السنة الزراعية المصرية القديمة.</div></div>';
}
function bind(){}
window.ROZ_TOOLS.push({id:'farmcal',name:'السنة الزراعية',cat:'islamiyat',
  icon:'<path d="M12 20V9M12 9c0-3 2-5 5-5 0 3-2 5-5 5zM12 13c0-3-2-5-5-5 0 3 2 5 5 5z"/>',
  render:html,bind:bind});
})();
