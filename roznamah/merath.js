/* ============================================================
   روزنامة — حاسبة الميراث (الفرائض)
   ============================================================ */
(function(){
"use strict";
var AR='٠١٢٣٤٥٦٧٨٩';
function ad(n){return String(n).replace(/[0-9]/g,function(d){return AR[+d]})}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t}return a||1}
function F(n,d){if(d<0){n=-n;d=-d}var g=gcd(n,d);return {n:n/g,d:d/g}}
function add(a,b){return F(a.n*b.d+b.n*a.d,a.d*b.d)}
function mul(a,b){return F(a.n*b.n,a.d*b.d)}
function sub(a,b){return F(a.n*b.d-b.n*a.d,a.d*b.d)}
function isZero(a){return a.n===0}
function gt(a,b){return a.n*b.d>b.n*a.d}
function frac(f){return ad(f.n)+'/'+ad(f.d)}
function pct(f){var v=f.n*100/f.d;return ad(v.toFixed(1).replace('.','٫'))+'٪'}

var HEIRS=[
  ['husband','الزوج',1],
  ['wives','الزوجات',1],
  ['father','الأب',1],
  ['mother','الأم',1],
  ['sons','الأبناء',1],
  ['daughters','البنات',1],
  ['gsons','أبناء الابن',1],
  ['gdaughters','بنات الابن',1],
  ['fbro','الإخوة الأشقاء',1],
  ['fsist','الأخوات الشقيقات',1],
  ['pbro','الإخوة لأب',1],
  ['psist','الأخوات لأب',1],
  ['mat','الإخوة لأم',1],
  ['gfather','الجد (أب الأب)',1],
  ['gmother','الجدة',1]
];
var NAMES={};HEIRS.forEach(function(h){NAMES[h[0]]=h[1]});

function calc(h){
  var out={},notes=[];
  var desc=h.sons+h.daughters+h.gsons+h.gdaughters>0;
  var maleDesc=h.sons+h.gsons>0;
  var father=!!h.father, gfather=!h.father&&!!h.gfather;
  var sibAll=h.fbro+h.fsist+h.pbro+h.psist+h.mat;
  // الحالات اللي فيها خلاف بين المذاهب
  if(gfather&&sibAll>0)return {error:'الحالة دي — جد مع إخوة — فيها خلاف بين المذاهب في القسمة، ومش هحسبها هنا. اسأل عالم أو دار إفتاء.'};
  // الزوجية
  if(h.husband)out.husband=F(1,desc?4:2);
  if(h.wives>0)out.wives=F(1,desc?8:4);
  // الأم
  if(h.mother){
    var umari=!desc&&sibAll<2&&(h.husband||h.wives>0)&&(father||gfather);
    if(umari)out.mother='UMAR';
    else out.mother=F(1,(desc||sibAll>=2)?6:3);
  }
  // الجد/الأب والأبناء: الفروض
  var asaba=null; // {key, share}
  if(maleDesc){
    if(father)out.father=F(1,6);
    if(gfather)out.gfather=F(1,6);
  }
  // الأبناء أو أبناء الابن: عصبة ٢:١
  if(h.sons>0){
    asaba={type:'children',sons:h.sons,daughters:h.daughters};
  }else if(h.daughters>0){
    out.daughters=F(h.daughters===1?1:2,h.daughters===1?2:3);
  }
  if(!asaba){
    if(h.gsons>0)asaba={type:'gchildren',sons:h.gsons,daughters:h.gdaughters};
    else if(h.gdaughters>0&&h.sons===0&&h.daughters===0)out.gdaughters=F(h.gdaughters===1?1:2,h.gdaughters===1?2:3);
  }
  // الأب أو الجد لما مفيش ابن ذكر
  if(!maleDesc&&(father||gfather)){
    var key=father?'father':'gfather';
    if(desc){ // بنات بس: سدس + الباقي
      out[key]=F(1,6);
      if(!asaba)asaba={type:'father',key:key};
    }else{
      asaba={type:'father',key:key};
    }
  }
  // الإخوة لأم
  if(h.mat>0&&!desc&&!father&&!gfather){
    out.mat=h.mat===1?F(1,6):F(1,3);
  }
  // الأشقاء
  if(!desc&&!father&&!gfather){
    if(h.fbro>0){
      if(!asaba)asaba={type:'sibs',key:'fbro',bro:h.fbro,sist:h.fsist};
    }else if(h.fsist>0){
      if(!asaba)out.fsist=F(h.fsist===1?1:2,h.fsist===1?2:3);
    }
    // لأب: لو مفيش شقيق شقيق أو شقيقة شقيقة
    if(h.fbro===0&&h.fsist===0){
      if(h.pbro>0){ if(!asaba)asaba={type:'sibs',key:'pbro',bro:h.pbro,sist:h.psist}; }
      else if(h.psist>0){ if(!asaba)out.psist=F(h.psist===1?1:2,h.psist===1?2:3); }
    }
  }
  // الجدة
  if(h.gmother>0&&h.mother===0)out.gmother=F(1,6);

  // جمع الفروض
  var total=F(0,1);
  for(var k in out){if(k==='mother'&&out[k]==='UMAR')continue;if(out[k])total=add(total,out[k])}

  // حالة العمرية: الأم ثلث الباقي بعد الزوجية
  if(out.mother==='UMAR'){
    var spouse=F(0,1);
    if(out.husband)spouse=add(spouse,out.husband);
    if(out.wives)spouse=add(spouse,out.wives);
    var rest=sub(F(1,1),spouse);
    out.mother=mul(rest,F(1,3));
    total=add(total,out.mother);
  }

  // عول: لو الفروض أكتر من واحد — بنعرض بمقام أصل المسألة
  if(gt(total,F(1,1))){
    var L=1,keys=[];
    for(var ka in out){if(out[ka]&&typeof out[ka]==='object'){keys.push(ka);L=L*out[ka].d/gcd(L,out[ka].d)}}
    var nums={},S=0;
    keys.forEach(function(k){var f=out[k];var n=f.n*(L/f.d);nums[k]=n;S+=n});
    keys.forEach(function(k){out[k]={n:nums[k],d:S}});
    notes.push('الحالة فيها عول: أصل المسألة '+ad(L)+' واترفع لـ'+ad(S)+' لأن مجموع الفروض '+ad(S)+'/'+ad(L)+' من التركة، فكل نصيب اتقسم على '+ad(S)+'.');
    total=F(1,1);
  }

  // الباقي
  var residue=sub(F(1,1),total);
  if(asaba&&!isZero(residue)){
    if(asaba.type==='children'||asaba.type==='gchildren'){
      var boys=asaba.sons,girls=asaba.daughters,parts=boys*2+girls;
      if(parts>0){
        if(boys>0)out[asaba.type==='children'?'sons':'gsons']=mul(residue,F(2*boys,parts));
        if(girls>0)out[asaba.type==='children'?'daughters':'gdaughters']=mul(residue,F(girls,parts));
      }
    }else if(asaba.type==='father'){
      out[asaba.key]=add(out[asaba.key]||F(0,1),residue);
    }else if(asaba.type==='sibs'){
      var b=asaba.bro,s=asaba.sist,ps=b*2+s;
      if(ps>0){
        if(b>0)out[asaba.key]=mul(residue,F(2*b,ps));
        if(s>0)out[asaba.key==='fbro'?'fsist':'psist']=mul(residue,F(s,ps));
      }
    }
  }else if(!isZero(residue)){
    // رد على أصحاب الفروض ما عدا الزوجين
    var elig={},sumElig=F(0,1);
    for(var k3 in out){
      if(!out[k3]||typeof out[k3]!=='object')continue;
      if(k3==='husband'||k3==='wives')continue;
      elig[k3]=out[k3];sumElig=add(sumElig,out[k3]);
    }
    if(!isZero(sumElig)){
      notes.push('الباقي بعد الفروض '+frac(residue)+'، واترد على أصحاب الفروض (ما عدا الزوج/الزوجة) بنسبة فروضهم.');
      for(var k4 in elig)out[k4]=add(out[k4],mul(residue,F(elig[k4].n*sumElig.d,elig[k4].d*sumElig.n)));
    }else{
      notes.push('الباقي '+frac(residue)+' مالوش وارث من الورثة اللي فوق، فبيروح لبيت المال.');
    }
  }
  var list=[];
  for(var k5 in out){
    if(!out[k5]||typeof out[k5]!=='object')continue;
    list.push({key:k5,name:NAMES[k5]||k5,f:out[k5]});
  }
  list.sort(function(a,b){return b.f.n*a.f.d-a.f.n*b.f.d});
  return {list:list,notes:notes};
}

function row(id,label){
  return '<div class="row"><label>'+label+'</label><input id="mr_'+id+'" data-num="1" inputmode="numeric" value="0"></div>';
}
function html(){
  var rows=HEIRS.map(function(h){return row(h[0],h[1])}).join('');
  return '<div class="card"><div class="ttl">حاسبة الميراث</div>'+
    '<div class="row"><label>قيمة التركة (اختياري)</label><input id="mr_estate" data-num="1" inputmode="numeric" value="0"></div>'+
    '<div class="muted" style="margin:10px 0 4px">اكتب عدد كل وارث موجود، وسيب الباقي صفر.</div>'+
    rows+
    '<button class="btn" id="mrCalc" style="width:100%;margin-top:10px">احسب الأنصبة</button>'+
    '<div id="mrOut"></div>'+
    '<div class="muted" style="margin-top:10px">الحساب على الفروض والعصبة والعول والرد للحالات العادية. الوصية والدين بتتخصم من التركة قبل القسمة. لو الحالة فيها جد مع إخوة، أو وصية، أو حمل، أو خنثى — اسأل عالم أو دار إفتاء.</div></div>';
}
function bind(){
  var b=document.getElementById('mrCalc');if(!b)return;
  var estEl=document.getElementById('mr_estate');
  if(window.ROZ_numInput)window.ROZ_numInput(estEl);
  HEIRS.forEach(function(x){var e=document.getElementById('mr_'+x[0]);if(window.ROZ_numInput)window.ROZ_numInput(e)});
  b.onclick=function(){
    var h={},est=estEl&&estEl.__val?estEl.__val():(+(estEl&&estEl.value)||0);
    HEIRS.forEach(function(x){var e=document.getElementById('mr_'+x[0]);h[x[0]]=Math.max(0,Math.round(e&&e.__val?e.__val():(parseInt(e.value||'0',10)||0)))});
    var out=document.getElementById('mrOut');
    var r=calc(h);
    if(r.error){out.className='zout on';out.innerHTML='<div class="zres">'+r.error+'</div>';return}
    if(!r.list.length){out.className='zout on';out.innerHTML='<div class="zres">مفيش وارث بالنسب اللي فوق.</div>';return}
    var rows=r.list.map(function(x){
      var money=est>0?('<b>'+ad(Math.round(est*x.f.n/x.f.d))+'</b>'):'';
      return '<div class="zline"><span>'+x.name+'</span><b>'+frac(x.f)+' · '+pct(x.f)+'</b></div>'+
        (est>0?'<div class="zline"><span style="opacity:.7">من التركة</span><b>'+money+'</b></div>':'');
    }).join('');
    var notes=r.notes.map(function(n){return '<div class="muted" style="margin-top:6px">'+n+'</div>'}).join('');
    out.className='zout on';
    out.innerHTML=rows+notes;
  };
}
window.ROZ_MERATH=calc;
window.ROZ_TOOLS.push({id:'merath',name:'حاسبة الميراث',cat:'islamiyat',
  icon:'<path d="M12 3v18M5 8h14M7 8l-3 6a3 3 0 0 0 6 0zM17 8l-3 6a3 3 0 0 0 6 0z"/>',
  render:html,bind:bind});
})();
