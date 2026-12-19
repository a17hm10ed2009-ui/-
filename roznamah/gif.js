/* ============================================================
   مشفّر GIF بسيط لروزنامة — بياخد فريمات RGBA ويطلع GIF89a
   window.ROZ_GIF.encode(frames, w, h, delayMs) -> Uint8Array
   frames: مصفوفة Uint8ClampedArray (RGBA) بنفس المقاس
   ============================================================ */
(function(){
"use strict";
function ByteBuf(){this.a=[]}
ByteBuf.prototype.b=function(v){this.a.push(v&255)};
ByteBuf.prototype.s=function(v){this.a.push(v&255,(v>>8)&255)};
ByteBuf.prototype.bytes=function(arr){for(var i=0;i<arr.length;i++)this.a.push(arr[i]&255)};
ByteBuf.prototype.str=function(s){for(var i=0;i<s.length;i++)this.a.push(s.charCodeAt(i)&255)};
ByteBuf.prototype.out=function(){return new Uint8Array(this.a)};

/* تكميم الألوان: median cut على هرمونية ٥ بت لكل قناة */
function buildPalette(pixels,maxColors){
  var hist={},key,r,g,b,i,n=pixels.length;
  for(i=0;i<n;i+=16){
    key=((pixels[i]>>3)<<10)|((pixels[i+1]>>3)<<5)|(pixels[i+2]>>3);
    hist[key]=(hist[key]||0)+1;
  }
  var boxes=[{keys:Object.keys(hist).map(Number),w:0}];
  boxes[0].w=boxes[0].keys.reduce(function(s,k){return s+hist[k]},0);
  while(boxes.length<maxColors){
    var bi=-1,best=0;
    for(i=0;i<boxes.length;i++)if(boxes[i].keys.length>1&&boxes[i].w>best){best=boxes[i].w;bi=i}
    if(bi<0)break;
    var box=boxes[bi],rs=[],gs=[],bs=[];
    box.keys.forEach(function(k){rs.push((k>>10)&31);gs.push((k>>5)&31);bs.push(k&31)});
    var rr=Math.max.apply(null,rs)-Math.min.apply(null,rs),
        gr=Math.max.apply(null,gs)-Math.min.apply(null,gs),
        br=Math.max.apply(null,bs)-Math.min.apply(null,bs);
    var ch=rr>=gr&&rr>=br?10:(gr>=br?5:0);
    box.keys.sort(function(a,b2){return ((a>>ch)&31)-((b2>>ch)&31)});
    var half=Math.floor(box.keys.length/2);
    var k1=box.keys.slice(0,half),k2=box.keys.slice(half);
    function mk(ks){
      var w=0,sr=0,sg=0,sb=0;
      ks.forEach(function(k){var c=hist[k];w+=c;sr+=((k>>10)&31)*c;sg+=((k>>5)&31)*c;sb+=(k&31)*c});
      return {keys:ks,w:w,color:w?[Math.round(sr/w*8.2),Math.round(sg/w*8.2),Math.round(sb/w*8.2)]:[0,0,0]};
    }
    boxes.splice(bi,1,mk(k1),mk(k2));
  }
  return boxes.map(function(bx){return bx.color}).slice(0,256);
}
function makeMapper(pal){
  var cache={},n=pal.length;
  return function(r,g,b){
    var k=((r>>3)<<10)|((g>>3)<<5)|(b>>3);
    if(cache[k]!==undefined)return cache[k];
    var best=0,bd=1e9;
    for(var i=0;i<n;i++){
      var dr=r-pal[i][0],dg=g-pal[i][1],db=b-pal[i][2],d=dr*dr+dg*dg+db*db;
      if(d<bd){bd=d;best=i}
    }
    cache[k]=best;return best;
  };
}

/* LZW مبسّط: أكواد حرفية مع إعادة ضبط الجدول، ومكتوبة في بلوكات ٢٥٥ بايت */
function lzw(minCode,pix,out){
  var clear=1<<minCode,eoi=clear+1,size=minCode+1;
  var cur=0,bits=0,count=0,data=[];
  function flushByte(v){data.push(v&255)}
  function push(code){
    cur|=code<<bits;bits+=size;
    while(bits>=8){flushByte(cur);cur>>=8;bits-=8}
  }
  out.b(minCode);
  push(clear);
  for(var i=0;i<pix.length;i++){
    push(pix[i]);
    if(++count>=200){push(clear);count=0}
  }
  push(eoi);
  if(bits>0)flushByte(cur);
  for(var k=0;k<data.length;k+=255){
    var n=Math.min(255,data.length-k);
    out.b(n);
    for(var j=0;j<n;j++)out.b(data[k+j]);
  }
  out.b(0);
}

function encode(frames,w,h,delayMs){
  var pal=buildPalette(frames[0],256),map=makeMapper(pal);
  var out=new ByteBuf();
  out.str('GIF89a');out.s(w);out.s(h);
  out.b(0xF7);out.b(0);out.b(0);
  for(var i=0;i<256;i++){
    var c=pal[i]||[0,0,0];
    out.b(c[0]);out.b(c[1]);out.b(c[2]);
  }
  out.b(0x21);out.b(0xFF);out.b(11);out.str('NETSCAPE2.0');out.b(3);out.b(1);out.s(0);out.b(0);
  var delay=Math.max(2,Math.round(delayMs/10));
  frames.forEach(function(fr){
    var idx=new Uint8Array(w*h);
    for(var i2=0,j=0;i2<fr.length;i2+=4,j++)idx[j]=map(fr[i2],fr[i2+1],fr[i2+2]);
    out.b(0x21);out.b(0xF9);out.b(4);out.b(0x04);out.s(delay);out.b(0);out.b(0);
    out.b(0x2C);out.s(0);out.s(0);out.s(w);out.s(h);out.b(0);
    lzw(8,idx,out);
  });
  out.b(0x3B);
  return out.out();
}
window.ROZ_GIF={encode:encode};
})();
