/* ============================================================
   روزنامة — البروج (من تاريخ الميلاد)
   ============================================================ */
(function(){
"use strict";
var AR='٠١٢٣٤٥٦٧٨٩';
function ad(n){return String(n).replace(/[0-9]/g,function(d){return AR[+d]})}
var SIGNS=[
 ['الحمل',3,21,4,19,'نار','المريخ'],
 ['الثور',4,20,5,20,'تراب','الزهرة'],
 ['الجوزاء',5,21,6,20,'هواء','عطارد'],
 ['السرطان',6,21,7,22,'ماء','القمر'],
 ['الأسد',7,23,8,22,'نار','الشمس'],
 ['العذراء',8,23,9,22,'تراب','عطارد'],
 ['الميزان',9,23,10,22,'هواء','الزهرة'],
 ['العقرب',10,23,11,21,'ماء','بلوتو'],
 ['القوس',11,22,12,21,'نار','المشتري'],
 ['الجدي',12,22,1,19,'تراب','زحل'],
 ['الدلو',1,20,2,18,'هواء','زحل'],
 ['الحوت',2,19,3,20,'ماء','نبتون']
];
var MON=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function range(s){return ad(s[2])+' '+MON[s[1]-1]+' — '+ad(s[4])+' '+MON[s[3]-1]}
function signOf(d){
  var m=d.getMonth()+1, day=d.getDate();
  for(var i=0;i<SIGNS.length;i++){
    var s=SIGNS[i];
    if(s[1]<=s[3]){ if((m===s[1]&&day>=s[2])||(m===s[3]&&day<=s[4])) return s; }
    else { if((m===s[1]&&day>=s[2])||(m===s[3]&&day<=s[4])) return s; }
  }
  return SIGNS[9];
}
function html(){
  var rows=SIGNS.map(function(s){
    return '<tr data-b="'+s[0]+'"><td class="nm">'+s[0]+'</td><td class="muted">'+range(s)+'</td></tr>';
  }).join('');
  var dOpts='',yOpts='',mOpts='';
  for(var dd=1;dd<=31;dd++) dOpts+='<option value="'+dd+'">'+ad(dd)+'</option>';
  for(var mm=0;mm<12;mm++) mOpts+='<option value="'+(mm+1)+'">'+MON[mm]+'</option>';
  for(var yy=new Date().getFullYear();yy>=1930;yy--) yOpts+='<option value="'+yy+'">'+ad(yy)+'</option>';
  return '<div class="card"><div class="ttl">البرج من تاريخ الميلاد</div>'+
   '<div class="bdate"><select id="bD">'+dOpts+'</select><select id="bM">'+mOpts+'</select><select id="bY">'+yOpts+'</select></div>'+
   '<div id="bOut" style="margin-top:12px"></div>'+
   '<div class="ttl" style="font-size:13px;margin:16px 0 6px">البروج والتواريخ</div>'+
   '<table class="ptable">'+rows+'</table>'+
   '<div class="muted" style="margin-top:10px">البرج بيتحدد من تاريخ الميلاد الميلادي على التقسيم الفلكي المعتاد (البروج الاستوائية).</div></div>';
}
function bind(){
  var D=document.getElementById('bD'), M=document.getElementById('bM'), Y=document.getElementById('bY');
  var out=document.getElementById('bOut'); if(!D||!out)return;
  D.value=String(new Date().getDate()); M.value=String(new Date().getMonth()+1); Y.value=String(new Date().getFullYear()-20);
  function show(){
    var d=new Date(+Y.value,+M.value-1,+D.value);
    if(isNaN(d.getTime())){out.innerHTML='<div class="muted">التاريخ مش صحيح.</div>';return}
    var s=signOf(d);
    out.innerHTML='<div class="bcard"><div class="bname">'+s[0]+'</div>'+
      '<div class="bmeta">'+range(s)+'</div>'+
      '<div class="brow"><span>العنصر</span><b>'+s[5]+'</b></div>'+
      '<div class="brow"><span>الكوكب الحاكم</span><b>'+s[6]+'</b></div>'+
      '<div class="bmeta" style="margin-top:6px">'+ad(d.getDate())+' '+MON[d.getMonth()]+' '+ad(d.getFullYear())+'</div></div>';
  }
  [D,M,Y].forEach(function(el){el.onchange=show});
  show();
}
window.ROZ_TOOLS.push({id:'borj',name:'البروج',cat:'thaqafa',
  icon:'<path d="M12 3l2.6 6.1 6.4.5-4.9 4.2 1.5 6.2L12 16.8 6.4 20l1.5-6.2L3 9.6l6.4-.5z"/>',
  render:html,bind:bind});
})();
