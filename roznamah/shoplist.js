/* ============================================================
   روزنامة — قائمة التسوق (جدول: صنف، كمية، سعر، إجمالي)
   ============================================================ */
(function(){
"use strict";
var AR='٠١٢٣٤٥٦٧٨٩';
function ad(n){return String(n).replace(/[0-9]/g,function(d){return AR[+d]})}
var KEY='roznamah.shop';
var CATS=['بقالة','خضار وفاكهة','لحوم ودواجن','منظفات','أخرى'];
var SHORT={'بقالة':'بقالة','خضار وفاكهة':'خضار','لحوم ودواجن':'لحوم','منظفات':'منظفات','أخرى':'أخرى'};
/* قوائم تجهيز جاهزة — بلا أسعار، المستخدم بيحطها */
var PRESETS={
  ramadan:{name:'تجهيزات رمضان',items:[
    ['أرز',3,'بقالة'],['سكر',2,'بقالة'],['زيت',2,'بقالة'],['مكرونة',3,'بقالة'],['شاي',1,'بقالة'],
    ['قمر الدين',2,'بقالة'],['تمر',2,'بقالة'],['عرق سوس',1,'بقالة'],['جوز هند',1,'بقالة'],
    ['كنافة',1,'بقالة'],['قطايف',1,'بقالة'],
    ['ليمون',1,'خضار وفاكهة'],['بصل',2,'خضار وفاكهة'],['طماطم',2,'خضار وفاكهة'],
    ['لحمة',2,'لحوم ودواجن'],['فراخ',2,'لحوم ودواجن'],
    ['فانوس رمضان',2,'أخرى'],['زينة رمضان',1,'أخرى']
  ]},
  eid:{name:'تجهيزات العيد',items:[
    ['دقيق',2,'بقالة'],['سكر',3,'بقالة'],['سمنة',1,'بقالة'],['جوز هند',1,'بقالة'],
    ['مكسرات',1,'بقالة'],['شوكولاتة',2,'بقالة'],['مشروبات',4,'بقالة'],
    ['لحمة',3,'لحوم ودواجن'],['فراخ',2,'لحوم ودواجن'],['سجق',1,'لحوم ودواجن'],['بسطرمة',1,'لحوم ودواجن'],
    ['فاكهة',3,'خضار وفاكهة'],['طماطم',1,'خضار وفاكهة'],['بصل',1,'خضار وفاكهة'],
    ['صابون غسيل',1,'منظفات'],['كلور',1,'منظفات'],
    ['كحك وبسكوت',2,'أخرى'],['أكياس هدايا',1,'أخرى']
  ]}
};
function normName(s){return String(s||'').replace(/\s+/g,' ').trim().toLowerCase()}
function lat(s){return String(s==null?'':s).replace(/[٠-٩]/g,function(c){return String(c.charCodeAt(0)-0x0660)}).replace(/٫/g,'.')}
function parseNum(s){
  var v=lat(s).replace(/[^\d.]/g,'');
  var p=v.split('.');
  if(p.length>1)v=p[0]+'.'+p[1].slice(0,2);
  if(v===''||v==='.')return null;
  var n=parseFloat(v);
  return isNaN(n)?null:n;
}
function fmtNum(n){
  if(n==null||isNaN(n))return '—';
  var s=(Math.round(n*100)/100).toString(),p=s.split('.');
  var out=ad(p[0]);
  if(p[1])out+='٫'+ad((p[1]+'00').slice(0,2));
  return out;
}
function load(){
  try{
    var v=JSON.parse(localStorage.getItem(KEY)||'[]');
    if(!Array.isArray(v))return [];
    return v.map(function(x){
      var pr=(x.price==null||x.price==='')?null:(isFinite(+x.price)?+x.price:null);
      return {name:String(x.name||''),qty:Math.max(1,+x.qty||1),price:pr,cat:(CATS.indexOf(x.cat)>=0?x.cat:'بقالة'),done:!!x.done};
    });
  }catch(e){return []}
}
function save(l){try{localStorage.setItem(KEY,JSON.stringify(l))}catch(e){}}
var sortByCat=false;
function order(l){
  if(!sortByCat)return l;
  l.forEach(function(x,i){x.__i=i});
  return l.slice().sort(function(a,b){
    var d=CATS.indexOf(a.cat)-CATS.indexOf(b.cat);
    if(d)return d;
    if(a.done!==b.done)return a.done?1:-1;
    return a.__i-b.__i;
  });
}
function cnt(n,one,two,few,many){return n===1?one:n===2?two:(n>=3&&n<=10?ad(n)+' '+few:ad(n)+' '+many)}
function html(){
  var opts=CATS.map(function(c){return '<option>'+c+'</option>'}).join('');
  return '<div class="card"><div class="ttl">قائمة التسوق</div>'+
    '<div class="shsum" id="shSum"></div>'+
    '<div class="shadd">'+
      '<input id="shNew" placeholder="اسم الصنف">'+
      '<input id="shQty" data-num="1" inputmode="numeric" value="1" class="shqin">'+
      '<input id="shPrice" inputmode="decimal" placeholder="السعر" class="shpin">'+
      '<select id="shCat">'+opts+'</select>'+
      '<button class="btn" id="shAdd">ضيف</button>'+
    '</div>'+
    '<div class="shtools">'+
      '<button class="shchip" id="shSort">ترتيب حسب القسم</button>'+
      '<button class="shchip" id="shClear">امسح اللي اتشطب</button>'+
      '<div class="shprerow">'+
        '<button class="shchip shpchip" id="shPresetR">تجهيزات رمضان</button>'+
        '<button class="shchip shpchip" id="shPresetE">تجهيزات العيد</button>'+
      '</div>'+
    '</div>'+
    '<div class="shpend" id="shPend" hidden>'+
      '<div class="shpendq" id="shPendQ"></div>'+
      '<div class="shpendb">'+
        '<button class="btn" id="shPendRep">استبدل اللي موجود</button>'+
        '<button class="btn ghost" id="shPendAdd">ضيف عليهم</button>'+
        '<button class="btn ghost" id="shPendCan">إلغاء</button>'+
      '</div>'+
    '</div>'+
    '<div class="shwrap"><table class="shtab"><thead><tr>'+
      '<th class="c-nm">الصنف</th><th class="c-qty">الكمية</th><th class="c-pr">السعر</th><th class="c-tot">الإجمالي</th><th class="c-ok">تم؟</th><th class="c-x">حذف</th>'+
    '</tr></thead><tbody id="shBody"></tbody></table></div>'+
    '<div class="shundo" id="shUndo" hidden></div>'+
    '<div class="shtot" id="shTot"></div>'+
    '<div class="muted" style="margin-top:8px">القائمة محفوظة على جهازك وبتفضل بعد ما تقفل التطبيق.</div></div>';
}
function bind(){
  var body=document.getElementById('shBody'),sum=document.getElementById('shSum'),
      inp=document.getElementById('shNew'),qty=document.getElementById('shQty'),
      price=document.getElementById('shPrice'),cat=document.getElementById('shCat'),
      add=document.getElementById('shAdd'),sortB=document.getElementById('shSort'),
      clr=document.getElementById('shClear'),tot=document.getElementById('shTot');
  if(!body)return;
  if(window.ROZ_numInput)window.ROZ_numInput(qty);
  var undoItem=null,undoTimer=null,undoBar=document.getElementById('shUndo');
  function moneyInput(el,cb){
    if(!el)return;
    el.addEventListener('input',function(){
      var v=lat(el.value).replace(/[^\d.]/g,'');
      el.dataset.v=v;
      el.value=v.replace(/[0-9]/g,function(d){return AR[+d]}).replace('.','٫');
    });
    el.addEventListener('blur',function(){ if(cb)cb(parseNum(el.value)) });
    el.addEventListener('keydown',function(e){ if(e.key==='Enter'){el.blur()} });
  }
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
  /* ---------- القوائم الجاهزة ---------- */
  var pend=document.getElementById('shPend'),pendQ=document.getElementById('shPendQ'),pendKey=null;
  function showPresetUndo(name,prev){
    if(!undoBar)return;
    undoBar.hidden=false;
    undoBar.innerHTML='<span>اتحمّلت «'+name+'»</span><button id="shPreUndo">تراجع</button>';
    var b=document.getElementById('shPreUndo');
    if(b)b.onclick=function(){save(prev);undoBar.hidden=true;clearTimeout(undoTimer);paint()};
    clearTimeout(undoTimer);
    undoTimer=setTimeout(function(){undoBar.hidden=true},7000);
  }
  function applyPreset(k,mode){
    var p=PRESETS[k];if(!p)return;
    var cur=load(),prev=cur.slice();
    var addItems=p.items.map(function(it){return {name:it[0],qty:it[1],price:null,cat:it[2],done:false}});
    var next,added=0;
    if(mode==='replace'){next=addItems;added=addItems.length}
    else{
      var have={};cur.forEach(function(x){have[normName(x.name)]=1});
      var fresh=addItems.filter(function(x){return !have[normName(x.name)]});
      next=cur.concat(fresh);added=fresh.length;
    }
    save(next);paint();
    if(pend)pend.hidden=true;pendKey=null;
    if(mode!=='replace'&&!added){
      if(undoBar){
        undoBar.hidden=false;
        undoBar.innerHTML='<span>«'+p.name+'» موجودة كلها في القايمة بالفعل</span>';
        clearTimeout(undoTimer);
        undoTimer=setTimeout(function(){undoBar.hidden=true},4000);
      }
      return;
    }
    showPresetUndo(p.name,prev);
  }
  function askPreset(k){
    var p=PRESETS[k];if(!p)return;
    var cur=load();
    if(!cur.length){applyPreset(k,'replace');return}
    pendKey=k;
    pendQ.innerHTML='القايمة فيها '+ad(cur.length)+' صنف. تحب تعمل إيه مع «'+p.name+'»؟';
    pend.hidden=false;
  }
  var bR=document.getElementById('shPresetR'),bE=document.getElementById('shPresetE');
  if(bR)bR.onclick=function(){askPreset('ramadan')};
  if(bE)bE.onclick=function(){askPreset('eid')};
  var pRep=document.getElementById('shPendRep'),pAdd=document.getElementById('shPendAdd'),pCan=document.getElementById('shPendCan');
  if(pRep)pRep.onclick=function(){if(pendKey)applyPreset(pendKey,'replace')};
  if(pAdd)pAdd.onclick=function(){if(pendKey)applyPreset(pendKey,'append')};
  if(pCan)pCan.onclick=function(){if(pend)pend.hidden=true;pendKey=null};
  function totals(){
    var l=load(),all=0,left=0,anyPriced=false,anyLeftPriced=false;
    l.forEach(function(x){
      if(x.price==null)return;
      var s=x.price*x.qty;
      all+=s;anyPriced=true;
      if(!x.done){left+=s;anyLeftPriced=true}
    });
    var allTxt=anyPriced?fmtNum(all):'—';
    var leftTxt=(!anyPriced?'—':(anyLeftPriced?fmtNum(left):'٠'));
    var note=(anyPriced&&!anyLeftPriced)?'<span class="shnote">كله متشطب</span>':'';
    tot.innerHTML='<div class="shtr"><span>إجمالي القائمة</span><b>'+allTxt+'</b></div>'+
      '<div class="shtr"><span class="shlbl">إجمالي اللي فاضل'+note+'</span><b class="left">'+leftTxt+'</b></div>';
  }
  function paint(){
    var l=order(load());
    if(!l.length){
      body.innerHTML='<tr class="sh-empty"><td colspan="6">القائمة فاضية — ضيف أول صنف من فوق.</td></tr>';
    }else{
      body.innerHTML=l.map(function(x,i){
        var line=(x.price==null?null:x.price*x.qty);
        return '<tr class="shrow'+(x.done?' on':'')+'" data-row="'+i+'">'+
          '<td class="c-nm"><button class="shnm" data-edit="'+i+'"><span class="shnmt">'+x.name+'</span></button>'+
            '<select class="shsel" data-c="'+i+'">'+CATS.map(function(c){return '<option value="'+c+'"'+(c===x.cat?' selected':'')+'>'+SHORT[c]+'</option>'}).join('')+'</select></td>'+
          '<td class="c-qty"><div class="shq"><button class="shqbtn" data-m="'+i+'">−</button><span>'+ad(x.qty)+'</span><button class="shqbtn" data-p="'+i+'">+</button></div></td>'+
          '<td class="c-pr"><button class="shprice'+(x.price==null?' empty':'')+'" data-pr="'+i+'">'+fmtNum(x.price)+'</button></td>'+
          '<td class="c-tot"><span class="shtotv">'+fmtNum(line)+'</span></td>'+
          '<td class="c-ok"><button class="shchk'+(x.done?' on':'')+'" data-t="'+i+'">'+(x.done?'✓':'')+'</button></td>'+
          '<td class="c-x"><button class="shdel" data-d="'+i+'">✕</button></td></tr>';
      }).join('');
    }
    var all=load(),done=all.filter(function(x){return x.done}).length,left=all.length-done;
    var leftTxt=left===0?'خلصت كل حاجة':'فاضل '+cnt(left,'صنف واحد','صنفين','أصناف','صنفًا');
    sum.innerHTML=all.length
      ? '<b>'+leftTxt+'</b><span class="shsep">·</span>'+
        '<span>'+cnt(all.length,'صنف واحد في القائمة','صنفين في القائمة','أصناف في القائمة','صنفًا في القائمة')+'</span>'+
        (done?('<span class="shsep">·</span><span class="shdone">اتشطب '+cnt(done,'صنف واحد','صنفين','أصناف','صنفًا')+'</span>'):'')
      : '<b>مفيش أصناف لسه</b><span>ابدأ بكتابة اسم الصنف من فوق</span>';
    totals();
    [].forEach.call(body.querySelectorAll('[data-t]'),function(b){
      b.onclick=function(){var l2=load();var i=+b.getAttribute('data-t');l2[i].done=!l2[i].done;save(l2);paint()};
    });
    [].forEach.call(body.querySelectorAll('[data-d]'),function(b){
      b.onclick=function(){
        var l2=load(),i=+b.getAttribute('data-d'),gone=l2[i];
        if(!gone)return;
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
    [].forEach.call(body.querySelectorAll('[data-pr]'),function(b){
      b.onclick=function(){
        var i=+b.getAttribute('data-pr'),l2=load(),cur=l2[i].price;
        var td=b.parentNode;
        td.innerHTML='<input class="shpedit" inputmode="decimal" value="'+(cur==null?'':lat(String(cur)).replace('.','٫').replace(/[0-9]/g,function(d){return AR[+d]}))+'">';
        var ei=td.querySelector('.shpedit');
        ei.focus();ei.select();
        moneyInput(ei,function(v){
          var l3=load();l3[i].price=v;save(l3);paint();
        });
      };
    });
    [].forEach.call(body.querySelectorAll('[data-edit]'),function(b){
      b.onclick=function(){
        var i=+b.getAttribute('data-edit'),l2=load(),td=b.parentNode,old=l2[i].name;
        var btn=b,sel=td.querySelector('.shsel');
        btn.outerHTML='<input class="shedit" value="'+old.replace(/"/g,'&quot;')+'">';
        var ei=td.querySelector('.shedit');
        ei.focus();ei.select();
        function commit(){
          var v=(ei.value||'').trim(),l3=load();
          if(v)l3[i].name=v;
          save(l3);paint();
        }
        ei.onblur=commit;
        ei.onkeydown=function(e){if(e.key==='Enter'){ei.onblur=null;commit()}if(e.key==='Escape'){paint()}};
      };
    });
  }
  moneyInput(price,null);
  add.onclick=function(){
    var name=(inp.value||'').trim();
    if(!name)return;
    var q=Math.max(1,Math.round(qty.__val?qty.__val():(parseFloat(qty.value)||1)));
    var pr=parseNum(price.value);
    var l=load();l.push({name:name,qty:q,price:pr,cat:cat.value||'بقالة',done:false});save(l);
    inp.value='';price.value='';price.dataset.v='';
    if(qty.__num){qty.dataset.v='1';qty.dispatchEvent(new Event('input'))}else qty.value='1';
    paint();inp.focus();
  };
  inp.onkeydown=function(e){if(e.key==='Enter')add.click()};
  price.onkeydown=function(e){if(e.key==='Enter')add.click()};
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
