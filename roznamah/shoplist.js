/* ============================================================
   روزنامة — قائمة التسوق (جدول: صنف، كمية، سعر، إجمالي)
   ============================================================ */
(function(){
"use strict";
var AR='٠١٢٣٤٥٦٧٨٩';
function ad(n){return String(n).replace(/[0-9]/g,function(d){return AR[+d]})}
var KEY='roznamah.shop';
var PKEY='roznamah.shop.people';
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
  eid:{name:'تجهيزات العيد',
    people:[
      {who:'أنا',items:[['هدوم العيد',1,'أخرى'],['جزمة',1,'أخرى'],['برفان',1,'أخرى']]},
      {who:'أختي',items:[['هدوم العيد',1,'أخرى'],['جزمة',1,'أخرى'],['شنطة',1,'أخرى']]}
    ],
    items:[
      ['دقيق',2,'بقالة'],['سكر',3,'بقالة'],['سمنة',1,'بقالة'],['جوز هند',1,'بقالة'],
      ['مكسرات',1,'بقالة'],['شوكولاتة',2,'بقالة'],['مشروبات',4,'بقالة'],
      ['لحمة',3,'لحوم ودواجن'],['فراخ',2,'لحوم ودواجن'],['سجق',1,'لحوم ودواجن'],['بسطرمة',1,'لحوم ودواجن'],
      ['فاكهة',3,'خضار وفاكهة'],['طماطم',1,'خضار وفاكهة'],['بصل',1,'خضار وفاكهة'],
      ['صابون غسيل',1,'منظفات'],['كلور',1,'منظفات'],
      ['كحك وبسكوت',2,'أخرى'],['أكياس هدايا',1,'أخرى']
    ]}
};
function he(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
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
      return {name:String(x.name||''),qty:Math.max(1,+x.qty||1),price:pr,cat:(CATS.indexOf(x.cat)>=0?x.cat:'بقالة'),done:!!x.done,who:String(x.who||'')};
    });
  }catch(e){return []}
}
function save(l){try{localStorage.setItem(KEY,JSON.stringify(l))}catch(e){}}
function loadPeople(){
  try{
    var v=JSON.parse(localStorage.getItem(PKEY)||'[]');
    if(!Array.isArray(v))return [];
    var out=[];
    v.forEach(function(x){var n=String(x==null?'':x).replace(/\s+/g,' ').trim();if(n&&out.indexOf(n)<0)out.push(n)});
    return out;
  }catch(e){return []}
}
function savePeople(p){try{localStorage.setItem(PKEY,JSON.stringify(p))}catch(e){}}
/* أي فرد موجود على صنف ومالوش اسم في القايمة، نضيفه */
function ensurePeople(){
  var p=loadPeople(),l=load(),changed=false;
  l.forEach(function(x){if(x.who&&p.indexOf(x.who)<0){p.push(x.who);changed=true}});
  if(changed)savePeople(p);
  return p;
}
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
  return '<style>'+
    '.shpeople{display:flex;flex-wrap:wrap;gap:6px;margin:2px 0 10px}'+
    '.shpeople .shchip{min-height:36px}'+
    '.shwho td{background:var(--card2);border:1px solid var(--line);border-radius:12px;padding:7px 9px}'+
    '.shwhd{display:flex;align-items:center;gap:8px;flex-wrap:wrap}'+
    '.shwnm{background:none;border:0;padding:0;font:inherit;font-weight:900;font-size:13.5px;color:var(--accent);cursor:pointer}'+
    '.shwnm2{font-weight:900;font-size:12.5px;color:var(--muted)}'+
    '.shwcnt{font-size:11.5px;font-weight:800;color:var(--muted)}'+
    '.shwsum{font-size:12px;font-weight:900;color:var(--gold2);white-space:nowrap}'+
    '.shwadd{min-height:32px;font-size:11.5px}'+
    '.shwdel{background:none;border:0;padding:4px 2px;min-height:0;font-size:11px;font-weight:800;color:var(--muted);text-decoration:underline}'+
    '.shwedit,.shwnew{font:inherit;font-size:13px;padding:6px 9px;border-radius:9px;border:1px solid var(--line);background:var(--field);color:var(--text);min-width:120px}'+
    '.shinl{display:inline-flex;align-items:center;gap:6px}'+
    '.shok{min-height:34px;font-size:12px;font-weight:900}'+
    '</style>'+
    '<div class="card"><div class="ttl">قائمة التسوق</div>'+
    '<div class="shsum" id="shSum"></div>'+
    '<div class="shadd">'+
      '<input id="shNew" placeholder="اسم الصنف">'+
      '<input id="shQty" data-num="1" inputmode="numeric" value="1" class="shqin">'+
      '<input id="shPrice" inputmode="decimal" placeholder="السعر" class="shpin">'+
      '<select id="shCat">'+opts+'</select>'+
      '<button class="btn" id="shAdd">ضيف</button>'+
    '</div>'+
    '<div class="shpeople" id="shPeople"></div>'+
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
    if(b)b.onclick=function(){save(prev);savePeople(prevPeople);undoBar.hidden=true;clearTimeout(undoTimer);paint()};
    clearTimeout(undoTimer);
    undoTimer=setTimeout(function(){undoBar.hidden=true},7000);
  }
  var whoFilter=(function(){try{var v=localStorage.getItem('roznamah.shop.filter');return v?String(v):null}catch(e){return null}})();
  function saveFilter(){try{if(whoFilter)localStorage.setItem('roznamah.shop.filter',whoFilter);else localStorage.removeItem('roznamah.shop.filter')}catch(e){}}
  var prevPeople=[];
  function presetPeople(p){var out=[];(p.people||[]).forEach(function(g){if(g&&g.who&&out.indexOf(g.who)<0)out.push(g.who)});return out}
  function presetItems(p){
    var out=[];
    (p.items||[]).forEach(function(it){out.push({name:it[0],qty:it[1],price:null,cat:it[2],done:false,who:''})});
    (p.people||[]).forEach(function(g){
      (g.items||[]).forEach(function(it){out.push({name:it[0],qty:it[1],price:null,cat:it[2],done:false,who:g.who})});
    });
    return out;
  }
  function applyPreset(k,mode){
    var p=PRESETS[k];if(!p)return;
    var cur=load(),prev=cur.slice();
    prevPeople=loadPeople();
    var addItems=presetItems(p);
    var next,added=0;
    if(mode==='replace'){
      next=addItems;added=addItems.length;
      var merged=loadPeople(),pp=presetPeople(p);
      pp.forEach(function(w){if(merged.indexOf(w)<0)merged.push(w)});
      savePeople(merged);
    }else{
      var have={};cur.forEach(function(x){have[normName(x.name)+'|'+(x.who||'')]=1});
      var fresh=addItems.filter(function(x){return !have[normName(x.name)+'|'+(x.who||'')]});
      next=cur.concat(fresh);added=fresh.length;
      var pp2=presetPeople(p),p2=loadPeople(),ch=false;
      pp2.forEach(function(w){if(p2.indexOf(w)<0){p2.push(w);ch=true}});
      if(ch)savePeople(p2);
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
    pendQ.innerHTML='القايمة فيها '+ad(cur.length)+' صنف. تحب تعمل إيه مع «'+p.name+'»؟'+
      ((p.people&&p.people.length)?'<div class="muted" style="font-size:11.5px;margin-top:4px">«ضيف عليهم» بيسيب أصنافك القديمة زي ما هي تحت «من غير فرد». «استبدل» بيمسحها وبيبدأ بالقايمة الجديدة.</div>':'');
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
  function rowHTML(x){
    var i=x.__i,line=(x.price==null?null:x.price*x.qty);
    return '<tr class="shrow'+(x.done?' on':'')+'" data-row="'+i+'">'+
      '<td class="c-nm"><button class="shnm" data-edit="'+i+'"><span class="shnmt">'+he(x.name)+'</span></button>'+
        '<select class="shsel" data-c="'+i+'">'+CATS.map(function(c){return '<option value="'+c+'"'+(c===x.cat?' selected':'')+'>'+SHORT[c]+'</option>'}).join('')+'</select></td>'+
      '<td class="c-qty"><div class="shq"><button class="shqbtn" data-m="'+i+'">−</button><span>'+ad(x.qty)+'</span><button class="shqbtn" data-p="'+i+'">+</button></div></td>'+
      '<td class="c-pr"><button class="shprice'+(x.price==null?' empty':'')+'" data-pr="'+i+'">'+fmtNum(x.price)+'</button></td>'+
      '<td class="c-tot"><span class="shtotv">'+fmtNum(line)+'</span></td>'+
      '<td class="c-ok"><button class="shchk'+(x.done?' on':'')+'" data-t="'+i+'">'+(x.done?'✓':'')+'</button></td>'+
      '<td class="c-x"><button class="shdel" data-d="'+i+'">✕</button></td></tr>';
  }
  function paint(){
    var people=ensurePeople();
    if(whoFilter!==null&&people.indexOf(whoFilter)<0){whoFilter=null;saveFilter()}
    var raw=load();
    raw.forEach(function(x,i){x.__i=i});
    var l=order(raw);
    var chips=document.getElementById('shPeople');
    if(chips){
      var h='<button class="shchip'+(whoFilter===null?' on':'')+'" data-who="__all">الكل</button>';
      people.forEach(function(w){
        h+='<button class="shchip'+(whoFilter===w?' on':'')+'" data-who="'+he(w)+'">'+he(w)+'</button>';
      });
      h+='<button class="shchip" id="shPersonAdd">+ فرد</button>';
      chips.innerHTML=h;
    }
    var shown=l.filter(function(x){return whoFilter===null||(x.who||'')===whoFilter});
    if(!raw.length){
      body.innerHTML='<tr class="sh-empty"><td colspan="6">القائمة فاضية — ضيف أول صنف من فوق.</td></tr>';
    }else if(!shown.length){
      var hdr='';
      if(whoFilter){
        hdr='<tr class="shwho"><td colspan="6"><div class="shwhd">'+
          '<button class="shwnm" data-wr="'+he(whoFilter)+'">'+he(whoFilter)+'</button>'+
          '<span class="shwcnt">مفيش أصناف</span>'+
          '<button class="shchip shwadd" data-wa="'+he(whoFilter)+'">+ صنف</button>'+
          '<button class="shchip shwdel" data-wd="'+he(whoFilter)+'">شيل الفرد</button>'+
          '</div></td></tr>';
      }
      body.innerHTML=hdr+'<tr class="sh-empty"><td colspan="6">'+(whoFilter?'ضيف أول صنف لـ «'+he(whoFilter)+'» من الزرار اللي فوق.':'مفيش أصناف لسه — ضيف أول صنف من فوق.')+'</td></tr>';
    }else{
      var groups=[];
      people.forEach(function(w){groups.push({who:w,items:[]})});
      var other={who:'',items:[]};
      shown.forEach(function(x){
        var g=null;
        for(var gi=0;gi<groups.length;gi++)if(groups[gi].who===(x.who||'')){g=groups[gi];break}
        if(!g)g=other;
        g.items.push(x);
      });
      var out='';
      groups.concat([other]).forEach(function(g){
        if(g.who===''&&!g.items.length)return;
        var tot=g.items.length,rem=g.items.filter(function(x){return !x.done}).length;
        var remSum=0,anyPriced=false;
        g.items.forEach(function(x){if(!x.done&&x.price!=null){remSum+=x.price*x.qty;anyPriced=true}});
        var remTxt=anyPriced?fmtNum(remSum):'—';
        out+='<tr class="shwho"><td colspan="6"><div class="shwhd">'+
          (g.who?'<button class="shwnm" data-wr="'+he(g.who)+'">'+he(g.who)+'</button>':'<span class="shwnm2">من غير فرد</span>')+
          '<span class="shwcnt">'+(tot?(rem?'فاضل <span dir="ltr" style="unicode-bidi:isolate;font-variant-numeric:tabular-nums">'+ad(rem)+' / '+ad(tot)+'</span>':'خلص كله · <span dir="ltr" style="unicode-bidi:isolate">'+ad(tot)+'</span>'):'مفيش أصناف')+'</span>'+
          '<span class="shwsum" title="إجمالي اللي فاضل على الفرد">'+remTxt+'</span>'+
          (g.who?'<button class="shchip shwadd" data-wa="'+he(g.who)+'">+ صنف</button><button class="shchip shwdel" data-wd="'+he(g.who)+'">شيل الفرد</button>':'')+
          '</div></td></tr>';
        g.items.forEach(function(x){out+=rowHTML(x)});
      });
      body.innerHTML=out;
    }
    var all=load(),done=all.filter(function(x){return x.done}).length,left=all.length-done;
    var leftTxt=left===0?'خلصت كل حاجة':'فاضل '+cnt(left,'صنف واحد','صنفين','أصناف','صنفًا');
    var ppl=loadPeople().length;
    sum.innerHTML=all.length
      ? '<b>'+leftTxt+'</b><span class="shsep">·</span>'+
        '<span>'+cnt(all.length,'صنف واحد في القائمة','صنفين في القائمة','أصناف في القائمة','صنفًا في القائمة')+'</span>'+
        (done?('<span class="shsep">·</span><span class="shdone">اتشطب '+cnt(done,'صنف واحد','صنفين','أصناف','صنفًا')+'</span>'):'')+
        (ppl?('<span class="shsep">·</span><span>'+cnt(ppl,'فرد واحد','فردين','أفراد','فردًا')+'</span>'):'')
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
    /* ---------- الأفراد ---------- */
    var chipsEl=document.getElementById('shPeople');
    if(chipsEl){
      [].forEach.call(chipsEl.querySelectorAll('[data-who]'),function(b){
        b.onclick=function(){var v=b.getAttribute('data-who');whoFilter=(v==='__all')?null:v;saveFilter();paint()};
      });
      var pa=document.getElementById('shPersonAdd');
      if(pa)pa.onclick=function(){
        pa.outerHTML='<span class="shinl"><input class="shwnew" id="shPersonNew" placeholder="اسم الفرد"><button class="shchip shok" id="shPersonOk">ضيف</button></span>';
        var ei=document.getElementById('shPersonNew'),ok=document.getElementById('shPersonOk');
        if(!ei)return;
        ei.focus();
        function commit(){
          var v=(ei.value||'').replace(/\s+/g,' ').trim();
          if(!v){paint();return}
          var ps=loadPeople();
          if(ps.indexOf(v)<0){ps.push(v);savePeople(ps)}
          whoFilter=v;saveFilter();paint();
        }
        if(ok)ok.onclick=commit;
        ei.onkeydown=function(e){if(e.key==='Enter'){commit()}if(e.key==='Escape'){paint()}};
      };
    }
    [].forEach.call(body.querySelectorAll('[data-wr]'),function(b){
      b.onclick=function(){
        var old=b.getAttribute('data-wr');
        b.outerHTML='<input class="shwedit" value="'+he(old)+'">';
        var ei=body.querySelector('.shwedit');
        if(!ei)return;
        ei.focus();ei.select();
        var done=false;
        function commit(){
          if(done)return;done=true;
          var v=(ei.value||'').replace(/\s+/g,' ').trim();
          if(!v||v===old){paint();return}
          var ps=loadPeople(),ix=ps.indexOf(old);
          if(ix>=0){if(ps.indexOf(v)>=0)ps.splice(ix,1);else ps[ix]=v}
          else if(ps.indexOf(v)<0)ps.push(v);
          savePeople(ps);
          var l3=load();l3.forEach(function(x){if((x.who||'')===old)x.who=v});save(l3);
          if(whoFilter===old){whoFilter=v;saveFilter()}
          paint();
        }
        ei.onblur=commit;
        ei.onkeydown=function(e){if(e.key==='Enter'){ei.onblur=null;commit()}if(e.key==='Escape'){paint()}};
      };
    });
    [].forEach.call(body.querySelectorAll('[data-wa]'),function(b){
      b.onclick=function(){
        var who=b.getAttribute('data-wa');
        b.outerHTML='<span class="shinl"><input class="shwnew" id="shItemNew" placeholder="اسم الصنف"><button class="shchip shok" id="shItemOk">ضيف</button></span>';
        var ei=document.getElementById('shItemNew'),ok=document.getElementById('shItemOk');
        if(!ei)return;
        ei.focus();
        function commit(){
          var v=(ei.value||'').trim();
          if(!v){paint();return}
          var l3=load();
          if(l3.some(function(x){return normName(x.name)===normName(v)&&(x.who||'')===who})){paint();return}
          l3.push({name:v,qty:1,price:null,cat:'أخرى',done:false,who:who});
          save(l3);paint();
        }
        if(ok)ok.onclick=commit;
        ei.onkeydown=function(e){if(e.key==='Enter'){commit()}if(e.key==='Escape'){paint()}};
      };
    });
    [].forEach.call(body.querySelectorAll('[data-wd]'),function(b){
      b.onclick=function(){
        var who=b.getAttribute('data-wd');
        var prevP=loadPeople(),prevL=load();
        savePeople(prevP.filter(function(w){return w!==who}));
        var l3=load();l3.forEach(function(x){if((x.who||'')===who)x.who=''});save(l3);
        if(whoFilter===who){whoFilter=null;saveFilter()}
        paint();
        if(undoBar){
          undoBar.hidden=false;
          undoBar.innerHTML='<span>اتشال «'+he(who)+'» — أصنافه بقت تحت «من غير فرد»</span><button id="shWhoUndo">تراجع</button>';
          var ub=document.getElementById('shWhoUndo');
          if(ub)ub.onclick=function(){savePeople(prevP);save(prevL);undoBar.hidden=true;clearTimeout(undoTimer);paint()};
          clearTimeout(undoTimer);
          undoTimer=setTimeout(function(){undoBar.hidden=true},6000);
        }
      };
    });
  }
  moneyInput(price,null);
  add.onclick=function(){
    var name=(inp.value||'').trim();
    if(!name)return;
    var q=Math.max(1,Math.round(qty.__val?qty.__val():(parseFloat(qty.value)||1)));
    var pr=parseNum(price.value);
    var l=load();l.push({name:name,qty:q,price:pr,cat:cat.value||'بقالة',done:false,who:whoFilter||''});save(l);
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
