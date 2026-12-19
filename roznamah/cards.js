/* ============================================================
   صور وبطاقات — صانع بطاقات معايدة جوه روزنامة
   كل حاجة مرسومة هنا بكود (canvas)، مفيش صور مستعارة.
   المناسبات في مصفوفة OCC، وكل مناسبة ليها مجموعة تصاميم.
   ============================================================ */
(function(){
"use strict";
var W=1080,H=1080;
var FONT='"Noto Kufi Arabic","Segoe UI",Tahoma,system-ui,sans-serif';

/* ---------- أساسيات الرسم ---------- */
function rr(c,x,y,w,h,r){
  c.beginPath();
  c.moveTo(x+r,y);c.lineTo(x+w-r,y);c.quadraticCurveTo(x+w,y,x+w,y+r);
  c.lineTo(x+w,y+h-r);c.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
  c.lineTo(x+r,y+h);c.quadraticCurveTo(x,y+h,x,y+h-r);
  c.lineTo(x,y+r);c.quadraticCurveTo(x,y,x+r,y);c.closePath();
}
function seeded(seed){var s=(seed*9301+49297)%233280;return function(){s=(s*9301+49297)%233280;return s/233280}}

function crescent(c,x,y,r,color){
  c.save();c.beginPath();
  c.arc(x,y,r,0,Math.PI*2,false);
  c.arc(x+r*0.52,y-r*0.2,r*0.86,0,Math.PI*2,true);
  c.fillStyle=color;c.fill('evenodd');c.restore();
}
function starShape(c,x,y,r,color,rot){
  c.save();c.beginPath();
  for(var i=0;i<10;i++){
    var a=(rot||0)-Math.PI/2+i*Math.PI/5, rad=i%2?r*0.45:r;
    var px=x+Math.cos(a)*rad, py=y+Math.sin(a)*rad;
    i?c.lineTo(px,py):c.moveTo(px,py);
  }
  c.closePath();c.fillStyle=color;c.fill();c.restore();
}
function sparkle(c,x,y,r,color){
  c.save();c.beginPath();
  c.moveTo(x,y-r);c.quadraticCurveTo(x+r*0.18,y-r*0.18,x+r,y);
  c.quadraticCurveTo(x+r*0.18,y+r*0.18,x,y+r);
  c.quadraticCurveTo(x-r*0.18,y+r*0.18,x-r,y);
  c.quadraticCurveTo(x-r*0.18,y-r*0.18,x,y-r);
  c.closePath();c.fillStyle=color;c.fill();c.restore();
}
function lantern(c,x,y,h,color,glow){
  var w=h*0.6;
  c.save();
  c.strokeStyle=color;c.lineWidth=Math.max(2,h*0.018);c.globalAlpha=.55;
  c.beginPath();c.moveTo(x,y-h*0.98);c.lineTo(x,y-h*0.6);c.stroke();
  c.globalAlpha=1;
  c.fillStyle=color;
  c.beginPath();c.ellipse(x,y-h*0.52,w*0.2,w*0.15,0,Math.PI,0);c.fill();
  c.beginPath();
  c.moveTo(x-w*0.34,y-h*0.46);c.lineTo(x+w*0.34,y-h*0.46);
  c.lineTo(x+w*0.5,y+h*0.26);c.lineTo(x-w*0.5,y+h*0.26);c.closePath();c.fill();
  c.beginPath();
  c.moveTo(x-w*0.2,y+h*0.26);c.lineTo(x+w*0.2,y+h*0.26);
  c.lineTo(x+w*0.14,y+h*0.42);c.lineTo(x-w*0.14,y+h*0.42);c.closePath();c.fill();
  if(glow){
    c.fillStyle=glow;
    c.beginPath();c.ellipse(x,y-h*0.1,w*0.19,h*0.25,0,0,Math.PI*2);c.fill();
    c.globalAlpha=.25;
    c.beginPath();c.ellipse(x,y-h*0.1,w*0.34,h*0.38,0,0,Math.PI*2);c.fill();
  }
  c.restore();
}
function balloon(c,x,y,rx,ry,color){
  c.save();
  c.fillStyle=color;
  c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill();
  c.beginPath();c.moveTo(x,y+ry*0.96);c.lineTo(x-rx*0.2,y+ry+rx*0.28);c.lineTo(x+rx*0.2,y+ry+rx*0.28);c.closePath();c.fill();
  c.strokeStyle=color;c.globalAlpha=.6;c.lineWidth=Math.max(2,rx*0.07);
  c.beginPath();c.moveTo(x,y+ry+rx*0.28);
  c.quadraticCurveTo(x+rx*0.55,y+ry+rx*1.15,x,y+ry+rx*2.0);c.stroke();
  c.restore();
}
function flower(c,x,y,r,petal,center){
  c.save();
  for(var i=0;i<8;i++){
    var a=i*Math.PI/4;
    c.beginPath();
    c.ellipse(x+Math.cos(a)*r*0.52,y+Math.sin(a)*r*0.52,r*0.44,r*0.24,a,0,Math.PI*2);
    c.fillStyle=petal;c.fill();
  }
  c.beginPath();c.arc(x,y,r*0.32,0,Math.PI*2);c.fillStyle=center;c.fill();
  c.restore();
}
function heartShape(c,x,y,r,color){
  c.save();c.fillStyle=color;c.beginPath();
  c.moveTo(x,y+r*0.78);
  c.bezierCurveTo(x-r*1.5,y-r*0.35,x-r*0.55,y-r*1.25,x,y-r*0.32);
  c.bezierCurveTo(x+r*0.55,y-r*1.25,x+r*1.5,y-r*0.35,x,y+r*0.78);
  c.closePath();c.fill();c.restore();
}
function mosque(c,x,y,r,color){
  c.save();c.fillStyle=color;
  c.fillRect(x-r*0.92,y-r*0.05,r*1.84,r*0.86);
  c.beginPath();c.arc(x,y-r*0.05,r*0.7,Math.PI,0);c.fill();
  c.beginPath();c.moveTo(x,y-r*0.95);c.lineTo(x-r*0.07,y-r*0.72);c.lineTo(x+r*0.07,y-r*0.72);c.closePath();c.fill();
  [-1,1].forEach(function(s){
    c.fillRect(x+s*r*1.12-r*0.075,y-r*0.68,r*0.15,r*1.49);
    c.beginPath();
    c.moveTo(x+s*r*1.12,y-r*0.88);c.lineTo(x+s*r*1.12-r*0.14,y-r*0.66);
    c.lineTo(x+s*r*1.12+r*0.14,y-r*0.66);c.closePath();c.fill();
  });
  c.restore();
}
function capShape(c,x,y,r,color){
  c.save();c.fillStyle=color;
  c.beginPath();
  c.moveTo(x,y-r*0.52);c.lineTo(x+r*0.98,y-r*0.04);c.lineTo(x,y+r*0.44);c.lineTo(x-r*0.98,y-r*0.04);
  c.closePath();c.fill();
  c.beginPath();rr(c,x-r*0.4,y+r*0.06,r*0.8,r*0.4,r*0.1);c.fill();
  c.strokeStyle=color;c.lineWidth=r*0.05;
  c.beginPath();c.moveTo(x+r*0.86,y-r*0.02);c.lineTo(x+r*0.86,y+r*0.52);c.stroke();
  c.beginPath();c.arc(x+r*0.86,y+r*0.58,r*0.09,0,Math.PI*2);c.fill();
  c.restore();
}
function confetti(c,seed,colors,count,alpha){
  var rnd=seeded(seed);
  c.save();c.globalAlpha=alpha||0.85;
  for(var i=0;i<count;i++){
    var x=rnd()*W,y=rnd()*H,s=6+rnd()*16;
    c.fillStyle=colors[i%colors.length];
    c.save();c.translate(x,y);c.rotate(rnd()*Math.PI);
    if(i%3===0){c.beginPath();c.arc(0,0,s*0.32,0,Math.PI*2);c.fill()}
    else c.fillRect(-s*0.5,-s*0.16,s,s*0.32);
    c.restore();
  }
  c.restore();
}

/* ---------- المناسبات والتصاميم ---------- */
var OCC=[
 {id:'ramadan',name:'رمضان',greet:'رمضان كريم',msg:'ربنا يتقبل منك الصيام والقيام',designs:[
   {id:'r1',name:'هلال ذهبي',bg:['#0d3a37','#125c52'],ink:'#fdf3d9',accent:'#e6c169',art:'crescent'},
   {id:'r2',name:'فانوس',bg:['#231a45','#4a2f7a'],ink:'#fff6e2',accent:'#f0c96a',art:'lantern'},
   {id:'r3',name:'زخرفة كريمي',bg:['#f8eed6','#efe0bf'],ink:'#3a2a05',accent:'#0f6f60',art:'stars',light:1},
   {id:'r4',name:'مسجد ونور',bg:['#0b2f3a','#155666'],ink:'#eefaff',accent:'#ffd166',art:'mosque'},
   {id:'r5',name:'فوانيس طايرة',bg:['#1b1030','#3a1d55'],ink:'#fff2d6',accent:'#ffb84d',art:'lantern'}
 ]},
 {id:'eidf',name:'عيد الفطر',greet:'عيد فطر مبارك',msg:'كل سنة وانت طيب وعيدك سعيد',designs:[
   {id:'f1',name:'هلال ونجوم',bg:['#0f3b3a','#14615a'],ink:'#fff8e6',accent:'#e3bf6c',art:'crescent'},
   {id:'f2',name:'مسجد',bg:['#102f52','#1d4f7c'],ink:'#f4fbff',accent:'#9fd7e6',art:'mosque'},
   {id:'f3',name:'كريمي',bg:['#fbf1dc','#f2e3c4'],ink:'#3d2a08',accent:'#8a6516',art:'stars',light:1},
   {id:'f4',name:'فانوس العيد',bg:['#101d3d','#1f3a6e'],ink:'#f4f9ff',accent:'#ffd166',art:'lantern'},
   {id:'f5',name:'بالونات العيد',bg:['#eaf6f3','#d6ece6'],ink:'#123a34',accent:'#0f6f60',art:'balloons',light:1}
 ]},
 {id:'eida',name:'عيد الأضحى',greet:'عيد أضحى مبارك',msg:'تقبل الله منا ومنكم صالح الأعمال',designs:[
   {id:'a1',name:'مسجد أخضر',bg:['#10382a','#1d5c42'],ink:'#f6fbf2',accent:'#e0c37a',art:'mosque'},
   {id:'a2',name:'هلال',bg:['#3a2412','#6b4423'],ink:'#fff3dd',accent:'#f0c96a',art:'crescent'},
   {id:'a3',name:'بيج',bg:['#f7eeda','#efdfbf'],ink:'#3a2a05',accent:'#8f5a1d',art:'stars',light:1}
 ]},
 {id:'mother',name:'عيد الأم',greet:'كل سنة وانتي طيبة',msg:'يا أغلى حد في الدنيا، بحبك',designs:[
   {id:'m1',name:'وردة',bg:['#fdeef0','#f7d9de'],ink:'#5c1f2b',accent:'#c2415c',art:'flower',light:1},
   {id:'m2',name:'قلب',bg:['#7a1f2e','#b93a52'],ink:'#fff1f3',accent:'#ffd0d8',art:'heart'},
   {id:'m3',name:'باقة',bg:['#fdf6ec','#f6e6cf'],ink:'#4a2c14',accent:'#b4562f',art:'bouquet',light:1},
   {id:'m4',name:'قلوب طايرة',bg:['#fdeaf2','#f7cfe0'],ink:'#5a1b34',accent:'#c2417a',art:'hearts',light:1},
   {id:'m5',name:'نجوم وردية',bg:['#4a1226','#7d2340'],ink:'#fff0f5',accent:'#ffb3cd',art:'stars'}
 ]},
 {id:'birthday',name:'أعياد الميلاد',greet:'عيد ميلاد سعيد',msg:'سنة حلوة عليك وكل أمنياتك تتحقق',designs:[
   {id:'b1',name:'بالونات',bg:['#123a5a','#1d5e86'],ink:'#f4fbff',accent:'#ffd166',art:'balloons'},
   {id:'b2',name:'كنفيتي',bg:['#fdf0e4','#f8dcc4'],ink:'#4a2311',accent:'#e0653a',art:'confetti',light:1},
   {id:'b3',name:'ليل بنفسجي',bg:['#2b1b46','#4b2a75'],ink:'#fff2ff',accent:'#ffc7f0',art:'balloons'},
   {id:'b4',name:'كاب تخرج',bg:['#12233d','#1f3f63'],ink:'#f4faff',accent:'#ffd166',art:'cap'},
   {id:'b5',name:'قلوب العيد',bg:['#fff2f6','#ffdfe9'],ink:'#4a1526',accent:'#e0653a',art:'hearts',light:1}
 ]},
 {id:'mawlid',name:'المولد النبوي',greet:'المولد النبوي الشريف',msg:'اللهم صل وسلم على نبينا محمد',designs:[
   {id:'w1',name:'فانوس أخضر',bg:['#0f3527','#1a5b3f'],ink:'#f2fbf4',accent:'#e6c169',art:'lantern'},
   {id:'w2',name:'مسجد',bg:['#1b1b3a','#2f2f63'],ink:'#f6f4ff',accent:'#c9b6ff',art:'mosque'},
   {id:'w3',name:'كريمي',bg:['#f9f1de','#f0e2c4'],ink:'#3a2a05',accent:'#157f6f',art:'stars',light:1}
 ]},
 {id:'hijri',name:'رأس السنة الهجرية',greet:'كل عام وانتم بخير',msg:'سنة هجرية جديدة مليانة خير',designs:[
   {id:'h1',name:'هلال',bg:['#0c2a33','#154d5a'],ink:'#f0fbff',accent:'#e6c169',art:'crescent'},
   {id:'h2',name:'نجوم',bg:['#241a3d','#3d2a63'],ink:'#f7f2ff',accent:'#ffd88a',art:'stars'},
   {id:'h3',name:'بيج دافئ',bg:['#f8f0e2','#eee0c8'],ink:'#33260f',accent:'#8a6516',art:'crescent',light:1}
 ]},
 {id:'grad',name:'تخرج ونجاح',greet:'مبروك التخرج',msg:'تعبك جاب نتيجة، ألف مبروك',designs:[
   {id:'g1',name:'كاب',bg:['#132a4a','#1f4470'],ink:'#f2f9ff',accent:'#ffd166',art:'cap'},
   {id:'g2',name:'كنفيتي',bg:['#fef3e0','#f9dfb8'],ink:'#3f2a0d',accent:'#0f6f60',art:'confetti',light:1},
   {id:'g3',name:'نجاح ذهبي',bg:['#3a2a0a','#6b4f12'],ink:'#fff8e2',accent:'#f5d67a',art:'stars'}
 ]},
 {id:'newborn',name:'مولود جديد',greet:'مبروك المولود',msg:'ربنا يخليه ويبارك فيه',designs:[
   {id:'n1',name:'قلوب',bg:['#fdf1f4','#f6dde4'],ink:'#4a1f2c',accent:'#c2415c',art:'hearts',light:1},
   {id:'n2',name:'سماوي',bg:['#e8f5fb','#cfe8f4'],ink:'#123a4a',accent:'#1d7fa0',art:'balloons',light:1},
   {id:'n3',name:'ليل هادي',bg:['#122b3d','#1d4a63'],ink:'#f0faff',accent:'#ffd166',art:'hearts'}
 ]},
 {id:'thanks',name:'شكرًا',greet:'شكرًا من القلب',msg:'تعبك ومجهودك مش هيتنسوا',designs:[
   {id:'t1',name:'وردة',bg:['#f6efe2','#eadfc9'],ink:'#3a2a12',accent:'#b4562f',art:'bouquet',light:1},
   {id:'t2',name:'قلب',bg:['#3a1030','#63204f'],ink:'#fff0fa',accent:'#ffc7e8',art:'heart'},
   {id:'t3',name:'نجوم',bg:['#0f2f3d','#1a4c5c'],ink:'#f2fbff',accent:'#e6c169',art:'stars'}
 ]}
];

function findOcc(id){for(var i=0;i<OCC.length;i++)if(OCC[i].id===id)return OCC[i];return OCC[0]}
function findDes(o,id){for(var i=0;i<o.designs.length;i++)if(o.designs[i].id===id)return o.designs[i];return o.designs[0]}

/* ---------- رسم الزينة حسب التصميم ---------- */
function drawArt(c,des,y,r){
  var a=des.accent;
  switch(des.art){
    case 'crescent':
      crescent(c,W/2-r*0.12,y,r,a);
      sparkle(c,W/2+r*0.86,y-r*0.72,r*0.26,a);
      sparkle(c,W/2+r*0.6,y+r*0.74,r*0.15,a);
      starShape(c,W/2-r*1.02,y-r*0.62,r*0.12,a,0.3);
      starShape(c,W/2-r*0.5,y+r*0.98,r*0.09,a,0.8);
      break;
    case 'lantern':
      lantern(c,W/2,y,r*0.92,a,des.light?'#f7e2a8':'#ffd98a');
      starShape(c,W/2-r*1.12,y-r*0.3,r*0.1,a,0.2);
      starShape(c,W/2+r*1.06,y+r*0.12,r*0.08,a,0.6);
      break;
    case 'stars':
      starShape(c,W/2,y,r*0.6,a,0);
      [[-1.15,-0.5],[1.15,-0.55],[-0.92,0.62],[1.02,0.6],[0,-1.08]].forEach(function(p,i){
        starShape(c,W/2+p[0]*r,y+p[1]*r,r*(0.17-i*0.014),a,0.3*i);
      });
      break;
    case 'mosque':
      mosque(c,W/2,y+r*0.52,r*0.82,a);
      sparkle(c,W/2+r*1.24,y-r*0.5,r*0.19,a);
      sparkle(c,W/2-r*1.28,y-r*0.16,r*0.13,a);
      break;
    case 'flower':
      flower(c,W/2,y,r*0.78,a,des.light?'#ffd166':'#fff1f3');
      break;
    case 'bouquet':
      flower(c,W/2-r*0.56,y+r*0.2,r*0.48,a,'#ffd166');
      flower(c,W/2+r*0.56,y+r*0.12,r*0.42,des.light?'#d98a4a':a,'#fff1f3');
      flower(c,W/2,y-r*0.34,r*0.54,a,'#ffe9a8');
      break;
    case 'heart':
      heartShape(c,W/2,y,r*0.82,a);
      heartShape(c,W/2-r*1.02,y+r*0.34,r*0.28,a);
      heartShape(c,W/2+r*0.98,y-r*0.28,r*0.22,a);
      break;
    case 'hearts':
      heartShape(c,W/2,y,r*0.66,a);
      heartShape(c,W/2-r*0.9,y-r*0.42,r*0.28,a);
      heartShape(c,W/2+r*0.94,y+r*0.08,r*0.34,a);
      break;
    case 'balloons':
      balloon(c,W/2-r*0.72,y+r*0.06,r*0.36,r*0.44,a);
      balloon(c,W/2+r*0.06,y-r*0.26,r*0.34,r*0.42,des.light?'#e0653a':'#ffb3c7');
      balloon(c,W/2+r*0.8,y+r*0.12,r*0.32,r*0.4,des.light?'#157f6f':'#9fd7e6');
      break;
    case 'confetti':
      confetti(c,13,[a,des.light?'#157f6f':'#ffd166',des.light?'#c2415c':'#ffb3c7'],70,0.5);
      starShape(c,W/2,y,r*0.48,a,0);
      break;
    case 'cap':
      capShape(c,W/2,y+r*0.16,r*0.92,a);
      confetti(c,7,[a,des.light?'#c2415c':'#9fd7e6'],40,0.35);
      break;
  }
}


/* ---------- حركة البطاقة (نجوم بتلمع، فوانيس، بالونات، قلوب، كنفيتي) ---------- */
function drawMotion(c,des,t){
  var kind=des.art,seed=des.id.charCodeAt(0)*7+des.id.length*13;
  var N=kind==='confetti'||kind==='cap'?18:14;
  for(var i=0;i<N;i++){
    var r=seeded(seed+i*17);
    var x0=r()*W, y0=r()*H, sp=0.25+r()*0.8, sz=7+r()*15, ph=r()*Math.PI*2, a0=0.25+r()*0.55;
    var x,y,al=a0,rot=0;
    if(kind==='balloons'){
      y=H+120-((t*sp*0.55+y0)%(H+260));
      x=x0+Math.sin(t*0.9+ph)*26;
      c.save();c.globalAlpha=a0;
      balloon(c,x,y,sz*0.62,sz*0.78,i%2?des.accent:'#ffd166');
      c.restore();
      continue;
    }
    if(kind==='confetti'||kind==='cap'){
      y=((t*sp*0.9+y0)%(H+80))-40;
      x=x0+Math.sin(t*1.3+ph)*22;
      c.save();c.globalAlpha=a0;c.translate(x,y);c.rotate(t*1.6+ph);
      c.fillStyle=i%3===0?des.accent:(des.light?'#157f6f':'#ffd166');
      if(i%3===0){c.beginPath();c.arc(0,0,sz*0.3,0,Math.PI*2);c.fill()}
      else c.fillRect(-sz*0.45,-sz*0.15,sz*0.9,sz*0.3);
      c.restore();
      continue;
    }
    if(kind==='heart'||kind==='hearts'||kind==='flower'||kind==='bouquet'){
      y=H+90-((t*sp*0.45+y0)%(H+220));
      x=x0+Math.sin(t*1.1+ph)*20;
      c.save();c.globalAlpha=a0*0.9;
      heartShape(c,x,y,sz*0.62,des.accent);
      c.restore();
      continue;
    }
    if(kind==='lantern'){
      y=((t*sp*0.4+y0)%(H+140))-70;
      x=x0+Math.sin(t*0.8+ph)*24;
      c.save();c.globalAlpha=a0;
      lantern(c,x,y,sz*1.9,des.accent,des.light?'#fff0bf':'#ffd98a');
      c.restore();
      continue;
    }
    /* نجوم بتلمع */
    al=a0*(0.45+0.55*Math.abs(Math.sin(t*1.7+ph)));
    c.save();c.globalAlpha=al;
    sparkle(c,x0,y0,sz*0.7,des.accent);
    c.restore();
  }
}

/* ---------- لف النص ---------- */
function wrapLines(c,text,maxW,size,weight){
  c.font=weight+' '+size+'px '+FONT;
  var words=String(text||'').split(/\s+/).filter(function(w){return w.length});
  var lines=[],cur='';
  function push(){if(cur){lines.push(cur);cur=''}}
  for(var i=0;i<words.length;i++){
    var w=words[i];
    if(c.measureText(w).width>maxW){
      push();
      var chunk='';
      for(var j=0;j<w.length;j++){
        if(chunk&&c.measureText(chunk+w[j]).width>maxW){lines.push(chunk);chunk=w[j]}
        else chunk+=w[j];
      }
      cur=chunk;continue;
    }
    var t=cur?cur+' '+w:w;
    if(c.measureText(t).width>maxW){push();cur=w}else cur=t;
  }
  push();
  return lines;
}
function fit(c,text,maxW,maxLines,start,min,weight){
  var size=start,ls;
  for(;size>min;size-=2){
    ls=wrapLines(c,text,maxW,size,weight);
    if(ls.length<=maxLines)return {size:size,lines:ls};
  }
  ls=wrapLines(c,text,maxW,min,weight);
  if(ls.length>maxLines){
    ls=ls.slice(0,maxLines);
    c.font=weight+' '+min+'px '+FONT;
    var last=ls[ls.length-1];
    while(last.length>1&&c.measureText(last+'…').width>maxW)last=last.slice(0,-1);
    ls[ls.length-1]=last+'…';
  }
  return {size:min,lines:ls};
}


/* ---------- ألوان وأشكال البطاقة ---------- */
var THEMES=[
 {id:'',name:'ألوان التصميم',bg:null},
 {id:'gold',name:'ذهبي',bg:['#3a2a08','#6b4c12'],ink:'#fff6dd',accent:'#ffd166'},
 {id:'teal',name:'تركوازي',bg:['#0d3a37','#125c52'],ink:'#f0fffb',accent:'#7ce0c4'},
 {id:'rose',name:'وردي',bg:['#5c1630','#9c2b4e'],ink:'#fff0f4',accent:'#ffb3c9'},
 {id:'violet',name:'بنفسجي',bg:['#241645','#452a78'],ink:'#f7f1ff',accent:'#c9b6ff'},
 {id:'green',name:'أخضر',bg:['#0f3527','#1c5f43'],ink:'#f2fbf4',accent:'#a9e6b8'},
 {id:'red',name:'أحمر',bg:['#4a1010','#8c1f1f'],ink:'#fff2f2',accent:'#ffb3a7'},
 {id:'orange',name:'برتقالي',bg:['#4a2306','#8f4a10'],ink:'#fff6ea',accent:'#ffc178'},
 {id:'blue',name:'أزرق',bg:['#0f2745','#1d4d7c'],ink:'#f2f9ff',accent:'#9fd7e6'},
 {id:'cream',name:'كريمي',bg:['#fbf3e2','#efe0c2'],ink:'#3a2a0a',accent:'#8a6516',light:1},
 {id:'sand',name:'رملي',bg:['#f7e6cf','#e8cba4'],ink:'#3b2410',accent:'#a4561f',light:1}
];
var SHAPES=[
 {id:'square',name:'مربع'},
 {id:'circle',name:'دايرة'},
 {id:'arch',name:'محراب'},
 {id:'ticket',name:'تذكرة'},
 {id:'postcard',name:'بريدية'}
];
function themeOf(id){for(var i=0;i<THEMES.length;i++)if(THEMES[i].id===(id||''))return THEMES[i];return THEMES[0]}
function themed(des,tid){
  var t=themeOf(tid);
  if(!t.bg)return des;
  var o={};
  for(var k in des)o[k]=des[k];
  o.bg=t.bg;o.ink=t.ink;o.accent=t.accent;o.light=t.light?1:0;
  return o;
}
function shapePath(c,shape,pad){
  var x=pad,y=pad,w=W-pad*2,h=H-pad*2;
  c.beginPath();
  if(shape==='circle'){c.arc(W/2,H/2,Math.min(w,h)/2,0,Math.PI*2);return}
  if(shape==='arch'){
    var r=w/2;
    c.moveTo(x,y+h);c.lineTo(x,y+r);c.arc(x+r,y+r,r,Math.PI,0);c.lineTo(x+w,y+h);c.closePath();return
  }
  if(shape==='ticket'){rr(c,x,y,w,h,34);return}
  if(shape==='postcard'){
    rr(c,x,y,w,h,20);
    return;
  }
  rr(c,x,y,w,h,44);
}

/* ---------- رسم البطاقة كاملة ---------- */
function drawCard(cv,occ,des,opts){
  opts=opts||{};
  des=themed(des,opts.theme);
  var shape=opts.shape||'square';
  cv.width=W;cv.height=H;
  var c=cv.getContext('2d');
  c.clearRect(0,0,W,H);
  var pad=shape==='square'?0:26;
  c.save();
  if(shape!=='square'){shapePath(c,shape,pad);c.clip()}
  var g=c.createLinearGradient(0,0,W*0.55,H);
  g.addColorStop(0,des.bg[0]);g.addColorStop(1,des.bg[1]);
  c.fillStyle=g;c.fillRect(0,0,W,H);
  var rg=c.createRadialGradient(W*0.5,H*0.2,20,W*0.5,H*0.2,W*0.9);
  rg.addColorStop(0,'rgba(255,255,255,'+(des.light?0.55:0.16)+')');
  rg.addColorStop(1,'rgba(255,255,255,0)');
  c.fillStyle=rg;c.fillRect(0,0,W,H);

  if(shape==='square'||shape==='postcard'){
    c.save();c.strokeStyle=des.accent;c.globalAlpha=.8;c.lineWidth=5;
    rr(c,40,40,W-80,H-80,38);c.stroke();
    c.globalAlpha=.3;c.lineWidth=2;rr(c,60,60,W-120,H-120,26);c.stroke();c.restore();
  }

  var artY=opts.artY||286, artR=opts.artR||148;
  drawArt(c,des,artY,artR);

  c.textAlign='center';c.textBaseline='alphabetic';
  var cx=W/2;
  var tw=shape==='circle'?0.62:(shape==='arch'?0.78:(shape==='ticket'?0.8:1));
  var blocks=[];
  var gf=fit(c,opts.greeting||occ.greet,880*tw,2,94,48,'900');
  blocks.push({lines:gf.lines,size:gf.size,weight:'900',color:des.ink,lh:1.16,gap:0});
  var name=String(opts.name||'').trim();
  if(name){
    var nf=fit(c,name,820*tw,2,58,30,'800');
    blocks.push({lines:nf.lines,size:nf.size,weight:'800',color:des.accent,lh:1.2,gap:22});
  }
  var msg=String(opts.message||'').trim();
  if(msg){
    var mf=fit(c,msg,860*tw,4,46,26,'700');
    blocks.push({lines:mf.lines,size:mf.size,weight:'700',color:des.ink,lh:1.5,gap:26});
  }
  var top=artY+artR+64, bottom=930, total=0;
  blocks.forEach(function(b,i){total+=(i?b.gap:0)+b.lines.length*b.size*b.lh});
  var y=top+Math.max(0,(bottom-top-total)/2);
  blocks.forEach(function(b,i){
    if(i)y+=b.gap;
    c.fillStyle=b.color;
    c.font=b.weight+' '+b.size+'px '+FONT;
    b.lines.forEach(function(l){c.fillText(l,cx,y+b.size*0.78);y+=b.size*b.lh});
  });

  c.save();c.globalAlpha=.55;c.strokeStyle=des.accent;c.lineWidth=4;
  c.beginPath();c.moveTo(cx-68,982);c.lineTo(cx+68,982);c.stroke();c.restore();
  c.restore();
  if(shape==='ticket'){
    var notch=(W-pad*2)*0.085;
    c.save();c.globalCompositeOperation='destination-out';
    c.beginPath();c.arc(pad,pad+(H-pad*2)/2,notch,0,Math.PI*2);c.fill();
    c.beginPath();c.arc(W-pad,pad+(H-pad*2)/2,notch,0,Math.PI*2);c.fill();
    c.restore();
  }
  if(shape!=='square'){
    c.save();shapePath(c,shape,pad);c.strokeStyle=des.accent;c.lineWidth=8;c.globalAlpha=.9;c.stroke();c.restore();
  }
}

/* ---------- الواجهة ---------- */
var S={occ:'ramadan',des:'r1',name:'',msg:'',theme:'',shape:'square'};
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}

function cardsHTML(){
  var occ=findOcc(S.occ),des=findDes(occ,S.des);
  var oh='';
  OCC.forEach(function(o){oh+='<button data-occ="'+o.id+'"'+(o.id===occ.id?' class="on"':'')+'>'+o.name+'</button>'});
  var th='';
  THEMES.forEach(function(t){
    var on=(S.theme||'')===t.id;
    var sw=t.bg?('background:linear-gradient(140deg,'+t.bg[0]+','+t.bg[1]+');border-color:'+t.accent):'background:var(--field);border-color:var(--line)';
    th+='<button class="thsw'+(on?' on':'')+'" data-theme="'+t.id+'" title="'+t.name+'" style="'+sw+'">'+(t.id?'':'ألوان<br>التصميم')+'</button>';
  });
  var sh='';
  SHAPES.forEach(function(sp){
    sh+='<button data-shape="'+sp.id+'"'+(S.shape===sp.id?' class="on"':'')+'>'+sp.name+'</button>';
  });
  var dh='';
  occ.designs.forEach(function(d){
    dh+='<button data-des="'+d.id+'"'+(d.id===des.id?' class="on"':'')+'><canvas data-mini="'+d.id+'" width="1080" height="1080"></canvas></button>';
  });
  return '<div class="card"><div class="ttl">صور وبطاقات</div>'+
    '<div class="muted">اختار المناسبة، اكتب الاسم والرسالة، والبطاقة بتتظبط قدامك. تنزّلها صورة أو تبعتها زي ما هي.</div>'+
    '<div class="occrow" id="cOcc">'+oh+'</div></div>'+
   '<div class="card" style="padding:8px"><canvas id="cCanvas" width="1080" height="1080" style="width:100%;height:auto;border-radius:16px;display:block"></canvas></div>'+
   '<div class="card"><div class="ttl">اللون</div><div class="colrow2" id="cTheme">'+th+'</div>'+
    '<div class="ttl" style="margin-top:12px">الشكل</div><div class="occrow" id="cShape">'+sh+'</div></div>'+
   '<div class="card"><div class="ttl">التصميم</div><div class="desrow" id="cDes">'+dh+'</div>'+
    '<div class="cfld" style="margin-top:10px"><span>اسم اللي بتهنيه (اختياري — سيبها فاضية لو البطاقة بدون اسم)</span>'+
      '<div style="display:flex;gap:6px"><input id="cName" value="'+esc(S.name)+'" placeholder="مثال: أحمد" style="flex:1"><button class="btn ghost" id="cNoName" style="padding:9px 12px;white-space:nowrap">بدون اسم</button></div></div>'+
    '<div class="cfld"><span>رسالتك</span><textarea id="cMsg" placeholder="'+esc(occ.msg)+'"></textarea></div>'+
    '<div style="display:flex;gap:8px;margin-top:4px"><button class="btn" id="cDown" style="flex:1">تحميل الصورة (أوضح)</button>'+
    '<button class="btn ghost" id="cShare" style="flex:1" hidden>مشاركة</button></div>'+
    '<button class="btn ghost" id="cGif" style="width:100%;margin-top:7px">تحميل متحرك GIF</button>'+
    '<button class="btn ghost" id="cSticker" style="width:100%;margin-top:7px">تحميل ملصق واتساب متحرك WebP</button>'+
    '<div class="muted" id="cNote" style="margin-top:8px">الصورة الثابتة ١٠٨٠×١٠٨٠ وهي الأوضح · الـGIF ٤٢٠ للواتساب العادي · الملصق المتحرك ٥١٢×٥١٢ شفاف وبيتحفظ في ملصقات واتساب.</div></div>';
}

function bindCards(root){
  root=root||document;
  var cv=root.querySelector('#cCanvas');if(!cv)return;
  var occ=findOcc(S.occ),des=findDes(occ,S.des);
  var nameEl=root.querySelector('#cName'),msgEl=root.querySelector('#cMsg');
  if(msgEl){if(!msgEl.value)msgEl.value=S.msg||occ.msg;S.msg=msgEl.value}
  function sync(){if(nameEl)S.name=nameEl.value;if(msgEl)S.msg=msgEl.value}
  var base=document.createElement('canvas'),raf=null,t0=0;
  function opts(){return {greeting:occ.greet,name:nameEl?nameEl.value:S.name,message:msgEl?msgEl.value:S.msg,theme:S.theme,shape:S.shape}}
  function redraw(){
    drawCard(base,occ,des,opts());
    cv.width=W;cv.height=H;
    var c=cv.getContext('2d');
    c.drawImage(base,0,0);
  }
  function startLoop(){
    if(raf)cancelAnimationFrame(raf);
    t0=performance.now();
    function frame(ts){
      if(!document.body.contains(cv)){raf=null;return}
      var t=(ts-t0)/1000;
      var c=cv.getContext('2d');
      c.drawImage(base,0,0);
      drawMotion(c,des,t);
      raf=requestAnimationFrame(frame);
    }
    raf=requestAnimationFrame(frame);
  }
  function minis(){
    [].forEach.call(root.querySelectorAll('[data-mini]'),function(mc){
      var d=findDes(occ,mc.getAttribute('data-mini'));
      drawCard(mc,occ,d,{greeting:occ.greet,name:'',message:'',theme:S.theme,shape:S.shape});
    });
  }
  minis();redraw();startLoop();
  if(nameEl)nameEl.oninput=function(){sync();redraw()};
  var nn=root.querySelector('#cNoName');
  if(nn)nn.onclick=function(){if(nameEl){nameEl.value=''}S.name='';redraw();if(nameEl)nameEl.focus()};
  if(msgEl)msgEl.oninput=function(){sync();redraw()};
  [].forEach.call(root.querySelectorAll('[data-occ]'),function(b){
    b.onclick=function(){
      sync();S.occ=b.getAttribute('data-occ');S.des=findOcc(S.occ).designs[0].id;S.msg='';
      window.renderView();window.scrollTo(0,0);
    };
  });
  [].forEach.call(root.querySelectorAll('[data-des]'),function(b){
    b.onclick=function(){
      sync();S.des=b.getAttribute('data-des');occ=findOcc(S.occ);des=findDes(occ,S.des);
      [].forEach.call(root.querySelectorAll('[data-des]'),function(x){x.classList.toggle('on',x===b)});
      redraw();startLoop();
    };
  });
  [].forEach.call(root.querySelectorAll('[data-theme]'),function(b){
    b.onclick=function(){
      sync();S.theme=b.getAttribute('data-theme');
      [].forEach.call(root.querySelectorAll('[data-theme]'),function(x){x.classList.toggle('on',x===b)});
      minis();redraw();
    };
  });
  [].forEach.call(root.querySelectorAll('[data-shape]'),function(b){
    b.onclick=function(){
      sync();S.shape=b.getAttribute('data-shape');
      [].forEach.call(root.querySelectorAll('[data-shape]'),function(x){x.classList.toggle('on',x===b)});
      minis();redraw();
    };
  });
  var down=root.querySelector('#cDown');
  if(down)down.onclick=function(){
    sync();redraw();
    cv.toBlob(function(b){
      if(!b)return;
      var url=URL.createObjectURL(b),a=document.createElement('a');
      a.href=url;a.download='بطاقة-'+occ.name+'.png';
      document.body.appendChild(a);a.click();a.remove();
      setTimeout(function(){URL.revokeObjectURL(url)},5000);
      var n=root.querySelector('#cNote');
      if(n)n.textContent='نزلت الصورة في التنزيلات.';
      if(window.toast)try{window.toast('نزلت البطاقة')}catch(e){}
    },'image/png');
  };
  var gb=root.querySelector('#cGif');
  if(gb)gb.onclick=function(){
    sync();
    var n=root.querySelector('#cNote');
    if(n)n.textContent='بنجهّز الـGIF… ثانية واحدة.';
    setTimeout(function(){
      try{
        var g=makeGif(occ,des,opts());
        var blob=new Blob([g],{type:'image/gif'});
        var url=URL.createObjectURL(blob),a=document.createElement('a');
        a.href=url;a.download='بطاقة-'+occ.name+'.gif';
        document.body.appendChild(a);a.click();a.remove();
        setTimeout(function(){URL.revokeObjectURL(url)},5000);
        if(n)n.textContent='نزل الـGIF في التنزيلات. الصورة الثابتة أوضح لو محتاج جودة أعلى.';
        if(window.toast)try{window.toast('نزلت البطاقة المتحركة')}catch(e){}
      }catch(e){
        if(n)n.textContent='الـGIF مش اشتغل على المتصفح ده. الصورة الثابتة شغالة عادي.';
      }
    },60);
  };
  var sb=root.querySelector('#cSticker');
  if(sb)sb.onclick=function(){
    sync();
    var n=root.querySelector('#cNote');
    if(n)n.textContent='بنجهّز الملصق المتحرك… ثانية واحدة.';
    sb.disabled=true;
    setTimeout(function(){
      try{
        var bytes=makeSticker(occ,des,opts());
        if(bytes.length>500*1024)throw new Error('too-big');
        var blob=new Blob([bytes],{type:'image/webp'});
        var url=URL.createObjectURL(blob),a=document.createElement('a');
        a.href=url;a.download='ملصق-'+occ.name+'.webp';
        document.body.appendChild(a);a.click();a.remove();
        setTimeout(function(){URL.revokeObjectURL(url)},5000);
        if(n)n.textContent='نزل الملصق (WebP ٥١٢×٥١٢، '+Math.round(bytes.length/1024)+' كيلو). في واتساب: الملصقات ← + ← استيراد.';
        if(window.toast)try{window.toast('نزل الملصق')}catch(e){}
      }catch(e){
        if(n)n.textContent='الملصق مش اشتغل على المتصفح ده (بيحتاج كروم أو سفاري حديث). الـGIF والصورة شغالين عادي.';
        if(window.toast)try{window.toast('الملصق مش مدعوم هنا')}catch(e){}
      }
      sb.disabled=false;
    },80);
  };
  var sh=root.querySelector('#cShare');
  if(sh&&navigator.canShare&&navigator.share){
    sh.hidden=false;
    sh.onclick=function(){
      cv.toBlob(function(b){
        if(!b)return;
        var f=new File([b],'card.png',{type:'image/png'});
        if(navigator.canShare&&navigator.canShare({files:[f]})){
          navigator.share({files:[f],title:'بطاقة '+occ.name}).catch(function(){});
        }else if(window.toast)try{window.toast('المشاركة مش متاحة على المتصفح ده')}catch(e){}
      },'image/png');
    };
  }
}


/* ---------- تصدير GIF متحرك ---------- */
function gifFrames(occ,des,opts,N,GW,GH,stepMs){
  var base=document.createElement('canvas');
  drawCard(base,occ,des,opts);
  var cv=document.createElement('canvas');cv.width=GW;cv.height=GH;
  var c=cv.getContext('2d'),frames=[];
  for(var i=0;i<N;i++){
    c.clearRect(0,0,GW,GH);
    c.drawImage(base,0,0,GW,GH);
    c.save();c.scale(GW/W,GH/H);
    drawMotion(c,des,i*stepMs/1000);
    c.restore();
    frames.push(c.getImageData(0,0,GW,GH).data);
  }
  return frames;
}
function makeGif(occ,des,opts){
  var GW=420,GH=420,N=8,step=110;
  var frames=gifFrames(occ,des,opts,N,GW,GH,step);
  return window.ROZ_GIF.encode(frames,GW,GH,step);
}

/* ---------- تصدير ملصق واتساب متحرك (WebP) ---------- */
/* مواصفة واتساب: WebP متحرك، ٥١٢×٥١٢ بالظبط، أقل من ٥٠٠ كيلو، خلفية شفافة،
   مدة أقل من ١٠ ثواني، حد أبيض حوالي ٨ بكسل وهامش ١٦ بكسل. */
var STK=512, STK_MARGIN=16, STK_FRAMES=10, STK_DELAY=100;

function drawStickerBase(cv,occ,des,opts){
  opts=opts||{};
  des=themed(des,opts.theme);
  var shape=opts.shape||'square';
  cv.width=W;cv.height=H;
  var c=cv.getContext('2d');
  c.clearRect(0,0,W,H);
  var pad=shape==='square'?0:26;
  c.save();
  if(shape!=='square'){shapePath(c,shape,pad);c.clip()}
  var g=c.createLinearGradient(0,0,W*0.55,H);
  g.addColorStop(0,des.bg[0]);g.addColorStop(1,des.bg[1]);
  c.fillStyle=g;c.fillRect(0,0,W,H);
  var rg=c.createRadialGradient(W*0.5,H*0.18,20,W*0.5,H*0.18,W*0.95);
  rg.addColorStop(0,'rgba(255,255,255,'+(des.light?0.5:0.14)+')');
  rg.addColorStop(1,'rgba(255,255,255,0)');
  c.fillStyle=rg;c.fillRect(0,0,W,H);

  var artY=300,artR=200;
  drawArt(c,des,artY,artR);

  c.textAlign='center';c.textBaseline='alphabetic';
  var cx=W/2;
  var tw=shape==='circle'?0.66:(shape==='arch'?0.80:0.86);
  var blocks=[];
  var gt=String(opts.greeting||occ.greet);
  c.font='900 132px '+FONT;
  var gf=c.measureText(gt).width<=880*tw?{size:132,lines:[gt]}:fit(c,gt,880*tw,2,132,84,'900');
  blocks.push({lines:gf.lines,size:gf.size,weight:'900',color:des.ink,lh:1.1,gap:0});
  var name=String(opts.name||'').trim();
  if(name){
    var nf=fit(c,name,820*tw,1,104,54,'800');
    blocks.push({lines:nf.lines,size:nf.size,weight:'800',color:des.accent,lh:1.15,gap:26});
  }
  var msg=String(opts.message||'').trim();
  if(msg&&msg===String(opts.greeting||occ.greet).trim())msg='';
  if(msg&&msg.length<=20){
    var mf=fit(c,msg,840*tw,1,80,46,'700');
    blocks.push({lines:mf.lines,size:mf.size,weight:'700',color:des.ink,lh:1.25,gap:26});
  }
  var top=artY+artR+70,bottom=1000,total=0;
  blocks.forEach(function(b,i){total+=(i?b.gap:0)+b.lines.length*b.size*b.lh});
  var y=top+Math.max(0,(bottom-top-total)/2);
  blocks.forEach(function(b,i){
    if(i)y+=b.gap;
    c.fillStyle=b.color;
    c.font=b.weight+' '+b.size+'px '+FONT;
    b.lines.forEach(function(l){c.fillText(l,cx,y+b.size*0.78);y+=b.size*b.lh});
  });
  c.restore();
  if(shape==='ticket'){
    var notch=(W-pad*2)*0.085;
    c.save();c.globalCompositeOperation='destination-out';
    c.beginPath();c.arc(pad,pad+(H-pad*2)/2,notch,0,Math.PI*2);c.fill();
    c.beginPath();c.arc(W-pad,pad+(H-pad*2)/2,notch,0,Math.PI*2);c.fill();
    c.restore();
  }
  if(shape!=='square'){
    c.save();shapePath(c,shape,pad);c.strokeStyle=des.accent;c.lineWidth=8;c.globalAlpha=.9;c.stroke();c.restore();
  }
}

function stickerFrame(scratch,white,shape){
  var box=STK-STK_MARGIN*2, s=box/W, pad=shape==='square'?0:26;
  white.width=STK;white.height=STK;
  var c=white.getContext('2d');
  c.clearRect(0,0,STK,STK);
  c.save();
  c.translate(STK_MARGIN,STK_MARGIN);
  c.scale(s,s);
  c.strokeStyle='#fff';
  c.lineWidth=16/s;
  c.lineJoin='round';c.lineCap='round';
  shapePath(c,shape,pad);
  c.stroke();
  c.restore();
  c.drawImage(scratch,STK_MARGIN,STK_MARGIN,box,box);
  return white;
}

/* تجميع WebP متحرك من فريمات ٥١٢×٥١٢ */
function b64bytes(u){
  var bin=atob(u),b=new Uint8Array(bin.length);
  for(var i=0;i<bin.length;i++)b[i]=bin.charCodeAt(i);
  return b;
}
function fourcc(s){return [s.charCodeAt(0),s.charCodeAt(1),s.charCodeAt(2),s.charCodeAt(3)]}
function le32(n){return [n&255,(n>>8)&255,(n>>16)&255,(n>>24)&255]}
function le24(n){return [n&255,(n>>8)&255,(n>>16)&255]}
function chunkBytes(id,data){
  var out=fourcc(id).concat(le32(data.length));
  for(var i=0;i<data.length;i++)out.push(data[i]);
  if(data.length%2)out.push(0);
  return out;
}
function stillChunks(bytes){
  var p=12,out=[];
  while(p+8<=bytes.length){
    var id=String.fromCharCode(bytes[p],bytes[p+1],bytes[p+2],bytes[p+3]);
    var sz=bytes[p+4]|(bytes[p+5]<<8)|(bytes[p+6]<<16)|(bytes[p+7]<<24);
    if(sz<0)break;
    out.push({id:id,data:bytes.subarray(p+8,Math.min(bytes.length,p+8+sz))});
    p+=8+sz+(sz%2);
  }
  return out;
}
function animWebP(uris,w,h,delay){
  var body=fourcc('WEBP');
  var vp8x=[0x12,0,0,0].concat(le24(w-1)).concat(le24(h-1));
  body=body.concat(chunkBytes('VP8X',vp8x));
  body=body.concat(chunkBytes('ANIM',[0,0,0,0,0,0]));
  for(var i=0;i<uris.length;i++){
    var chunks=stillChunks(b64bytes(uris[i].split(',')[1]));
    var payload=le24(0).concat(le24(0)).concat(le24(w-1)).concat(le24(h-1)).concat(le24(delay)).concat([0x02]);
    var any=false;
    for(var j=0;j<chunks.length;j++){
      var id=chunks[j].id;
      if(id==='ALPH'||id==='VP8 '||id==='VP8L'){
        payload=payload.concat(chunkBytes(id,chunks[j].data));any=true;
      }
    }
    if(!any)throw new Error('no vp8');
    body=body.concat(chunkBytes('ANMF',payload));
  }
  var head=fourcc('RIFF').concat(le32(body.length)).concat(body);
  return new Uint8Array(head);
}

function makeSticker(occ,des,opts){
  var base=document.createElement('canvas');
  drawStickerBase(base,occ,des,opts);
  var scratch=document.createElement('canvas');scratch.width=W;scratch.height=H;
  var white=document.createElement('canvas');white.width=STK;white.height=STK;
  var shape=opts.shape||'square';
  var uris=[];
  for(var i=0;i<STK_FRAMES;i++){
    var sc=scratch.getContext('2d');
    sc.clearRect(0,0,W,H);
    sc.drawImage(base,0,0);
    drawMotion(sc,des,i*STK_DELAY/1000);
    stickerFrame(scratch,white,shape);
    var u=white.toDataURL('image/webp',0.9);
    if(u.indexOf('image/webp')<0)throw new Error('webp-encode-unsupported');
    uris.push(u);
  }
  return animWebP(uris,STK,STK,STK_DELAY);
}

window.ROZ_cardSticker=function(occId,desId,name,msg,theme,shape){
  var o=findOcc(occId),d=findDes(o,desId);
  return makeSticker(o,d,{greeting:o.greet,name:name,message:msg,theme:theme||'',shape:shape||'square'});
};

window.ROZ_cardsHTML=cardsHTML;
window.ROZ_bindCards=bindCards;
window.ROZ_cardDataURL=function(occId,desId,name,msg,theme,shape){
  var o=findOcc(occId),d=findDes(o,desId);
  var cv=document.createElement('canvas');
  drawCard(cv,o,d,{greeting:o.greet,name:name,message:msg,theme:theme||'',shape:shape||'square'});
  return cv.toDataURL('image/png');
};
window.ROZ_CARD_OCC=OCC;
window.ROZ_cardGIF=function(occId,desId,name,msg,theme,shape){
  var o=findOcc(occId),d=findDes(o,desId);
  return makeGif(o,d,{greeting:o.greet,name:name,message:msg,theme:theme||'',shape:shape||'square'});
};
})();
