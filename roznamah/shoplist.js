/* ============================================================
   روزنامة — قائمة التسوق (محفوظة على الجهاز)
   ============================================================ */
(function(){
"use strict";
var AR='٠١٢٣٤٥٦٧٨٩';
function ad(n){return String(n).replace(/[0-9]/g,function(d){return AR[+d]})}
var KEY='roznamah.shop';
function load(){try{var v=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(v)?v:[]}catch(e){return []}}
function save(l){try{localStorage.setItem(KEY,JSON.stringify(l))}catch(e){}}
function plur(n,one,two,few,many){
  if(n===1)return one;
  if(n===2)return two;
  if(n>=3&&n<=10)return ad(n)+' '+few;
  if(n>=11&&n<=99)return ad(n)+' '+many;
  return ad(n)+' '+one.replace(/^صنف واحد$/,'صنف');
}
function html(){
  var l=load(),done=l.filter(function(x){return x.done}).length;
  return '<div class="card"><div class="ttl">قائمة التسوق</div>'+
    '<div class="row"><label>الصنف</label><input id="shNew" placeholder="مثلاً: لبن"></div>'+
    '<div class="row"><label>الكمية</label><input id="shQty" data-num="1" inputmode="numeric" value="1"></div>'+
    '<button class="btn" id="shAdd" style="width:100%;margin-top:8px">ضيف للقائمة</button>'+
    '<div id="shList" style="margin-top:12px"></div>'+
    '<div class="muted" id="shStat" style="margin-top:8px"></div>'+
    '<button class="btn ghost" id="shClear" style="width:100%;margin-top:8px">امسح اللي اتشطب</button>'+
    '<div class="muted" style="margin-top:10px">القائمة محفوظة على جهازك وبتفضل بعد ما تقفل التطبيق.</div></div>';
}
function bind(){
  var inp=document.getElementById('shNew'),qty=document.getElementById('shQty'),
      add=document.getElementById('shAdd'),list=document.getElementById('shList'),
      stat=document.getElementById('shStat'),clr=document.getElementById('shClear');
  if(!add)return;
  if(window.ROZ_numInput)window.ROZ_numInput(qty);
  function paint(){
    var l=load();
    if(!l.length){list.innerHTML='<div class="muted">القائمة فاضية — ضيف أول صنف.</div>'}
    else{
      list.innerHTML=l.map(function(x,i){
        return '<div class="shitem'+(x.done?' on':'')+'">'+
          '<button class="shchk" data-t="'+i+'">'+(x.done?'✓':'')+'</button>'+
          '<span class="shnm">'+x.name+'</span>'+
          '<span class="shq">'+ad(x.qty)+'</span>'+
          '<button class="shdel" data-d="'+i+'">✕</button></div>';
      }).join('');
    }
    var done=l.filter(function(x){return x.done}).length;
    stat.textContent=l.length?('فيه '+plur(l.length,'صنف واحد','صنفين','أصناف','صنفًا')+' · '+(done?('اتشطب '+plur(done,'صنف واحد','صنفين','أصناف','صنفًا')):'مفيش حاجة اتشطبت')):'';
    [].forEach.call(list.querySelectorAll('[data-t]'),function(b){
      b.onclick=function(){var l2=load();var i=+b.getAttribute('data-t');l2[i].done=!l2[i].done;save(l2);paint()};
    });
    [].forEach.call(list.querySelectorAll('[data-d]'),function(b){
      b.onclick=function(){var l2=load();var i=+b.getAttribute('data-d');l2.splice(i,1);save(l2);paint()};
    });
  }
  add.onclick=function(){
    var name=(inp.value||'').trim();
    if(!name)return;
    var q=Math.max(1,Math.round(qty.__val?qty.__val():(parseFloat(qty.value)||1)));
    var l=load();l.push({name:name,qty:q,done:false});save(l);
    inp.value='';if(qty.__num){qty.dataset.v='1';qty.dispatchEvent(new Event('input'))}else qty.value='1';
    paint();inp.focus();
  };
  inp.onkeydown=function(e){if(e.key==='Enter')add.click()};
  clr.onclick=function(){var l=load().filter(function(x){return !x.done});save(l);paint()};
  paint();
}
window.ROZ_TOOLS.push({id:'shoplist',name:'قائمة التسوق',cat:'adawat',
  icon:'<path d="M4 6h3l2.5 10h9L21 8H7"/><circle cx="10" cy="19" r="1.4"/><circle cx="18" cy="19" r="1.4"/>',
  render:html,bind:bind});
})();
