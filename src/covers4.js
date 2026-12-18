window.__COVERS=(window.__COVERS||{});
(function(){
  /* motif system: every game id maps explicitly to a scene that shows what the game is.
     palette varies per game afterwards, never instead of the motif. */
  const MOTIF={
    spy:'incognito',taboo:'banned',char:'drama',mf:'avatars',code:'lock',mafia:'fedora',prv:'quote',det:'magnifier',lie:'pinocchio',
    wyr:'choice',tf:'truefalse',td:'truthorchallenge',num:'numbers',g20:'twentyq',twist:'mic',who:'qcard',story:'canvas',
    three:'timer3',bomb:'fuse',fast:'speed',rps:'rps',lett:'tiles',
    math:'math',capital:'globe',flag:'flagq',riddle:'bulb',nummem:'nummem',timeline:'timeline',odd:'oddone',
    type:'keyboard',typeen:'keyboarden',unsc:'scramble',wordle:'wordle',kwords:'crash',snl:'snakesladders',
    duel:'versus',tug:'tug',hockey:'goal',bigxo:'biggrid',c4:'connect4',xo:'gridxo',hang:'gallows',hang2:'gallows2',
    guesspic:'guesspic',wasla:'wasla',fathl:'fathl',hunt:'wheel',draw:'brush',g2048:'tiles2048',sdk:'sudoku',simon:'pads',mines:'mines',
    tetris:'tetris',pong:'pong',flappy:'bird',catch:'target',breakout:'bricks',mole:'mole',rope:'rope',
    sumo:'sumo',tank:'tanks',curve:'snake',fish:'fish',
    chess:'chess',dama:'draughts',domino:'domino',ludo:'ludo',tavla:'backgammon',cards:'cards',tarneeb:'cards2',memory:'memory',reaction:'reaction',word:'wordtoday',snake:'snake'
  };
  /* BATCH6-HUE: hue per game, spread by the golden angle so no two neighbours look alike */
  const HUE={sumo:0.0,tank:137.5,curve:275.0,fish:52.5,codebreak:190.0,darts:327.5,bowling:105.0,morris:242.6,basra:20.1,go9:157.6,hex:295.1,concan:72.6,spy:210.1,who:347.6,taboo:125.1,wyr:262.6,char:40.1,tf:177.6,three:315.1,td:92.7,bomb:230.2,mf:7.7,code:145.2,mafia:282.7,lett:60.2,prv:197.7,det:335.2,rps:112.7,lie:250.2,fast:27.7,num:165.2,g20:302.7,twist:80.3,story:217.8,hunt:355.3,draw:132.8,ludo:270.3,cards:47.8,tavla:185.3,dama:322.8,chess:100.3,tarneeb:237.8,ships:15.3,dots:152.8,yatzy:290.4,sevenhalf:67.9,uno:205.4,g2048:342.9,hang:120.4,xo:257.9,c4:35.4,hockey:172.9,duel:310.4,snl:87.9,sdk:225.4,type:2.9,math:140.4,simon:278.0,mines:55.5,tetris:193.0,pong:330.5,tug:108.0,capital:245.5,flag:23.0,riddle:160.5,nummem:298.0,flappy:75.5,catch:213.0,timeline:350.5,typeen:128.1,breakout:265.6,odd:43.1,rope:180.6,unsc:318.1,hang2:95.6,bigxo:233.1,wordle:10.6,mole:148.1,kwords:285.6,domino:63.1,guesspic:200.6,wasla:338.1,fathl:115.7,othello:253.2,gomoku:30.7,mancala:168.2,warcards:305.7,nim:83.2,slide:220.7,maze:358.2,hanoi:135.7,bingo:273.2,shutbox:50.7,farkle:188.2,solitaire:325.8,snake:103.3,twentyfour:240.8,magicsquare:18.3,wordsearch:155.8,dicepoker:293.3};
  function hue(id){let h=0;for(let i=0;i<id.length;i++)h=(h*31+id.charCodeAt(i))%360;return h}
  function pal(id){let h=(HUE[id]!==undefined?HUE[id]:hue(id));
    /* keep the muddy brown/olive band out of the covers: those hues read as «كل حاجة بنّي» */
    if(h>=16&&h<=58)h=196+(h-16);
    const sat=64+((h*7)%14), lit=46+((h*3)%10);
    return {a:'hsl('+h+' '+sat+'% '+lit+'%)',b:'hsl('+h+' 46% 15%)',ink:'hsl('+((h+12)%360)+' 92% 79%)'}}
  const M={
    chess:p=>'<rect x="40" y="26" width="240" height="128" rx="10" fill="#0b1220" opacity=".55"/>'+
      '<g>'+[0,1,2,3,4,5,6,7].map(function(r){return [0,1,2,3,4,5,6,7].map(function(c){
        if((r+c)%2)return '';return '<rect x="'+(48+c*29)+'" y="'+(34+r*15)+'" width="29" height="15" fill="#e2e8f0" opacity=".18"/>'}).join('')}).join('')+'</g>'+
      '<g transform="translate(96,74)"><path d="M14 44h22l-4-10h-14z" fill="'+p.a+'"/><path d="M18 30h14l-2-14h-10z" fill="'+p.a+'"/><path d="M22 16h6l-3-8z" fill="'+p.ink+'"/></g>'+
      '<g transform="translate(190,96)"><circle cx="14" cy="10" r="9" fill="'+p.ink+'"/><path d="M6 44h16l-3-24H9z" fill="'+p.ink+'"/></g>',
    domino:p=>'<g transform="translate(36,58)">'+[0,1,2,3].map(function(i){
        return '<g transform="translate('+(i*58)+',0) rotate('+((i%2)?6:-4)+')"><rect width="46" height="70" rx="8" fill="#f8fafc"/>'+
        '<path d="M4 35h38" stroke="#94a3b8" stroke-width="2"/><circle cx="14" cy="16" r="5" fill="'+p.b+'"/><circle cx="32" cy="16" r="5" fill="'+p.b+'"/>'+
        '<circle cx="23" cy="52" r="5" fill="'+p.b+'"/></g>'}).join('')+'</g>',
    ludo:p=>'<rect x="86" y="26" width="148" height="128" rx="10" fill="#0b1220" opacity=".5"/>'+
      '<g fill="'+p.a+'"><rect x="94" y="34" width="40" height="40" rx="8" opacity=".85"/><rect x="186" y="34" width="40" height="40" rx="8" opacity=".6"/><rect x="94" y="106" width="40" height="40" rx="8" opacity=".6"/><rect x="186" y="106" width="40" height="40" rx="8" opacity=".85"/></g>'+
      '<g fill="#f8fafc"><circle cx="114" cy="54" r="7"/><circle cx="206" cy="126" r="7"/></g>'+
      '<g transform="translate(240,60)"><rect width="40" height="40" rx="9" fill="#f8fafc"/><g fill="'+p.b+'"><circle cx="12" cy="12" r="4"/><circle cx="28" cy="12" r="4"/><circle cx="20" cy="20" r="4"/><circle cx="12" cy="28" r="4"/><circle cx="28" cy="28" r="4"/></g></g>',
    backgammon:p=>'<path d="M40 40h240v100H40z" fill="#0b1220" opacity=".5"/>'+
      '<g>'+[0,1,2,3,4,5].map(function(i){return '<path d="M'+(48+i*38)+' 40l14 40 14-40z" fill="'+p.a+'" opacity="'+(0.35+i*0.09)+'"/>'}).join('')+'</g>'+
      '<g>'+[0,1,2,3,4,5].map(function(i){return '<path d="M'+(48+i*38)+' 140l14-40 14 40z" fill="'+p.ink+'" opacity="'+(0.3+i*0.08)+'"/>'}).join('')+'</g>',
    cards:p=>'<g transform="translate(70,34)">'+
      '<rect x="0" y="14" width="70" height="100" rx="9" fill="#e2e8f0" transform="rotate(-14 35 64)"/>'+
      '<rect x="40" y="6" width="70" height="100" rx="9" fill="#f8fafc" transform="rotate(2 75 56)"/>'+
      '<rect x="80" y="14" width="70" height="100" rx="9" fill="#fff" transform="rotate(16 115 64)"/>'+
      '<g fill="'+p.a+'"><path d="M115 44l12 20h-24z"/><circle cx="115" cy="38" r="7"/></g></g>'+
      '<circle cx="250" cy="120" r="16" fill="'+p.a+'" opacity=".8"/><circle cx="276" cy="120" r="16" fill="'+p.ink+'" opacity=".6"/>',
    cards2:p=>'<g transform="translate(60,40)">'+[0,1,2].map(function(i){
        return '<rect x="'+(i*34)+'" y="'+(i*8)+'" width="66" height="94" rx="9" fill="#f8fafc" opacity="'+(0.95-i*0.15)+'"/>'}).join('')+'</g>'+
      '<g transform="translate(190,90)">'+[0,1,2].map(function(i){
        return '<circle cx="'+(i*26)+'" cy="0" r="13" fill="'+p.a+'" opacity="'+(0.9-i*0.2)+'"/>'}).join('')+'</g>',
    gridxo:p=>'<rect x="92" y="24" width="136" height="132" rx="10" fill="#0b1220" opacity=".5"/>'+
      '<g stroke="'+p.ink+'" stroke-width="4" opacity=".8"><path d="M137 30v120M183 30v120M98 68h124M98 112h124"/></g>'+
      '<g stroke="'+p.a+'" stroke-width="7" fill="none"><path d="M106 44l22 22M128 44l-22 22"/><path d="M106 86l22 22M128 86l-22 22"/></g>'+
      '<circle cx="205" cy="90" r="13" stroke="'+p.ink+'" stroke-width="7" fill="none"/>',
    tiles:p=>'<g transform="translate(44,52)">'+['ك','ل','م','ة'].map(function(ch,i){
        return '<g transform="translate('+(i*48)+',0)"><rect width="40" height="56" rx="9" fill="#f8fafc"/><text x="20" y="38" font-size="26" font-weight="700" fill="'+p.b+'" text-anchor="middle" font-family="serif">'+ch+'</text></g>'}).join('')+
      '<g fill="'+p.a+'"><rect x="210" y="4" width="56" height="12" rx="6"/><rect x="210" y="26" width="38" height="12" rx="6" opacity=".7"/><rect x="210" y="48" width="48" height="12" rx="6" opacity=".45"/></g></g>',
    keyboard:p=>'<g fill="'+p.a+'">'+[0,1,2].map(function(r){return [0,1,2,3,4,5,6].map(function(c){
        return '<rect x="'+(44+c*34+r*12)+'" y="'+(58+r*26)+'" width="26" height="20" rx="5" opacity="'+(0.9-r*0.2)+'"/>'}).join('')}).join('')+'</g>'+
      '<rect x="150" y="120" width="120" height="16" rx="6" fill="'+p.ink+'" opacity=".7"/>',
    gallows:p=>'<path d="M70 150V30h90v10H82v110z" fill="#64748b"/>'+
      '<path d="M160 40v18" stroke="#94a3b8" stroke-width="4"/><circle cx="160" cy="70" r="13" stroke="#e2e8f0" stroke-width="5" fill="none"/>'+
      '<path d="M160 83v34M160 94l-18 16M160 94l18 16M160 117l-14 22M160 117l14 22" stroke="#e2e8f0" stroke-width="5"/>'+
      '<g fill="#f8fafc"><rect x="212" y="60" width="30" height="40" rx="6"/><rect x="248" y="60" width="30" height="40" rx="6"/></g>',
    quiz:p=>'<rect x="46" y="34" width="228" height="72" rx="14" fill="#0b1220" opacity=".55"/>'+
      '<text x="72" y="86" font-size="40" font-weight="700" fill="'+p.ink+'" font-family="serif">؟</text>'+
      '<g fill="'+p.a+'"><rect x="116" y="50" width="132" height="12" rx="6"/><rect x="116" y="74" width="88" height="12" rx="6" opacity=".6"/></g>'+
      '<g transform="translate(92,124)">'+[0,1,2].map(function(i){return '<rect x="'+(i*62)+'" width="50" height="28" rx="8" fill="'+p.ink+'" opacity="'+(0.85-i*0.22)+'"/>'}).join('')+'</g>',
    mask:p=>'<path d="M110 40c34 0 56 18 56 46s-24 54-56 54-56-26-56-54 22-46 56-46z" fill="'+p.a+'" opacity=".9"/>'+
      '<g fill="#0b1220"><ellipse cx="88" cy="78" rx="12" ry="8"/><ellipse cx="132" cy="78" rx="12" ry="8"/></g>'+
      '<path d="M88 112q22 16 44 0" stroke="#0b1220" stroke-width="6" fill="none"/>'+
      '<path d="M206 52l40 22-40 22z" fill="'+p.ink+'" opacity=".8"/>',
    qcard:p=>'<rect x="86" y="30" width="148" height="120" rx="14" fill="#f8fafc"/>'+
      '<text x="160" y="118" font-size="76" font-weight="800" fill="'+p.b+'" text-anchor="middle" font-family="serif">؟</text>'+
      '<circle cx="60" cy="60" r="16" fill="'+p.a+'" opacity=".8"/><circle cx="262" cy="120" r="12" fill="'+p.ink+'" opacity=".7"/>',
    canvas:p=>'<rect x="60" y="30" width="200" height="120" rx="12" fill="#f8fafc" opacity=".95"/>'+
      '<path d="M78 128q30-46 56-16t40-26 46 18" stroke="'+p.a+'" stroke-width="7" fill="none"/>'+
      '<g transform="translate(238,120) rotate(28)"><rect width="70" height="12" rx="6" fill="'+p.ink+'"/><path d="M70 0l14 6-14 6z" fill="'+p.a+'"/></g>',
    snake:p=>'<path d="M40 140q40-50 90-20t70-30 60 10" stroke="'+p.a+'" stroke-width="16" fill="none" stroke-linecap="round"/>'+
      '<circle cx="268" cy="100" r="10" fill="'+p.ink+'"/><circle cx="46" cy="140" r="11" fill="'+p.ink+'" opacity=".8"/>'+
      '<circle cx="190" cy="90" r="8" fill="#ef4444"/>',
    fish:p=>'<rect x="0" y="110" width="320" height="70" fill="'+p.a+'" opacity=".25"/>'+
      '<path d="M0 118q30-12 60 0t60 0 60 0 60 0 80 0v62H0z" fill="'+p.a+'" opacity=".35"/>'+
      '<path d="M120 84c18-14 44-14 60 0-16 14-42 14-60 0z" fill="'+p.ink+'"/><path d="M180 84l18-12v24z" fill="'+p.ink+'"/>'+
      '<path d="M60 20v44" stroke="#e2e8f0" stroke-width="2"/><path d="M60 64q10 12 20 0" stroke="#e2e8f0" stroke-width="2" fill="none"/>'+
      '<circle cx="140" cy="80" r="2.6" fill="#0b1220"/>',
    bird:p=>'<rect x="196" y="20" width="34" height="140" rx="8" fill="'+p.a+'"/><rect x="248" y="20" width="34" height="90" rx="8" fill="'+p.a+'" opacity=".8"/>'+
      '<g transform="translate(96,74)"><ellipse cx="0" cy="0" rx="26" ry="18" fill="'+p.ink+'"/><path d="M-24 -2l-18 8 18 8z" fill="'+p.a+'"/><circle cx="12" cy="-6" r="3.5" fill="#0b1220"/></g>',
    target:p=>'<circle cx="160" cy="90" r="48" fill="none" stroke="'+p.ink+'" stroke-width="6"/><circle cx="160" cy="90" r="28" fill="none" stroke="'+p.ink+'" stroke-width="6" opacity=".7"/>'+
      '<circle cx="160" cy="90" r="10" fill="'+p.a+'"/><path d="M160 90l60-40" stroke="'+p.a+'" stroke-width="5"/>',
    mole:p=>'<rect x="30" y="110" width="260" height="50" rx="10" fill="'+p.b+'" opacity=".8"/>'+
      '<g fill="#0b1220" opacity=".6"><ellipse cx="90" cy="110" rx="26" ry="12"/><ellipse cx="160" cy="110" rx="26" ry="12"/><ellipse cx="230" cy="110" rx="26" ry="12"/></g>'+
      '<circle cx="160" cy="86" r="22" fill="'+p.a+'"/><circle cx="152" cy="82" r="3.5" fill="#0b1220"/><circle cx="168" cy="82" r="3.5" fill="#0b1220"/>'+
      '<g transform="translate(220,26) rotate(24)"><rect width="14" height="60" rx="7" fill="'+p.ink+'"/><rect x="-12" y="-10" width="38" height="18" rx="6" fill="'+p.ink+'"/></g>',
    pong:p=>'<rect x="26" y="60" width="14" height="60" rx="7" fill="'+p.a+'"/><rect x="280" y="60" width="14" height="60" rx="7" fill="'+p.a+'"/>'+
      '<circle cx="160" cy="90" r="12" fill="'+p.ink+'"/><path d="M160 90h60" stroke="'+p.ink+'" stroke-width="2" stroke-dasharray="6 6" opacity=".6"/>',
    bricks:p=>'<g fill="'+p.a+'">'+[0,1,2].map(function(r){return [0,1,2,3,4].map(function(c){
        return '<rect x="'+(52+c*46+(r%2?12:0))+'" y="'+(30+r*18)+'" width="40" height="13" rx="3" opacity="'+(0.9-r*0.2)+'"/>'}).join('')}).join('')+'</g>'+
      '<circle cx="170" cy="126" r="9" fill="'+p.ink+'"/><rect x="140" y="146" width="60" height="10" rx="5" fill="'+p.ink+'"/>',
    tetris:p=>'<rect x="120" y="14" width="86" height="152" rx="6" fill="#0b1220" opacity=".5"/>'+
      '<g fill="'+p.a+'"><rect x="128" y="126" width="24" height="24" rx="3"/><rect x="152" y="126" width="24" height="24" rx="3"/><rect x="176" y="126" width="24" height="24" rx="3"/><rect x="152" y="102" width="24" height="24" rx="3"/></g>'+
      '<g fill="'+p.ink+'" opacity=".8"><rect x="128" y="54" width="24" height="24" rx="3"/><rect x="152" y="54" width="24" height="24" rx="3"/><rect x="128" y="78" width="24" height="24" rx="3"/></g>',
    tanks:p=>'<rect x="0" y="120" width="320" height="60" fill="'+p.b+'" opacity=".9"/>'+
      '<g transform="translate(60,84)"><rect width="70" height="26" rx="6" fill="'+p.a+'"/><rect x="16" y="-12" width="34" height="14" rx="4" fill="'+p.a+'"/><rect x="64" y="8" width="34" height="8" rx="4" fill="'+p.ink+'"/><circle cx="14" cy="28" r="7" fill="#0b1220" opacity=".6"/><circle cx="52" cy="28" r="7" fill="#0b1220" opacity=".6"/></g>'+
      '<g transform="translate(196,96) scale(-1,1)"><rect width="60" height="22" rx="6" fill="'+p.ink+'" opacity=".9"/><rect x="14" y="-10" width="28" height="12" rx="4" fill="'+p.ink+'" opacity=".9"/><rect x="56" y="6" width="28" height="7" rx="3" fill="'+p.a+'"/></g>'+
      '<circle cx="160" cy="52" r="10" fill="'+p.a+'" opacity=".5"/>',
    sumo:p=>'<ellipse cx="160" cy="140" rx="120" ry="26" fill="'+p.a+'" opacity=".35"/>'+
      '<circle cx="112" cy="100" r="34" fill="'+p.ink+'" opacity=".95"/><circle cx="208" cy="100" r="34" fill="'+p.a+'"/>'+
      '<path d="M140 100h24" stroke="#0b1220" stroke-width="4" opacity=".5"/>',
    goal:p=>'<rect x="86" y="46" width="150" height="86" rx="4" fill="none" stroke="'+p.ink+'" stroke-width="6"/>'+
      '<path d="M86 46h150M86 132h150" stroke="'+p.ink+'" stroke-width="2" opacity=".4"/>'+
      '<circle cx="150" cy="118" r="16" fill="#f8fafc"/><path d="M150 106l6 8-6 8-6-8z" fill="'+p.b+'"/>'+
      '<path d="M250 30v120" stroke="'+p.a+'" stroke-width="5" opacity=".7"/>',
    rps:p=>'<circle cx="96" cy="90" r="34" fill="'+p.a+'" opacity=".9"/><rect x="150" y="46" width="60" height="80" rx="10" fill="'+p.ink+'" opacity=".85"/>'+
      '<path d="M236 60l40 26-40 26z" fill="'+p.a+'" opacity=".8"/>',
    pads:p=>'<circle cx="130" cy="90" r="56" fill="'+p.a+'" opacity=".9"/><path d="M130 34a56 56 0 0 1 56 56h-56z" fill="'+p.ink+'"/>'+
      '<path d="M130 146a56 56 0 0 1-56-56h56z" fill="'+p.a+'" opacity=".55"/><circle cx="130" cy="90" r="18" fill="#0b1220"/>',
    mines:p=>'<g fill="'+p.a+'" opacity=".25">'+[0,1,2,3].map(function(r){return [0,1,2,3,4].map(function(c){
        return '<rect x="'+(64+c*40)+'" y="'+(34+r*32)+'" width="34" height="26" rx="4"/>'}).join('')}).join('')+'</g>'+
      '<circle cx="160" cy="90" r="18" fill="#0b1220" stroke="#ef4444" stroke-width="4"/><path d="M160 80v20M150 90h20" stroke="#ef4444" stroke-width="4"/>',
    sudoku:p=>'<rect x="86" y="26" width="148" height="128" rx="8" fill="#0b1220" opacity=".55"/>'+
      '<g stroke="'+p.ink+'" stroke-width="3" opacity=".8"><path d="M123 26v128M160 26v128M197 26v128M86 69h148M86 112h148"/></g>'+
      '<g fill="'+p.a+'"><rect x="96" y="38" width="14" height="14" rx="2"/><rect x="176" y="80" width="14" height="14" rx="2"/><rect x="134" y="122" width="14" height="14" rx="2"/></g>',
    tiles2048:p=>'<rect x="96" y="30" width="128" height="120" rx="10" fill="#0b1220" opacity=".5"/>'+
      '<g>'+[[0,0,2],[1,0,4],[0,1,8],[1,1,16]].map(function(t){
        return '<rect x="'+(104+t[0]*60)+'" y="'+(38+t[1]*58)+'" width="52" height="50" rx="8" fill="'+p.a+'" opacity="'+(0.5+t[2]/40)+'"/>'}).join('')+'</g>',
    memory:p=>'<g transform="translate(56,44)">'+[[0,0],[1,0],[0,1],[1,1]].map(function(t){
        return '<rect x="'+(t[0]*66)+'" y="'+(t[1]*66)+'" width="58" height="58" rx="9" fill="'+p.a+'" opacity="'+(0.9-t[1]*0.25)+'"/>'+
        '<text x="'+(t[0]*66+29)+'" y="'+(t[1]*66+38)+'" font-size="22" fill="#0b1220" text-anchor="middle" font-family="serif">؟</text>'}).join('')+'</g>',
    speed:p=>'<g>'+[0,1,2,3].map(function(i){return '<rect x="'+(52+i*22)+'" y="'+(60+i*4)+'" width="14" height="'+(60-i*8)+'" rx="7" fill="'+p.a+'" opacity="'+(0.9-i*0.18)+'"/>'}).join('')+'</g>'+
      '<circle cx="230" cy="90" r="40" fill="none" stroke="'+p.ink+'" stroke-width="6" opacity=".85"/><path d="M230 52v38l26 16" stroke="'+p.ink+'" stroke-width="5" fill="none"/>',
    rope:p=>'<path d="M40 40q60 40 0 80t0 40" stroke="'+p.a+'" stroke-width="12" fill="none"/>'+
      '<circle cx="240" cy="90" r="30" fill="none" stroke="'+p.ink+'" stroke-width="6"/>',
    wheel:p=>'<circle cx="160" cy="90" r="58" fill="none" stroke="'+p.ink+'" stroke-width="8"/>'+
      '<g>'+[0,1,2,3,4,5].map(function(i){const a=i*Math.PI/3;return '<path d="M160 90L'+(160+58*Math.cos(a))+' '+(90+58*Math.sin(a))+'" stroke="'+p.a+'" stroke-width="4" opacity=".8"/>'}).join('')+'</g>'+
      '<circle cx="160" cy="90" r="8" fill="'+p.a+'"/>'
  };
  const M2={
    incognito:p=>'<path d="M100 74h120l-10-36H110z" fill="'+p.a+'"/><rect x="80" y="72" width="160" height="12" rx="6" fill="'+p.a+'" opacity=".85"/>'+
      '<g fill="#0b1220"><rect x="104" y="96" width="46" height="26" rx="10"/><rect x="170" y="96" width="46" height="26" rx="10"/><rect x="146" y="104" width="28" height="6"/></g>'+
      '<path d="M124 150q36 18 72 0" stroke="'+p.ink+'" stroke-width="6" fill="none" opacity=".7"/>',
    banned:p=>'<rect x="86" y="34" width="148" height="112" rx="14" fill="#f8fafc"/>'+
      '<g fill="'+p.b+'"><rect x="104" y="58" width="112" height="12" rx="6"/><rect x="104" y="80" width="80" height="12" rx="6" opacity=".7"/><rect x="104" y="102" width="96" height="12" rx="6" opacity=".5"/></g>'+
      '<circle cx="160" cy="90" r="46" fill="none" stroke="#ef4444" stroke-width="9" opacity=".95"/><path d="M128 58l64 64" stroke="#ef4444" stroke-width="9"/>',
    drama:p=>'<path d="M104 52c26 0 42 14 42 36s-18 42-42 42-42-18-42-42 16-36 42-36z" fill="'+p.a+'"/>'+
      '<path d="M216 52c26 0 42 14 42 36s-18 42-42 42-42-18-42-42 16-36 42-36z" fill="'+p.ink+'" opacity=".92"/>'+
      '<g fill="#0b1220"><circle cx="88" cy="82" r="5"/><circle cx="120" cy="82" r="5"/><circle cx="200" cy="82" r="5"/><circle cx="232" cy="82" r="5"/></g>'+
      '<path d="M86 108q18 14 36 0" stroke="#0b1220" stroke-width="5" fill="none"/><path d="M198 116q18-14 36 0" stroke="#0b1220" stroke-width="5" fill="none"/>',
    avatars:p=>[0,1,2,3].map(function(i){var x=52+i*62,on=(i===1);return '<circle cx="'+x+'" cy="96" r="23" fill="'+(on?p.a:'#94a3b8')+'" opacity="'+(on?1:.32)+'"/><path d="M'+(x-26)+' 148q26-28 52 0z" fill="'+(on?p.a:'#94a3b8')+'" opacity="'+(on?.9:.28)+'"/>'}).join('')+
      '<text x="114" y="56" font-size="36" font-weight="800" fill="'+p.ink+'" text-anchor="middle" font-family="serif">؟</text>',
    lock:p=>'<path d="M120 80V64a40 40 0 0 1 80 0v16" stroke="'+p.ink+'" stroke-width="10" fill="none"/>'+
      '<rect x="96" y="78" width="128" height="82" rx="14" fill="'+p.a+'"/>'+
      '<g fill="#0b1220"><rect x="112" y="104" width="20" height="28" rx="4"/><rect x="140" y="104" width="20" height="28" rx="4"/><rect x="168" y="104" width="20" height="28" rx="4"/><rect x="196" y="104" width="20" height="28" rx="4"/></g>',
    fedora:p=>'<ellipse cx="160" cy="152" rx="112" ry="20" fill="#0b1220" opacity=".45"/>'+
      '<path d="M108 96h104l-9-40h-86z" fill="#111827"/><ellipse cx="160" cy="98" rx="78" ry="13" fill="#111827"/>'+
      '<path d="M124 108q36 44 72 0 8 34-36 38t-36-38z" fill="#1f2937"/>'+
      '<circle cx="144" cy="118" r="4.5" fill="#ef4444"/><circle cx="176" cy="118" r="4.5" fill="#ef4444"/>',
    quote:p=>'<path d="M56 46h208a12 12 0 0 1 12 12v56a12 12 0 0 1-12 12H150l-34 28v-28H56a12 12 0 0 1-12-12V58a12 12 0 0 1 12-12z" fill="#f8fafc"/>'+
      '<g fill="'+p.b+'"><path d="M96 76h26v20a22 22 0 0 1-22 22v-10a12 12 0 0 0 12-12H96z"/><path d="M140 76h26v20a22 22 0 0 1-22 22v-10a12 12 0 0 0 12-12h-16z"/></g>'+
      '<g fill="'+p.a+'"><rect x="186" y="78" width="62" height="10" rx="5"/><rect x="186" y="96" width="40" height="10" rx="5" opacity=".6"/></g>',
    magnifier:p=>'<g fill="'+p.a+'" opacity=".35"><ellipse cx="70" cy="58" rx="12" ry="16" transform="rotate(-18 70 58)"/><ellipse cx="104" cy="102" rx="12" ry="16" transform="rotate(-18 104 102)"/><ellipse cx="72" cy="142" rx="12" ry="16" transform="rotate(-18 72 142)"/></g>'+
      '<circle cx="180" cy="80" r="46" fill="'+p.ink+'" opacity=".12"/><circle cx="180" cy="80" r="46" fill="none" stroke="'+p.ink+'" stroke-width="9"/>'+
      '<path d="M212 112l38 38" stroke="'+p.ink+'" stroke-width="14" stroke-linecap="round"/>',
    pinocchio:p=>'<circle cx="136" cy="90" r="52" fill="'+p.a+'"/><path d="M186 90h76" stroke="'+p.ink+'" stroke-width="14" stroke-linecap="round"/>'+
      '<g fill="#0b1220"><circle cx="122" cy="76" r="6"/><circle cx="156" cy="76" r="6"/></g><path d="M122 114q16 12 32 0" stroke="#0b1220" stroke-width="5" fill="none"/>',
    choice:p=>'<rect x="42" y="44" width="98" height="92" rx="12" fill="#f8fafc"/><text x="91" y="108" font-size="46" font-weight="800" fill="'+p.b+'" text-anchor="middle" font-family="system-ui">A</text>'+
      '<rect x="180" y="44" width="98" height="92" rx="12" fill="'+p.a+'"/><text x="229" y="108" font-size="46" font-weight="800" fill="#0b1220" text-anchor="middle" font-family="system-ui">B</text>'+
      '<path d="M160 28v124" stroke="'+p.ink+'" stroke-width="4" stroke-dasharray="8 8" opacity=".6"/>',
    truefalse:p=>'<rect x="48" y="50" width="96" height="80" rx="12" fill="#22c55e" opacity=".92"/><path d="M72 90l16 18 30-34" stroke="#0b1220" stroke-width="10" fill="none" stroke-linecap="round"/>'+
      '<rect x="176" y="50" width="96" height="80" rx="12" fill="#ef4444" opacity=".92"/><path d="M198 70l52 40M250 70l-52 40" stroke="#0b1220" stroke-width="10" stroke-linecap="round"/>',
    truthorchallenge:p=>'<rect x="44" y="46" width="100" height="88" rx="12" fill="#f8fafc"/><path d="M94 116C74 100 64 90 64 78a16 16 0 0 1 30-8 16 16 0 0 1 30 8c0 12-10 22-30 38z" fill="#ef4444"/>'+
      '<rect x="176" y="46" width="100" height="88" rx="12" fill="'+p.a+'"/><path d="M226 58c14 18 26 28 26 42a26 26 0 0 1-52 0c0-8 4-14 10-20 2 8 6 12 10 14-2-14 0-26 6-36z" fill="#f97316"/>',
    numbers:p=>['3','2','1'].map(function(d,i){return '<text x="'+(62+i*54)+'" y="120" font-size="60" font-weight="800" fill="'+(i?p.ink:p.a)+'" font-family="system-ui" opacity="'+(1-i*.35)+'">'+d+'</text>'}).join('')+
      '<path d="M226 66q18-18 36-8" stroke="'+p.ink+'" stroke-width="6" fill="none"/><circle cx="268" cy="54" r="8" fill="#f97316"/>',
    twentyq:p=>[0,1,2,3,4,5,6,7,8,9,10,11].map(function(i){var x=60+(i%4)*54,y=38+Math.floor(i/4)*44;return '<rect x="'+x+'" y="'+y+'" width="44" height="32" rx="7" fill="'+p.a+'" opacity="'+(0.85-(i%4)*0.15)+'"/><text x="'+(x+22)+'" y="'+(y+23)+'" font-size="15" font-weight="800" fill="#0b1220" text-anchor="middle" font-family="system-ui">'+(i+1)+'</text>'}).join(''),
    mic:p=>'<rect x="132" y="28" width="56" height="88" rx="28" fill="'+p.a+'"/><path d="M110 96a50 50 0 0 0 100 0" stroke="'+p.ink+'" stroke-width="8" fill="none"/>'+
      '<path d="M160 146v20M134 168h52" stroke="'+p.ink+'" stroke-width="8" stroke-linecap="round"/>'+
      '<g stroke="'+p.ink+'" stroke-width="4" opacity=".55" fill="none"><path d="M214 56q16 34 0 68"/><path d="M240 42q26 48 0 96"/></g>'
    ,
    gallows2:p=>'<path d="M36 152h84" stroke="#64748b" stroke-width="8"/><path d="M78 152V40h58" stroke="#64748b" stroke-width="8" fill="none"/><path d="M130 40v14" stroke="#94a3b8" stroke-width="5"/>'+
      '<circle cx="130" cy="70" r="14" stroke="#e2e8f0" stroke-width="5" fill="none"/>'+
      '<path d="M196 152h84" stroke="#64748b" stroke-width="8"/><path d="M238 152V40h58" stroke="#64748b" stroke-width="8" fill="none"/><path d="M290 40v14" stroke="#94a3b8" stroke-width="5"/>'+
      '<circle cx="290" cy="70" r="14" stroke="'+p.a+'" stroke-width="5" fill="none"/>',
    connect4:p=>'<rect x="94" y="26" width="132" height="128" rx="10" fill="#0b1220" opacity=".55"/>'+
      [0,1,2].map(function(r){return [0,1,2,3].map(function(c){var on=(r===2&&c<2)||(r===1&&c===2)||(r===2&&c===3);return '<circle cx="'+(110+c*32)+'" cy="'+(46+r*36)+'" r="12" fill="'+(on?(c===3?p.ink:'#ef4444'):'#0b1220')+'" stroke="#1e293b" stroke-width="2"/>'}).join('')}).join('')+
      '<path d="M150 26v10" stroke="'+p.a+'" stroke-width="6"/>',
    biggrid:p=>'<rect x="74" y="22" width="172" height="136" rx="10" fill="#0b1220" opacity=".5"/>'+
      '<g stroke="'+p.ink+'" stroke-width="3" opacity=".7"><path d="M117 26v128M160 26v128M203 26v128M78 56h164M78 90h164M78 124h164"/></g>'+
      '<g stroke="'+p.a+'" stroke-width="6" fill="none"><path d="M88 34l16 16M104 34l-16 16"/><path d="M212 100l16 16M228 100l-16 16"/></g>'+
      '<g fill="'+p.ink+'"><circle cx="138" cy="107" r="8"/><circle cx="188" cy="44" r="8"/></g>',
    math:p=>'<text x="52" y="120" font-size="66" font-weight="800" fill="'+p.a+'" font-family="system-ui">+</text>'+
      '<text x="112" y="120" font-size="66" font-weight="800" fill="'+p.ink+'" font-family="system-ui" opacity=".8">−</text>'+
      '<text x="174" y="120" font-size="66" font-weight="800" fill="'+p.a+'" font-family="system-ui">×</text>'+
      '<text x="236" y="120" font-size="66" font-weight="800" fill="'+p.ink+'" font-family="system-ui" opacity=".8">=</text>',
    globe:p=>'<circle cx="146" cy="94" r="54" fill="'+p.a+'" opacity=".32"/><circle cx="146" cy="94" r="54" fill="none" stroke="'+p.ink+'" stroke-width="5"/>'+
      '<ellipse cx="146" cy="94" rx="24" ry="54" fill="none" stroke="'+p.ink+'" stroke-width="3" opacity=".65"/>'+
      '<path d="M92 94h108M100 68h92M100 120h92" stroke="'+p.ink+'" stroke-width="3" opacity=".55"/>'+
      '<path d="M244 32a20 20 0 0 1 20 20c0 14-20 36-20 36s-20-22-20-36a20 20 0 0 1 20-20z" fill="#ef4444"/><circle cx="244" cy="52" r="7" fill="#fff"/>',
    flagq:p=>'<path d="M92 24v136" stroke="'+p.ink+'" stroke-width="8" stroke-linecap="round"/>'+
      '<path d="M100 34h126l-18 32 18 32H100z" fill="'+p.a+'"/>'+
      '<text x="164" y="80" font-size="42" font-weight="800" fill="#0b1220" text-anchor="middle" font-family="serif">؟</text>',
    bulb:p=>'<path d="M160 24a52 52 0 0 1 30 96v16h-60v-16a52 52 0 0 1 30-96z" fill="'+p.a+'"/>'+
      '<path d="M136 142h48M140 156h40" stroke="'+p.ink+'" stroke-width="8" stroke-linecap="round"/>'+
      '<text x="160" y="98" font-size="44" font-weight="800" fill="#0b1220" text-anchor="middle" font-family="serif">؟</text>',
    nummem:p=>['7','4','9','2'].map(function(d,i){return '<rect x="'+(52+i*56)+'" y="52" width="48" height="66" rx="10" fill="'+p.a+'" opacity="'+(1-i*0.22)+'"/><text x="'+(76+i*56)+'" y="102" font-size="36" font-weight="800" fill="#0b1220" text-anchor="middle" font-family="system-ui">'+d+'</text>'}).join('')+
      '<path d="M56 138h208" stroke="'+p.ink+'" stroke-width="4" stroke-dasharray="10 8" opacity=".55"/>',
    timeline:p=>[0,1,2].map(function(i){var h=34+i*26;return '<rect x="'+(74+i*62)+'" y="'+(140-h)+'" width="46" height="'+h+'" rx="7" fill="'+p.a+'" opacity="'+(0.6+i*0.2)+'"/><text x="'+(97+i*62)+'" y="'+(132-h)+'" font-size="15" font-weight="800" fill="#0b1220" text-anchor="middle" font-family="system-ui">'+(i+1)+'</text>'}).join('')+
      '<path d="M62 140h200" stroke="'+p.ink+'" stroke-width="4" opacity=".55"/>',
    oddone:p=>[0,1,2,3,4,5,6,7,8].map(function(i){var x=78+(i%3)*58,y=32+Math.floor(i/3)*42;return '<rect x="'+x+'" y="'+y+'" width="48" height="34" rx="7" fill="'+(i===4?p.ink:p.a)+'"/>'}).join(''),
    keyboarden:p=>[0,1].map(function(r){return [0,1,2,3,4].map(function(c){return '<rect x="'+(58+c*42+r*20)+'" y="'+(58+r*34)+'" width="34" height="26" rx="6" fill="'+p.a+'" opacity="'+(0.9-r*0.25)+'"/>'}).join('')}).join('')+
      ['Q','W','E','R','T','A','S','D','F','G'].map(function(ch,i){var r=i<5?0:1,c=i%5;return '<text x="'+(75+c*42+r*20)+'" y="'+(76+r*34)+'" font-size="15" font-weight="800" fill="#0b1220" text-anchor="middle" font-family="system-ui">'+ch+'</text>'}).join(''),
    scramble:p=>['ح','ر','ف','ي'].map(function(ch,i){var x=54+i*58,y=[44,96,50,104][i],rt=[-10,8,-4,12][i];return '<g transform="translate('+x+','+y+') rotate('+rt+')"><rect width="44" height="52" rx="9" fill="#f8fafc"/><text x="22" y="37" font-size="24" font-weight="700" fill="'+p.b+'" text-anchor="middle" font-family="serif">'+ch+'</text></g>'}).join(''),
    wordle:p=>['#22c55e','#94a3b8','#eab308','#22c55e','#94a3b8'].map(function(f,i){return '<rect x="'+(46+i*46)+'" y="60" width="38" height="46" rx="7" fill="'+f+'" opacity="'+(0.55+i*0.09)+'"/>'}).join('')+
      '<path d="M52 126h216" stroke="'+p.ink+'" stroke-width="4" opacity=".45"/>',
    crash:p=>['ك','ل','م','ا','ت','!'].map(function(ch,i){var pos=[[56,40],[112,84],[170,34],[228,92],[84,118],[198,124]][i];return '<rect x="'+pos[0]+'" y="'+pos[1]+'" width="42" height="34" rx="8" fill="hsl('+((i*47+195)%360)+' 70% 55%)"/><text x="'+(pos[0]+21)+'" y="'+(pos[1]+25)+'" font-size="19" font-weight="800" fill="#0b1220" text-anchor="middle" font-family="serif">'+ch+'</text>'}).join(''),
    snakesladders:p=>'<path d="M66 150L118 42" stroke="'+p.a+'" stroke-width="7"/><path d="M90 150L142 42" stroke="'+p.a+'" stroke-width="7"/>'+
      [0,1,2].map(function(i){return '<path d="M'+(72+i*4)+' '+(128-i*28)+'h26" stroke="'+p.ink+'" stroke-width="5"/>'}).join('')+
      '<path d="M196 34q42 26 0 56t0 56" stroke="#ef4444" stroke-width="10" fill="none" stroke-linecap="round"/>'+
      '<rect x="248" y="104" width="44" height="44" rx="9" fill="#f8fafc"/><g fill="'+p.b+'"><circle cx="260" cy="116" r="4"/><circle cx="280" cy="136" r="4"/><circle cx="260" cy="136" r="4"/></g>',
    versus:p=>'<circle cx="104" cy="90" r="40" fill="'+p.a+'"/><circle cx="216" cy="90" r="40" fill="'+p.ink+'" opacity=".9"/>'+
      '<path d="M160 36l-16 34h20l-12 38 34-46h-22l14-26z" fill="#fbbf24"/>',
    tug:p=>'<path d="M96 90h128" stroke="'+p.a+'" stroke-width="12" stroke-linecap="round"/>'+
      '<path d="M96 90l26-17v34z" fill="'+p.ink+'"/><path d="M224 90l-26-17v34z" fill="'+p.ink+'"/>'+
      '<circle cx="160" cy="90" r="12" fill="#ef4444"/>',
    guesspic:p=>'<rect x="66" y="26" width="188" height="128" rx="10" fill="#f8fafc"/>'+
      '<rect x="78" y="38" width="164" height="104" rx="6" fill="'+p.a+'" opacity=".5"/>'+
      '<path d="M78 142l46-44 34 28 30-24 54 40z" fill="'+p.b+'" opacity=".85"/><circle cx="208" cy="60" r="12" fill="#fde68a"/>'+
      '<text x="160" y="112" font-size="48" font-weight="800" fill="#0b1220" text-anchor="middle" font-family="serif" opacity=".85">؟</text>',
    wasla:p=>'<g fill="none" stroke="'+p.a+'" stroke-width="12"><ellipse cx="118" cy="90" rx="34" ry="24" transform="rotate(-25 118 90)"/><ellipse cx="200" cy="90" rx="34" ry="24" transform="rotate(-25 200 90)"/></g>'+
      '<circle cx="160" cy="90" r="6" fill="'+p.ink+'"/>',
    fathl:p=>['ف','ط','ح','ل','ع','ر'].map(function(ch,i){var x=76+(i%3)*58,y=34+Math.floor(i/3)*56;return '<rect x="'+x+'" y="'+y+'" width="48" height="46" rx="6" fill="#f8fafc" opacity="'+(0.95-i*0.07)+'"/><text x="'+(x+24)+'" y="'+(y+32)+'" font-size="22" font-weight="700" fill="'+p.b+'" text-anchor="middle" font-family="serif">'+ch+'</text>'}).join('')
    ,
    timer3:p=>'<circle cx="160" cy="90" r="58" fill="none" stroke="'+p.a+'" stroke-width="8" opacity=".55"/>'+
      '<path d="M160 90V44" stroke="'+p.ink+'" stroke-width="6" stroke-linecap="round"/><path d="M160 90l30 18" stroke="'+p.ink+'" stroke-width="6" stroke-linecap="round"/>'+
      '<text x="160" y="118" font-size="66" font-weight="800" fill="'+p.a+'" text-anchor="middle" font-family="system-ui">3</text>'+
      '<path d="M136 22h48" stroke="'+p.ink+'" stroke-width="7" stroke-linecap="round"/>',
    fuse:p=>'<circle cx="146" cy="106" r="46" fill="#111827" stroke="'+p.ink+'" stroke-width="5"/>'+
      '<path d="M176 72q22-16 30-40" stroke="'+p.a+'" stroke-width="7" fill="none" stroke-linecap="round"/>'+
      '<circle cx="210" cy="28" r="11" fill="#f97316"/><circle cx="210" cy="28" r="5" fill="#fde68a"/>'+
      '<circle cx="132" cy="96" r="6" fill="'+p.ink+'" opacity=".5"/>',
    draughts:p=>'<rect x="80" y="30" width="140" height="120" rx="8" fill="#0b1220" opacity=".55"/>'+
      [0,1,2,3,4,5,6,7].map(function(r){return [0,1,2,3,4,5,6,7].map(function(c){return ((r+c)%2)?'':'<rect x="'+(88+c*16.5)+'" y="'+(38+r*14)+'" width="16.5" height="14" fill="#e2e8f0" opacity=".16"/>'}).join('')}).join('')+
      '<g><circle cx="121" cy="94" r="11" fill="'+p.a+'"/><circle cx="121" cy="94" r="6" fill="'+p.b+'"/><circle cx="137" cy="94" r="11" fill="'+p.a+'"/><circle cx="137" cy="94" r="6" fill="'+p.b+'"/><circle cx="196" cy="66" r="11" fill="'+p.ink+'"/><circle cx="196" cy="66" r="6" fill="'+p.b+'"/></g>'
    ,
    brush:p=>'<path d="M100 120l62-62 24 24-62 62z" fill="'+p.a+'"/><path d="M100 120l-10 30 30-10z" fill="'+p.ink+'"/>'+
      '<path d="M168 52l12-12a17 17 0 0 1 24 24l-12 12z" fill="'+p.ink+'" opacity=".85"/>'+
      '<circle cx="72" cy="52" r="13" fill="#f97316"/><circle cx="52" cy="84" r="9" fill="#22c55e"/><circle cx="76" cy="28" r="7" fill="#60a5fa"/>'

  };
  const M3={
    incognito:p=>'<circle cx="160" cy="106" r="44" fill="'+p.ink+'" opacity=".95"/>'+
      '<path d="M108 74h104l-9-34h-86z" fill="'+p.a+'"/><ellipse cx="160" cy="76" rx="82" ry="12" fill="'+p.a+'"/>'+
      '<rect x="118" y="94" width="36" height="21" rx="9" fill="#0b1220"/><rect x="166" y="94" width="36" height="21" rx="9" fill="#0b1220"/><rect x="150" y="100" width="20" height="6" fill="#0b1220"/>'+
      '<path d="M142 134q18 10 36 0" stroke="#0b1220" stroke-width="5" fill="none"/>',
    tanks:p=>'<rect x="0" y="126" width="320" height="54" fill="'+p.b+'" opacity=".9"/>'+
      '<g><rect x="50" y="92" width="78" height="26" rx="6" fill="'+p.a+'"/><rect x="62" y="74" width="42" height="20" rx="5" fill="'+p.a+'"/><rect x="100" y="80" width="46" height="8" rx="4" fill="'+p.ink+'"/>'+
      '<circle cx="64" cy="120" r="8" fill="#0b1220" opacity=".65"/><circle cx="92" cy="120" r="8" fill="#0b1220" opacity=".65"/><circle cx="120" cy="120" r="8" fill="#0b1220" opacity=".65"/></g>'+
      '<g transform="translate(272,92) scale(-1,1)"><rect width="72" height="24" rx="6" fill="'+p.ink+'"/><rect x="12" y="-18" width="38" height="18" rx="5" fill="'+p.ink+'"/><rect x="46" y="-11" width="42" height="7" rx="3" fill="'+p.a+'"/>'+
      '<circle cx="14" cy="28" r="7" fill="#0b1220" opacity=".55"/><circle cx="40" cy="28" r="7" fill="#0b1220" opacity=".55"/><circle cx="66" cy="28" r="7" fill="#0b1220" opacity=".55"/></g>'+
      '<path d="M156 62q22-20 44-6" stroke="'+p.a+'" stroke-width="4" fill="none" stroke-dasharray="7 6" opacity=".85"/><circle cx="204" cy="54" r="7" fill="#fbbf24"/>',
    sumo:p=>'<ellipse cx="160" cy="152" rx="118" ry="20" fill="'+p.a+'" opacity=".28"/>'+
      '<ellipse cx="110" cy="116" rx="36" ry="30" fill="'+p.ink+'"/><circle cx="110" cy="74" r="18" fill="'+p.ink+'"/>'+
      '<path d="M100 60q10-14 20 0" stroke="#0b1220" stroke-width="5" fill="none" stroke-linecap="round"/>'+
      '<ellipse cx="210" cy="116" rx="36" ry="30" fill="'+p.a+'"/><circle cx="210" cy="74" r="18" fill="'+p.a+'"/>'+
      '<path d="M200 60q10-14 20 0" stroke="#0b1220" stroke-width="5" fill="none" stroke-linecap="round"/>'+
      '<path d="M146 112h28" stroke="#0b1220" stroke-width="8" opacity=".55" stroke-linecap="round"/>',
    speed:p=>'<path d="M100 128a60 60 0 0 1 120 0" fill="none" stroke="'+p.ink+'" stroke-width="10" opacity=".85"/>'+
      '<path d="M160 128L198 86" stroke="'+p.a+'" stroke-width="8" stroke-linecap="round"/><circle cx="160" cy="128" r="9" fill="'+p.a+'"/>'+
      '<g stroke="'+p.a+'" stroke-width="6" opacity=".5" stroke-linecap="round"><path d="M40 58h36M30 84h30M44 110h24"/></g>',
    cards2:p=>'<rect x="56" y="24" width="208" height="132" rx="14" fill="'+p.a+'" opacity=".2"/>'+
      '<g font-family="sans-serif" font-size="36" text-anchor="middle"><text x="118" y="80" fill="#e2e8f0">♠</text><text x="202" y="80" fill="#ef4444">♥</text><text x="118" y="134" fill="#ef4444">♦</text><text x="202" y="134" fill="#e2e8f0">♣</text></g>',
    nummem:p=>['7','4','9','؟'].map(function(d,i){var last=(i===3);return '<rect x="'+(52+i*56)+'" y="52" width="48" height="66" rx="10" fill="'+(last?p.ink:p.a)+'" opacity="'+(last?0.3:(1-i*0.1))+'"/><text x="'+(76+i*56)+'" y="102" font-size="36" font-weight="800" fill="#0b1220" text-anchor="middle" font-family="system-ui">'+d+'</text>'}).join('')+
      '<path d="M56 138h208" stroke="'+p.ink+'" stroke-width="4" stroke-dasharray="10 8" opacity=".55"/>',
    rope:p=>'<path d="M94 40q66 84 132 0" fill="none" stroke="'+p.a+'" stroke-width="8"/>'+
      '<rect x="82" y="26" width="16" height="30" rx="7" fill="'+p.ink+'"/><rect x="222" y="26" width="16" height="30" rx="7" fill="'+p.ink+'"/>'+
      '<circle cx="160" cy="98" r="15" fill="'+p.ink+'"/><path d="M160 113v26M144 122l16-8 16 8M160 139l-13 21M160 139l13 21" stroke="'+p.ink+'" stroke-width="6" fill="none" stroke-linecap="round"/>',
    oddone:p=>[0,1,2,3,4,5,6,7,8].map(function(i){var x=78+(i%3)*58,y=32+Math.floor(i/3)*42;return '<rect x="'+x+'" y="'+y+'" width="48" height="34" rx="7" fill="'+(i===4?'#ef4444':p.a)+'"/>'}).join(''),
    biggrid:p=>'<rect x="74" y="22" width="172" height="136" rx="10" fill="#0b1220" opacity=".5"/>'+
      [1,2,3,4].map(function(i){return '<path d="M'+(74+i*34.4)+' 22v136M74 '+(22+i*27.2)+'h172" stroke="'+p.ink+'" stroke-width="2.5" opacity=".5"/>'}).join('')+
      [0,1,2,3,4].map(function(i){var x=74+i*34.4+17,y=22+i*27.2+13.6;return '<path d="M'+(x-8)+' '+(y-8)+'l16 16M'+(x+8)+' '+(y-8)+'l-16 16" stroke="'+p.a+'" stroke-width="6" fill="none"/>'}).join(''),
    crash:p=>'<circle cx="160" cy="100" r="46" fill="'+p.a+'" opacity=".2" stroke="'+p.a+'" stroke-width="3"/>'+
      ['ك','ل','م','ا','ت','ة'].map(function(ch,i){var a=-Math.PI/2+i*Math.PI/3,cx=160+46*Math.cos(a),cy=100+46*Math.sin(a);return '<circle cx="'+cx+'" cy="'+cy+'" r="15" fill="'+p.a+'"/><text x="'+cx+'" y="'+(cy+6)+'" font-size="15" font-weight="800" fill="#0b1220" text-anchor="middle" font-family="serif">'+ch+'</text>'}).join('')+
      [0,1,2].map(function(i){return '<rect x="'+(116+i*32)+'" y="140" width="26" height="26" rx="5" fill="#f8fafc" opacity="'+(0.9-i*0.22)+'"/>'}).join('')
  };

  const M4={
    reaction:p=>'<rect x="58" y="38" width="204" height="104" rx="16" fill="'+p.a+'" opacity=".2" stroke="'+p.a+'" stroke-width="3"/>'+
      '<circle cx="150" cy="90" r="34" fill="#22c55e"/><path d="M134 90l12 13 22-26" stroke="#0b1220" stroke-width="8" fill="none" stroke-linecap="round"/>'+
      '<path d="M266 30l-24 32h17l-11 28 28-36h-17z" fill="#fbbf24"/>',
    wordtoday:p=>'<rect x="88" y="34" width="144" height="118" rx="12" fill="#f8fafc"/>'+
      '<path d="M88 46a12 12 0 0 1 12-12h120a12 12 0 0 1 12 12v18H88z" fill="'+p.a+'"/>'+
      '<g fill="'+p.b+'" opacity=".45"><rect x="110" y="74" width="16" height="7" rx="3"/><rect x="136" y="74" width="16" height="7" rx="3"/><rect x="162" y="74" width="16" height="7" rx="3"/></g>'+
      '<text x="160" y="134" font-size="56" font-weight="800" fill="'+p.b+'" text-anchor="middle" font-family="serif">؟</text>',
    gallows2:p=>'<path d="M30 152h92" stroke="#64748b" stroke-width="8"/><path d="M74 152V44h52" stroke="#64748b" stroke-width="8" fill="none"/><path d="M120 44v12" stroke="#94a3b8" stroke-width="5"/>'+
      '<circle cx="120" cy="70" r="12" stroke="#e2e8f0" stroke-width="4" fill="none"/><path d="M120 82v22M120 90l-12 12M120 90l12 12M120 104l-10 18M120 104l10 18" stroke="#e2e8f0" stroke-width="4"/>'+
      '<path d="M196 152h92" stroke="#64748b" stroke-width="8"/><path d="M240 152V44h52" stroke="#64748b" stroke-width="8" fill="none"/><path d="M286 44v12" stroke="#94a3b8" stroke-width="5"/>'+
      '<circle cx="286" cy="70" r="12" stroke="'+p.a+'" stroke-width="4" fill="none"/><path d="M286 82v22M286 90l-12 12M286 90l12 12" stroke="'+p.a+'" stroke-width="4"/>',
    canvas:p=>'<rect x="42" y="40" width="72" height="98" rx="8" fill="#f8fafc" opacity=".95"/>'+
      '<rect x="124" y="40" width="72" height="98" rx="8" fill="#f8fafc" opacity=".8"/>'+
      '<rect x="206" y="40" width="72" height="98" rx="8" fill="#f8fafc" opacity=".62"/>'+
      '<path d="M56 66q14-14 28 0-14 14-28 0z" fill="'+p.a+'"/><rect x="58" y="96" width="44" height="8" rx="4" fill="'+p.a+'" opacity=".8"/><rect x="58" y="112" width="30" height="8" rx="4" fill="'+p.a+'" opacity=".55"/>'+
      '<circle cx="160" cy="66" r="11" fill="'+p.b+'" opacity=".8"/><rect x="136" y="86" width="48" height="8" rx="4" fill="'+p.b+'" opacity=".55"/><rect x="136" y="102" width="32" height="8" rx="4" fill="'+p.b+'" opacity=".4"/>'+
      '<path d="M222 58h36v24h-12l-9 9v-9h-15z" fill="'+p.a+'"/><rect x="226" y="96" width="32" height="8" rx="4" fill="'+p.b+'" opacity=".5"/>'+
      '<path d="M118 88h6M200 88h6" stroke="'+p.ink+'" stroke-width="4" opacity=".5"/>',
    numbers:p=>'<circle cx="148" cy="110" r="46" fill="#111827" stroke="'+p.ink+'" stroke-width="5"/>'+
      '<rect x="110" y="96" width="76" height="28" rx="6" fill="#0b1220" stroke="'+p.a+'" stroke-width="2"/>'+
      '<text x="148" y="117" font-size="19" font-weight="800" fill="#ef4444" text-anchor="middle" font-family="monospace">3:21</text>'+
      '<path d="M180 72q20-18 32-40" stroke="'+p.a+'" stroke-width="6" fill="none" stroke-linecap="round"/>'+
      '<circle cx="216" cy="28" r="9" fill="#f97316"/>',
    pads:p=>[['#22c55e',108,58],['#ef4444',168,58],['#eab308',108,106],['#3b82f6',168,106]].map(function(t,i){
        return '<rect x="'+t[1]+'" y="'+t[2]+'" width="56" height="44" rx="10" fill="'+t[0]+'" opacity="'+(i===0?1:.38)+'"/>'}).join('')+
      '<circle cx="166" cy="80" r="7" fill="'+p.ink+'" opacity=".85"/>'
  };

  /* BATCH1-MOTIF */
  MOTIF.ships='ships';MOTIF.othello='othello';MOTIF.gomoku='gomoku';MOTIF.mancala='mancala';
  MOTIF.dots='dots';MOTIF.yatzy='yatzy';MOTIF.warcards='warcards';MOTIF.nim='nim';
  Object.assign(M,{
    ships:p=>'<g>'+[0,1,2,3,4,5,6,7].map(function(r){return [0,1,2,3,4,5,6,7].map(function(c2){
        return '<rect x="'+(46+c2*28)+'" y="'+(30+r*14)+'" width="26" height="12" rx="2" fill="'+p.ink+'" opacity=".08"/>'}).join('')}).join('')+
      '<rect x="102" y="44" width="82" height="12" rx="6" fill="'+p.a+'"/>'+
      '<rect x="46" y="100" width="54" height="12" rx="6" fill="'+p.a+'" opacity=".85"/>'+
      '<circle cx="146" cy="66" r="5" fill="#f43f5e"/>'+
      '<circle cx="172" cy="66" r="4" fill="#f43f5e" opacity=".75"/>'+
      '<circle cx="230" cy="86" r="4" fill="#e2e8f0" opacity=".45"/>'+
      '<circle cx="258" cy="114" r="4" fill="#e2e8f0" opacity=".35"/></g>',
    othello:p=>'<rect x="46" y="26" width="228" height="128" rx="12" fill="#0b1220" opacity=".5"/>'+
      '<g>'+[[62,44],[100,44],[138,44],[176,44],[214,44],[62,80],[100,80],[138,80],[176,80],[214,80],[62,116],[100,116],[138,116],[176,116],[214,116]].map(function(t,i){
        var dark=(i%3!==1);return '<circle cx="'+(t[0]+8)+'" cy="'+(t[1]+6)+'" r="11" fill="'+(dark?'#0b1220':'#f8fafc')+'" stroke="'+(dark?'#64748b':'#cbd5e1')+'" stroke-width="1.4"/>'}).join('')+'</g>',
    gomoku:p=>'<rect x="40" y="24" width="240" height="132" rx="10" fill="#0b1220" opacity=".5"/>'+
      '<g>'+[0,1,2,3,4,5,6,7,8].map(function(i){return '<line x1="'+(52+i*27)+'" y1="32" x2="'+(52+i*27)+'" y2="148" stroke="'+p.ink+'" stroke-width="1" opacity=".18"/><line x1="52" y1="'+(32+i*14.5)+'" x2="268" y2="'+(32+i*14.5)+'" stroke="'+p.ink+'" stroke-width="1" opacity=".18"/>'}).join('')+'</g>'+
      '<g>'+[[1,4],[2,4],[3,4],[4,4],[5,4]].map(function(t){return '<circle cx="'+(52+t[0]*27)+'" cy="'+(32+t[1]*14.5)+'" r="7" fill="'+p.a+'"/>'}).join('')+
      '<circle cx="'+(52+2*27)+'" cy="'+(32+2*14.5)+'" r="7" fill="#e2e8f0" opacity=".85"/><circle cx="'+(52+3*27)+'" cy="'+(32+6*14.5)+'" r="7" fill="#e2e8f0" opacity=".6"/></g>',
    mancala:p=>'<rect x="34" y="46" width="252" height="88" rx="26" fill="'+p.a+'" opacity=".22"/>'+
      '<g>'+[0,1,2,3,4,5].map(function(i){return '<circle cx="'+(66+i*33)+'" cy="72" r="11" fill="'+p.a+'" opacity="'+(0.55+0.07*(i%3))+'"/><circle cx="'+(66+i*33)+'" cy="108" r="11" fill="#e2e8f0" opacity=".28"/>'}).join('')+'</g>'+
      '<rect x="40" y="58" width="18" height="64" rx="9" fill="#e2e8f0" opacity=".35"/><rect x="262" y="58" width="18" height="64" rx="9" fill="'+p.a+'"/>',
    dots:p=>'<g>'+[0,1,2,3,4].map(function(r){return [0,1,2,3,4].map(function(c2){return '<circle cx="'+(66+c2*47)+'" cy="'+(32+r*29)+'" r="4" fill="#e2e8f0" opacity=".7"/>'}).join('')}).join('')+'</g>'+
      '<g stroke="'+p.a+'" stroke-width="4" stroke-linecap="round">'+
      '<line x1="66" y1="32" x2="113" y2="32"/><line x1="113" y1="32" x2="113" y2="61"/><line x1="113" y1="61" x2="66" y2="61"/>'+
      '<line x1="160" y1="61" x2="207" y2="61"/><line x1="207" y1="61" x2="207" y2="90"/>'+
      '</g><rect x="70" y="35" width="40" height="23" rx="4" fill="'+p.a+'" opacity=".55"/>'+
      '<g stroke="#e2e8f0" stroke-width="3" stroke-linecap="round" opacity=".55"><line x1="160" y1="90" x2="207" y2="90"/><line x1="66" y1="90" x2="113" y2="90"/><line x1="207" y1="90" x2="207" y2="119"/></g>',
    yatzy:p=>'<g>'+[0,1,2,3,4].map(function(i){
        var x=52+i*44,y=(i%2?36:44);
        var pips=[[3],[1,3,5],[1,3,4,5],[1,2,3,4,5],[1,2,3,4,5,6]][i%5];
        return '<rect x="'+x+'" y="'+y+'" width="38" height="38" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>'+
          pips.map(function(k){var cx=x+9+((k-1)%3)*10,cy=y+9+(Math.floor((k-1)/3))*10;return '<circle cx="'+cx+'" cy="'+cy+'" r="3" fill="'+(i===4?'#be123c':'#0f172a')+'"/>'}).join('')}).join('')+'</g>'+
      '<rect x="46" y="92" width="228" height="42" rx="10" fill="'+p.a+'" opacity=".18"/>'+
      '<g>'+[0,1,2,3,4,5].map(function(i){return '<rect x="'+(56+i*36)+'" y="104" width="24" height="18" rx="4" fill="'+p.a+'" opacity="'+(i<4?0.85:0.25)+'"/>'}).join('')+'</g>',
    warcards:p=>'<g><rect x="74" y="40" width="76" height="104" rx="10" fill="#f8fafc" stroke="#cbd5e1" transform="rotate(-9 112 92)"/>'+
      '<text x="88" y="76" font-size="22" font-weight="900" fill="#be123c" transform="rotate(-9 112 92)">♥</text>'+
      '<text x="88" y="118" font-size="17" font-weight="900" fill="#0f172a" transform="rotate(-9 112 92)">A</text>'+
      '<rect x="168" y="40" width="76" height="104" rx="10" fill="#f8fafc" stroke="#cbd5e1" transform="rotate(8 206 92)"/>'+
      '<text x="182" y="76" font-size="22" font-weight="900" fill="#0f172a" transform="rotate(8 206 92)">♠</text>'+
      '<text x="182" y="118" font-size="17" font-weight="900" fill="#0f172a" transform="rotate(8 206 92)">K</text></g>',
    nim:p=>'<g>'+[[3,52],[5,76],[7,100]].map(function(row){
        var out='';for(var i=0;i<row[0];i++)out+='<circle cx="'+(96+i*20)+'" cy="'+row[1]+'" r="7" fill="'+p.a+'" opacity="'+(0.95-i*0.06)+'"/>';
        return out}).join('')+'</g>'+
      '<text x="52" y="150" font-size="12" font-weight="800" fill="#e2e8f0" opacity=".35">٣ · ٥ · ٧</text>'
  });
  /* /BATCH1-MOTIF */
  /* BATCH2-MOTIF */
  MOTIF.slide='slide';MOTIF.maze='maze';MOTIF.hanoi='hanoi';MOTIF.codebreak='codebreak';
  MOTIF.darts='darts';MOTIF.bowling='bowling';MOTIF.bingo='bingo';MOTIF.sevenhalf='sevenhalf';
  Object.assign(M,{
    slide:p=>'<g>'+[0,1,2].map(function(r){return [0,1,2].map(function(c2){
        var i=r*3+c2;var empty=(i===8);
        return empty?'':'<rect x="'+(74+c2*58)+'" y="'+(30+r*42)+'" width="52" height="36" rx="8" fill="'+p.a+'" opacity="'+(0.35+0.2*((i+1)%3))+'"/>'+
          '<text x="'+(74+c2*58+26)+'" y="'+(30+r*42+25)+'" text-anchor="middle" font-size="17" font-weight="900" fill="#0b1220">'+(i+1)+'</text>'
      }).join('')}).join('')+'</g>',
    maze:p=>'<rect x="46" y="26" width="228" height="128" rx="10" fill="#0b1220" opacity=".55"/>'+
      '<g stroke="'+p.a+'" stroke-width="4" stroke-linecap="round" fill="none">'+
      '<path d="M60 44h60v26h44v-26h52v44h-40v30h44v24"/><path d="M60 96h26v32h50v-32h34"/>'+
      '</g><circle cx="66" cy="140" r="7" fill="#22d3a6"/><text x="250" y="140" font-size="16" text-anchor="middle">🚩</text>',
    hanoi:p=>'<rect x="46" y="26" width="228" height="128" rx="10" fill="#0b1220" opacity=".5"/>'+
      '<g>'+[[86,0],[156,1],[226,2]].map(function(t){
        var x=t[0];return '<rect x="'+(x-3)+'" y="40" width="6" height="92" rx="3" fill="'+p.ink+'" opacity=".35"/>'+
          (t[1]===0?[44,58,72].map(function(w,i){return '<rect x="'+(x-w/2)+'" y="'+(120-i*15)+'" width="'+w+'" height="12" rx="5" fill="'+p.a+'" opacity="'+(0.95-i*0.2)+'"/>'}).join(''):'')+
          (t[1]===2?'<rect x="'+(x-16)+'" y="108" width="32" height="12" rx="5" fill="'+p.a+'" opacity=".7"/>':'')
      }).join('')+'</g>',
    codebreak:p=>'<rect x="120" y="70" width="80" height="66" rx="12" fill="'+p.a+'" opacity=".9"/>'+
      '<path d="M134 70V56a26 26 0 0 1 52 0v14" stroke="'+p.ink+'" stroke-width="7" fill="none" opacity=".8"/>'+
      '<g>'+[0,1,2,3].map(function(i){return '<circle cx="'+(136+i*18)+'" cy="103" r="6" fill="#0b1220"/>'}).join('')+'</g>'+
      '<g opacity=".7">'+[0,1,2].map(function(i){return '<circle cx="'+(60+i*22)+'" cy="46" r="5" fill="'+p.ink+'"/>'}).join('')+'</g>',
    darts:p=>'<circle cx="160" cy="90" r="62" fill="#0b1220" stroke="'+p.a+'" stroke-width="2"/>'+
      '<circle cx="160" cy="90" r="44" fill="none" stroke="'+p.a+'" stroke-width="6" opacity=".55"/>'+
      '<circle cx="160" cy="90" r="24" fill="none" stroke="'+p.ink+'" stroke-width="5" opacity=".5"/>'+
      '<circle cx="160" cy="90" r="9" fill="#f43f5e"/><circle cx="160" cy="90" r="4" fill="#fff"/>'+
      '<g stroke="#e2e8f0" stroke-width="3" stroke-linecap="round" opacity=".8"><line x1="196" y1="54" x2="238" y2="26"/><line x1="196" y1="54" x2="214" y2="70"/><line x1="196" y1="54" x2="180" y2="36"/></g>',
    bowling:p=>'<g>'+[[120,40],[100,66],[140,66],[80,92],[120,92],[160,92]].map(function(t){
        return '<g transform="translate('+t[0]+','+t[1]+')"><circle cx="0" cy="0" r="9" fill="#f8fafc"/><circle cx="0" cy="-12" r="6" fill="#f8fafc"/><circle cx="-2" cy="-14" r="1.6" fill="#334155"/><circle cx="2" cy="-14" r="1.6" fill="#334155"/></g>'}).join('')+'</g>'+
      '<circle cx="226" cy="104" r="18" fill="'+p.a+'"/><circle cx="220" cy="98" r="2.4" fill="#0b1220"/><circle cx="232" cy="98" r="2.4" fill="#0b1220"/><circle cx="226" cy="108" r="2.4" fill="#0b1220"/>',
    bingo:p=>'<rect x="70" y="24" width="180" height="132" rx="12" fill="#0b1220" opacity=".55"/>'+
      '<g>'+[0,1,2,3,4].map(function(r){return [0,1,2,3,4].map(function(c2){
        var on=(r===2);
        return '<rect x="'+(80+c2*33)+'" y="'+(32+r*24)+'" width="29" height="20" rx="4" fill="'+(on?p.a:'#1e293b')+'" opacity="'+(on?0.95:0.7)+'"/>'}).join('')}).join('')+'</g>'+
      '<circle cx="262" cy="40" r="17" fill="'+p.a+'" opacity=".9"/><text x="262" y="46" text-anchor="middle" font-size="14" font-weight="900" fill="#0b1220">B</text>',
    sevenhalf:p=>'<rect x="86" y="36" width="70" height="98" rx="9" fill="#f8fafc" stroke="#cbd5e1" transform="rotate(-8 121 85)"/>'+
      '<rect x="160" y="36" width="70" height="98" rx="9" fill="#f8fafc" stroke="#cbd5e1" transform="rotate(7 195 85)"/>'+
      '<text x="121" y="82" text-anchor="middle" font-size="20" font-weight="900" fill="#be123c" transform="rotate(-8 121 85)">♠</text>'+
      '<text x="121" y="112" text-anchor="middle" font-size="14" font-weight="900" fill="#0f172a" transform="rotate(-8 121 85)">K</text>'+
      '<text x="195" y="86" text-anchor="middle" font-size="20" font-weight="900" fill="#0f172a" transform="rotate(7 195 85)">7</text>'+
      '<text x="160" y="164" text-anchor="middle" font-size="15" font-weight="900" fill="'+p.ink+'">٧.٥</text>'
  });
  /* /BATCH2-MOTIF */
  /* BATCH3-MOTIF */
  MOTIF.morris='gridxo';MOTIF.shutbox='tiles';MOTIF.farkle='domino';MOTIF.basra='cards';
  MOTIF.solitaire='cards2';MOTIF.go9='gomoku';MOTIF.snake='snake';MOTIF.uno='qcard';
  /* /BATCH3-MOTIF */
  /* BATCH4-MOTIF */
  MOTIF.hex='gridxo';MOTIF.twentyfour='quiz';MOTIF.magicsquare='tiles';MOTIF.concan='cards';
  MOTIF.wordsearch='keyboard';MOTIF.dicepoker='domino';
  /* /BATCH4-MOTIF */
  /* BATCH5-MOTIF: every new game gets its own scene, no borrowed art */
  const M5={
    morris5:p=>'<g fill="none" stroke="'+p.a+'" stroke-width="2.5" opacity=".9">'+
      '<rect x="94" y="18" width="132" height="132" rx="6"/><rect x="118" y="42" width="84" height="84" rx="5"/><rect x="142" y="66" width="36" height="36" rx="4"/></g>'+
      '<g stroke="'+p.a+'" stroke-width="2.5" opacity=".55"><path d="M160 18v24M160 126v24M94 84h24M202 84h24M118 42l24 24M178 42l24 24M118 126l24-24M178 126l24-24"/></g>'+
      '<g fill="'+p.ink+'"><circle cx="94" cy="18" r="7"/><circle cx="202" cy="18" r="7"/><circle cx="94" cy="126" r="7"/><circle cx="160" cy="84" r="7"/><circle cx="226" cy="84" r="7"/></g>'+
      '<g fill="'+p.a+'"><circle cx="202" cy="126" r="7"/><circle cx="118" cy="84" r="7"/></g>',
    shutbox5:p=>'<rect x="34" y="52" width="252" height="58" rx="10" fill="#0b1220" opacity=".5"/>'+
      [0,1,2,3,4,5,6,7,8].map(function(i){var down=(i===3||i===7);var x=42+i*27;
        return down
          ? '<rect x="'+x+'" y="96" width="22" height="7" rx="3" fill="#334155"/><rect x="'+x+'" y="92" width="22" height="5" rx="2" fill="'+p.a+'" opacity=".5"/>'
          : '<rect x="'+x+'" y="60" width="22" height="44" rx="5" fill="#f8fafc"/><text x="'+(x+11)+'" y="88" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">'+['١','٢','٣','٤','٥','٦','٧','٨','٩'][i]+'</text>'}).join('')+
      '<rect x="30" y="34" width="260" height="12" rx="6" fill="'+p.ink+'" opacity=".35"/>',
    farkle5:p=>[[52,52,-12],[104,44,7],[152,56,-5],[204,46,14],[246,64,-9]].map(function(d,i){
        var pips=[[-8,-8],[8,-8],[0,0],[-8,8],[8,8]];
        return '<g transform="translate('+d[0]+','+d[1]+') rotate('+d[2]+')"><rect width="42" height="42" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>'+
          pips.map(function(q,k){return k<=(i%5)?'<circle cx="'+(21+q[0])+'" cy="'+(21+q[1])+'" r="3.4" fill="'+(k===2?'#be123c':'#0f172a')+'"/>':''}).join('')+'</g>'}).join('')+
      '<rect x="40" y="118" width="120" height="9" rx="4" fill="'+p.a+'" opacity=".7"/><rect x="40" y="134" width="76" height="9" rx="4" fill="'+p.ink+'" opacity=".45"/>',
    basra5:p=>'<g transform="translate(44,34)"><rect width="66" height="94" rx="8" fill="#f8fafc" transform="rotate(-10 33 47)"/><text x="24" y="46" font-size="20" font-weight="900" fill="#be123c" transform="rotate(-10 33 47)">♥</text><text x="20" y="76" font-size="15" font-weight="900" fill="#0f172a" transform="rotate(-10 33 47)">10</text></g>'+
      '<g transform="translate(96,40)"><rect width="66" height="94" rx="8" fill="#f8fafc" transform="rotate(8 33 47)"/><text x="24" y="46" font-size="20" font-weight="900" fill="#0f172a" transform="rotate(8 33 47)">♠</text><text x="20" y="76" font-size="15" font-weight="900" fill="#0f172a" transform="rotate(8 33 47)">7</text></g>'+
      '<g transform="translate(196,86)"><path d="M0 22c22-26 60-26 78 0-18 26-56 26-78 0z" fill="'+p.a+'" opacity=".9"/><path d="M0 22l-20-14v28z" fill="'+p.a+'" opacity=".7"/><circle cx="16" cy="16" r="3" fill="#0b1220"/></g>'+
      '<g stroke="'+p.ink+'" stroke-width="1.6" opacity=".35" fill="none"><path d="M176 34q40 26 0 52M188 26q52 34 0 68M200 20q64 40 0 80"/></g>',
    solitaire5:p=>[0,1,2,3,4,5,6].map(function(c){var x=42+c*34;return [0,1,2].map(function(r){
        return '<rect x="'+x+'" y="'+(28+r*20)+'" width="30" height="44" rx="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>'}).join('')}).join('')+
      '<rect x="42" y="104" width="30" height="44" rx="5" fill="#0b1220" stroke="'+p.a+'" stroke-width="2" stroke-dasharray="4 3"/>'+
      '<rect x="76" y="104" width="30" height="44" rx="5" fill="#f8fafc"/><text x="91" y="132" text-anchor="middle" font-size="16" font-weight="900" fill="#be123c">A</text>'+
      '<rect x="110" y="104" width="30" height="44" rx="5" fill="#f8fafc"/><text x="125" y="132" text-anchor="middle" font-size="16" font-weight="900" fill="#0f172a">K</text>',
    go95:p=>'<rect x="46" y="18" width="228" height="144" rx="6" fill="#c89b5e" opacity=".22"/>'+
      [0,1,2,3,4,5,6,7,8].map(function(i){return '<path d="M'+(52+i*27)+' 24V156M52 '+(24+i*16.5)+'H268" stroke="'+p.ink+'" stroke-width="1" opacity=".35"/>'}).join('')+
      [[1,2,0],[3,3,1],[5,1,0],[2,6,1],[6,5,0],[4,4,1],[7,2,1],[0,7,0],[8,6,1],[3,7,0]].map(function(s){
        var cx=52+s[0]*27, cy=24+s[1]*16.5;
        return '<circle cx="'+cx+'" cy="'+cy+'" r="9" fill="'+(s[2]?'#f8fafc':'#111827')+'" stroke="#00000055"/>'}).join(''),
    snake5:p=>'<g fill="'+p.a+'">'+[[70,118],[88,118],[106,118],[124,118],[142,112],[158,102],[172,90],[182,74],[186,56]].map(function(c,i){
        return '<rect x="'+c[0]+'" y="'+c[1]+'" width="17" height="17" rx="4" opacity="'+(0.45+i*0.06)+'"/>'}).join('')+'</g>'+
      '<circle cx="196" cy="48" r="12" fill="'+p.ink+'"/><circle cx="200" cy="44" r="2.6" fill="#0b1220"/>'+
      '<circle cx="74" cy="60" r="10" fill="#ef4444"/><path d="M74 50c3-6 8-6 9-4-3 1-5 3-5 6z" fill="#22c55e"/>'+
      '<rect x="212" y="120" width="60" height="8" rx="4" fill="'+p.ink+'" opacity=".35"/>',
    uno5:p=>[[64,-12,'#ef4444','7'],[104,0,'#22c55e','3'],[144,10,'#38bdf8','1']].map(function(c){
        return '<g transform="translate('+c[0]+',52) rotate('+c[1]+' 30 44)"><rect width="60" height="88" rx="9" fill="'+c[2]+'"/>'+
          '<rect x="8" y="10" width="44" height="68" rx="6" fill="#f8fafc" opacity=".92"/><text x="30" y="60" text-anchor="middle" font-size="30" font-weight="900" fill="'+c[2]+'">'+c[3]+'</text></g>'}).join('')+
      '<g transform="translate(212,44) rotate(-8 30 44)"><rect width="60" height="88" rx="9" fill="#111827"/><path d="M30 14l26 34H4z" fill="#ef4444"/><path d="M30 74l-26-34h52z" fill="#22c55e" opacity=".85"/><path d="M30 14l26 34H30z" fill="#38bdf8" opacity=".85"/></g>',
    hex5:p=>[0,1,2,3].map(function(r){return [0,1,2,3].map(function(c){
        var cx=72+c*52+(r%2?26:0), cy=34+r*30;
        var pts=[[0,-16],[14,-8],[14,8],[0,16],[-14,8],[-14,-8]].map(function(q){return (cx+q[0])+','+(cy+q[1])}).join(' ');
        var on=(r===1&&c===2)||(r===2&&c===1);
        return '<polygon points="'+pts+'" fill="'+(on?p.a:'none')+'" stroke="'+p.a+'" stroke-width="2" opacity="'+(on?0.95:0.55)+'"/>'}).join('')}).join('')+
      '<polygon points="196,64 210,72 210,88 196,96 182,88 182,72" fill="'+p.ink+'" opacity=".9"/>',
    twentyfour5:p=>['٦','٤','٢','١'].map(function(n,i){
        return '<rect x="'+(56+i*46)+'" y="46" width="38" height="46" rx="7" fill="#f8fafc"/><text x="'+(75+i*46)+'" y="78" text-anchor="middle" font-size="22" font-weight="900" fill="#0f172a">'+n+'</text>'}).join('')+
      '<g fill="'+p.ink+'" font-size="20" font-weight="900" opacity=".8"><text x="196" y="60">+</text><text x="222" y="60">×</text><text x="248" y="60">−</text></g>'+
      '<text x="160" y="136" text-anchor="middle" font-size="34" font-weight="900" fill="'+p.a+'">= ٢٤</text>',
    magicsquare5:p=>'<rect x="96" y="20" width="128" height="128" rx="10" fill="#0b1220" opacity=".5"/>'+
      [[8,1,6],[3,5,7],[4,9,2]].map(function(row,r){return row.map(function(n,c){
        var hot=(n===5);
        return '<rect x="'+(102+c*40)+'" y="'+(26+r*40)+'" width="36" height="36" rx="6" fill="'+(hot?p.a:'#1e293b')+'" opacity="'+(hot?0.95:0.8)+'"/>'+
          '<text x="'+(120+c*40)+'" y="'+(52+r*40)+'" text-anchor="middle" font-size="17" font-weight="900" fill="'+(hot?'#0b1220':'#e8eef7')+'">'+n+'</text>'}).join('')}).join('')+
      '<text x="252" y="94" text-anchor="middle" font-size="15" font-weight="900" fill="'+p.ink+'" opacity=".8">١٥</text>',
    concan5:p=>'<g transform="translate(46,44)">'+[0,1,2].map(function(i){
        return '<g transform="translate('+(i*40)+',0) rotate('+((i-1)*4)+' 22 32)"><rect width="44" height="64" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>'+
          '<text x="10" y="26" font-size="15" font-weight="900" fill="#0f172a">'+['5','6','7'][i]+'</text><text x="10" y="48" font-size="15" font-weight="900" fill="#be123c">♦</text></g>'}).join('')+'</g>'+
      '<g transform="translate(196,58) rotate(6 30 40)"><rect width="60" height="80" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="12" y="30" font-size="17" font-weight="900" fill="#0f172a">9</text><text x="12" y="54" font-size="17" font-weight="900" fill="#0f172a">♠</text></g>'+
      '<g transform="translate(184,44) rotate(-14 30 40)"><rect width="60" height="80" rx="8" fill="'+p.a+'" opacity=".25"/></g>'+
      '<path d="M150 76q22-22 40 0" stroke="'+p.ink+'" stroke-width="2.5" fill="none" opacity=".6"/><path d="M186 68l6 10-12 2z" fill="'+p.ink+'" opacity=".7"/>',
    wordsearch5:p=>[0,1,2,3,4,5].map(function(r){return [0,1,2,3,4,5].map(function(c){
        var on=(r===c&&r>0&&r<5);
        return '<rect x="'+(60+c*34)+'" y="'+(24+r*22)+'" width="28" height="18" rx="4" fill="'+(on?p.a:'#1e293b')+'" opacity="'+(on?0.95:0.75)+'"/>'+
          '<circle cx="'+(74+c*34)+'" cy="'+(33+r*22)+'" r="2.4" fill="'+(on?'#0b1220':'#8fa3b8')+'"/>'}).join('')}).join('')+
      '<circle cx="272" cy="120" r="22" fill="none" stroke="'+p.ink+'" stroke-width="3" opacity=".55"/><path d="M286 136l16 14" stroke="'+p.ink+'" stroke-width="4" stroke-linecap="round" opacity=".55"/>',
    dicepoker5:p=>[[46,54,-10,'4'],[98,48,6,'4'],[150,56,-4,'4'],[202,50,10,'4'],[252,60,-12,'9']].map(function(d){
        var pips={'4':[[-8,-8],[8,-8],[-8,8],[8,8]],'9':[[-8,-8],[8,-8],[0,0],[-8,8],[8,8],[8,0],[-8,0],[0,-8],[0,8]]}[d[3]];
        return '<g transform="translate('+d[0]+','+d[1]+') rotate('+d[2]+')"><rect width="44" height="44" rx="8" fill="'+(d[3]==='9'?p.a:'#f8fafc')+'" stroke="'+(d[3]==='9'?'none':'#cbd5e1')+'"/>'+
          pips.map(function(q){return '<circle cx="'+(22+q[0])+'" cy="'+(22+q[1])+'" r="3.4" fill="'+(d[3]==='9'?'#0b1220':'#0f172a')+'"/>'}).join('')+'</g>'}).join('')+
      '<g transform="translate(140,120)"><ellipse cx="0" cy="0" rx="26" ry="12" fill="'+p.ink+'" opacity=".8"/><ellipse cx="0" cy="-9" rx="26" ry="12" fill="'+p.ink+'" opacity=".6"/></g>'
  };
  Object.assign(M,M5);
  MOTIF.morris='morris5';MOTIF.shutbox='shutbox5';MOTIF.farkle='farkle5';MOTIF.basra='basra5';
  MOTIF.solitaire='solitaire5';MOTIF.go9='go95';MOTIF.snake='snake5';MOTIF.uno='uno5';
  MOTIF.hex='hex5';MOTIF.twentyfour='twentyfour5';MOTIF.magicsquare='magicsquare5';MOTIF.concan='concan5';
  MOTIF.wordsearch='wordsearch5';MOTIF.dicepoker='dicepoker5';
  /* /BATCH5-MOTIF */
  Object.assign(M,M2);Object.assign(M,M3);Object.assign(M,M4);
  window.__coverFor=function(id,name){
    const motif=MOTIF[id]||'quiz';
    const p=pal(id||'x');
    const initials=(name||'?').trim().split(/\s+/).map(function(w){return w[0]}).slice(0,2).join('');
    let body=(M[motif]||M.quiz)(p);
    /* scenes read at card size (143x88) too: the new ones sit small in the frame, so scale them toward the centre */
    const ZOOM={morris5:1.12,shutbox5:1.16,farkle5:1.10,basra5:1.12,solitaire5:1.06,go95:1.06,snake5:1.10,uno5:1.08,
      hex5:1.14,twentyfour5:1.12,magicsquare5:1.10,concan5:1.20,wordsearch5:1.10,dicepoker5:1.10};
    const z=ZOOM[motif]||1;
    if(z!==1)body='<g transform="translate(160,90) scale('+z+') translate(-160,-90)">'+body+'</g>';
    return '<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+(name||id)+'">'+
      '<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">'+
      '<stop offset="0" stop-color="'+p.b+'"/><stop offset="1" stop-color="#0b1220"/></linearGradient></defs>'+
      '<rect width="320" height="180" fill="url(#bg)"/>'+body+
      '<text x="12" y="172" font-size="12" font-weight="700" fill="#e8eef7" opacity=".45" font-family="system-ui">'+initials+'</text>'+
      '</svg>';
  };
  window.__coverMotif=function(id){return MOTIF[id]||'quiz'};
})();
