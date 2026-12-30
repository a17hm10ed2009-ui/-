/* ============================================================
   روزنامة — أدوات P1 (الأطوال)
   ============================================================ */
(function(){
"use strict";
var AR='٠١٢٣٤٥٦٧٨٩';
function ad(n){return String(n).replace(/[0-9]/g,function(d){return AR[+d]})}
function fmt(v){
  if(!isFinite(v))return '—';
  var a=Math.abs(v);
  var s=(a>=1000)?v.toFixed(0):(a>=1?v.toFixed(2):v.toPrecision(3));
  s=String(s).replace(/\.0+$/,'').replace(/(\.\d*?)0+$/,'$1').replace('.','٫');
  return ad(s);
}
var UNITS=[
  ['m','متر',1],
  ['cm','سنتيمتر',0.01],
  ['mm','مليمتر',0.001],
  ['km','كيلومتر',1000],
  ['in','بوصة',0.0254],
  ['ft','قدم',0.3048],
  ['yd','ياردة',0.9144],
  ['mi','ميل',1609.344]
];
function html(){
  var opts=UNITS.map(function(u){return '<option value="'+u[0]+'">'+u[1]+'</option>'}).join('');
  var rows=UNITS.map(function(u){return '<div class="zline" data-u="'+u[0]+'"><span>'+u[1]+'</span><b>—</b></div>'}).join('');
  return '<div class="card"><div class="ttl">تحويل الأطوال</div>'+
    '<div class="row"><label>القيمة</label><input id="atVal" data-num="1" inputmode="decimal" value="1"></div>'+
    '<div class="row"><label>الوحدة</label><select id="atUnit">'+opts+'</select></div>'+
    '<div id="atAll" style="margin-top:10px">'+rows+'</div>'+
    '<div class="muted" style="margin-top:10px">التحويل على أساس المتر: البوصة ٢٫٥٤ سنتيمتر، والقدم ٣٠٫٤٨ سنتيمتر، والميل ١٦٠٩٫٣٤٤ متر.</div></div>';
}
function bind(){
  var v=document.getElementById('atVal'),u=document.getElementById('atUnit');
  if(!v||!u)return;
  if(window.ROZ_numInput)window.ROZ_numInput(v);
  function run(){
    var val=(v.__val?v.__val():(parseFloat(v.value)||0))||0;
    var from=null;UNITS.forEach(function(x){if(x[0]===u.value)from=x});
    if(!from)return;
    var meters=val*from[2];
    [].forEach.call(document.querySelectorAll('#atAll [data-u]'),function(row){
      var key=row.getAttribute('data-u'),to=null;
      UNITS.forEach(function(x){if(x[0]===key)to=x});
      row.querySelector('b').textContent=fmt(meters/to[2]);
    });
  }
  v.addEventListener('input',run);u.onchange=run;run();
}
window.ROZ_TOOLS.push({id:'atwal',name:'تحويل الأطوال',cat:'adawat',
  icon:'<path d="M3 8h18v8H3z"/><path d="M7 8v4M11 8v4M15 8v4M19 8v4"/>',
  render:html,bind:bind});
})();
