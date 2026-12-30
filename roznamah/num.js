/* ============================================================
   روزنامة — خانات أرقام بعربية-هندية (بتتبع إعداد الأرقام)
   ============================================================ */
(function(){
"use strict";
var AR='٠١٢٣٤٥٦٧٨٩';
function lat(s){return String(s).replace(/[٠-٩]/g,function(c){return String(c.charCodeAt(0)-0x0660)})}
function pref(){var p=window.ROZ_PREF;return (p&&p.nums==='lat')?'lat':'ar'}
function paint(el){
  var v=el.dataset.v||'';
  el.value=(pref()==='lat')?v:String(v).replace(/[0-9]/g,function(d){return AR[+d]});
}
function read(el){
  var s=lat(el.value).replace(/[^\d.\-]/g,'');
  if(s.indexOf('-')>0)s=s.replace(/-/g,'');
  var parts=s.split('.');
  if(parts.length>2)s=parts[0]+'.'+parts.slice(1).join('');
  el.dataset.v=s;
  return s;
}
window.ROZ_numInput=function(el,cb){
  if(!el||el.__num)return el;
  el.__num=1;
  el.setAttribute('inputmode','decimal');
  el.setAttribute('dir','ltr');
  el.addEventListener('input',function(){read(el);paint(el);if(cb)cb(parseFloat(el.dataset.v)||0)});
  read(el);paint(el);
  el.__val=function(){read(el);return parseFloat(el.dataset.v)||0};
  return el;
};
window.ROZ_numPaintAll=function(root){
  [].forEach.call((root||document).querySelectorAll('input[data-num]'),function(el){
    if(el.__num){read(el);paint(el)}
  });
};
})();
