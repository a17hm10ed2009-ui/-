/* ============================================================
   ألعاب روزنامة — كل لعبة عنصر واحد في window.ROZ_GAMES
   الحقول: id, name, icon (SVG paths), start(root) أو soon:true
   ============================================================ */
(function(){
"use strict";
var AR='٠١٢٣٤٥٦٧٨٩';
function ad(n){return String(n).replace(/[0-9]/g,function(d){return AR[+d]})}
var CSS=[
'.gw{font-family:inherit;color:var(--text)}',
'.gbar{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;font-weight:800;color:var(--muted);margin-bottom:9px}',
'.gbar b{color:var(--gold2)}',
'.gbtn{border:1px solid var(--line);background:var(--field);color:var(--text);border-radius:10px;font-family:inherit;font-size:12px;font-weight:800;padding:7px 11px;cursor:pointer}',
'.gmsg{font-size:12.5px;font-weight:800;text-align:center;margin-top:9px;min-height:18px;color:var(--gold2)}',
'.fcell{aspect-ratio:1;border-radius:10px;background:var(--tint);border:1px solid var(--line);position:relative;cursor:pointer}',
'.fcell .dot{position:absolute;inset:27%;border-radius:50%}',
'.flowgrid{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;direction:ltr}',
'.wrow{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;direction:ltr;margin-bottom:6px}',
'.wc{aspect-ratio:1;border:1px solid var(--line);border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:19px;font-weight:900;background:var(--field);color:var(--text)}',
'.wc.g{background:#2f9e6f;border-color:#279061;color:#fff}',
'.wc.y{background:#e3bb52;border-color:#cfa336;color:var(--onGold)}',
'.wc.x{background:var(--line2);color:var(--muted);border-color:var(--line)}',
'.kb{display:grid;grid-template-columns:repeat(8,1fr);gap:4px;direction:rtl;margin-top:4px}',
'.kb button{border:1px solid var(--line);background:var(--field);color:var(--text);border-radius:8px;font-family:inherit;font-size:13px;font-weight:800;padding:9px 0;cursor:pointer}',
'.kb button:active{background:var(--tint)}',
'.kb button.g{background:#2f9e6f;color:#fff;border-color:#279061}',
'.kb button.y{background:#e3bb52;color:var(--onGold);border-color:#cfa336}',
'.kb button.x{background:var(--line2);color:var(--muted)}',
'.cwcell{position:relative;aspect-ratio:1;border:1px solid var(--line);border-radius:7px;background:var(--field);display:flex;align-items:center;justify-content:center}',
'.cwcell.empty{border:0;background:transparent}',
'.cwcell input{width:100%;height:100%;border:0;background:transparent;text-align:center;font-family:inherit;font-size:17px;font-weight:900;color:var(--text);padding:0;outline:none}',
'.cwcell .cwn{position:absolute;top:1px;inset-inline-start:3px;font-size:8px;font-weight:900;color:var(--muted);line-height:1}',
'.cwcell.on{background:var(--tint);border-color:var(--lineStrong)}',
'.cwcell.good{background:rgba(47,158,111,.16);border-color:#2f9e6f}',
'.cwcell.bad{background:rgba(179,64,47,.14);border-color:var(--danger)}',
'.cwclue{border:1px solid var(--line);background:var(--field);color:var(--text);border-radius:10px;font-family:inherit;font-size:11.5px;font-weight:800;padding:7px 9px;text-align:start;cursor:pointer;margin-bottom:5px;width:100%;line-height:1.5}',
'.cwclue.on{border-color:var(--gold);background:var(--tintGold);color:var(--gold2)}',
'.cwnum{display:inline-block;min-width:15px;font-weight:900;color:var(--gold2);margin-inline-end:5px}',
'.c4grid{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;direction:ltr;max-width:330px;margin:6px auto}',
'.c4c{aspect-ratio:1;border-radius:50%;border:1px solid var(--line);background:var(--field);cursor:pointer}',
'.c4c.r{background:#c8503f;border-color:#a83f30}',
'.c4c.y{background:#e3bb52;border-color:#cfa336}',
'.c4c.last{box-shadow:inset 0 0 0 2px rgba(255,255,255,.75)}',
'.c4c.won{box-shadow:inset 0 0 0 3px #fff}',
'.rt{display:flex;gap:5px;justify-content:center;flex-wrap:nowrap;margin:8px 0}',
'.rtube{width:42px;height:176px;border:2px solid var(--lineStrong);border-radius:8px 8px 14px 14px;background:var(--field);display:flex;flex-direction:column-reverse;align-items:center;padding:4px;gap:2px;cursor:pointer}',
'.rtube.sel{border-color:var(--gold);box-shadow:0 0 0 2px var(--tintGold)}',
'.rring{width:31px;height:33px;border-radius:50%;box-sizing:border-box;border:8px solid #ccc;flex:0 0 auto}',
'.pk{display:flex;gap:2px;direction:ltr;margin:10px 0 2px;touch-action:manipulation}',
'.pkw{position:relative;flex:1;height:190px;border:1px solid var(--lineStrong);border-radius:0 0 9px 9px;background:var(--card);display:flex;align-items:flex-end;justify-content:center;padding-bottom:7px;font-size:10px;font-weight:900;color:var(--muted);cursor:pointer}',
'.pkw.down{background:var(--tintGold)}',
'.pkb{position:absolute;top:0;right:0;width:64%;height:60%;background:var(--text);border-radius:0 0 6px 6px;transform:translateX(50%);z-index:2;cursor:pointer}',
'.pkb.down{background:var(--gold)}',
'.pkseq{display:flex;gap:5px;justify-content:center;margin:9px 0 2px;min-height:18px;flex-wrap:wrap;direction:ltr}',
'.pkdot{width:15px;height:15px;border-radius:50%;border:1px solid var(--line);background:var(--field)}',
'.pkdot.on{background:var(--gold);border-color:var(--gold2)}',
'.pkdot.done{background:#2f9e6f;border-color:#279061}',
'.pp{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;width:min(100%,300px);margin:8px auto;direction:ltr;background:var(--line);padding:3px;border-radius:13px}',
'.ppt{aspect-ratio:1;border-radius:7px;background-size:300% 300%;background-repeat:no-repeat;cursor:pointer;border:0;padding:0}',
'.ppt.e{background:var(--field);cursor:default}',
'.ppt.won{outline:2px solid #2f9e6f;outline-offset:-2px}',
'.ppth{width:30px;height:30px;border-radius:7px;border:1px solid var(--line);background-size:cover;flex:0 0 auto}',
'.blb{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;direction:ltr;width:min(100%,300px);margin:8px auto}',
'.blc{aspect-ratio:1;border-radius:8px;border:1px solid var(--line);background:var(--field);cursor:pointer}',
'.blp{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:11px;direction:ltr}',
'.blpc{display:grid;gap:2px;padding:5px;border-radius:9px;border:1px solid var(--line);background:var(--field);cursor:pointer}',
'.blpc.on{border-color:var(--gold);box-shadow:0 0 0 2px var(--tintGold)}',
'.blu{width:13px;height:13px;border-radius:3px}',
'.orw{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;direction:ltr;width:min(100%,300px);margin:8px auto}',
'.orc{aspect-ratio:1;border-radius:9px;border:1px solid var(--line);background:var(--field);cursor:pointer;position:relative;display:flex;align-items:center;justify-content:center}',
'.orc.v{background:var(--tintGold);border-color:var(--gold)}',
'.orc.cur{background:#e3bb52;border-color:#cfa336;box-shadow:inset 0 0 0 2px #fffdf7}',
'.orc.st::after{content:"";width:9px;height:9px;border-radius:50%;background:var(--text)}',
'.orc.en::after{content:"";width:12px;height:12px;border-radius:50%;border:3px solid var(--text)}',
'.dfw{display:flex;flex-direction:column;gap:8px;margin:6px 0}',
'.dfp{position:relative;border:1px solid var(--line);border-radius:11px;overflow:hidden;background:var(--field);line-height:0}',
'.dfp svg{display:block;width:100%;height:auto;cursor:crosshair}',
'.dfp.bad{outline:2px solid var(--danger);outline-offset:-2px}',
'.dfw.dfzoom{gap:6px}',
'.dfw.dfzoom .dfp{overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch}',
'.dfw.dfzoom .dfp svg{width:190%;max-width:none;cursor:crosshair}',
'.jk{background:var(--field);border:1px solid var(--line);border-radius:14px;padding:16px 14px;min-height:150px;display:flex;flex-direction:column;justify-content:center;gap:11px;text-align:center;margin-top:4px}',
'.jkq{font-size:15px;font-weight:800;line-height:1.8;color:var(--text)}',
'.jka{font-size:15px;font-weight:900;line-height:1.8;color:var(--gold2)}',
'.jkrow{display:flex;gap:8px;margin-top:10px}',
'.jkrow .gbtn{flex:1;padding:10px 8px;font-size:12.5px}',
'.fbg{position:relative;height:150px;border:3px solid var(--lineStrong);border-radius:8px 8px 3px 3px;overflow:hidden;margin:8px 0 6px;display:flex;direction:ltr;background:var(--field)}',
'.fbg::before{content:"";position:absolute;inset:0;background-image:linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px);background-size:22px 22px;opacity:.55}',
'.fbz{position:relative;flex:1;border-inline-end:1px dashed var(--line);cursor:crosshair;z-index:2}',
'.fbz:last-child{border-inline-end:0}',
'.fbz:active{background:rgba(227,187,82,.18)}',
'.fbk{position:absolute;bottom:2px;width:34px;height:52px;transition:left .28s ease,transform .28s ease;z-index:3;pointer-events:none}',
'.fbk .h{position:absolute;left:50%;top:0;width:14px;height:14px;margin-left:-7px;border-radius:50%;background:#3b342a}',
'.fbk .b{position:absolute;left:50%;top:14px;width:22px;height:24px;margin-left:-11px;border-radius:7px;background:#c8503f}',
'.fbk .l{position:absolute;bottom:0;left:6px;width:7px;height:16px;border-radius:3px;background:#3b342a}',
'.fbk .l2{position:absolute;bottom:0;right:6px;width:7px;height:16px;border-radius:3px;background:#3b342a}',
'.fbball{position:absolute;width:15px;height:15px;border-radius:50%;background:#fffdf7;border:2px solid #3b342a;bottom:4px;z-index:4;transition:all .3s ease}',
'.fbsh{display:flex;gap:5px;justify-content:center;margin-top:2px;direction:ltr}',
'.fbsh i{width:20px;height:5px;border-radius:3px;background:var(--line);display:block}',
'.fbsh i.g{background:#2f9e6f}',
'.fbsh i.s{background:var(--danger)}',
'.ahrink{display:block;width:100%;max-width:320px;margin:6px auto;border-radius:14px;touch-action:none;cursor:none;border:1px solid var(--line)}',
'.hcw{position:relative;margin:8px auto;direction:ltr}',
'.hc{position:absolute;width:52px;height:46px;clip-path:polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%);cursor:pointer;transition:opacity .18s,transform .12s}',
'.hc.on{transform:scale(1.06);filter:brightness(1.18)}',
'.hc.gone{opacity:0;pointer-events:none}',
'.zl{background:var(--field);border:1px solid var(--line);border-radius:14px;padding:15px 14px;margin-top:6px}',
'.zlp{font-size:14.5px;font-weight:800;line-height:1.95;color:var(--text);min-height:96px}',
'.zlc{display:flex;flex-direction:column;gap:8px;margin-top:12px}',
'.zlc .gbtn{width:100%;padding:11px 10px;font-size:13px;text-align:start}',
'.zlt{font-size:12px;font-weight:800;color:var(--muted);margin-top:8px;text-align:center}',
'.orboard{position:relative;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:8px;margin:4px 0 2px}',
'.orgrid{position:relative;display:grid;gap:5px;direction:ltr;touch-action:none;user-select:none;-webkit-user-select:none}',
'.orc.tree{background:rgba(47,158,111,.10);border-color:rgba(47,158,111,.30)}',
'.orc.house{background:var(--tintGold);border-color:var(--gold)}',
'.orc svg{width:80%;height:80%}',
'.orbar{height:7px;border-radius:99px;background:var(--line2);overflow:hidden;margin:0 0 8px}',
'.orbar i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--accent),var(--gold));border-radius:99px;transition:width .12s}',
'.orlv{display:grid;grid-template-columns:repeat(5,1fr);gap:7px;margin:8px 0}',
'.orlv button{border:1px solid var(--line);background:var(--field);color:var(--text);border-radius:10px;font-family:inherit;font-weight:900;font-size:13px;padding:10px 0;cursor:pointer}',
'.orlv button.on{background:var(--gold);border-color:var(--gold2);color:var(--onGold)}',
'.orlv button.lock{opacity:.45}',
'.orlv button.done{background:var(--tint);border-color:var(--lineStrong);color:var(--textStrong)}',
'.orlvs{margin:6px 0 4px}',
'.orlvh{font-size:12px;font-weight:900;color:var(--muted);margin:12px 2px 0;text-align:center}',
'.orlgn{font-size:12.5px;font-weight:900;color:var(--accent);text-align:center;margin:4px 0 2px}'
].join('\n');
var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);

/* ---------- ١) توصيل الألوان ---------- */
var flow={
 id:'flow',name:'توصيل الالوان',
 icon:'<circle cx="6" cy="6" r="2.6"/><circle cx="18" cy="18" r="2.6"/><path d="M8.6 6H14a2 2 0 0 1 2 2v7.4"/>',
 start:function(root){
  var N=5, COL=['#e6c169','#4ed3a8','#8fb6ff','#ff9a9a'];
  var ends=[[[0,0],[4,4]],[[0,4],[4,0]],[[0,2],[4,2]],[[2,0],[2,4]]];
  var paths={},active=null;
  root.innerHTML='<div class="gw"><div class="gbar"><span>وصّل كل نقطتين بلونها</span><button class="gbtn" id="flowReset">من الأول</button></div>'+
    '<div class="flowgrid" id="flowGrid"></div><div class="gmsg" id="flowMsg"></div></div>';
  var grid=root.querySelector('#flowGrid'),msg=root.querySelector('#flowMsg');
  function ep(r,c){for(var i=0;i<ends.length;i++)for(var j=0;j<2;j++)if(ends[i][j][0]===r&&ends[i][j][1]===c)return i;return -1}
  function owner(r,c){for(var k in paths){var p=paths[k];for(var i=0;i<p.length;i++)if(p[i][0]===r&&p[i][1]===c)return +k}return -1}
  function idx(p,r,c){for(var i=0;i<p.length;i++)if(p[i][0]===r&&p[i][1]===c)return i;return -1}
  function connected(i){var p=paths[i];if(!p)return false;var a=idx(p,ends[i][0][0],ends[i][0][1])>=0,b=idx(p,ends[i][1][0],ends[i][1][1])>=0;return a&&b}
  function paint(){
    grid.innerHTML='';
    for(var r=0;r<N;r++)for(var c=0;c<N;c++){
      var d=document.createElement('div');d.className='fcell';d.setAttribute('data-r',r);d.setAttribute('data-c',c);
      var o=owner(r,c),e=ep(r,c);
      if(o>=0){d.style.background=COL[o]+'55';d.style.borderColor=COL[o]}
      if(e>=0){var s=document.createElement('span');s.className='dot';s.style.background=COL[e];d.appendChild(s)}
      grid.appendChild(d);
    }
    var done=0;for(var i=0;i<ends.length;i++)if(connected(i))done++;
    msg.textContent=done===ends.length?'كملت! كل الألوان متوصلة 🎉':'متوصل '+ad(done)+' من '+ad(ends.length);
  }
  function tap(r,c){
    var e=ep(r,c);
    if(active===null){ if(e>=0){active=e;paths[e]=[[r,c]];paint()} return }
    var p=paths[active],last=p[p.length-1];
    if(p.length>1&&last[0]===r&&last[1]===c){p.pop();paint();return}
    if(Math.abs(last[0]-r)+Math.abs(last[1]-c)!==1)return;
    if(e>=0){ if(e===active&&p.length>1){p.push([r,c]);active=null;paint()} return }
    var o=owner(r,c); if(o>=0&&o!==active)return;
    var k=idx(p,r,c); if(k>=0){p.length=k+1;paint();return}
    p.push([r,c]);paint();
  }
  grid.onclick=function(ev){var t=ev.target.closest('.fcell');if(!t)return;tap(+t.getAttribute('data-r'),+t.getAttribute('data-c'))};
  root.querySelector('#flowReset').onclick=function(){paths={};active=null;paint()};
  paint();
 }
};

/* ---------- ٢) خمسات ---------- */
var WORDS5=['شمسية','مفتاح','صديقة','حاسوب','طاولة','مدينة','مكتبة','ملعقة','زجاجة','فنجان','كرتون','مرتبة','سجادة','خزانة','مروحة','عصفور','زرافة','تفاحة','بطيخة','ليمون','جزيرة','صحراء','حقيبة','قاطرة','سفينة','طائرة','حافلة','دراجة','عمارة','حديقة','مزرعة','جامعة','مطبعة','نافذة','ستارة','وسادة','ثلاجة','مكنسة','صينية','زيتون'];
var LETTERS='ابتثجحخدذرزسشصضطظعغفقكلمنهوي'.split('').concat(['ة']);
var wordle={
 id:'wordle',name:'خمسات',
 icon:'<rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/>',
 start:function(root){
  var target=WORDS5[Math.floor(Math.random()*WORDS5.length)],tries=[],cur='',state={};
  root.innerHTML='<div class="gw"><div class="gbar"><span>خمّن الكلمة في ٦ محاولات</span><button class="gbtn" id="wlReset">كلمة تانية</button></div>'+
    '<div id="wlRows"></div><div class="kb" id="wlKb"></div><div class="gmsg" id="wlMsg"></div></div>';
  var rowsEl=root.querySelector('#wlRows'),kb=root.querySelector('#wlKb'),msg=root.querySelector('#wlMsg');
  function score(g){
    var res=[],tg=target.split(''),gg=g.split(''),used=[];
    for(var i=0;i<5;i++){if(gg[i]===tg[i]){res[i]='g';used[i]=1}else res[i]=''}
    for(var i=0;i<5;i++){if(res[i])continue;for(var j=0;j<5;j++){if(!used[j]&&tg[j]===gg[i]){res[i]='y';used[j]=1;break}}}
    for(var i=0;i<5;i++)if(!res[i])res[i]='x';
    return res;
  }
  function paint(){
    var h='';
    for(var r=0;r<6;r++){
      var g=tries[r],sc=g?score(g):null;
      h+='<div class="wrow">';
      for(var c=0;c<5;c++){
        var ch=g?g[c]:(r===tries.length?cur[c]||'':'');
        h+='<div class="wc'+(sc?' '+sc[c]:'')+'">'+(ch||'')+'</div>';
      }
      h+='</div>';
    }
    rowsEl.innerHTML=h;
    var kh='';
    LETTERS.forEach(function(L){kh+='<button data-l="'+L+'"'+(state[L]?' class="'+state[L]+'"':'')+'>'+L+'</button>'});
    kh+='<button data-l="⌫">⌫</button>';
    kb.innerHTML=kh;
  }
  function submit(){
    if(cur.length<5){msg.textContent='الكلمة ناقصة';return}
    tries.push(cur);
    var sc=score(cur);
    sc.forEach(function(s,i){var L=cur[i];if(state[L]!=='g')state[L]=(s==='g'?'g':(s==='y'&&state[L]!=='g'?'y':(state[L]==='y'?'y':'x')))});
    var won=cur===target;
    cur='';paint();
    if(won){msg.textContent='صح! الكلمة هي '+target+' 🎉'}
    else if(tries.length>=6){msg.textContent='خلصت المحاولات. الكلمة كانت: '+target}
    else msg.textContent='باقي '+ad(6-tries.length)+' محاولات';
  }
  kb.onclick=function(ev){
    var b=ev.target.closest('button');if(!b)return;
    var L=b.getAttribute('data-l');
    if(L==='⌫'){cur=cur.slice(0,-1);paint();return}
    if(cur.length<5&&tries.length<6){cur+=L;paint();if(cur.length===5)setTimeout(submit,140)}
  };
  root.querySelector('#wlReset').onclick=function(){target=WORDS5[Math.floor(Math.random()*WORDS5.length)];tries=[];cur='';state={};msg.textContent='';paint()};
  paint();
 }
};


/* ---------- ٣) كلمة السر ---------- */
var SECRET=[
 {w:'مفتاح',h:'بندور عليه ونفتح بيه الباب'},
 {w:'مكتبة',h:'مكان مليان كتب'},
 {w:'حديقة',h:'فيها زرع وشجر'},
 {w:'سفينة',h:'بتمشي في البحر'},
 {w:'طائرة',h:'بتطير في السما'},
 {w:'ثلاجة',h:'بتحفظ الأكل بارد'},
 {w:'صحراء',h:'رمال واسعة'},
 {w:'جزيرة',h:'أرض حواليها مية'},
 {w:'حافلة',h:'بتركبها في الشارع'},
 {w:'مروحة',h:'بتلف وتبرّد'},
 {w:'فنجان',h:'بنشرب فيه القهوة'},
 {w:'عصفور',h:'طير صغير'},
 {w:'زرافة',h:'أطول حيوان في الغابة'},
 {w:'مزرعة',h:'فيها زرع وحيوانات'},
 {w:'وسادة',h:'بتنام عليها'},
 {w:'نافذة',h:'بنفتحها للهوا'},
 {w:'ملعقة',h:'بنأكل بيها'},
 {w:'زجاجة',h:'فيها مية'},
 {w:'حقيبة',h:'بنشيل فيها الكتب'},
 {w:'مدينة',h:'شوارع وعمارات وناس كتير'}
];
var secret={
 id:'secret',name:'كلمة السر',
 icon:'<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10"/>',
 start:function(root){
  var item,g,lives,guessed;
  root.innerHTML='<div class="gw"><div class="gbar"><span id="secLives"></span><button class="gbtn" id="secReset">كلمة تانية</button></div>'+
    '<div class="muted" id="secHint" style="text-align:center;margin-bottom:10px;font-size:12.5px"></div>'+
    '<div class="wrow" id="secRow" style="grid-template-columns:repeat(6,1fr)"></div><div class="kb" id="secKb"></div><div class="gmsg" id="secMsg"></div></div>';
  var row=root.querySelector('#secRow'),kb=root.querySelector('#secKb'),msg=root.querySelector('#secMsg'),
      livesEl=root.querySelector('#secLives'),hintEl=root.querySelector('#secHint');
  function reset(){
    item=SECRET[Math.floor(Math.random()*SECRET.length)];g=item.w.split('');lives=6;guessed={};msg.textContent='';
    row.style.gridTemplateColumns='repeat('+g.length+',1fr)';paint();
  }
  function won(){return g.every(function(ch){return guessed[ch]})}
  function paint(){
    hintEl.textContent='اللغز: '+item.h;
    livesEl.innerHTML='<b>'+ad(lives)+'</b> محاولات غلط باقية';
    var h='';
    g.forEach(function(ch){var on=guessed[ch];h+='<div class="wc'+(on?' g':'')+'" style="font-size:17px">'+(on?ch:'')+'</div>'});
    row.innerHTML=h;
    var kh='';
    LETTERS.forEach(function(L){
      var st=guessed[L]?(item.w.indexOf(L)>=0?'g':'x'):'';
      kh+='<button data-l="'+L+'"'+(st?' class="'+st+'"':'')+'>'+L+'</button>';
    });
    kb.innerHTML=kh;
  }
  kb.onclick=function(ev){
    var b=ev.target.closest('button');if(!b)return;
    var L=b.getAttribute('data-l');
    if(guessed[L]||lives<=0||won())return;
    guessed[L]=1;
    if(item.w.indexOf(L)<0)lives--;
    paint();
    if(won())msg.textContent='برافو! الكلمة هي '+item.w+' 🎉';
    else if(lives<=0)msg.textContent='خلصت المحاولات. الكلمة كانت: '+item.w;
  };
  root.querySelector('#secReset').onclick=reset;
  reset();
 }
};


/* ---------- ٤) سودوكو ---------- */
function sdShuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function sdSolve(g,count,limit){
  var best=-1,bestC=-1;
  for(var i=0;i<81;i++){if(g[i]!==0)continue;var c=0;
    for(var v=1;v<=9;v++)if(sdOk(g,i,v))c++;
    if(c===0)return count;if(bestC<0||c<bestC){bestC=c;best=i;if(c===1)break}}
  if(best<0)return count+1;
  for(var v=1;v<=9;v++){
    if(!sdOk(g,best,v))continue;
    g[best]=v;count=sdSolve(g,count,limit);g[best]=0;
    if(count>=limit)return count;
  }
  return count;
}
function sdOk(g,idx,v){
  var r=Math.floor(idx/9),c=idx%9,br=Math.floor(r/3)*3,bc=Math.floor(c/3)*3;
  for(var i=0;i<9;i++){
    if(g[r*9+i]===v||g[i*9+c]===v)return false;
    if(g[(br+Math.floor(i/3))*9+bc+(i%3)]===v)return false;
  }
  return true;
}
function sdMake(){
  var g=new Array(81).fill(0);
  var order=[];
  for(var i=0;i<81;i++)order.push(i);
  // fill by backtracking with random digit order
  function fill(pos){
    if(pos>=81)return true;
    var idx=order[pos],vals=sdShuffle([1,2,3,4,5,6,7,8,9]);
    for(var k=0;k<9;k++){if(sdOk(g,idx,vals[k])){g[idx]=vals[k];if(fill(pos+1))return true;g[idx]=0}}
    return false;
  }
  fill(0);
  return g;
}
function sdPuzzle(){
  var sol=sdMake(),puz=sol.slice();
  var idxs=sdShuffle([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80]);
  var removed=0;
  for(var i=0;i<idxs.length&&removed<45;i++){
    var k=idxs[i],back=puz[k];
    if(back===0)continue;
    puz[k]=0;
    var test=puz.slice();
    if(sdSolve(test,0,2)>1){puz[k]=back}else removed++;
  }
  return {sol:sol,puz:puz,removed:removed};
}
var sudoku={
 id:'sudoku',name:'سودوكو',
 icon:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9.3 4v16M14.7 4v16M4 9.3h16M4 14.7h16"/>',
 start:function(root){
  var P=sdPuzzle(),cur=P.puz.slice(),sel=-1;
  root.innerHTML='<div class="gw"><div class="gbar"><span>املأ كل صف وعمود ومربع ٣×٣ من ١ لـ ٩</span><button class="gbtn" id="sdNew">لعبة جديدة</button></div>'+
    '<div id="sdGrid" style="display:grid;grid-template-columns:repeat(9,1fr);direction:ltr;gap:0;border:2px solid var(--lineStrong);border-radius:8px;overflow:hidden;max-width:330px;margin:0 auto"></div>'+
    '<div id="sdPad" style="display:grid;grid-template-columns:repeat(9,1fr);gap:4px;direction:rtl;margin-top:10px"></div>'+
    '<div class="gmsg" id="sdMsg"></div></div>';
  var grid=root.querySelector('#sdGrid'),pad=root.querySelector('#sdPad'),msg=root.querySelector('#sdMsg');
  function paint(){
    var h='';
    for(var i=0;i<81;i++){
      var r=Math.floor(i/9),c=i%9;
      var v=cur[i]?ad(cur[i]):'';
      var given=P.puz[i]!==0;
      var bad=v&&!given&&!sdOk(cur.map(function(x,j){return j===i?0:x}),i,cur[i]);
      var bg=given?'var(--tint)':(i===sel?'var(--tintGold)':'var(--card)');
      var bd='1px solid var(--line)';
      var st='background:'+bg+';border-top:'+bd+';border-left:'+bd+';';
      if(c===2||c===5)st+='border-right:2px solid var(--lineStrong);';
      if(r===2||r===5)st+='border-bottom:2px solid var(--lineStrong);';
      st+='color:'+(bad?'var(--danger)':(given?'var(--textStrong)':'var(--accent)'))+';font-weight:'+(given?'900':'800')+';font-size:15px;aspect-ratio:1;display:flex;align-items:center;justify-content:center;cursor:pointer';
      h+='<div class="sdc" data-i="'+i+'" style="'+st+'">'+v+'</div>';
    }
    grid.innerHTML=h;
    var ph='';
    for(var n=1;n<=9;n++)ph+='<button class="gbtn" data-n="'+n+'" style="padding:10px 0;font-size:15px">'+ad(n)+'</button>';
    ph+='<button class="gbtn" data-n="0" style="grid-column:span 3;padding:8px 0">مسح</button>';
    pad.innerHTML=ph;
  }
  function checkWin(){
    for(var i=0;i<81;i++)if(cur[i]!==P.sol[i])return false;
    return true;
  }
  grid.onclick=function(ev){
    var t=ev.target.closest('.sdc');if(!t)return;
    var i=+t.getAttribute('data-i');
    if(P.puz[i]!==0){sel=i;paint();return}
    sel=i;paint();
  };
  pad.onclick=function(ev){
    var b=ev.target.closest('button');if(!b)return;
    if(sel<0||P.puz[sel]!==0)return;
    var n=+b.getAttribute('data-n');
    cur[sel]=n;paint();
    if(checkWin())msg.textContent='حليتها! 🎉';
  };
  root.querySelector('#sdNew').onclick=function(){P=sdPuzzle();cur=P.puz.slice();sel=-1;msg.textContent='';paint()};
  paint();
 }
};


/* ---------- ٥) إكس - أو ---------- */
var xo={
 id:'xo',name:'إكس - أو',
 icon:'<path d="M6 6l6 6M12 6l-6 6M15 15h6M18 12v6"/>',
 start:function(root){
  var b,wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],score={w:0,l:0,d:0};
  root.innerHTML='<div class="gw"><div class="gbar"><span id="xoScore"></span><button class="gbtn" id="xoNew">من الأول</button></div>'+
    '<div id="xoGrid" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;direction:ltr;max-width:250px;margin:6px auto"></div>'+
    '<div class="gmsg" id="xoMsg"></div></div>';
  var grid=root.querySelector('#xoGrid'),msg=root.querySelector('#xoMsg'),sc=root.querySelector('#xoScore');
  function winner(g){for(var i=0;i<wins.length;i++){var w=wins[i];if(g[w[0]]&&g[w[0]]===g[w[1]]&&g[w[1]]===g[w[2]])return g[w[0]]}return g.indexOf('')<0?'d':null}
  function best(g,me){
    var r=winner(g);
    if(r==='X')return -10;if(r==='O')return 10;if(r==='d')return 0;
    var bestV=me==='O'?-99:99;
    for(var i=0;i<9;i++){
      if(g[i])continue;
      g[i]=me;var v=best(g,me==='O'?'X':'O');g[i]='';
      if(me==='O'){if(v>bestV)bestV=v}else{if(v<bestV)bestV=v}
    }
    return bestV;
  }
  function ai(){
    var bestV=-99,pick=-1;
    for(var i=0;i<9;i++){
      if(b[i])continue;
      b[i]='O';var v=best(b,'X');b[i]='';
      if(v>bestV){bestV=v;pick=i}
    }
    if(pick>=0)b[pick]='O';
  }
  function paint(){
    var h='';
    for(var i=0;i<9;i++){
      var v=b[i];
      h+='<div class="xoc" data-i="'+i+'" style="aspect-ratio:1;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:900;border-radius:12px;border:1px solid var(--line);background:'+(v?'var(--tint)':'var(--field)')+';color:'+(v==='X'?'var(--accent)':'var(--gold2)')+';cursor:pointer">'+v+'</div>';
    }
    grid.innerHTML=h;
    sc.innerHTML='كسبت <b>'+ad(score.w)+'</b> · خسرت <b>'+ad(score.l)+'</b> · تعادل <b>'+ad(score.d)+'</b>';
  }
  function end(){
    var r=winner(b);
    if(!r)return false;
    if(r==='X'){score.w++;msg.textContent='كسبت! 🎉'}
    else if(r==='O'){score.l++;msg.textContent='الكمبيوتر كسب. جرّب تاني.'}
    else{score.d++;msg.textContent='تعادل.'}
    paint();return true;
  }
  grid.onclick=function(ev){
    var t=ev.target.closest('.xoc');if(!t)return;
    var i=+t.getAttribute('data-i');
    if(b[i]||winner(b))return;
    b[i]='X';paint();
    if(end())return;
    ai();paint();end();
  };
  root.querySelector('#xoNew').onclick=function(){b=['','','','','','','','',''];msg.textContent='';paint()};
  b=['','','','','','','','',''];
  paint();
 }
};


/* ---------- ٦) ٤ كلمات ---------- */
var WORDS4=['كتاب','شارع','ورقة','بيضة','سمكة','تفاح','قهوة','كرسي','سرير','حديد','نحاس','زهرة','ورود','شجرة','نبات','حصان','قطار','طيور','غزال','نحلة','نملة','مدرس','طبيب','فلاح','خباز','نجار','صياد','تاجر','جزار','عامل','طالب','لاعب','ملعب','دكان','مكتب','لوحة','صورة','نهار','عشاء','ساعة'];
var fourwords={
 id:'fourwords',name:'4 كلمات',
 icon:'<path d="M4 7h16M4 12h11M4 17h7"/>',
 start:function(root){
  var target,tries,cur,state;
  function reset(){target=WORDS4[Math.floor(Math.random()*WORDS4.length)];tries=[];cur='';state={};}
  root.innerHTML='<div class="gw"><div class="gbar"><span>كلمة من ٤ حروف — ٥ محاولات</span><button class="gbtn" id="fwNew">كلمة تانية</button></div>'+
    '<div id="fwRows"></div><div class="kb" id="fwKb"></div><div class="gmsg" id="fwMsg"></div></div>';
  var rowsEl=root.querySelector('#fwRows'),kb=root.querySelector('#fwKb'),msg=root.querySelector('#fwMsg');
  function score(g){
    var res=[],tg=target.split(''),gg=g.split(''),used=[];
    for(var i=0;i<4;i++){if(gg[i]===tg[i]){res[i]='g';used[i]=1}else res[i]=''}
    for(var i=0;i<4;i++){if(res[i])continue;for(var j=0;j<4;j++){if(!used[j]&&tg[j]===gg[i]){res[i]='y';used[j]=1;break}}}
    for(var i=0;i<4;i++)if(!res[i])res[i]='x';
    return res;
  }
  function paint(){
    var h='';
    for(var r=0;r<5;r++){
      var g=tries[r],sc=g?score(g):null;
      h+='<div class="wrow" style="grid-template-columns:repeat(4,1fr)">';
      for(var c=0;c<4;c++){
        var ch=g?g[c]:(r===tries.length?cur[c]||'':'');
        h+='<div class="wc'+(sc?' '+sc[c]:'')+'">'+(ch||'')+'</div>';
      }
      h+='</div>';
    }
    rowsEl.innerHTML=h;
    var kh='';
    LETTERS.forEach(function(L){kh+='<button data-l="'+L+'"'+(state[L]?' class="'+state[L]+'"':'')+'>'+L+'</button>'});
    kh+='<button data-l="⌫">⌫</button>';
    kb.innerHTML=kh;
  }
  function submit(){
    if(cur.length<4){msg.textContent='الكلمة ناقصة';return}
    tries.push(cur);
    score(cur).forEach(function(sc,i){var L=cur[i];if(state[L]!=='g')state[L]=(sc==='g'?'g':(sc==='y'&&state[L]!=='g'?'y':(state[L]==='y'?'y':'x')))});
    var won=cur===target;cur='';paint();
    if(won)msg.textContent='صح! الكلمة هي '+target+' 🎉';
    else if(tries.length>=5)msg.textContent='خلصت المحاولات. الكلمة كانت: '+target;
    else msg.textContent='باقي '+ad(5-tries.length)+' محاولات';
  }
  kb.onclick=function(ev){
    var b=ev.target.closest('button');if(!b)return;
    var L=b.getAttribute('data-l');
    if(L==='⌫'){cur=cur.slice(0,-1);paint();return}
    if(cur.length<4&&tries.length<5){cur+=L;paint();if(cur.length===4)setTimeout(submit,140)}
  };
  root.querySelector('#fwNew').onclick=function(){reset();msg.textContent='';paint()};
  reset();paint();
 }
};


/* ---------- ٧) نونوغرام ---------- */
var nonogram={
 id:'nonogram',name:'نونوجرام',
 icon:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 8h4v4H8zM14 12h4v4h-4z"/>',
 start:function(root){
  var N=5,sol=[],marks=[],won=false;
  function makePuzzle(){
    marks=[];won=false;
    var best=null;
    for(var t=0;t<80;t++){
      var p=[],f=0;
      for(var i=0;i<N*N;i++){var v=Math.random()<0.5?1:0;p.push(v);f+=v}
      if(f>=7&&f<=17){best=p;break}
    }
    if(!best)best=[1,1,0,1,1,1,0,0,0,1,1,1,0,1,1,0,0,1,0,0,1,0,0,0,1];
    sol=best;
    for(var i=0;i<N*N;i++)marks.push(0);
  }
  function clues(line){
    var out=[],run=0;
    line.forEach(function(v){if(v){run++}else{if(run)out.push(run);run=0}});
    if(run)out.push(run);
    return out.length?out:[0];
  }
  function rowLine(r){var a=[];for(var c=0;c<N;c++)a.push(sol[r*N+c]);return a}
  function colLine(c){var a=[];for(var r=0;r<N;r++)a.push(sol[r*N+c]);return a}
  root.innerHTML='<div class="gw"><div class="gbar"><span>املأ المربعات حسب الأرقام</span><button class="gbtn" id="ngNew">لغز تاني</button></div>'+
    '<div id="ngWrap" style="display:inline-block;direction:ltr"></div><div class="gmsg" id="ngMsg"></div>'+
    '<div class="muted" style="text-align:center;margin-top:6px">دوسة: ملوّن — دوسة تانية: × — دوسة تالتة: فاضي</div></div>';
  var wrap=root.querySelector('#ngWrap'),msg=root.querySelector('#ngMsg');
  function paint(){
    var S=30;
    var ch='<table style="border-collapse:collapse;direction:ltr;margin:0 auto">';
    ch+='<tr><td style="width:'+S+'px;height:24px"></td>';
    for(var c=0;c<N;c++){
      var cc=clues(colLine(c));
      ch+='<td style="width:'+S+'px;height:24px;text-align:center;vertical-align:bottom;font-size:10.5px;font-weight:900;color:var(--accent);white-space:nowrap">'+cc.map(function(n){return ad(n)}).join(' ')+'</td>';
    }
    ch+='</tr>';
    for(var r=0;r<N;r++){
      var rc=clues(rowLine(r));
      ch+='<tr><td style="text-align:right;padding-inline-end:5px;font-size:10.5px;font-weight:900;color:var(--accent);white-space:nowrap">'+rc.map(function(n){return ad(n)}).join(' ')+'</td>';
      for(var c2=0;c2<N;c2++){
        var m=marks[r*N+c2];
        var bg=m===1?'var(--accent)':(m===2?'var(--line2)':'var(--field)');
        var txt=m===2?'×':'';
        ch+='<td><div class="ngc" data-i="'+(r*N+c2)+'" style="width:'+S+'px;height:'+S+'px;border:1px solid var(--line);border-radius:5px;background:'+bg+';display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:900;color:var(--muted);cursor:pointer;box-sizing:border-box">'+txt+'</div></td>';
      }
      ch+='</tr>';
    }
    ch+='</table>';
    wrap.innerHTML=ch;
  }
  wrap.onclick=function(ev){
    var t=ev.target.closest('.ngc');if(!t||won)return;
    var i=+t.getAttribute('data-i');
    marks[i]=(marks[i]+1)%3;
    paint();
    var ok=true;
    for(var k=0;k<N*N;k++){if((marks[k]===1?1:0)!==sol[k]){ok=false;break}}
    if(ok){won=true;msg.textContent='حلّيتها! 🎉'}
  };
  root.querySelector('#ngNew').onclick=function(){makePuzzle();msg.textContent='';paint()};
  makePuzzle();paint();
 }
};

/* ---------- ٨) كلمات متقاطعة ---------- */
var cross={
 id:'cross',name:'كلمات متقاطعة',
 icon:'<path d="M4 6h16M4 12h16M4 18h10"/>',
 start:function(root){
  var PUZ=[
   {w:6,h:5,words:[
     {a:'سلام',clue:'تحية المسلمين',r:0,c:0,d:'h'},
     {a:'مصر',clue:'البلد اللي انت فيها',r:0,c:3,d:'v'},
     {a:'بدر',clue:'قمر مكتمل',r:2,c:1,d:'h'},
     {a:'بيت',clue:'مكان السكن',r:2,c:1,d:'v'},
     {a:'رمل',clue:'تراب ناعم في الصحرا',r:2,c:3,d:'v'},
     {a:'ليل',clue:'وقت الظلام',r:4,c:3,d:'h'}
   ]},
   {w:5,h:5,words:[
     {a:'علم',clue:'عكس الجهل',r:0,c:0,d:'h'},
     {a:'مطر',clue:'مية بتنزل من السما',r:0,c:2,d:'v'},
     {a:'نهر',clue:'مية جارية',r:2,c:0,d:'h'},
     {a:'نور',clue:'عكس الظلام',r:2,c:0,d:'v'},
     {a:'رمل',clue:'تراب ناعم',r:4,c:0,d:'h'}
   ]}
  ];
  var idx=0,cells={},activeWord=0,won=false;
  root.innerHTML='<div class="gw"><div class="gbar"><span>اكتب الحروف في المربعات</span><button class="gbtn" id="cwNew">لغز تاني</button></div>'+
    '<div id="cwGrid" style="margin-bottom:10px"></div>'+
    '<div id="cwClues"></div>'+
    '<div style="display:flex;gap:7px;margin-top:4px"><button class="gbtn" id="cwCheck" style="flex:1">تحقق</button>'+
    '<button class="gbtn" id="cwClear" style="flex:1">مسح</button></div>'+
    '<div class="gmsg" id="cwMsg"></div></div>';
  var gridEl=root.querySelector('#cwGrid'),cluesEl=root.querySelector('#cwClues'),msg=root.querySelector('#cwMsg');

  function build(p){
    cells={};won=false;activeWord=0;
    p.words.forEach(function(w){
      for(var k=0;k<w.a.length;k++){
        var r=w.r+(w.d==='v'?k:0),c=w.c+(w.d==='h'?k:0),key=r+','+c;
        if(!cells[key])cells[key]={ch:w.a[k],num:0};
        cells[key].ch=w.a[k];
        if(k===0)cells[key].start=1;
      }
    });
    var n=0;
    Object.keys(cells).sort(function(a,b){
      var A=a.split(','),B=b.split(',');
      return (+A[0])-(+B[0])||(+A[1])-(+B[1]);
    }).forEach(function(k){if(cells[k].start){n++;cells[k].num=n}});
  }
  function wordCells(w){
    var out=[];
    for(var k=0;k<w.a.length;k++)out.push((w.r+(w.d==='v'?k:0))+','+(w.c+(w.d==='h'?k:0)));
    return out;
  }
  function paint(){
    var p=PUZ[idx];
    var h='<div style="display:grid;grid-template-columns:repeat('+p.w+',1fr);gap:3px;max-width:320px;margin:0 auto">';
    for(var r=0;r<p.h;r++)for(var c=0;c<p.w;c++){
      var key=r+','+c,cell=cells[key];
      if(!cell){h+='<div class="cwcell empty"></div>';continue}
      h+='<div class="cwcell" data-cell="'+key+'">'+(cell.num?'<span class="cwn">'+ad(cell.num)+'</span>':'')+
         '<input maxlength="1" data-key="'+key+'" autocomplete="off" autocorrect="off" spellcheck="false" inputmode="text"></div>';
    }
    h+='</div>';
    gridEl.innerHTML=h;
    var ch='<div class="sec" style="margin:0 0 6px">أفقي</div>';
    var cv='<div class="sec" style="margin:10px 0 6px">رأسي</div>';
    p.words.forEach(function(w,i){
      var num=cells[w.r+','+w.c].num;
      var btn='<button class="cwclue" data-w="'+i+'"><span class="cwnum">'+ad(num)+'</span>'+w.clue+'</button>';
      if(w.d==='h')ch+=btn;else cv+=btn;
    });
    cluesEl.innerHTML=ch+cv;
    markWord();
  }
  function markWord(){
    var p=PUZ[idx],w=p.words[activeWord];
    [].forEach.call(gridEl.querySelectorAll('.cwcell'),function(c){c.classList.remove('on')});
    [].forEach.call(cluesEl.querySelectorAll('.cwclue'),function(c){c.classList.remove('on')});
    wordCells(w).forEach(function(k){
      var c=gridEl.querySelector('[data-cell="'+k+'"]');
      if(c)c.classList.add('on');
    });
    var b=cluesEl.querySelector('[data-w="'+activeWord+'"]');
    if(b)b.classList.add('on');
  }
  function wordAt(key){
    var p=PUZ[idx];
    for(var i=0;i<p.words.length;i++)if(wordCells(p.words[i]).indexOf(key)>=0)return i;
    return -1;
  }
  gridEl.onclick=function(ev){
    var inp=ev.target.closest('input');if(!inp)return;
    var i=wordAt(inp.getAttribute('data-key'));
    if(i>=0&&i!==activeWord){activeWord=i;markWord()}
  };
  gridEl.oninput=function(ev){
    var inp=ev.target.closest('input');if(!inp)return;
    inp.value=(inp.value||'').replace(/\s/g,'').slice(0,1);
    var key=inp.getAttribute('data-key');
    inp.parentNode.classList.remove('good','bad');
    var w=PUZ[idx].words[activeWord],keys=wordCells(w),pos=keys.indexOf(key);
    if(inp.value&&pos>=0&&pos<keys.length-1){
      var nx=gridEl.querySelector('input[data-key="'+keys[pos+1]+'"]');
      if(nx){nx.focus();nx.select()}
    }
  };
  gridEl.onkeydown=function(ev){
    var inp=ev.target.closest('input');if(!inp)return;
    if(ev.key==='Backspace'&&!inp.value){
      var keys=wordCells(PUZ[idx].words[activeWord]),pos=keys.indexOf(inp.getAttribute('data-key'));
      if(pos>0){var pv=gridEl.querySelector('input[data-key="'+keys[pos-1]+'"]');if(pv){pv.focus();pv.select();ev.preventDefault()}}
    }
  };
  cluesEl.onclick=function(ev){
    var b=ev.target.closest('.cwclue');if(!b)return;
    activeWord=+b.getAttribute('data-w');
    markWord();
    var keys=wordCells(PUZ[idx].words[activeWord]);
    var first=gridEl.querySelector('input[data-key="'+keys[0]+'"]');
    if(first)first.focus();
  };
  root.querySelector('#cwCheck').onclick=function(){
    var ok=true;
    Object.keys(cells).forEach(function(k){
      var inp=gridEl.querySelector('input[data-key="'+k+'"]');
      if(!inp)return;
      var v=(inp.value||'').trim(),good=v===cells[k].ch;
      inp.parentNode.classList.toggle('good',good);
      inp.parentNode.classList.toggle('bad',!good&&v!=='');
      if(!good)ok=false;
    });
    if(ok){won=true;msg.textContent='حلّيتها! 🎉'}
    else msg.textContent='في حروف ناقصة أو غلط، شوف المربعات الحمرا.';
  };
  root.querySelector('#cwClear').onclick=function(){
    [].forEach.call(gridEl.querySelectorAll('input'),function(i){i.value='';i.parentNode.classList.remove('good','bad')});
    msg.textContent='';
  };
  root.querySelector('#cwNew').onclick=function(){
    idx=(idx+1)%PUZ.length;build(PUZ[idx]);paint();msg.textContent='';
  };
  build(PUZ[idx]);paint();
 }
};

/* ---------- ٧) الأربعة تربح ---------- */
function c4win(g,R,C){
  var dirs=[[0,1],[1,0],[1,1],[1,-1]];
  for(var r=0;r<R;r++)for(var c=0;c<C;c++){
    var v=g[r][c];if(!v)continue;
    for(var d=0;d<4;d++){
      var dr=dirs[d][0],dc=dirs[d][1],cells=[[r,c]],ok=true;
      for(var k=1;k<4;k++){
        var rr=r+dr*k,cc=c+dc*k;
        if(rr<0||rr>=R||cc<0||cc>=C||g[rr][cc]!==v){ok=false;break}
        cells.push([rr,cc]);
      }
      if(ok)return {who:v,cells:cells};
    }
  }
  for(var r2=0;r2<R;r2++)for(var c2=0;c2<C;c2++)if(!g[r2][c2])return null;
  return {who:0,cells:[]};
}
var c4={
 id:'c4',name:'الأربعة تربح',
 icon:'<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
 testWin:function(g){return c4win(g,6,7)},
 start:function(root){
  var R=6,C=7,g,busy=false,score={w:0,l:0,d:0},win=null;
  root.innerHTML='<div class="gw"><div class="gbar"><span id="c4Score"></span><button class="gbtn" id="c4New">من الأول</button></div>'+
    '<div class="c4grid" id="c4Grid"></div><div class="gmsg" id="c4Msg">اختار عمود وانزل القرص بتاعك</div></div>';
  var grid=root.querySelector('#c4Grid'),msg=root.querySelector('#c4Msg'),sc=root.querySelector('#c4Score');
  function reset(){g=[];for(var r=0;r<R;r++){g.push([]);for(var c=0;c<C;c++)g[r].push(0)}busy=false;win=null;msg.textContent='اختار عمود وانزل القرص بتاعك';paint()}
  function drop(col,who){
    for(var r=R-1;r>=0;r--)if(!g[r][col]){g[r][col]=who;return r}
    return -1;
  }
  function top(col){for(var r=R-1;r>=0;r--)if(!g[r][col])return r;return -1}
  function paint(last){
    var h='';
    for(var r=0;r<R;r++)for(var c=0;c<C;c++){
      var v=g[r][c],cls='c4c'+(v===1?' r':(v===2?' y':''));
      if(last&&last[0]===r&&last[1]===c)cls+=' last';
      if(win&&win.cells.some(function(p){return p[0]===r&&p[1]===c}))cls+=' won';
      h+='<div class="'+cls+'" data-c="'+c+'" data-r="'+r+'"></div>';
    }
    grid.innerHTML=h;
    sc.innerHTML='كسبت <b>'+ad(score.w)+'</b> · خسرت <b>'+ad(score.l)+'</b> · تعادل <b>'+ad(score.d)+'</b>';
  }
  function finish(res){
    win=res;
    if(res.who===1){score.w++;msg.textContent='كسبت! أربعة على التوالي 🎉'}
    else if(res.who===2){score.l++;msg.textContent='الكمبيوتر كسب. جرّب تاني.'}
    else{score.d++;msg.textContent='تعادل، اللوحة اتملت.'}
    paint();
  }
  function tryCol(col,who){
    if(top(col)<0)return false;
    var r=drop(col,who);
    var res=c4win(g,R,C);
    if(res){paint([r,col]);finish(res);return true}
    paint([r,col]);
    return false;
  }
  function aiMove(){
    var c;
    for(c=0;c<C;c++){if(top(c)<0)continue;var r=drop(c,2);var w=c4win(g,R,C);g[r][c]=0;if(w&&w.who===2)return c}
    for(c=0;c<C;c++){if(top(c)<0)continue;var r2=drop(c,1);var w2=c4win(g,R,C);g[r2][c]=0;if(w2&&w2.who===1)return c}
    var order=[3,2,4,1,5,0,6];
    for(var i=0;i<order.length;i++)if(top(order[i])>=0&&Math.random()<0.7)return order[i];
    for(var j=0;j<order.length;j++)if(top(order[j])>=0)return order[j];
    return -1;
  }
  grid.onclick=function(ev){
    var t=ev.target.closest('.c4c');if(!t||busy||win)return;
    var col=+t.getAttribute('data-c');
    if(top(col)<0)return;
    if(tryCol(col,1))return;
    busy=true;
    setTimeout(function(){
      var ac=aiMove();
      if(ac>=0)tryCol(ac,2);
      busy=false;
    },220);
  };
  root.querySelector('#c4New').onclick=reset;
  reset();
 }
};

/* ---------- ٨) الحلقات الملونة ---------- */
function ringsSolved(st,CAP){
  for(var i=0;i<st.length;i++){
    var t=st[i];
    if(!t.length)continue;
    if(t.length!==CAP)return false;
    for(var k=1;k<t.length;k++)if(t[k]!==t[0])return false;
  }
  return true;
}
var rings={
 id:'rings',name:'الحلقات الملونة',
 icon:'<circle cx="9" cy="10" r="4"/><circle cx="15" cy="14" r="4"/>',
 testSolved:function(st){return ringsSolved(st,4)},
 start:function(root){
  var NC=4,CAP=4,COL=['#e6c169','#4ed3a8','#8fb6ff','#ff9a9a'],NAME=['ذهبي','أخضر','أزرق','وردي'];
  var tubes,sel=-1,moves=0,hist=[];
  root.innerHTML='<div class="gw"><div class="gbar"><span id="rMv"></span><button class="gbtn" id="rUndo">تراجع</button><button class="gbtn" id="rNew">من الأول</button></div>'+
    '<div class="rt" id="rTubes"></div><div class="gmsg" id="rMsg"></div></div>';
  var wrap=root.querySelector('#rTubes'),msg=root.querySelector('#rMsg'),mvEl=root.querySelector('#rMv');
  function copy(st){return st.map(function(t){return t.slice()})}
  function canPour(a,b){
    if(a===b)return false;
    var s=tubes[a],d=tubes[b];
    if(!s.length)return false;
    if(d.length>=CAP)return false;
    return d.length===0||d[d.length-1]===s[s.length-1];
  }
  function pour(a,b){
    var s=tubes[a],d=tubes[b],col=s[s.length-1],n=0;
    for(var i=s.length-1;i>=0&&s[i]===col;i--)n++;
    var room=CAP-d.length,k=Math.min(n,room);
    for(var j=0;j<k;j++)d.push(s.pop());
    return k;
  }
  function canPourS(st,a,b){
    if(a===b)return false;
    var src=st[a],dst=st[b];
    if(!src.length||dst.length>=CAP)return false;
    return dst.length===0||dst[dst.length-1]===src[src.length-1];
  }
  function pourS(st,a,b){
    var src=st[a],dst=st[b],col=src[src.length-1],n=0;
    for(var i=src.length-1;i>=0&&src[i]===col;i--)n++;
    var k=Math.min(n,CAP-dst.length);
    for(var j=0;j<k;j++)dst.push(src.pop());
  }
  function solvable(st){
    var seen={},nodes=0,ok=false,CAP2=CAP;
    function key(x){return x.map(function(t){return t.join('')}).join('|')}
    function score(x,a,b){
      var src=x[a],dst=x[b],col=src[src.length-1],sc=0;
      if(dst.length&&dst[dst.length-1]===col)sc+=3;
      if(dst.length===CAP2-1&&(!dst.length||dst[dst.length-1]===col))sc+=5;
      var mono=true;for(var i=1;i<src.length;i++)if(src[i]!==src[0]){mono=false;break}
      if(src.length===1)sc+=2;
      if(!dst.length&&mono&&src.length===CAP2)sc-=8;
      return sc;
    }
    function dfs(x,d){
      if(ok||nodes>200000)return;
      nodes++;
      if(ringsSolved(x,CAP2)){ok=true;return}
      if(d<=0)return;
      var k=key(x);if(seen[k])return;seen[k]=1;
      var moves=[];
      for(var a=0;a<x.length;a++)for(var b=0;b<x.length;b++){
        if(!canPourS(x,a,b))continue;
        moves.push([a,b,score(x,a,b)]);
      }
      moves.sort(function(p,q){return q[2]-p[2]});
      for(var m=0;m<moves.length;m++){
        var n=x.map(function(t){return t.slice()});
        pourS(n,moves[m][0],moves[m][1]);
        dfs(n,d-1);
        if(ok)return;
      }
    }
    dfs(st.map(function(t){return t.slice()}),60);
    return ok;
  }
  function scramble(){
    for(var attempt=0;attempt<30;attempt++){
      var bag=[];for(var i=0;i<NC;i++)for(var j=0;j<CAP;j++)bag.push(i);
      for(var k=bag.length-1;k>0;k--){var r=Math.floor(Math.random()*(k+1)),tmp=bag[k];bag[k]=bag[r];bag[r]=tmp}
      var st=[];
      for(var t=0;t<NC;t++)st.push(bag.slice(t*CAP,t*CAP+CAP));
      st.push([]);st.push([]);
      if(ringsSolved(st,CAP))continue;
      if(!solvable(st))continue;
      tubes=st;return;
    }
    tubes=[];for(var q=0;q<NC;q++){var tt=[];for(var w=0;w<CAP;w++)tt.push(q);tubes.push(tt)}
    tubes.push([]);tubes.push([]);
  }
  function paint(){
    var h='';
    tubes.forEach(function(t,i){
      h+='<div class="rtube'+(sel===i?' sel':'')+'" data-t="'+i+'">';
      t.forEach(function(c){h+='<div class="rring" style="border-color:'+COL[c]+'"></div>'});
      h+='</div>';
    });
    wrap.innerHTML=h;
    mvEl.innerHTML='حركات <b>'+ad(moves)+'</b>';
  }
  function done(){
    if(!ringsSolved(tubes,CAP))return false;
    msg.textContent='خلصتها في '+ad(moves)+' حركة 🎉';
    return true;
  }
  wrap.onclick=function(ev){
    var el=ev.target.closest('.rtube');if(!el)return;
    var i=+el.getAttribute('data-t');
    if(sel<0){ if(!tubes[i].length)return; sel=i;paint();return }
    if(sel===i){sel=-1;paint();return}
    if(canPour(sel,i)){
      hist.push(copy(tubes));
      pour(sel,i);moves++;sel=-1;paint();done();
    }else{
      sel=i;paint();
    }
  };
  root.querySelector('#rUndo').onclick=function(){
    if(!hist.length)return;
    tubes=hist.pop();moves=Math.max(0,moves-1);sel=-1;paint();msg.textContent='';
  };
  root.querySelector('#rNew').onclick=function(){scramble();moves=0;hist=[];sel=-1;msg.textContent='';paint()};
  scramble();paint();
  msg.textContent='دوس على حلقة وانقلها لعمود فاضي أو فوق نفس لونها';
 }
};

/* ---------- بيانو ---------- */
var piano={
 id:'piano',name:'بيانو',
 icon:'<rect x="3" y="7" width="18" height="10" rx="1.5"/><path d="M7 7v6M11 7v6M15 7v6"/>',
 start:function(root){
  var WH=[0,2,4,5,7,9,11,12],LBL=['دو','ري','مي','فا','صول','لا','سي','دو'],PENT=[0,1,2,4,5];
  var ac=null,seq=[],pos=0,level=0,best=0,playing=false,timers=[];
  root.innerHTML='<div class="gw"><div class="gbar"><span id="pkBest"></span><button class="gbtn" id="pkStart">ابدأ اللحن</button></div>'+
   '<div class="pkseq" id="pkSeq"></div><div class="pk" id="pkKeys"></div><div class="gmsg" id="pkMsg"></div></div>';
  var keysEl=root.querySelector('#pkKeys'),msg=root.querySelector('#pkMsg'),
      bestEl=root.querySelector('#pkBest'),seqEl=root.querySelector('#pkSeq');
  var whiteBtns=[];
  for(var i=0;i<8;i++){
    var d=document.createElement('div');d.className='pkw';d.textContent=LBL[i];d.setAttribute('data-i',i);
    d.onclick=function(){hit(+this.getAttribute('data-i'))};
    keysEl.appendChild(d);whiteBtns.push(d);
    var sm=WH[i];
    if([1,3,6,8,10].indexOf(sm+1)>=0){
      var b=document.createElement('div');b.className='pkb';b.setAttribute('data-s',sm+1);
      b.onclick=function(e){e.stopPropagation();snd(+this.getAttribute('data-s'));this.classList.add('down');
        var bb=this;setTimeout(function(){bb.classList.remove('down')},180)};
      d.appendChild(b);
    }
  }
  function freq(s){return 261.6256*Math.pow(2,s/12)}
  function acx(){if(!ac){var C=window.AudioContext||window.webkitAudioContext;if(C){try{ac=new C()}catch(e){ac=null}}}return ac}
  function snd(s){
    var a=acx();if(!a)return;
    try{if(a.state==='suspended')a.resume()}catch(e){}
    var o=a.createOscillator(),g=a.createGain(),t=a.currentTime;
    o.type='triangle';o.frequency.value=freq(s);
    g.gain.setValueAtTime(0.0001,t);
    g.gain.exponentialRampToValueAtTime(0.2,t+0.012);
    g.gain.exponentialRampToValueAtTime(0.0001,t+0.5);
    o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+0.55);
  }
  function clearT(){for(var i=0;i<timers.length;i++)clearTimeout(timers[i]);timers=[]}
  function flash(i,ms){var d=whiteBtns[i];if(!d)return;d.classList.add('down');
    setTimeout(function(){d.classList.remove('down')},ms||180)}
  function paintBest(){bestEl.textContent='أحسن نتيجة: '+ad(best)}
  function mark(){
    var h='';
    for(var i=0;i<seq.length;i++)h+='<span class="pkdot'+(i<pos?' done':(i===pos&&playing?' on':''))+'"></span>';
    seqEl.innerHTML=h;
  }
  function hit(i){
    snd(WH[i]);flash(i,180);
    if(!playing)return;
    if(i===seq[pos]){
      pos++;mark();
      if(pos>=seq.length){
        playing=false;level++;if(level>best)best=level;paintBest();
        msg.textContent='صح! مستواك '+ad(level);
        timers.push(setTimeout(nextSeq,950));
      }
    }else{
      playing=false;
      msg.textContent='غلط — اسمع اللحن تاني';
      timers.push(setTimeout(playSeq,950));
    }
  }
  function playSeq(){
    clearT();pos=0;playing=false;mark();
    var gap=540;
    for(var k=0;k<seq.length;k++)(function(k){
      timers.push(setTimeout(function(){
        flash(seq[k],250);snd(WH[seq[k]]);
        if(k===seq.length-1)timers.push(setTimeout(function(){pos=0;playing=true;mark()},450));
      },k*gap));
    })(k);
  }
  function nextSeq(){
    clearT();
    var n=Math.min(2+level,8);seq=[];
    for(var i=0;i<n;i++)seq.push(PENT[Math.floor(Math.random()*PENT.length)]);
    msg.textContent='اسمع اللحن وكرره';
    playSeq();
  }
  root.querySelector('#pkStart').onclick=function(){clearT();level=0;playing=false;nextSeq()};
  root.__pkt=function(){return{seq:seq.slice(),pos:pos,level:level,playing:playing,best:best}};
  paintBest();mark();
  msg.textContent='دوس على المفاتيح تسمع النغمة، أو ابدأ اللحن وكرره';
 }
};

/* ---------- تركيب الصور ---------- */
function ppPic(){
 var x='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">'+
 '<rect width="300" height="300" fill="#cfe6f2"/>'+
 '<circle cx="214" cy="70" r="30" fill="#e6c169"/>'+
 '<path d="M0 214h300v86H0z" fill="#e9dcc0"/>'+
 '<path d="M0 250h300v50H0z" fill="#8fb6ff"/>'+
 '<path d="M96 268h56l-10 12H104z" fill="#8a6a45"/>'+
 '<path d="M124 268V236l30 30z" fill="#fffdf7"/>'+
 '<path d="M120 268v-30l-20 28z" fill="#f0e6cf"/>'+
 '<path d="M40 214l58-92 58 92z" fill="#d9b97e"/>'+
 '<path d="M150 214l44-64 44 64z" fill="#c9a76b"/>'+
 '<path d="M232 214v-58" stroke="#8a6a45" stroke-width="7"/>'+
 '<path d="M232 156c-16-4-24-14-26-24 12 2 22 8 26 16 4-8 14-14 26-16-2 10-10 20-26 24z" fill="#4ed3a8"/>'+
 '<path d="M232 176c-12-3-19-10-21-18 10 2 18 6 21 12 3-6 11-10 21-12-2 8-9 15-21 18z" fill="#3fbf95"/>'+
 '<circle cx="60" cy="66" r="3" fill="#fff" opacity=".7"/><circle cx="96" cy="44" r="2.4" fill="#fff" opacity=".6"/>'+
 '<circle cx="142" cy="80" r="2.6" fill="#fff" opacity=".55"/><circle cx="28" cy="120" r="2.2" fill="#fff" opacity=".5"/>'+
 '</svg>';
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(x);
}
var photopuzzle={
 id:'photopuzzle',name:'تركيب الصور',
 icon:'<rect x="4" y="4" width="8" height="8" rx="1"/><rect x="12" y="12" width="8" height="8" rx="1"/><path d="M12 8h4v4"/>',
 start:function(root){
  var N=3,order=[],moves=0,pic=ppPic();
  root.innerHTML='<div class="gw"><div class="gbar"><div style="display:flex;align-items:center;gap:7px">'+
    '<span class="ppth" style="background-image:url(&quot;'+pic+'&quot;)"></span><span id="ppMv"></span></div>'+
    '<button class="gbtn" id="ppNew">من الأول</button></div>'+
    '<div class="pp" id="ppGrid"></div><div class="gmsg" id="ppMsg"></div></div>';
  var grid=root.querySelector('#ppGrid'),msg=root.querySelector('#ppMsg'),mvEl=root.querySelector('#ppMv');
  function pos(i){
    var sx=(i%N)*50,sy=Math.floor(i/N)*50;
    return sx+'% '+sy+'%';
  }
  function paint(){
    grid.innerHTML='';
    for(var i=0;i<N*N;i++){
      var d=document.createElement('div');
      var v=order[i];
      if(v===N*N-1){d.className='ppt e'}
      else{
        d.className='ppt';
        d.style.backgroundImage='url("'+pic+'")';
        d.style.backgroundPosition=pos(v);
      }
      (function(i){d.onclick=function(){tap(i)}})(i);
      grid.appendChild(d);
    }
    mvEl.textContent='حركات: '+ad(moves);
  }
  function solved(){for(var i=0;i<N*N-1;i++)if(order[i]!==i)return false;return true}
  function gapAt(){for(var i=0;i<N*N;i++)if(order[i]===N*N-1)return i;return -1}
  function adjacent(a,b){
    var ra=Math.floor(a/N),ca=a%N,rb=Math.floor(b/N),cb=b%N;
    return Math.abs(ra-rb)+Math.abs(ca-cb)===1;
  }
  function swap(a,b){var t=order[a];order[a]=order[b];order[b]=t}
  function tap(i){
    var g=gapAt();
    if(!adjacent(i,g))return;
    swap(i,g);moves++;paint();
    if(solved()){
      var ts=grid.querySelectorAll('.ppt');
      for(var j=0;j<ts.length;j++)ts[j].classList.add('won');
      msg.textContent='خلصتها في '+ad(moves)+' حركة 🎉';
    }
  }
  function shuffle(){
    order=[];for(var i=0;i<N*N;i++)order.push(i);
    moves=0;
    var last=-1;
    for(var k=0;k<220;k++){
      var g=gapAt(),ns=[];
      var r=Math.floor(g/N),c=g%N;
      if(r>0)ns.push(g-N);if(r<N-1)ns.push(g+N);
      if(c>0)ns.push(g-1);if(c<N-1)ns.push(g+1);
      ns=ns.filter(function(x){return x!==last});
      var pick=ns[Math.floor(Math.random()*ns.length)];
      last=g;swap(g,pick);
    }
    if(solved())swap(gapAt(),(gapAt()+1)%(N*N));
    paint();
  }
  root.querySelector('#ppNew').onclick=function(){msg.textContent='';shuffle()};
  root.__ppt=function(){return{order:order.slice(),moves:moves,solved:solved()}};
  shuffle();
  msg.textContent='دوس على قطعة جنب الفاضي تنقلها';
 }
};

/* ---------- تركيب المكعبات ---------- */
var blocks={
 id:'blocks',name:'تركيب المكعبات',
 icon:'<rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/><rect x="8" y="5" width="7" height="7" rx="1"/>',
 start:function(root){
  var N=5,COL=['#c8503f','#e3bb52','#2f9e6f','#8fb6ff','#b07cd6','#e08a3c','#4ec3d3','#d16b8f'];
  var SH=[[[0,0],[0,1],[0,2],[0,3]],[[0,0],[0,1],[1,0],[1,1]],[[0,0],[1,0],[2,0],[2,1]],[[0,0],[0,1],[0,2],[1,1]],[[0,1],[0,2],[1,0],[1,1]],[[0,0],[0,1],[1,0]],[[0,0],[0,1],[1,1]],[[0,0],[0,1],[0,2]],[[0,0],[0,1]]];
  var board=[],pieces=[],placed=[],sel=-1,sol=[];
  root.innerHTML='<div class="gw"><div class="gbar"><span id="blMv"></span><button class="gbtn" id="blNew">من الأول</button></div>'+
    '<div class="blb" id="blGrid"></div><div class="blp" id="blTray"></div><div class="gmsg" id="blMsg"></div></div>';
  var grid=root.querySelector('#blGrid'),tray=root.querySelector('#blTray'),
      msg=root.querySelector('#blMsg'),mvEl=root.querySelector('#blMv');
  function solve(set){
    var b=[],used=[],out=null;
    for(var i=0;i<N*N;i++)b.push(-1);
    function dfs(){
      var f=b.indexOf(-1);
      if(f<0){out=used.map(function(x){return x?x.slice():null});return true}
      var r=Math.floor(f/N),c=f%N;
      for(var s=0;s<set.length;s++){
        if(used[s])continue;
        var cells=[],ok=true;
        for(var j=0;j<set[s].length;j++){
          var rr=r+set[s][j][0],cc=c+set[s][j][1];
          if(rr>=N||cc>=N||b[rr*N+cc]>=0){ok=false;break}
          cells.push(rr*N+cc);
        }
        if(!ok)continue;
        used[s]=cells.slice();
        for(var j=0;j<cells.length;j++)b[cells[j]]=s;
        if(dfs())return true;
        for(var j=0;j<cells.length;j++)b[cells[j]]=-1;
        used[s]=null;
      }
      return false;
    }
    return dfs()?out:null;
  }
  function gen(){
    var combos=[[4,1,3],[3,3,2],[5,1,1]];
    for(var a=0;a<400;a++){
      var cb=combos[Math.floor(Math.random()*combos.length)],set=[];
      for(var i=0;i<cb[0];i++)set.push(SH[Math.floor(Math.random()*5)]);
      for(var i=0;i<cb[1];i++)set.push(SH[5+Math.floor(Math.random()*3)]);
      for(var i=0;i<cb[2];i++)set.push(SH[8]);
      var r=solve(set);
      if(r)return{set:set,sol:r};
    }
    return{set:[SH[1],SH[1],SH[1],SH[1],SH[1],SH[1],[ [0,0],[0,1],[1,0] ],[ [0,0],[0,1],[1,1] ],[ [0,0],[0,1],[0,2] ],SH[8],SH[8],SH[8]].slice(0,8),sol:null};
  }
  function empty(){var n=0;for(var i=0;i<N*N;i++)if(board[i]<0)n++;return n}
  function paint(){
    grid.innerHTML='';
    for(var i=0;i<N*N;i++){
      var d=document.createElement('div');d.className='blc';
      var p=board[i];
      if(p>=0){d.style.background=COL[p%COL.length];d.style.borderColor='transparent'}
      (function(i){d.onclick=function(){tapCell(i)}})(i);
      grid.appendChild(d);
    }
    tray.innerHTML='';
    for(var s2=0;s2<pieces.length;s2++){
      if(placed[s2])continue;
      var sh=pieces[s2],w=0,h=0;
      for(var j=0;j<sh.length;j++){if(sh[j][1]+1>w)w=sh[j][1]+1;if(sh[j][0]+1>h)h=sh[j][0]+1}
      var d2=document.createElement('div');d2.className='blpc'+(sel===s2?' on':'');
      d2.style.gridTemplateColumns='repeat('+w+',13px)';
      var fill={};for(var j=0;j<sh.length;j++)fill[sh[j][0]*w+sh[j][1]]=1;
      for(var rr=0;rr<h;rr++)for(var cc=0;cc<w;cc++){
        var u=document.createElement('div');u.className='blu';
        if(fill[rr*w+cc])u.style.background=COL[s2%COL.length];
        d2.appendChild(u);
      }
      (function(s3){d2.onclick=function(){sel=(sel===s3?-1:s3);paint()}})(s2);
      tray.appendChild(d2);
    }
    mvEl.textContent='فاضي: '+ad(empty());
  }
  function tapCell(i){
    if(board[i]>=0){
      var p=board[i];
      for(var k=0;k<N*N;k++)if(board[k]===p)board[k]=-1;
      placed[p]=false;sel=p;msg.textContent='';paint();return;
    }
    if(sel<0){msg.textContent='اختار قطعة من تحت الأول';return}
    var r=Math.floor(i/N),c=i%N,sh=pieces[sel],cells=[],ok=true;
    for(var j=0;j<sh.length;j++){
      var rr=r+sh[j][0],cc=c+sh[j][1];
      if(rr>=N||cc>=N||board[rr*N+cc]>=0){ok=false;break}
      cells.push(rr*N+cc);
    }
    if(!ok){msg.textContent='مش فاضية هنا';return}
    for(var j=0;j<cells.length;j++)board[cells[j]]=sel;
    placed[sel]=true;sel=-1;msg.textContent='';paint();
    if(empty()===0)msg.textContent='كملت اللوحة كلها 🎉';
  }
  function newGame(){
    var g=gen();
    pieces=g.set;sol=g.sol||[];
    board=[];for(var i=0;i<N*N;i++)board.push(-1);
    placed=pieces.map(function(){return false});
    sel=-1;msg.textContent='';paint();
  }
  root.querySelector('#blNew').onclick=newGame;
  root.__bl={get board(){return board.slice()},get placed(){return placed.slice()},get sol(){return sol},get pieces(){return pieces}};
  newGame();
  msg.textContent='اختار قطعة من تحت، وبعدين دوس على المربع اللي عايز تبدأ منه';
 }
};

/* ---------- الطريق الوحيد ---------- */

/* ---- مولّد المراحل: كل مرحلة من رقمها، والحل مضمون ---- */
function orRand(seed){
  var s=seed>>>0;
  return function(){
    s=(s+0x6D2B79F5)>>>0;
    var t=s;
    t=Math.imul(t^t>>>15,t|1);
    t^=t+Math.imul(t^t>>>7,t|61);
    return ((t^t>>>14)>>>0)/4294967296;
  };
}
var OR_SIZES=[[6,6],[6,7],[7,7],[7,8],[8,8],[8,9],[9,9]];
function orPack(R,C,path){
  var on={},b=[],i;
  for(i=0;i<path.length;i++)on[path[i]]=1;
  for(i=0;i<R*C;i++)if(!on[i])b.push(((i/C)|0)+','+(i%C));
  var sol=path.map(function(v){return ((v/C)|0)+','+(v%C)}).join(';');
  return {R:R,C:C,b:b.join(';'),sol:sol};
}
function orSnake(R,C){
  var path=[],r,c;
  for(r=0;r<R;r++){
    if(r%2===0){for(c=0;c<C;c++)path.push(r*C+c)}
    else{for(c=C-1;c>=0;c--)path.push(r*C+c)}
  }
  return orPack(R,C,path);
}
function orWalk(R,C,L,rng){
  var N=R*C,budget=120000,vis,path;
  function nb(cell){
    var r=(cell/C)|0,c=cell%C,o=[];
    if(r>0)o.push(cell-C);
    if(r<R-1)o.push(cell+C);
    if(c>0)o.push(cell-1);
    if(c<C-1)o.push(cell+1);
    return o;
  }
  function deg(cell){var o=nb(cell),k=0,i;for(i=0;i<o.length;i++)if(!vis[o[i]])k++;return k}
  function dfs(cell){
    if(budget--<0)return false;
    vis[cell]=1;path.push(cell);
    if(path.length===L)return true;
    var o=nb(cell),cand=[],i;
    for(i=0;i<o.length;i++)if(!vis[o[i]])cand.push(o[i]);
    for(i=cand.length-1;i>0;i--){var j=Math.floor(rng()*(i+1)),tmp=cand[i];cand[i]=cand[j];cand[j]=tmp}
    cand.sort(function(a,b){return deg(a)-deg(b)});
    for(i=0;i<cand.length;i++)if(dfs(cand[i]))return true;
    vis[cell]=0;path.pop();return false;
  }
  for(var a=0;a<60;a++){
    var start=Math.floor(rng()*N);
    vis=new Uint8Array(N);path=[];
    if(dfs(start))return orPack(R,C,path);
    if(budget<0)break;
  }
  return null;
}
function orGen(n){
  var t=Math.max(0,Math.min(1,(n-57)/243));
  var si=Math.min(OR_SIZES.length-1,Math.floor(t*OR_SIZES.length));
  var R=OR_SIZES[si][0],C=OR_SIZES[si][1];
  var rng=orRand(((n*2654435761)>>>0)^0x9E3779B9);
  var f=0.94-0.30*t;
  f=f+(rng()-0.5)*0.06;
  if(f>0.97)f=0.97;if(f<0.55)f=0.55;
  var N=R*C,L=Math.round(N*f);
  if(L>N)L=N;if(L<6)L=6;
  var res=orWalk(R,C,L,rng);
  if(!res)res=orSnake(R,C);
  return res;
}
var OR_TOTAL=300,OR_GEN={};
function orLevel(n){
  if(n<=OR_BASE.length)return OR_BASE[n-1];
  if(!OR_GEN[n])OR_GEN[n]=orGen(n);
  return OR_GEN[n];
}
var OR_BASE=[{R:5,C:5,b:"",sol:"4,4;4,3;4,2;4,1;4,0;3,0;2,0;1,0;0,0;0,1;1,1;2,1;3,1;3,2;3,3;3,4;2,4;2,3;2,2;1,2;0,2;0,3;1,3;1,4;0,4"},
{R:5,C:5,b:"",sol:"3,3;3,4;4,4;4,3;4,2;3,2;2,2;2,3;2,4;1,4;0,4;0,3;1,3;1,2;0,2;0,1;0,0;1,0;1,1;2,1;2,0;3,0;4,0;4,1;3,1"},
{R:5,C:5,b:"",sol:"1,3;1,4;0,4;0,3;0,2;0,1;0,0;1,0;1,1;1,2;2,2;2,3;2,4;3,4;4,4;4,3;3,3;3,2;4,2;4,1;4,0;3,0;3,1;2,1;2,0"},
{R:5,C:5,b:"0,0;0,3",sol:"2,2;3,2;4,2;4,1;4,0;3,0;3,1;2,1;2,0;1,0;1,1;0,1;0,2;1,2;1,3;2,3;3,3;4,3;4,4;3,4;2,4;1,4;0,4"},
{R:5,C:5,b:"2,2;3,0",sol:"3,1;2,1;2,0;1,0;0,0;0,1;1,1;1,2;0,2;0,3;0,4;1,4;1,3;2,3;2,4;3,4;4,4;4,3;3,3;3,2;4,2;4,1;4,0"},
{R:5,C:5,b:"4,0;4,4",sol:"0,1;0,0;1,0;1,1;1,2;0,2;0,3;0,4;1,4;1,3;2,3;2,4;3,4;3,3;4,3;4,2;4,1;3,1;3,2;2,2;2,1;2,0;3,0"},
{R:5,C:5,b:"2,0;4,0",sol:"3,2;2,2;2,1;1,1;1,0;0,0;0,1;0,2;1,2;1,3;0,3;0,4;1,4;2,4;2,3;3,3;3,4;4,4;4,3;4,2;4,1;3,1;3,0"},
{R:5,C:5,b:"0,0;1,3;2,3;2,4",sol:"1,2;2,2;3,2;3,3;3,4;4,4;4,3;4,2;4,1;4,0;3,0;3,1;2,1;2,0;1,0;1,1;0,1;0,2;0,3;0,4;1,4"},
{R:5,C:5,b:"1,3;2,3;3,2;4,2",sol:"1,1;0,1;0,0;1,0;2,0;3,0;4,0;4,1;3,1;2,1;2,2;1,2;0,2;0,3;0,4;1,4;2,4;3,4;4,4;4,3;3,3"},
{R:5,C:5,b:"1,1;1,2;2,1;3,3",sol:"4,0;3,0;2,0;1,0;0,0;0,1;0,2;0,3;0,4;1,4;1,3;2,3;2,4;3,4;4,4;4,3;4,2;4,1;3,1;3,2;2,2"},
{R:5,C:6,b:"0,0;1,2;1,5",sol:"4,5;3,5;2,5;2,4;1,4;1,3;2,3;2,2;3,2;3,3;3,4;4,4;4,3;4,2;4,1;4,0;3,0;3,1;2,1;2,0;1,0;1,1;0,1;0,2;0,3;0,4;0,5"},
{R:5,C:6,b:"0,4;0,5;1,4",sol:"3,1;4,1;4,0;3,0;2,0;2,1;2,2;1,2;1,1;1,0;0,0;0,1;0,2;0,3;1,3;2,3;2,4;3,4;3,3;3,2;4,2;4,3;4,4;4,5;3,5;2,5;1,5"},
{R:5,C:6,b:"2,3;4,0;4,4",sol:"4,5;3,5;2,5;1,5;0,5;0,4;0,3;0,2;0,1;0,0;1,0;1,1;1,2;1,3;1,4;2,4;3,4;3,3;4,3;4,2;4,1;3,1;3,0;2,0;2,1;2,2;3,2"},
{R:5,C:6,b:"1,5;2,3;4,0",sol:"2,5;3,5;4,5;4,4;3,4;2,4;1,4;1,3;1,2;2,2;3,2;3,3;4,3;4,2;4,1;3,1;3,0;2,0;2,1;1,1;1,0;0,0;0,1;0,2;0,3;0,4;0,5"},
{R:5,C:6,b:"0,3;1,3;4,0",sol:"0,5;0,4;1,4;1,5;2,5;3,5;4,5;4,4;3,4;2,4;2,3;3,3;4,3;4,2;4,1;3,1;3,2;2,2;2,1;1,1;1,2;0,2;0,1;0,0;1,0;2,0;3,0"},
{R:5,C:6,b:"0,5;1,5;2,0;2,5;3,5",sol:"2,3;2,4;3,4;3,3;3,2;2,2;1,2;1,3;1,4;0,4;0,3;0,2;0,1;0,0;1,0;1,1;2,1;3,1;3,0;4,0;4,1;4,2;4,3;4,4;4,5"},
{R:5,C:6,b:"0,2;0,3;1,3;3,4;4,0",sol:"2,1;2,0;3,0;3,1;4,1;4,2;4,3;4,4;4,5;3,5;2,5;1,5;0,5;0,4;1,4;2,4;2,3;3,3;3,2;2,2;1,2;1,1;1,0;0,0;0,1"},
{R:5,C:6,b:"0,5;2,1;2,2;3,4;4,0",sol:"0,0;0,1;1,1;1,0;2,0;3,0;3,1;4,1;4,2;3,2;3,3;4,3;4,4;4,5;3,5;2,5;1,5;1,4;0,4;0,3;0,2;1,2;1,3;2,3;2,4"},
{R:5,C:6,b:"0,0;0,5;1,3;3,2;3,5",sol:"4,5;4,4;4,3;4,2;4,1;4,0;3,0;3,1;2,1;2,0;1,0;1,1;0,1;0,2;1,2;2,2;2,3;3,3;3,4;2,4;2,5;1,5;1,4;0,4;0,3"},
{R:5,C:6,b:"0,3;1,1;1,2;1,3;4,3",sol:"4,2;4,1;4,0;3,0;3,1;3,2;3,3;3,4;4,4;4,5;3,5;2,5;1,5;0,5;0,4;1,4;2,4;2,3;2,2;2,1;2,0;1,0;0,0;0,1;0,2"},
{R:6,C:6,b:"2,5;3,3;4,1;5,5",sol:"5,4;5,3;4,3;4,4;4,5;3,5;3,4;2,4;2,3;1,3;1,4;1,5;0,5;0,4;0,3;0,2;1,2;2,2;3,2;4,2;5,2;5,1;5,0;4,0;3,0;3,1;2,1;2,0;1,0;0,0;0,1;1,1"},
{R:6,C:6,b:"0,5;1,2;3,5;4,2",sol:"3,0;2,0;2,1;1,1;1,0;0,0;0,1;0,2;0,3;0,4;1,4;1,5;2,5;2,4;3,4;3,3;4,3;4,4;4,5;5,5;5,4;5,3;5,2;5,1;5,0;4,0;4,1;3,1;3,2;2,2;2,3;1,3"},
{R:6,C:6,b:"1,2;4,4;5,0;5,1",sol:"5,3;5,4;5,5;4,5;3,5;2,5;1,5;0,5;0,4;1,4;1,3;0,3;0,2;0,1;0,0;1,0;1,1;2,1;2,0;3,0;4,0;4,1;3,1;3,2;2,2;2,3;2,4;3,4;3,3;4,3;4,2;5,2"},
{R:6,C:6,b:"1,3;2,3;4,2;5,0",sol:"3,2;2,2;1,2;0,2;0,3;0,4;0,5;1,5;1,4;2,4;2,5;3,5;3,4;3,3;4,3;4,4;4,5;5,5;5,4;5,3;5,2;5,1;4,1;4,0;3,0;3,1;2,1;2,0;1,0;0,0;0,1;1,1"},
{R:6,C:6,b:"1,0;1,1;2,2;3,2",sol:"2,5;3,5;4,5;5,5;5,4;5,3;5,2;5,1;5,0;4,0;3,0;2,0;2,1;3,1;4,1;4,2;4,3;4,4;3,4;3,3;2,3;2,4;1,4;1,5;0,5;0,4;0,3;1,3;1,2;0,2;0,1;0,0"},
{R:6,C:6,b:"0,1;1,3;4,5;5,5",sol:"0,0;1,0;1,1;1,2;0,2;0,3;0,4;0,5;1,5;1,4;2,4;2,5;3,5;3,4;4,4;5,4;5,3;5,2;5,1;5,0;4,0;4,1;4,2;4,3;3,3;2,3;2,2;3,2;3,1;3,0;2,0;2,1"},
{R:6,C:6,b:"0,2;0,5;1,2;3,1;3,3;4,1;4,4",sol:"3,4;2,4;2,3;1,3;0,3;0,4;1,4;1,5;2,5;3,5;4,5;5,5;5,4;5,3;4,3;4,2;3,2;2,2;2,1;1,1;0,1;0,0;1,0;2,0;3,0;4,0;5,0;5,1;5,2"},
{R:6,C:6,b:"0,5;1,5;2,2;2,3;2,4;2,5;5,0",sol:"0,2;0,3;0,4;1,4;1,3;1,2;1,1;0,1;0,0;1,0;2,0;2,1;3,1;3,0;4,0;4,1;5,1;5,2;4,2;3,2;3,3;4,3;5,3;5,4;5,5;4,5;3,5;3,4;4,4"},
{R:6,C:6,b:"0,0;3,0;3,1;3,2;4,5;5,1;5,5",sol:"5,0;4,0;4,1;4,2;5,2;5,3;5,4;4,4;4,3;3,3;3,4;3,5;2,5;2,4;2,3;2,2;2,1;2,0;1,0;1,1;0,1;0,2;1,2;1,3;0,3;0,4;0,5;1,5;1,4"},
{R:6,C:6,b:"1,1;2,3;2,5;3,1;3,5;5,4;5,5",sol:"2,1;2,2;3,2;3,3;3,4;2,4;1,4;1,5;0,5;0,4;0,3;1,3;1,2;0,2;0,1;0,0;1,0;2,0;3,0;4,0;5,0;5,1;4,1;4,2;5,2;5,3;4,3;4,4;4,5"},
{R:6,C:6,b:"0,5;1,1;1,2;1,3;2,4;4,2;5,2",sol:"4,5;5,5;5,4;5,3;4,3;4,4;3,4;3,5;2,5;1,5;1,4;0,4;0,3;0,2;0,1;0,0;1,0;2,0;3,0;4,0;5,0;5,1;4,1;3,1;2,1;2,2;3,2;3,3;2,3"},
{R:6,C:6,b:"0,2;0,4;0,5;3,2;3,3;3,4;3,5",sol:"5,4;5,5;4,5;4,4;4,3;5,3;5,2;4,2;4,1;5,1;5,0;4,0;3,0;3,1;2,1;2,0;1,0;0,0;0,1;1,1;1,2;2,2;2,3;2,4;2,5;1,5;1,4;1,3;0,3"},
{R:6,C:7,b:"0,0;2,1;2,2;3,6;5,0;5,3",sol:"5,1;5,2;4,2;3,2;3,1;4,1;4,0;3,0;2,0;1,0;1,1;0,1;0,2;1,2;1,3;0,3;0,4;0,5;0,6;1,6;2,6;2,5;1,5;1,4;2,4;2,3;3,3;4,3;4,4;5,4;5,5;5,6;4,6;4,5;3,5;3,4"},
{R:6,C:7,b:"0,0;1,0;2,0;2,1;2,2;3,4",sol:"4,1;5,1;5,0;4,0;3,0;3,1;3,2;3,3;2,3;2,4;2,5;3,5;4,5;4,4;4,3;4,2;5,2;5,3;5,4;5,5;5,6;4,6;3,6;2,6;1,6;0,6;0,5;1,5;1,4;0,4;0,3;1,3;1,2;1,1;0,1;0,2"},
{R:6,C:7,b:"0,2;0,4;1,4;1,6;2,1;2,6",sol:"0,3;1,3;1,2;1,1;0,1;0,0;1,0;2,0;3,0;3,1;3,2;2,2;2,3;3,3;4,3;4,2;4,1;4,0;5,0;5,1;5,2;5,3;5,4;5,5;5,6;4,6;3,6;3,5;4,5;4,4;3,4;2,4;2,5;1,5;0,5;0,6"},
{R:6,C:7,b:"1,3;3,4;3,5;4,1;5,1;5,6",sol:"3,3;2,3;2,2;1,2;0,2;0,3;0,4;0,5;0,6;1,6;1,5;1,4;2,4;2,5;2,6;3,6;4,6;4,5;5,5;5,4;4,4;4,3;5,3;5,2;4,2;3,2;3,1;2,1;1,1;0,1;0,0;1,0;2,0;3,0;4,0;5,0"},
{R:6,C:7,b:"0,0;0,2;1,4;2,1;3,1;3,2",sol:"5,5;5,6;4,6;4,5;3,5;3,6;2,6;2,5;1,5;1,6;0,6;0,5;0,4;0,3;1,3;1,2;2,2;2,3;2,4;3,4;3,3;4,3;4,4;5,4;5,3;5,2;4,2;4,1;5,1;5,0;4,0;3,0;2,0;1,0;1,1;0,1"},
{R:6,C:7,b:"0,4;0,5;0,6;1,0;1,6;4,2",sol:"4,3;5,3;5,2;5,1;5,0;4,0;4,1;3,1;3,0;2,0;2,1;1,1;1,2;2,2;3,2;3,3;2,3;2,4;3,4;4,4;5,4;5,5;5,6;4,6;4,5;3,5;3,6;2,6;2,5;1,5;1,4;1,3;0,3;0,2;0,1;0,0"},
{R:6,C:7,b:"0,2;0,5;0,6;1,5;2,2;2,3;3,6;5,0;5,3",sol:"1,2;1,3;0,3;0,4;1,4;2,4;3,4;3,3;3,2;3,1;2,1;1,1;0,1;0,0;1,0;2,0;3,0;4,0;4,1;5,1;5,2;4,2;4,3;4,4;5,4;5,5;5,6;4,6;4,5;3,5;2,5;2,6;1,6"},
{R:6,C:7,b:"0,0;0,1;0,2;2,4;2,5;3,0;3,2;4,6;5,1",sol:"5,0;4,0;4,1;3,1;2,1;2,0;1,0;1,1;1,2;2,2;2,3;1,3;0,3;0,4;1,4;1,5;0,5;0,6;1,6;2,6;3,6;3,5;3,4;3,3;4,3;4,2;5,2;5,3;5,4;4,4;4,5;5,5;5,6"},
{R:6,C:7,b:"0,0;0,5;0,6;1,0;2,0;2,5;2,6;3,3;4,1",sol:"5,6;5,5;5,4;5,3;4,3;4,4;4,5;4,6;3,6;3,5;3,4;2,4;2,3;2,2;3,2;4,2;5,2;5,1;5,0;4,0;3,0;3,1;2,1;1,1;0,1;0,2;1,2;1,3;0,3;0,4;1,4;1,5;1,6"},
{R:6,C:7,b:"0,0;0,4;1,0;3,1;3,4;3,5;3,6;4,3;4,4",sol:"5,6;4,6;4,5;5,5;5,4;5,3;5,2;5,1;5,0;4,0;3,0;2,0;2,1;2,2;1,2;1,1;0,1;0,2;0,3;1,3;1,4;1,5;0,5;0,6;1,6;2,6;2,5;2,4;2,3;3,3;3,2;4,2;4,1"},
{R:6,C:7,b:"0,1;0,2;1,5;2,5;3,2;3,3;4,0;5,0;5,4",sol:"5,3;5,2;5,1;4,1;4,2;4,3;4,4;3,4;3,5;4,5;5,5;5,6;4,6;3,6;2,6;1,6;0,6;0,5;0,4;0,3;1,3;1,4;2,4;2,3;2,2;1,2;1,1;2,1;3,1;3,0;2,0;1,0;0,0"},
{R:6,C:7,b:"0,3;0,6;2,4;2,5;3,1;3,2;5,1;5,2;5,3",sol:"3,0;2,0;2,1;1,1;1,0;0,0;0,1;0,2;1,2;2,2;2,3;1,3;1,4;0,4;0,5;1,5;1,6;2,6;3,6;4,6;5,6;5,5;5,4;4,4;4,5;3,5;3,4;3,3;4,3;4,2;4,1;4,0;5,0"},
{R:7,C:7,b:"0,0;0,1;2,6;3,2;3,3;3,4;3,6;4,6;6,2",sol:"0,6;1,6;1,5;0,5;0,4;1,4;2,4;2,5;3,5;4,5;4,4;4,3;4,2;4,1;3,1;2,1;2,2;2,3;1,3;0,3;0,2;1,2;1,1;1,0;2,0;3,0;4,0;5,0;6,0;6,1;5,1;5,2;5,3;6,3;6,4;5,4;5,5;6,5;6,6;5,6"},
{R:7,C:7,b:"0,6;2,0;3,4;4,2;5,2;5,3;5,4;5,6;6,6",sol:"5,5;6,5;6,4;6,3;6,2;6,1;6,0;5,0;5,1;4,1;4,0;3,0;3,1;3,2;3,3;4,3;4,4;4,5;4,6;3,6;3,5;2,5;2,6;1,6;1,5;0,5;0,4;0,3;0,2;0,1;0,0;1,0;1,1;2,1;2,2;1,2;1,3;2,3;2,4;1,4"},
{R:7,C:7,b:"2,0;3,1;3,2;5,6;6,0;6,1;6,4;6,5;6,6",sol:"2,4;3,4;3,3;2,3;2,2;2,1;1,1;1,0;0,0;0,1;0,2;1,2;1,3;0,3;0,4;1,4;1,5;0,5;0,6;1,6;2,6;2,5;3,5;3,6;4,6;4,5;5,5;5,4;4,4;4,3;5,3;6,3;6,2;5,2;4,2;4,1;5,1;5,0;4,0;3,0"},
{R:7,C:7,b:"1,3;1,4;3,0;3,3;3,5;3,6;4,0;4,3;6,0",sol:"1,5;2,5;2,6;1,6;0,6;0,5;0,4;0,3;0,2;1,2;1,1;0,1;0,0;1,0;2,0;2,1;3,1;4,1;4,2;3,2;2,2;2,3;2,4;3,4;4,4;4,5;4,6;5,6;6,6;6,5;5,5;5,4;6,4;6,3;5,3;5,2;6,2;6,1;5,1;5,0"},
{R:7,C:7,b:"0,0;1,2;2,4;3,2;5,2;5,3;6,2;6,3;6,4",sol:"0,5;0,6;1,6;1,5;2,5;2,6;3,6;4,6;5,6;6,6;6,5;5,5;5,4;4,4;4,5;3,5;3,4;3,3;4,3;4,2;4,1;5,1;6,1;6,0;5,0;4,0;3,0;3,1;2,1;2,2;2,3;1,3;1,4;0,4;0,3;0,2;0,1;1,1;1,0;2,0"},
{R:7,C:7,b:"0,0;0,1;0,2;1,2;2,4;3,0;4,2;6,0;6,3",sol:"2,5;2,6;1,6;0,6;0,5;1,5;1,4;0,4;0,3;1,3;2,3;2,2;3,2;3,3;3,4;3,5;3,6;4,6;5,6;6,6;6,5;6,4;5,4;5,5;4,5;4,4;4,3;5,3;5,2;6,2;6,1;5,1;5,0;4,0;4,1;3,1;2,1;2,0;1,0;1,1"},
{R:7,C:7,b:"0,0;1,5;2,1;2,5;3,4;3,5;4,2;5,3;5,6;6,2;6,3;6,6",sol:"5,2;5,1;6,1;6,0;5,0;4,0;4,1;3,1;3,0;2,0;1,0;1,1;0,1;0,2;0,3;0,4;0,5;0,6;1,6;2,6;3,6;4,6;4,5;5,5;6,5;6,4;5,4;4,4;4,3;3,3;3,2;2,2;1,2;1,3;2,3;2,4;1,4"},
{R:7,C:7,b:"0,3;1,0;1,1;2,4;2,6;3,4;3,6;4,3;4,4;6,0;6,3;6,4",sol:"0,0;0,1;0,2;1,2;1,3;1,4;0,4;0,5;0,6;1,6;1,5;2,5;3,5;4,5;4,6;5,6;6,6;6,5;5,5;5,4;5,3;5,2;6,2;6,1;5,1;5,0;4,0;3,0;2,0;2,1;3,1;4,1;4,2;3,2;3,3;2,3;2,2"},
{R:7,C:7,b:"0,2;0,6;1,6;2,0;2,6;3,0;3,2;3,6;4,6;5,1;5,5;6,3",sol:"1,0;0,0;0,1;1,1;1,2;1,3;0,3;0,4;0,5;1,5;1,4;2,4;2,5;3,5;4,5;4,4;3,4;3,3;2,3;2,2;2,1;3,1;4,1;4,0;5,0;6,0;6,1;6,2;5,2;4,2;4,3;5,3;5,4;6,4;6,5;6,6;5,6"},
{R:7,C:7,b:"2,6;3,0;3,3;4,2;4,3;4,4;5,4;5,6;6,0;6,1;6,2;6,6",sol:"3,4;2,4;2,3;2,2;3,2;3,1;4,1;4,0;5,0;5,1;5,2;5,3;6,3;6,4;6,5;5,5;4,5;4,6;3,6;3,5;2,5;1,5;1,6;0,6;0,5;0,4;1,4;1,3;0,3;0,2;1,2;1,1;2,1;2,0;1,0;0,0;0,1"},
{R:7,C:7,b:"0,5;0,6;1,0;1,3;1,6;2,0;2,1;2,2;4,1;4,2;6,5;6,6",sol:"5,5;5,6;4,6;4,5;4,4;4,3;5,3;5,4;6,4;6,3;6,2;5,2;5,1;6,1;6,0;5,0;4,0;3,0;3,1;3,2;3,3;2,3;2,4;3,4;3,5;3,6;2,6;2,5;1,5;1,4;0,4;0,3;0,2;1,2;1,1;0,1;0,0"},
{R:7,C:7,b:"0,2;0,3;1,2;1,5;4,0;4,5;4,6;5,6;6,0;6,1;6,2;6,6",sol:"2,1;1,1;0,1;0,0;1,0;2,0;3,0;3,1;4,1;4,2;3,2;2,2;2,3;1,3;1,4;0,4;0,5;0,6;1,6;2,6;3,6;3,5;2,5;2,4;3,4;3,3;4,3;4,4;5,4;5,5;6,5;6,4;6,3;5,3;5,2;5,1;5,0"}];

/* الطريق الوحيد — ٥٦ مرحلة مولّدة ومتحقَّق منها، رسم بإصبع واحد */

/* ---- شاشة المراحل المشتركة لكل لعبة فيها مراحل ---- */
function levelsList(cfg){
  var wrap=document.createElement('div');wrap.className='orlvs';
  var CH=cfg.chunk||50,total=cfg.total,i,start;
  for(start=1;start<=total;start+=CH){
    var end=Math.min(total,start+CH-1);
    var head=document.createElement('div');head.className='orlvh';
    head.textContent='المراحل '+ad(start)+'–'+ad(end);
    wrap.appendChild(head);
    var g=document.createElement('div');g.className='orlv';
    for(i=start;i<=end;i++){(function(i){
      var b=document.createElement('button');b.textContent=ad(i);
      if(i>cfg.done){b.className='lock';b.disabled=true}
      else if(i===cfg.current)b.className='on';
      else b.className='done';
      b.onclick=function(){cfg.onPick(i)};
      g.appendChild(b);
    })(i)}
    wrap.appendChild(g);
  }
  setTimeout(function(){try{var on=wrap.querySelector('.on');if(on&&on.scrollIntoView)on.scrollIntoView({block:'center'})}catch(e){}},40);
  return wrap;
}

var onlyroad={
 id:'onlyroad',name:'الطريق الوحيد',
 icon:'<path d="M12 3v18M8 6l4-3 4 3M8 18l4 3 4-3"/>',
 start:function(root){
  var KEY='roz.onlyroad.prog';
  var P={max:1};
  try{var raw=localStorage.getItem(KEY);if(raw){var o=JSON.parse(raw);if(o&&o.max)P.max=o.max}}catch(e){}
  if(!P.max||P.max<1)P.max=1;
  var lv=Math.min(P.max,OR_TOTAL);
  var R,C,blocked,startCell,openN,path=[],ph='play',screen='play',msg='',bad=false,drag=false;
  var gridEl=null,svgEl=null,hudEl=null,msgEl=null,barEl=null,rootEl=null;

  function save(){try{localStorage.setItem(KEY,JSON.stringify({max:P.max}))}catch(e){}}
  function K(r,c){return r+','+c}
  function isB(r,c){return !!blocked[K(r,c)]}
  function at(r,c){for(var i=0;i<path.length;i++)if(path[i][0]===r&&path[i][1]===c)return i;return -1}
  function inside(r,c){return r>=0&&c>=0&&r<R&&c<C}
  function vib(ms){try{if(navigator.vibrate)navigator.vibrate(ms)}catch(e){}}

  function load(n){
    lv=Math.max(1,Math.min(n,OR_TOTAL));
    var L=orLevel(lv);R=L.R;C=L.C;
    blocked={};
    if(L.b)L.b.split(';').forEach(function(s){if(!s)return;var a=s.split(',');blocked[a[0]+','+a[1]]=1});
    var s0=L.sol.split(';')[0].split(',');
    startCell=[+s0[0],+s0[1]];
    openN=R*C-Object.keys(blocked).length;
    path=[];ph='play';screen='play';msg='';bad=false;drag=false;
  }

  var HOUSE='<svg viewBox="0 0 40 40"><path d="M5 20 L20 6 L35 20" fill="none" stroke="#c99a35" stroke-width="4.5" stroke-linecap="round"/><rect x="9" y="19" width="22" height="16" fill="#c99a35" stroke="#3a2a05" stroke-width="2.5"/><rect x="17" y="25" width="7" height="10" fill="#fffdf5"/></svg>';
  var TREE='<svg viewBox="0 0 40 40"><rect x="17" y="25" width="6" height="11" fill="#8b5a2b"/><circle cx="20" cy="17" r="11" fill="#2f9e6f"/><circle cx="12" cy="21" r="7" fill="#279061"/><circle cx="28" cy="21" r="7" fill="#279061"/></svg>';

  function tipFrom(p){
    var o=[];
    [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){
      var r=p[0]+d[0],c=p[1]+d[1];
      if(!inside(r,c)||isB(r,c)||at(r,c)>=0)return;
      o.push([r,c]);
    });
    return o;
  }

  function sync(){
    if(!gridEl)return;
    var on={};path.forEach(function(p){on[K(p[0],p[1])]=1});
    var head=path[path.length-1];
    for(var i=0;i<gridEl.children.length;i++){
      var el=gridEl.children[i];
      if(!el||!el.getAttribute)continue;
      var rr=el.getAttribute('data-r');
      if(rr===null)continue;
      var r=+rr,c=+el.getAttribute('data-c');
      el.className='orc';
      if(isB(r,c))el.classList.add('tree');
      else if(r===startCell[0]&&c===startCell[1])el.classList.add('house');
      else if(on[K(r,c)])el.classList.add('v');
      if(head&&r===head[0]&&c===head[1]&&path.length>1)el.classList.add('cur');
    }
    var pts=[];
    for(var k=0;k<path.length;k++)pts.push((path[k][1]+0.5).toFixed(2)+' '+(path[k][0]+0.5).toFixed(2));
    if(svgEl)svgEl.innerHTML=pts.length>1?'<polyline points="'+pts.join(' ')+'" fill="none" stroke="#157f6f" stroke-width="0.34" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>':'';
    if(hudEl)hudEl.textContent=ad(path.length)+' من '+ad(openN)+' مربع';
    if(barEl)barEl.firstChild.style.width=Math.round(path.length/openN*100)+'%';
    if(msgEl){msgEl.textContent=msg;msgEl.style.color=bad?'var(--danger,#b3402f)':'var(--gold2)'}
  }

  function say(t,b){msg=t;bad=!!b}

  function push(p){
    path.push(p);say('');
    if(path.length===openN){win();return}
    if(tipFrom(p).length===0){say('وصلت لطريق مسدود. دوس «تراجع» وارجع خطوة.',true);vib(30)}
    sync();
  }

  function moveTo(r,c){
    if(ph!=='play'||!path.length)return;
    var guard=0;
    while(guard++<200){
      var last=path[path.length-1];
      if(last[0]===r&&last[1]===c)return;
      var dr=r-last[0],dc=c-last[1],steps=[];
      if(Math.abs(dr)>=Math.abs(dc)){
        if(dr)steps.push([last[0]+(dr>0?1:-1),last[1]]);
        if(dc)steps.push([last[0],last[1]+(dc>0?1:-1)]);
      }else{
        if(dc)steps.push([last[0],last[1]+(dc>0?1:-1)]);
        if(dr)steps.push([last[0]+(dr>0?1:-1),last[1]]);
      }
      var moved=false;
      for(var i=0;i<steps.length;i++){
        var s=steps[i];
        if(!inside(s[0],s[1])||isB(s[0],s[1])||at(s[0],s[1])>=0)continue;
        if(Math.abs(s[0]-last[0])+Math.abs(s[1]-last[1])!==1)continue;
        push(s);moved=true;break;
      }
      if(!moved){say('مش ممكن تعدي من هنا.',true);vib(25);return}
      if(ph!=='play')return;
    }
  }

  function cellFromPoint(x,y){
    if(!gridEl||!gridEl.children.length)return null;
    var gb=gridEl.getBoundingClientRect();
    if(!gb.width)return null;
    if(x<gb.left-6||x>gb.right+6||y<gb.top-6||y>gb.bottom+6)return null;
    var w=(gb.width-5*(C-1))/C;
    var c=Math.floor((x-gb.left)/(w+5)),r=Math.floor((y-gb.top)/(w+5));
    if(c<0)c=0;if(c>C-1)c=C-1;if(r<0)r=0;if(r>R-1)r=R-1;
    return [r,c];
  }

  function win(){
    ph='win';
    if(lv+1>P.max){P.max=lv+1;save()}
    vib([20,40,20]);
    screen='win';render();
  }

  function btn(label,cls,fn){
    var b=document.createElement('button');
    b.className=cls||'gbtn';b.textContent=label;b.onclick=fn;return b;
  }

  function render(){
    root.innerHTML='';
    var w=document.createElement('div');w.className='gw';

    var top=document.createElement('div');top.className='gbar';
    var left=document.createElement('b');
    left.textContent=(screen==='levels')?'اختار مرحلة':('المرحلة '+ad(lv)+' من '+ad(OR_TOTAL));
    top.appendChild(left);
    var rgt=document.createElement('div');rgt.style.cssText='display:flex;gap:6px';
    if(screen==='play')rgt.appendChild(btn('المراحل','gbtn',function(){screen='levels';render()}));
    else if(screen==='levels')rgt.appendChild(btn('رجوع','gbtn',function(){screen='play';render()}));
    top.appendChild(rgt);
    w.appendChild(top);

    if(screen==='levels'){
      var st=document.createElement('div');st.className='orlgn';
      st.textContent='خلصت '+ad(Math.max(0,P.max-1))+' مرحلة من '+ad(OR_TOTAL)+' — اللي جاي: '+ad(Math.min(OR_TOTAL,P.max));
      w.appendChild(st);
      w.appendChild(levelsList({total:OR_TOTAL,done:P.max,current:lv,onPick:function(i){load(i);render()}}));
      root.appendChild(w);return;
    }

    if(screen==='win'){
      var card=document.createElement('div');
      card.style.cssText='border:1px solid var(--line);background:var(--card);border-radius:14px;padding:18px 14px;text-align:center;margin:6px 0';
      var ic=document.createElement('div');
      ic.style.cssText='width:52px;height:52px;border-radius:50%;background:var(--tint);display:grid;place-items:center;margin:0 auto 10px';
      ic.innerHTML='<svg viewBox="0 0 24 24" style="width:30px;height:30px"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="#157f6f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      card.appendChild(ic);
      var t=document.createElement('div');t.textContent='تمام! المرحلة '+ad(lv)+' خلصت';
      t.style.cssText='font-size:17px;font-weight:900;color:var(--text);margin-bottom:4px';
      var s=document.createElement('div');s.textContent='قطعت '+ad(openN)+' مربع من غير ما تعدّي على شجرة';
      s.style.cssText='font-size:12.5px;font-weight:800;color:var(--muted);margin-bottom:14px';
      card.appendChild(t);card.appendChild(s);
      var col=document.createElement('div');col.style.cssText='display:flex;flex-direction:column;gap:8px';
      if(lv<OR_TOTAL){
        var nb=btn('المرحلة الجاية ('+ad(lv+1)+')','gbtn',function(){load(lv+1);render()});
        nb.style.cssText='background:var(--gold);border-color:var(--gold2);color:var(--onGold);padding:12px';
        col.appendChild(nb);
      }else{
        var dn=document.createElement('div');dn.textContent='خلصت كل المراحل. جامد!';
        dn.style.cssText='font-size:13px;font-weight:900;color:var(--accent)';col.appendChild(dn);
      }
      col.appendChild(btn('أعيدها','gbtn',function(){load(lv);render()}));
      col.appendChild(btn('كل المراحل','gbtn',function(){screen='levels';render()}));
      card.appendChild(col);
      w.appendChild(card);root.appendChild(w);return;
    }

    var hud=document.createElement('div');
    hud.style.cssText='display:flex;justify-content:space-between;font-size:12px;font-weight:800;color:var(--muted);margin-bottom:5px';
    hudEl=document.createElement('span');hudEl.textContent=ad(path.length)+' من '+ad(openN)+' مربع';
    var hint=document.createElement('span');hint.textContent='اسحب من البيت';
    hud.appendChild(hint);hud.appendChild(hudEl);w.appendChild(hud);

    var bar=document.createElement('div');bar.className='orbar';
    barEl=document.createElement('i');bar.appendChild(barEl);w.appendChild(bar);
    barEl=bar;

    var board=document.createElement('div');board.className='orboard';
    gridEl=document.createElement('div');gridEl.className='orgrid';
    gridEl.style.gridTemplateColumns='repeat('+C+',1fr)';
    for(var r=0;r<R;r++)for(var c=0;c<C;c++){
      var el=document.createElement('div');
      el.className='orc';el.setAttribute('data-r',r);el.setAttribute('data-c',c);
      if(r===startCell[0]&&c===startCell[1])el.innerHTML=HOUSE;
      else if(isB(r,c))el.innerHTML=TREE;
      gridEl.appendChild(el);
    }
    svgEl=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svgEl.setAttribute('viewBox','0 0 '+C+' '+R);
    svgEl.setAttribute('preserveAspectRatio','none');
    svgEl.setAttribute('style','position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none');
    gridEl.appendChild(svgEl);
    board.appendChild(gridEl);
    w.appendChild(board);

    msgEl=document.createElement('div');msgEl.className='gmsg';w.appendChild(msgEl);

    var row=document.createElement('div');
    row.style.cssText='display:flex;gap:8px;justify-content:center;margin-top:8px';
    row.appendChild(btn('تراجع','gbtn',function(){if(path.length){path.pop();say('');sync()}}));
    row.appendChild(btn('من الأول','gbtn',function(){path=[];say('');sync()}));
    w.appendChild(row);

    gridEl.addEventListener('pointerdown',function(e){
      if(ph!=='play')return;
      var t=cellFromPoint(e.clientX,e.clientY);if(!t)return;
      try{gridEl.setPointerCapture(e.pointerId)}catch(err){}
      var pi=at(t[0],t[1]);
      if(pi>=0){path=path.slice(0,pi+1);say('');drag=pi===path.length-1;sync();try{e.preventDefault()}catch(err){};return}
      if(!path.length){
        if(t[0]===startCell[0]&&t[1]===startCell[1]){path=[[t[0],t[1]]];say('');drag=true;sync()}
        else{say('ابدأ من البيت',true);vib(25)}
      }else{drag=true;moveTo(t[0],t[1])}
      try{e.preventDefault()}catch(err){}
    },{passive:false});
    gridEl.addEventListener('pointermove',function(e){
      if(!drag||ph!=='play')return;
      var t=cellFromPoint(e.clientX,e.clientY);if(!t)return;
      var last=path[path.length-1];
      if(last&&last[0]===t[0]&&last[1]===t[1])return;
      moveTo(t[0],t[1]);
      try{e.preventDefault()}catch(err){}
    },{passive:false});
    function up(){drag=false}
    gridEl.addEventListener('pointerup',up);
    gridEl.addEventListener('pointercancel',up);

    root.appendChild(w);
    sync();
    if(!msg)say('اسحب من البيت على كل المربعات مرة واحدة، والشجر ممنوع.');
    sync();
  }

  rootEl=root;
  load(lv);render();
  root.__or={get path(){return path.slice()},get lv(){return lv},get sol(){return orLevel(lv).sol},get C(){return C}};
 }
};

/* ---------- الفرق بين صورتين ---------- */
var diffgame={
 id:'diff',name:'الفرق بين صورتين',
 icon:'<circle cx="11" cy="11" r="6"/><path d="M15.5 15.5L21 21"/>',
 start:function(root){
  var W=320,H=160;
  root.innerHTML='<div class="gw"><div class="gbar"><span id="dfC"></span><span style="display:flex;gap:6px"><button class="gbtn" id="dfZoom">تكبير</button><button class="gbtn" id="dfNew">صورة جديدة</button></span></div>'+
    '<div class="dfw" id="dfW"><div class="dfp" id="dfA"></div><div class="dfp" id="dfB"></div></div>'+
    '<div class="gmsg" id="dfMsg"></div></div>';
  var pa=root.querySelector('#dfA'),pb=root.querySelector('#dfB'),
      msg=root.querySelector('#dfMsg'),cnt=root.querySelector('#dfC');
  var D=[],items=[],mut=[],found=[],wrong=0,sa=null,sb=null;

  var COLS=['#c8503f','#2f9e6f','#c99a35','#4f7cc4','#8a5fa8','#d97b3f','#3f9bbf'];
  var TYPES=['tree','house','balloon','flower','star','bird','bush','kite'];
  var SLOTS=[[36,44],[96,44],[156,44],[216,44],[276,44],[36,82],[96,82],[156,82],[216,82],[276,82],[36,116],[96,116],[156,116],[216,116],[276,116]];

  function rnd(n){return Math.floor(Math.random()*n)}
  function pick(a){return a[rnd(a.length)]}

  function shape(it){
    var x=it.x,y=it.y,c=it.c,s=it.s||1;
    if(it.t==='tree')return '<rect x="'+(x-3*s).toFixed(1)+'" y="'+(y-2*s).toFixed(1)+'" width="'+(6*s).toFixed(1)+'" height="'+(18*s).toFixed(1)+'" fill="#8a6a45"/><circle cx="'+x+'" cy="'+(y-8*s).toFixed(1)+'" r="'+(13*s).toFixed(1)+'" fill="'+c+'"/>';
    if(it.t==='house')return '<rect x="'+(x-14*s).toFixed(1)+'" y="'+(y-10*s).toFixed(1)+'" width="'+(28*s).toFixed(1)+'" height="'+(20*s).toFixed(1)+'" fill="#f0e6cf" stroke="#d9cba6"/><path d="M'+(x-18*s).toFixed(1)+' '+(y-10*s).toFixed(1)+' L'+x+' '+(y-24*s).toFixed(1)+' L'+(x+18*s).toFixed(1)+' '+(y-10*s).toFixed(1)+'z" fill="'+c+'"/>';
    if(it.t==='balloon')return '<line x1="'+x+'" y1="'+(y-6*s).toFixed(1)+'" x2="'+(x+2).toFixed(1)+'" y2="'+(y+14*s).toFixed(1)+'" stroke="#8a6a45" stroke-width="1.6"/><ellipse cx="'+x+'" cy="'+(y-14*s).toFixed(1)+'" rx="'+(10*s).toFixed(1)+'" ry="'+(12*s).toFixed(1)+'" fill="'+c+'"/>';
    if(it.t==='flower')return '<line x1="'+x+'" y1="'+y+'" x2="'+x+'" y2="'+(y+14*s).toFixed(1)+'" stroke="#2f9e6f" stroke-width="2"/><circle cx="'+x+'" cy="'+y+'" r="'+(6*s).toFixed(1)+'" fill="'+c+'"/><circle cx="'+x+'" cy="'+y+'" r="'+(2.4*s).toFixed(1)+'" fill="#fffdf5"/>';
    if(it.t==='star')return '<path d="M'+x+' '+(y-12*s).toFixed(1)+' L'+(x+3.6*s).toFixed(1)+' '+(y-4*s).toFixed(1)+' L'+(x+12*s).toFixed(1)+' '+(y-4*s).toFixed(1)+' L'+(x+5.5*s).toFixed(1)+' '+(y+1*s).toFixed(1)+' L'+(x+7.5*s).toFixed(1)+' '+(y+9*s).toFixed(1)+' L'+x+' '+(y+4*s).toFixed(1)+' L'+(x-7.5*s).toFixed(1)+' '+(y+9*s).toFixed(1)+' L'+(x-5.5*s).toFixed(1)+' '+(y+1*s).toFixed(1)+' L'+(x-12*s).toFixed(1)+' '+(y-4*s).toFixed(1)+' L'+(x-3.6*s).toFixed(1)+' '+(y-4*s).toFixed(1)+'z" fill="'+c+'"/>';
    if(it.t==='bird')return '<path d="M'+(x-12*s).toFixed(1)+' '+y+' q'+(6*s).toFixed(1)+' '+(-8*s).toFixed(1)+' '+(12*s).toFixed(1)+' 0 q'+(6*s).toFixed(1)+' '+(-8*s).toFixed(1)+' '+(12*s).toFixed(1)+' 0" stroke="'+c+'" stroke-width="'+(2.6*s).toFixed(1)+'" fill="none" stroke-linecap="round"/>';
    if(it.t==='bush')return '<circle cx="'+(x-8*s).toFixed(1)+'" cy="'+y+'" r="'+(9*s).toFixed(1)+'" fill="'+c+'"/><circle cx="'+(x+8*s).toFixed(1)+'" cy="'+y+'" r="'+(9*s).toFixed(1)+'" fill="'+c+'"/><circle cx="'+x+'" cy="'+(y-6*s).toFixed(1)+'" r="'+(11*s).toFixed(1)+'" fill="'+c+'"/>';
    if(it.t==='kite')return '<path d="M'+x+' '+(y-14*s).toFixed(1)+' L'+(x+11*s).toFixed(1)+' '+y+' L'+x+' '+(y+14*s).toFixed(1)+' L'+(x-11*s).toFixed(1)+' '+y+'z" fill="'+c+'"/><path d="M'+x+' '+(y+14*s).toFixed(1)+' q4 6 -2 10" stroke="#8a6a45" stroke-width="1.4" fill="none"/>';
    return '';
  }

  var theme='day',stars=[];
  function bg(){
    var s2='';
    if(theme==='sea'){
      s2+='<rect width="'+W+'" height="'+H+'" fill="#cfe6f2"/>';
      s2+='<circle cx="292" cy="24" r="13" fill="#e6c169"/>';
      s2+='<rect y="96" width="'+W+'" height="26" fill="#a8d8e8"/>';
      s2+='<path d="M0 96 q20 -5 40 0 q20 5 40 0 q20 -5 40 0 q20 5 40 0 q20 -5 40 0 q20 5 40 0 q20 -5 40 0" fill="#bfe4f0"/>';
      s2+='<rect y="120" width="'+W+'" height="40" fill="#efe3c6"/>';
    }else if(theme==='night'){
      s2+='<rect width="'+W+'" height="'+H+'" fill="#2c3f63"/>';
      for(var i=0;i<stars.length;i++)s2+='<circle cx="'+stars[i][0]+'" cy="'+stars[i][1]+'" r="1.8" fill="#f3f0d8" opacity=".9"/>';
      s2+='<circle cx="288" cy="26" r="13" fill="#f3f0d8"/><circle cx="294" cy="22" r="12" fill="#2c3f63"/>';
      s2+='<rect y="118" width="'+W+'" height="42" fill="#3b4f70"/>';
      s2+='<path d="M0 118 q40 -8 80 0 q40 8 80 0 q40 -8 80 0 q40 8 80 0" fill="#334665"/>';
    }else{
      s2+='<rect width="'+W+'" height="'+H+'" fill="#cfe6f2"/>';
      s2+='<circle cx="292" cy="24" r="13" fill="#e6c169"/>';
      s2+='<rect y="118" width="'+W+'" height="42" fill="#e9dcc0"/>';
      s2+='<path d="M0 118 q40 -10 80 0 q40 10 80 0 q40 -10 80 0 q40 10 80 0" fill="#dfd0ad"/>';
    }
    return s2;
  }
  function scene(v){
    var s2='<svg viewBox="0 0 '+W+' '+H+'" xmlns="http://www.w3.org/2000/svg">';
    s2+=bg();
    for(var i=0;i<items.length;i++){
      var it=items[i],m=mut[i];
      if(m==='gone'&&v==='b')continue;
      var cp={t:it.t,x:it.x,y:it.y,c:it.c,s:it.s};
      if(m==='color'&&v==='b')cp.c=it.c2;
      if(m==='size'&&v==='b')cp.s=it.s*0.62;
      if(m==='move'&&v==='b')cp.x=it.x+15;
      s2+=shape(cp);
    }
    s2+='</svg>';
    return s2;
  }

  function nf(){var n=0;for(var i=0;i<D.length;i++)if(found[i])n++;return n}
  function paintCnt(){cnt.textContent='لقيت '+ad(nf())+' من '+ad(D.length)}
  function mark(i){
    found[i]=true;
    [sa,sb].forEach(function(sv){
      if(!sv)return;
      var c=document.createElementNS('http://www.w3.org/2000/svg','circle');
      c.setAttribute('cx',D[i].x);c.setAttribute('cy',D[i].y);c.setAttribute('r',D[i].r);
      c.setAttribute('fill','none');c.setAttribute('stroke','#2f9e6f');c.setAttribute('stroke-width','3');
      sv.appendChild(c);
    });
    paintCnt();
    msg.textContent=(nf()===D.length)?'لقيتهم كلهم!':'صح، ده واحد منهم';
    if(nf()===D.length){try{if(navigator.vibrate)navigator.vibrate([20,40,20])}catch(e){}}
  }
  function flash(el){el.classList.add('bad');setTimeout(function(){el.classList.remove('bad')},260)}
  function bind(el){
    el.onclick=function(e){
      var svg=el.querySelector('svg');if(!svg)return;
      var r=svg.getBoundingClientRect();
      var x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
      for(var i=0;i<D.length;i++){
        if(found[i])continue;
        var dx=x-D[i].x,dy=y-D[i].y;
        if(Math.sqrt(dx*dx+dy*dy)<=D[i].r+10){mark(i);return}
      }
      wrong++;flash(el);msg.textContent='مش هنا — جرّب تاني';
      try{if(navigator.vibrate)navigator.vibrate(25)}catch(e2){}
    };
  }

  var zoomed=false,which='a';
  function applyZoom(){
    var w=root.querySelector('#dfW');
    w.classList.toggle('dfzoom',zoomed);
    pa.style.display=(!zoomed||which==='a')?'':'none';
    pb.style.display=(!zoomed||which==='b')?'':'none';
    root.querySelector('#dfZoom').textContent=zoomed?(which==='a'?'الصورة التانية':'الصورة الأولى'):'تكبير';
    if(zoomed)try{w.scrollLeft=0}catch(e){}
  }
  function toggleZoom(){
    if(!zoomed){zoomed=true;which='a'}
    else if(which==='a'){which='b'}
    else{zoomed=false;which='a'}
    applyZoom();
  }

  function newGame(){
    items=[];mut=[];D=[];wrong=0;
    theme=['day','sea','night'][rnd(3)];
    stars=[];
    if(theme==='night'){for(var q2=0;q2<9;q2++)stars.push([8+rnd(300),6+rnd(100)])}
    var slots=SLOTS.slice();
    for(var i=slots.length-1;i>0;i--){var j=rnd(i+1),t=slots[i];slots[i]=slots[j];slots[j]=t}
    var n=8+rnd(2);
    for(var k=0;k<n;k++){
      var c=pick(COLS),c2=pick(COLS.filter(function(z){return z!==c}));
      items.push({t:pick(TYPES),x:slots[k][0],y:slots[k][1],c:c,c2:c2,s:1});
      mut.push('');
    }
    var idx=items.map(function(_,i){return i});
    for(var q=idx.length-1;q>0;q--){var p=rnd(q+1),tmp=idx[q];idx[q]=idx[p];idx[p]=tmp}
    var kinds=['color','gone','size','move','color'];
    for(var d=0;d<5&&d<idx.length;d++){
      var ii=idx[d];
      mut[ii]=kinds[d];
      D.push({x:items[ii].x+(kinds[d]==='move'?8:0),y:items[ii].y,r:24*items[ii].s});
    }
    found=D.map(function(){return false});
    pa.innerHTML=scene('a');pb.innerHTML=scene('b');
    sa=pa.querySelector('svg');sb=pb.querySelector('svg');
    bind(pa);bind(pb);paintCnt();
    msg.textContent='في ٥ فروق بين الصورتين — دوس على أي فرق في أي صورة';
  }
  root.querySelector('#dfNew').onclick=function(){zoomed=false;which='a';newGame();applyZoom()};
  root.querySelector('#dfZoom').onclick=toggleZoom;
  root.__df={get diffs(){return D.map(function(d){return {x:d.x,y:d.y}})},get found(){return found.slice()},get wrong(){return wrong},zoom:toggleZoom};
  newGame();applyZoom();
 }
};

/* ---------- طرف مضحكة ---------- */
var jokes=[
 {q:"واحد صاحي من النوم بدري جدًا، سألوه ليه؟",a:"قال: عشان ألحق أنام تاني."},
 {q:"الأستاذ للتلميذ: إنت ليه جاي متأخر؟",a:"عشان الطريق كان زحمة. الأستاذ: ولو كنت جاي بدري؟ التلميذ: كان الطريق فاضي."},
 {q:"واحد بيقول لمراته: إنتي عارفة إن الفلوس مش بتجيب السعادة؟",a:"قالتله: طب هات الفلوس وأنا هجيب السعادة."},
 {q:"واحد راح للدكتور قاله: كل ما أشرب شاي أحس إني عايز أنام.",a:"قاله الدكتور: طب اشرب قهوة. قاله: ليه؟ قاله: عشان أنا دكتور باطنة، والشاي مش تخصصي."},
 {q:"بخيل جاله ضيف، قاله: تحب تشرب إيه؟",a:"قاله الضيف: مية. قاله: لو عايز حاجة تانية قولي، بس مفيش."},
 {q:"واحد سأل صاحبه: إنت عندك ذاكرة حديد؟",a:"قاله: آه. قاله: طيب قلتلي إيه امبارح؟ قاله: قلتلي إن عندك ذاكرة حديد."},
 {q:"واحد دخل امتحان، سألوه: إيه أهم حاجة في الكورة؟",a:"قال: الجون. قالوا: وبعدين؟ قال: مفيش، الجون وبس."},
 {q:"واحد بيقول لصاحبه: أنا مبسوط جدًا النهاردة.",a:"قاله: ليه؟ قاله: عشان بكرة هيكون النهاردة برضه."},
 {q:"الولد لأمه: أنا مش عايز أروح المدرسة.",a:"قالتله: ليه يا حبيبي؟ قال: عشان المدرسين بيسألوا أسئلة. قالت: ودي مشكلة؟ قال: أيوه، أنا اللي بسأل."},
 {q:"واحد راح يشتري عربية، قال للبياع: دي بتجري كام؟",a:"قاله البياع: دي بتجري كتير، بس لو جريت وراها مش هتلحقها."},
 {q:"واحد صاحي لقي نفسه في المستشفى، سأل الممرضة: أنا جيت هنا إزاي؟",a:"قالتله: إنت نمت في الشغل. قال: يعني جابوني هنا يشتغلوا؟"},
 {q:"واحد قال لصاحبه: أنا قلت لمراتي إنها أحلى واحدة في الدنيا.",a:"قاله: وهي صدقت؟ قال: لأ، قالتلي إنت كداب، بس أنا بحبك."},
 {q:"مدرس سأل التلميذ: إيه أسرع حاجة في الدنيا؟",a:"قال: الفلوس، بتخلص قبل ما تحس."},
 {q:"واحد لقي شغله بقى من البيت، فرح جدًا.",a:"بعد شهر قال: أنا عايز أرجع الشغل تاني، عشان أقدر أرتاح."},
 {q:"واحد بيقول لأخوه: أنا شفت في المنام إني غني.",a:"قاله: وإيه عملت؟ قال: صحيت."},
 {q:"واحد سأل جاره: إنت بتحط مية في الشاي ولا شاي في المية؟",a:"قاله: أنا بحط سكر، والباقي بييجي لوحده."},
 {q:"واحد بيقول للدكتور: يا دكتور، أنا بنسى كل حاجة.",a:"قاله الدكتور: من إمتي؟ قاله: من إمتي إيه؟"},
 {q:"تلميذ سأل الأستاذ: هو ممكن أتكلم مع اللي جنبي؟",a:"قاله: لأ. قال: طيب ممكن أسأله سؤال؟"},
 {q:"واحد ركب تاكسي، قال للسواق: عايز أروح أسرع طريق.",a:"قاله: طيب اركب قدام."},
 {q:"واحد قال لصاحبه: أنا بقيت بفكر قبل ما أتكلم.",a:"قاله: وبعدين؟ قال: لقيت إن أحسن حاجة إني أسكت."},
 {q:"واحد بيقول لمراته: أنا مش بحب الطبخ.",a:"قالتله: ولا أنا، بس إحنا الاتنين بنحب ناكل."},
 {q:"واحد سألوه: إنت بتحب القطة اللي عندك؟",a:"قال: آه، بس هي بتحب الأكل أكتر مني."}
];
var jokesGame={
 id:'jokes',name:'طرف مضحكة',
 icon:'<circle cx="12" cy="12" r="8"/><path d="M9 10h.01M15 10h.01M8.5 14.5a4.5 4.5 0 0 0 7 0"/>',
 start:function(root){
  var order=[],i=0,shown=false;
  root.innerHTML='<div class="gw"><div class="gbar"><span id="jkC"></span><button class="gbtn" id="jkNew">اخلط الطرف</button></div>'+
    '<div class="jk"><div class="jkq" id="jkQ"></div><div class="jka" id="jkA"></div></div>'+
    '<div class="jkrow"><button class="gbtn" id="jkShow">قول النكتة</button><button class="gbtn" id="jkNext">طرفة تانية</button></div>'+
    '<div class="gmsg" id="jkMsg"></div></div>';
  var qEl=root.querySelector('#jkQ'),aEl=root.querySelector('#jkA'),cEl=root.querySelector('#jkC'),
      msg=root.querySelector('#jkMsg');
  function shuffle(){
    order=[];for(var k=0;k<jokes.length;k++)order.push(k);
    for(var k=order.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1));var t=order[k];order[k]=order[j];order[j]=t}
    i=0;
  }
  function paint(){
    var j=jokes[order[i]];
    qEl.textContent=j.q;
    aEl.textContent=shown?j.a:'';
    aEl.style.display=shown?'block':'none';
    cEl.textContent=ad(i+1)+' من '+ad(jokes.length);
    msg.textContent='';
  }
  root.querySelector('#jkShow').onclick=function(){
    if(shown)return;
    shown=true;aEl.textContent=jokes[order[i]].a;aEl.style.display='block';
  };
  root.querySelector('#jkNext').onclick=function(){
    i=(i+1)%order.length;if(i===0)shuffle();shown=false;paint();
  };
  root.querySelector('#jkNew').onclick=function(){shuffle();shown=false;paint()};
  root.__jk={get i(){return i},get shown(){return shown},get n(){return jokes.length}};
  shuffle();shown=false;paint();
  msg.textContent='دوس «قول النكتة» تعرف آخرها';
 }
};

/* ---------- كرة قدم ---------- */
var football={
 id:'football',name:'كرة قدم',
 icon:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M12 4v16M4 12h16"/><circle cx="12" cy="12" r="3"/>',
 start:function(root){
  var NZ=5,shots=[],shot=0,busy=false,kz=2;
  root.innerHTML='<div class="gw"><div class="gbar"><span id="fbSc"></span><button class="gbtn" id="fbNew">من الأول</button></div>'+
    '<div class="fbg" id="fbGoal"><div class="fbball" id="fbBall"></div>'+
    '<div class="fbk" id="fbK"><div class="h"></div><div class="b"></div><div class="l"></div><div class="l2"></div></div></div>'+
    '<div class="fbsh" id="fbSh"></div><div class="gmsg" id="fbMsg"></div></div>';
  var goal=root.querySelector('#fbGoal'),keeper=root.querySelector('#fbK'),
      ball=root.querySelector('#fbBall'),shEl=root.querySelector('#fbSh'),
      sc=root.querySelector('#fbSc'),msg=root.querySelector('#fbMsg');
  for(var i=0;i<NZ;i++){
    var z=document.createElement('div');z.className='fbz';z.setAttribute('data-z',i);
    (function(i){z.onclick=function(){shoot(i)}})(i);
    goal.insertBefore(z,keeper);
  }
  function keeperPos(z,dive){
    var w=goal.clientWidth||300,zw=w/NZ;
    keeper.style.left=Math.round(zw*z+zw/2-17)+'px';
    if(dive)keeper.style.transform='translateY(-6px)';
  }
  function paint(){
    var g=0;for(var i=0;i<shots.length;i++)if(shots[i]==='g')g++;
    sc.textContent='جون '+ad(g)+' من '+ad(shot);
    var h='';
    for(var i=0;i<NZ;i++){
      var c='';
      if(i<shots.length)c=shots[i]==='g'?'g':'s';
      h+='<i class="'+c+'"></i>';
    }
    shEl.innerHTML=h;
  }
  function newGame(){
    shots=[];shot=0;busy=false;kz=Math.floor(Math.random()*NZ);
    keeperPos(kz,false);keeper.style.transform='none';
    ball.style.left='50%';ball.style.bottom='4px';ball.style.opacity='1';
    paint();msg.textContent='صوّب بعيد عن الحارس — لو اتلمسها بقت صدّة';
  }
  function shoot(z){
    if(busy||shot>=NZ)return;
    busy=true;shot++;
    var dive=Math.random()<0.5?(kz+(Math.random()<0.5?-1:1)):kz;
    if(dive<0)dive=0;if(dive>NZ-1)dive=NZ-1;
    var zw=(goal.clientWidth||300)/NZ;
    ball.style.left=Math.round(zw*z+zw/2-7)+'px';
    ball.style.bottom='96px';
    keeperPos(dive,true);
    var saved=(dive===z);
    shots.push(saved?'s':'g');
    paint();
    msg.textContent=saved?'اتصدت! الحارس لحقها':'جون! 🎉';
    kz=Math.floor(Math.random()*NZ);
    setTimeout(function(){
      keeper.style.transform='none';keeperPos(kz,false);
      ball.style.opacity='0';
      setTimeout(function(){
        ball.style.transition='none';ball.style.bottom='4px';ball.style.left='50%';ball.style.opacity='1';
        setTimeout(function(){ball.style.transition='all .3s ease'},40);
        if(shot>=NZ){
          var g=0;for(var i=0;i<shots.length;i++)if(shots[i]==='g')g++;
          msg.textContent='خلصت الماتش: '+ad(g)+' من '+ad(NZ)+(g===NZ?' — كلها جون 🏆':'');
        }
        busy=false;
      },320);
    },520);
  }
  root.querySelector('#fbNew').onclick=newGame;
  root.__fb={get shots(){return shots.slice()},shoot:shoot};
  newGame();
 }
};

/* ---------- الهوكي الهوائي ---------- */
var hockey={
 id:'airhockey',name:'الهوكي الهوائي',
 icon:'<circle cx="12" cy="12" r="3"/><path d="M4 8h16M4 16h16"/>',
 start:function(root){
  var W=300,H=400,GOAL=110,TO=3;
  root.innerHTML='<div class="gw"><div class="gbar"><span id="ahSc"></span><button class="gbtn" id="ahNew">من الأول</button></div>'+
    '<canvas class="ahrink" id="ahC" width="300" height="400"></canvas><div class="gmsg" id="ahMsg"></div></div>';
  var cv=root.querySelector('#ahC'),ctx=cv.getContext('2d'),
      sc=root.querySelector('#ahSc'),msg=root.querySelector('#ahMsg');
  var CS=getComputedStyle(document.documentElement);
  function v(n,f){var x=CS.getPropertyValue(n).trim();return x||f}
  var C_BG=v('--card','#fffdf7'),C_LINE=v('--line','#ddd'),C_GOLD='#e3bb52',C_RED='#c8503f',
      C_PUCK=v('--text','#3b342a'),C_TXT=v('--muted','#8b8b8b');
  var puck,me,ai,score,over,running=false,raf=null;
  function reset(keepScore){
    puck={x:W/2,y:H/2,vx:0,vy:0,r:9};
    me={x:W/2,y:H-52,r:22};
    ai={x:W/2,y:52,r:22};
    if(!keepScore)score={p:0,a:0};
    over=false;
    sc.textContent=ad(score.p)+' - '+ad(score.a);
    paint();
  }
  function serve(dir){
    puck.x=W/2;puck.y=H/2;
    puck.vx=(Math.random()<0.5?-1:1)*1.6;
    puck.vy=dir*(2.4+Math.random()*0.8);
  }
  function paint(){
    ctx.clearRect(0,0,W,H);
    ctx.fillStyle=C_BG;ctx.fillRect(0,0,W,H);
    ctx.strokeStyle=C_LINE;ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(0,H/2);ctx.lineTo(W,H/2);ctx.stroke();
    ctx.beginPath();ctx.arc(W/2,H/2,46,0,Math.PI*2);ctx.stroke();
    ctx.fillStyle=C_LINE;
    ctx.fillRect(W/2-GOAL/2,0,GOAL,5);
    ctx.fillRect(W/2-GOAL/2,H-5,GOAL,5);
    ctx.beginPath();ctx.arc(ai.x,ai.y,ai.r,0,Math.PI*2);ctx.fillStyle=C_RED;ctx.fill();
    ctx.beginPath();ctx.arc(me.x,me.y,me.r,0,Math.PI*2);ctx.fillStyle=C_GOLD;ctx.fill();
    ctx.beginPath();ctx.arc(puck.x,puck.y,puck.r,0,Math.PI*2);ctx.fillStyle=C_PUCK;ctx.fill();
    ctx.fillStyle=C_TXT;ctx.font='bold 13px system-ui,sans-serif';ctx.textAlign='center';
    ctx.fillText('إنت',me.x,me.y+4);ctx.font='bold 11px system-ui,sans-serif';ctx.fillText('الكمبيوتر',ai.x,ai.y-ai.r-7);
  }
  function step(dt){
    if(over)return;
    var f=Math.pow(0.995,dt*60);
    puck.x+=puck.vx*dt*60;puck.y+=puck.vy*dt*60;
    puck.vx*=f;puck.vy*=f;
    if(puck.x<puck.r){puck.x=puck.r;puck.vx=Math.abs(puck.vx)}
    if(puck.x>W-puck.r){puck.x=W-puck.r;puck.vx=-Math.abs(puck.vx)}
    if(puck.y<puck.r){
      if(Math.abs(puck.x-W/2)<GOAL/2){goal('p');return}
      puck.y=puck.r;puck.vy=Math.abs(puck.vy);
    }
    if(puck.y>H-puck.r){
      if(Math.abs(puck.x-W/2)<GOAL/2){goal('a');return}
      puck.y=H-puck.r;puck.vy=-Math.abs(puck.vy);
    }
    ai.x+=(puck.x-ai.x)*0.045;
    ai.x=Math.max(ai.r,Math.min(W-ai.r,ai.x));
    if(puck.y<H/2)ai.y=Math.max(ai.r,Math.min(H/2-ai.r,puck.y+34));
    hit(me);hit(ai);
    var spd=Math.sqrt(puck.vx*puck.vx+puck.vy*puck.vy);
    if(spd<0.5){puck.vx*=1.03;puck.vy*=1.03}
    paint();
  }
  function hit(p){
    var dx=puck.x-p.x,dy=puck.y-p.y,d=Math.sqrt(dx*dx+dy*dy),min=p.r+puck.r;
    if(d<min&&d>0){
      var nx=dx/d,ny=dy/d;
      puck.x=p.x+nx*min;puck.y=p.y+ny*min;
      var vn=puck.vx*nx+puck.vy*ny;
      puck.vx=puck.vx-2*vn*nx;puck.vy=puck.vy-2*vn*ny;
      puck.vx+=nx*1.4;puck.vy+=ny*1.4;
    }
  }
  function goal(who){
    if(who==='p')score.p++;else score.a++;
    sc.textContent=ad(score.p)+' - '+ad(score.a);
    if(score.p>=TO||score.a>=TO){
      over=true;
      msg.textContent=(score.p>score.a)?'كسبت الماتش 🏆':'خسرت الماتش — جرّب تاني';
      paint();return;
    }
    msg.textContent=(who==='p')?'جون ليك!':'الكمبيوتر جاب جون';
    paint();
    setTimeout(function(){reset(true);serve(who==='p'?-1:1);paint()},900);
  }
  function loop(){
    step(1/60);
    raf=requestAnimationFrame(loop);
  }
  function start(){
    reset(false);serve(Math.random()<0.5?-1:1);msg.textContent='حرّك إيدك في النص التحتاني وهي بتلعب لوحدها';
    if(!running){running=true;raf=requestAnimationFrame(loop)}
  }
  function move(e){
    var r=cv.getBoundingClientRect();
    var x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
    me.x=Math.max(me.r,Math.min(W-me.r,x));
    me.y=Math.max(H/2+me.r,Math.min(H-me.r,y));
    if(!running)paint();
  }
  cv.addEventListener('pointermove',function(e){try{e.preventDefault()}catch(err){}move(e)});
  cv.addEventListener('pointerdown',function(e){try{e.preventDefault()}catch(err){}move(e)});
  root.querySelector('#ahNew').onclick=start;
  root.__ah={get score(){return {p:score.p,a:score.a}},get puck(){return{x:puck.x,y:puck.y,vx:puck.vx,vy:puck.vy}},
    get me(){return{x:me.x,y:me.y}},step:step,start:start,setMe:function(x,y){me.x=x;me.y=y}};
  start();
 }
};

/* ---------- قطع خلية النحل ---------- */
var honeycomb={
 id:'honeycomb',name:'قطع خلية النحل',
 icon:'<path d="M12 3l6 3.5v7L12 17l-6-3.5v-7z"/>',
 start:function(root){
  var NC=6,NR=6,W=52,H=46,DX=W*0.75,DY=H,
      COL=['#e3bb52','#c8503f','#2f9e6f','#8fb6ff'],score=0,over=false;
  var cols=[],els=[];
  root.innerHTML='<div class="gw"><div class="gbar"><span id="hcSc"></span><button class="gbtn" id="hcNew">من الأول</button></div>'+
    '<div class="hcw" id="hcWrap"></div><div class="gmsg" id="hcMsg"></div></div>';
  var wrap=root.querySelector('#hcWrap'),msg=root.querySelector('#hcMsg'),sc=root.querySelector('#hcSc');
  function newBoard(){
    cols=[];score=0;over=false;
    for(var c=0;c<NC;c++){
      var col=[];
      for(var i=0;i<NR;i++)col.push(Math.floor(Math.random()*COL.length));
      cols.push(col);
    }
    paint();msg.textContent='دوس على خليتين متجاورين بنفس اللون أو أكتر عشان تمسحهم';
  }
  function pos(c,i){
    return {x:c*DX,y:(NR-1-i)*DY+(c%2)*(DY/2)};
  }
  function cellAt(c,i){return cols[c]&&cols[c][i]!==undefined?cols[c][i]:-1}
  function neighbours(c,i){
    var out=[],p=pos(c,i);
    for(var cc=Math.max(0,c-1);cc<=Math.min(NC-1,c+1);cc++)
      for(var ii=Math.max(0,i-1);ii<=Math.min(NR-1,i+1);ii++){
        if(cc===c&&ii===i)continue;
        var q=pos(cc,ii),d=Math.sqrt((q.x-p.x)*(q.x-p.x)+(q.y-p.y)*(q.y-p.y));
        if(d<53)out.push([cc,ii]);
      }
    return out;
  }
  function group(c,i){
    var col=cellAt(c,i);
    if(col<0)return [];
    var seen={},stack=[[c,i]],out=[];
    while(stack.length){
      var cur=stack.pop(),k=cur[0]+','+cur[1];
      if(seen[k])continue;
      if(cellAt(cur[0],cur[1])!==col)continue;
      seen[k]=1;out.push(cur);
      var nb=neighbours(cur[0],cur[1]);
      for(var j=0;j<nb.length;j++)if(!seen[nb[j][0]+','+nb[j][1]])stack.push(nb[j]);
    }
    return out;
  }
  function anyGroup(){
    for(var c=0;c<NC;c++)for(var i=0;i<cols[c].length;i++){
      if(cols[c][i]>=0&&group(c,i).length>=2)return true;
    }
    return false;
  }
  function paint(){
    wrap.style.width=(NC*DX+W)+'px';
    wrap.style.height=(NR*DY+DY/2)+'px';
    wrap.innerHTML='';els=[];
    for(var c=0;c<NC;c++)for(var i=0;i<cols[c].length;i++){
      var v=cols[c][i];if(v<0)continue;
      var d=document.createElement('div');d.className='hc';
      var p=pos(c,i);
      d.style.left=Math.round(p.x)+'px';d.style.top=Math.round(p.y)+'px';
      d.style.background=COL[v];
      (function(c,i){d.onclick=function(){tap(c,i)}})(c,i);
      wrap.appendChild(d);
    }
    var total=0;for(var c=0;c<NC;c++)total+=cols[c].length;
    sc.textContent='مسحت '+ad(score)+' · فاضل '+ad(total);
  }
  function tap(c,i){
    if(over)return;
    var g=group(c,i);
    if(g.length<2){msg.textContent='محتاج خليتين متجاورين على الأقل بنفس اللون';return}
    var byCol={};
    g.forEach(function(x){(byCol[x[0]]=byCol[x[0]]||[]).push(x[1])});
    for(var cc2 in byCol){
      var idxs=byCol[cc2].slice().sort(function(a,b){return b-a});
      for(var j=0;j<idxs.length;j++)cols[+cc2].splice(idxs[j],1);
    }
    score+=g.length*g.length;
    paint();
    msg.textContent='مسحت '+ad(g.length)+' خلية';
    if(!anyGroup()){
      over=true;
      var left=0;for(var c2=0;c2<NC;c2++)left+=cols[c2].length;
      msg.textContent=left===0?'مسحت الخلية كلها 🎉':'خلصت — مسحت '+ad(score)+' وفاضل '+ad(left);
    }
  }
  root.querySelector('#hcNew').onclick=newBoard;
  root.__hc={get cols(){return cols.map(function(c){return c.slice()})},get score(){return score},
    tap:tap,group:group,anyGroup:anyGroup};
  newBoard();
 }
};

/* ---------- مغامرات زين و لين ---------- */
var zainlien={
 id:'zainlien',name:'مغامرات زين و لين',
 icon:'<circle cx="9" cy="9" r="3"/><circle cx="16" cy="14" r="3"/><path d="M4 20c1-3 3-4 5-4M13 6c1-2 3-2 4 0"/>',
 start:function(root){
  var S={
   start:{t:'زين ولين لقوا في الدولاب القديم خريطة مرسومة بإيد، وفي آخرها صندوق تحت الشجرة الكبيرة في الجنينة.',
     c:[['نطلع الجنينة على طول','garden'],['نسأل ستو الأول','setto']]},
   setto:{t:'ستو قالت: ده صندوق جدكم. خدوا المفتاح الصغير ده، وخدوا بالكم من البير اللي في نص الطريق.',
     c:[['ناخد المفتاح وننزل','gardenKey'],['نأجل المغامرة ونلعب في البيت','home']]},
   garden:{t:'الهوا بيلعب في ورق الشجر. الشجرة الكبيرة بعيدة، والطريق ليها فيه بير قديم بيتلّمع في النور.',
     c:[['نلف حوالين البير','around'],['نبص جوه البير الأول','well']]},
   gardenKey:{t:'المفتاح في جيب زين بيدق مع كل خطوة. الشجرة الكبيرة قصادهم، والبير في النص بينهم وبينها.',
     c:[['نروح على طول للشجرة','around'],['نبص جوه البير الأول','well']]},
   around:{t:'تحت الشجرة فيه صندوق خشب صغير، عليه قفل نحاسي ومكتوب عليه حرف الجد.',
     c:[['نفتحه','open']]},
   well:{t:'جوه البير عملة قديمة لامعة، بس السلم خشب قديم ومش مطمن.',
     c:[['ننزل نجيب العملة','coin'],['نسيبه ونرجع للشجرة','around']]},
   open:{t:'',c:[]},
   coin:{t:'زين نزل الأول ولين ماسكة السلم. طلّعوا العملة، ولقوا معاها ورق مطوي فيه رسمة صندوق تاني.',c:[]},
   home:{t:'قعدوا يلعبوا في البيت، والخريطة رجعت الدولاب تاني. المغامرة استنت لحد بكرة.',c:[]},
   win:{t:'',c:[]}
  };
  var cur='start',steps=0;
  root.innerHTML='<div class="gw"><div class="gbar"><span id="zlS"></span><button class="gbtn" id="zlNew">من الأول</button></div>'+
    '<div class="zl"><div class="zlp" id="zlT"></div><div class="zlc" id="zlC"></div></div>'+
    '<div class="zlt" id="zlHint"></div></div>';
  var tEl=root.querySelector('#zlT'),cEl=root.querySelector('#zlC'),
      sEl=root.querySelector('#zlS'),hint=root.querySelector('#zlHint');
  function go(id){
    cur=id;steps++;
    var n=S[id],txt=n.t;
    var end=false;
    if(id==='open'){
      end=true;
      txt='المفتاح لف مرة واحدة... الصندوق اتفتح! جواه خريطة تانية ورسالة من الجد: «اللي يدوّر يلاقي».';
    }
    tEl.textContent=txt;
    cEl.innerHTML='';
    var choices=n.c||[];
    if(choices.length){
      choices.forEach(function(ch){
        var b=document.createElement('button');b.className='gbtn';b.textContent=ch[0];
        b.onclick=function(){go(ch[1])};
        cEl.appendChild(b);
      });
    }else{
      var done=(id==='open'||id==='win');
      var b2=document.createElement('button');b2.className='gbtn';
      b2.textContent=done?'جرّب طريق تاني':'من الأول';
      b2.onclick=function(){go('start');steps=0;paint()};
      cEl.appendChild(b2);
    }
    sEl.textContent='خطوة '+ad(Math.max(1,steps));
    hint.textContent=(choices.length?'اختار طريقك':'خلصت الحكاية — جرّب طريق تاني');
  }
  function paint(){steps=0;go('start');steps=0;sEl.textContent='خطوة ١'}
  root.querySelector('#zlNew').onclick=paint;
  root.__zl={get at(){return cur},get steps(){return steps},get nodes(){return Object.keys(S)},get data(){return S},go:go};
  paint();
 }
};

window.ROZ_GAMES=[
 football,
 zainlien,
 jokesGame,
 photopuzzle,
 honeycomb,
 blocks,
 sudoku,
 secret,
 cross,
 nonogram,
 onlyroad,
 flow,
 diffgame,
 c4,
 wordle,
 fourwords,
 hockey,
 rings,
 piano,
 xo,
];
})();
