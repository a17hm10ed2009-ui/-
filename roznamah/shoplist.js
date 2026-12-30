/* ============================================================
   روزنامة — قائمة التسوق (جدول، محفوظة على الجهاز)
   ============================================================ */
(function(){
"use strict";
var AR='٠١٢٣٤٥٦٧٨٩';
function ad(n){return String(n).replace(/[0-9]/g,function(d){return AR[+d]})}
var KEY='roznamah.shop';
var CATS=['بقالة','خضار وفاكهة','لحوم ودواجن','منظفات','أخرى'];
function load(){
  try{
    var v=JSON.parse(localStorage.getItem(KEY)||'[]');
    if(!Array.isArray(v))return [];
    return v.map(function(x){return {name:String(x.name||''),qty:Math.max(1,+x.qty||1),cat:(CATS.indexOf(x.cat)>=0?x.cat:'بقالة'),done:!!x.done}});
  }catch(e){return []}
}
function save(l){try{localStorage.setItem(KEY,JSON.stringify(l))}catch(e){}}
function plur(n,one,two,few,many){
  if(n===1)return one;
  if(n===2)return two;
  if(n>=3&&n<=10)return ad(n)+' '+few;
  return ad(n)+' '+many;
}
var sortByCat=false;
function order(l){
  if(!sortByCat)return l;
  var idx={};l.forEach(function(x,i){x.__i=i});
  return l.slice().sort(function(a,b){
    var d=CATS.indexOf(a.cat)-CATS.indexOf(b.cat);
    if(d)return d;
    if(a.done!==b.done)return a.done?1:-1;
    return a.__i-b.__i;
  });
}
function html(){
  var opts=CATS.map(function(c){return '<option>'+c+'</option>'}).join('');
  return '<div class="card"><div class="ttl">قائمة التسوق</div>'+
    '<div class="shsum" id="shSum"></div>'+
    '<div class="shadd">'+
      '<input id="shNew" placeholder="اسم الصنف">'+
      '<input id="shQty" data-num="1" inputmode="numeric" value="1" class="shqin">'+
      '<select id="shCat">'+opts+'</select>'+
      '<button class="btn" id="shAdd">ضيف</button>'+
    '</div>'+
    '<div class="shtools">'+
      '<button class="shchip" id="shSort">ترتيب حسب القسم</button>'+
      '<button class="shchip" id="shClear">امسح اللي اتشطب</button>'+
    '</div>'+
    '<div class="shwrap"><table class="shtab"><thead><tr>'+
      '<th class="c-nm">الصنف</th><th class="c-qty">الكمية</th><th class="c-cat">القسم</th><th class="c-ok">تم؟</th><th class="c-x">حذف</th>'+
    '</tr></thead><tbody id="shBody"></tbody></table></div>'+
    '<div class="shundo" id="shUndo" hidden></div>'+
    '<div class="muted" style="margin-top:10px">القائمة محفوظة على جهازك وبتفضل بعد ما تقفل التطبيق.</div></div>';
}
function bind(){
  var body=document.getElementById('shBody'),sum=document.getElementById('shSum'),
      inp=document.getElementById('shNew'),qty=document.getElementById('shQty'),
      cat=document.getElementById('shCat'),add=document.getElementById('shAdd'),
      sortB=document.getElementById('shSort'),clr=document.getElementById('shClear');
  if(!body)return;
  if(window.ROZ_numInput)window.ROZ_numInput(qty);
  var undoItem=null,undoTimer=null;
  var undoBar=document.getElementById('shUndo');
  function showUndo(name){
    if(!undoBar)return;
    undoBar.hidden=false;
    undoBar.innerHTML='<span>اتمسح «'+name+'»</span><button id="shUndoBtn">رجّعه</button>';
    var b=document.getElementById('shUndoBtn');
    if(b)b.onclick=function(){
      if(!undoItem)return;
      var l2=load();l2.splice(Math.min(undoItem.index,l2.length),0,undoItem.item);save(l2);
      undoItem=null;undoBar.hidden=true;clearTimeout(undoTimer);paint();
    };
    clearTimeout(undoTimer);
    undoTimer=setTimeout(function(){undoBar.hidden=true;undoItem=null},5000);
  }
  function paint(){
    var l=order(load());
    if(!l.length){
      body.innerHTML='<tr class="sh-empty"><td colspan="5">القائمة فاضية — ضيف أول صنف من فوق.</td></tr>';
    }else{
      body.innerHTML=l.map(function(x,i){
        return '<tr class="shrow'+(x.done?' on':'')+'" data-row="'+i+'">'+
          '<td class="c-nm"><button class="shnm" data-edit="'+i+'">'+x.name+'</button></td>'+
          '<td class="c-qty"><div class="shq"><button class="shqbtn" data-m="'+i+'">−</button><span>'+ad(x.qty)+'</span><button class="shqbtn" data-p="'+i+'">+</button></div></td>'+
          '<td class="c-cat"><select class="shsel" data-c="'+i+'">'+CATS.map(function(c){return '<option'+(c===x.cat?' selected':'')+'>'+c+'</option>'}).join('')+'</select></td>'+
          '<td class="c-ok"><button class="shchk'+(x.done?' on':'')+'" data-t="'+i+'">'+(x.done?'✓':'')+'</button></td>'+
          '<td class="c-x"><button class="shdel" data-d="'+i+'">✕</button></td></tr>';
      }).join('');
    }
    var all=load(),done=all.filter(function(x){return x.done}).length,left=all.length-done;
    function cnt(n,one,two,few,many){return n===1?one:n===2?two:(n>=3&&n<=10?ad(n)+' '+few:ad(n)+' '+many)}
    var leftTxt=left===0?'خلصت كل حاجة':'فاضل '+cnt(left,'صنف واحد','صنفين','أصناف','صنفًا');
    sum.innerHTML=all.length
      ? '<b>'+leftTxt+'</b><span class="shsep">·</span>'+
        '<span>'+cnt(all.length,'صنف واحد في القائمة','صنفين في القائمة','أصناف في القائمة','صنفًا في القائمة')+'</span>'+
        (done?('<span class="shsep">·</span><span class="shdone">اتشطب '+cnt(done,'صنف واحد','صنفين','أصناف','صنفًا')+'</span>'):'')
      : '<b>مفيش أصناف لسه</b><span>ابدأ بكتابة اسم الصنف فوق</span>';
    // events
    [].forEach.call(body.querySelectorAll('[data-t]'),function(b){
      b.onclick=function(){var l2=load();var i=+b.getAttribute('data-t');l2[i].done=!l2[i].done;save(l2);paint()};
    });
    [].forEach.call(body.querySelectorAll('[data-d]'),function(b){
      b.onclick=function(){
        var l2=load(),i=+b.getAttribute('data-d');
        var gone=l2[i]; if(!gone)return;
        undoItem={item:gone,index:i};
        l2.splice(i,1);save(l2);paint();showUndo(gone.name);
      };
    });
    [].forEach.call(body.querySelectorAll('[data-p]'),function(b){
      b.onclick=function(){var l2=load();var i=+b.getAttribute('data-p');l2[i].qty=Math.min(99,l2[i].qty+1);save(l2);paint()};
    });
    [].forEach.call(body.querySelectorAll('[data-m]'),function(b){
      b.onclick=function(){var l2=load();var i=+b.getAttribute('data-m');l2[i].qty=Math.max(1,l2[i].qty-1);save(l2);paint()};
    });
    [].forEach.call(body.querySelectorAll('[data-c]'),function(s){
      s.onchange=function(){var l2=load();var i=+s.getAttribute('data-c');l2[i].cat=s.value;save(l2);paint()};
    });
    [].forEach.call(body.querySelectorAll('[data-edit]'),function(b){
      b.onclick=function(){
        var i=+b.getAttribute('data-edit'),l2=load();
        var td=b.parentNode,old=l2[i].name;
        td.innerHTML='<input class="shedit" value="'+old.replace(/"/g,'&quot;')+'">';
        var ei=td.querySelector('.shedit');
        ei.focus();ei.select();
        function commit(){
          var v=(ei.value||'').trim();
          var l3=load();
          if(v)l3[i].name=v; else if(!v){} 
          save(l3);paint();
        }
        ei.onblur=commit;
        ei.onkeydown=function(e){if(e.key==='Enter'){ei.onblur=null;commit()}if(e.key==='Escape'){paint()}};
      };
    });
  }
  add.onclick=function(){
    var name=(inp.value||'').trim();
    if(!name)return;
    var q=Math.max(1,Math.round(qty.__val?qty.__val():(parseFloat(qty.value)||1)));
    var l=load();l.push({name:name,qty:q,cat:cat.value||'بقالة',done:false});save(l);
    inp.value='';
    if(qty.__num){qty.dataset.v='1';qty.dispatchEvent(new Event('input'))}else qty.value='1';
    paint();inp.focus();
  };
  inp.onkeydown=function(e){if(e.key==='Enter')add.click()};
  sortB.onclick=function(){
    sortByCat=!sortByCat;
    sortB.classList.toggle('on',sortByCat);
    sortB.textContent=sortByCat?'الترتيب: حسب القسم':'ترتيب حسب القسم';
    paint();
  };
  clr.onclick=function(){var l=load().filter(function(x){return !x.done});save(l);paint()};
  paint();
}
window.ROZ_TOOLS.push({id:'shoplist',name:'قائمة التسوق',cat:'adawat',
  icon:'<path d="M4 6h3l2.5 10h9L21 8H7"/><circle cx="10" cy="19" r="1.4"/><circle cx="18" cy="19" r="1.4"/>',
  render:html,bind:bind});
})();
