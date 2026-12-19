/* ============================================================
   روزنامة — قائمة الأدوات (بنفس ترتيب وأسماء تطبيق روزنامة الأصلي)
   كل أداة = عنصر واحد في المصفوفة اللي تحت.
   الحقول: id / name / icon / cat / soon / render / bind
   cat: islamiyat | thaqafa | seha | tarfeh | taqwim | adawat
   ============================================================ */
window.ROZ_TOOLS=[

  /* ---------- إسلاميات (فيديوهات إسلامية مستبعدة) ---------- */
  { id:'quransrch', name:'البحث في القرآن الكريم', cat:'islamiyat', soon:true,
    icon:'<circle cx="11" cy="11" r="6"/><path d="M15.5 15.5L21 21"/>' },
  { id:'tilawa', name:'تلاوة القرآن الكريم', cat:'islamiyat', soon:true,
    icon:'<path d="M4 14a8 8 0 0 1 16 0"/><rect x="9" y="14" width="4" height="7" rx="2"/>' },
  { id:'quran', name:'القرآن الكريم', cat:'islamiyat', soon:true,
    icon:'<path d="M4 5h7v14H4zM13 5h7v14h-7z"/>' },
  { id:'qurantr', name:'ترجمة القرآن الكريم', cat:'islamiyat', soon:true,
    icon:'<path d="M4 6h10M9 6v12M6 18h6"/><path d="M15 11h5M17.5 11v7M15.5 18h4"/>' },
  { id:'tafsir', name:'تفسير القرآن', cat:'islamiyat', soon:true,
    icon:'<path d="M5 4h9l3 3v13H5z"/><path d="M9 10h6M9 14h6M9 18h3"/>' },
  { id:'irab', name:'إعراب القرآن الكريم', cat:'islamiyat', soon:true,
    icon:'<path d="M4 7h16M4 12h10M4 17h13"/>' },
  { id:'adhkar', name:'أدعية وأذكار', cat:'islamiyat', soon:true,
    icon:'<path d="M12 4v3M7 8h10a3 3 0 0 1 0 6H7a3 3 0 0 1 0-6z"/><path d="M8 14v3a4 4 0 0 0 8 0v-3"/>' },
  { id:'hadith', name:'الأحاديث النبوية', cat:'islamiyat', soon:true,
    icon:'<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M9 9h6M9 13h6M9 17h4"/>' },
  { id:'names99', name:'أسماء الله الحسنى', cat:'islamiyat', soon:true,
    icon:'<circle cx="12" cy="12" r="8"/><path d="M9 15V9l6 6V9"/>' },
  { id:'tasbih', name:'المسبحة', cat:'islamiyat',
    icon:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    render:function(){
      return '<div class="card"><div class="ttl">المسبحة</div>'+
        '<div class="cnt"><div class="num" id="tasbihNum">٠</div>'+
        '<button class="cntbtn" id="tasbihBtn">سبّح</button>'+
        '<div class="row" style="width:100%;justify-content:center;gap:10px"><button class="btn ghost" id="tasbihReset">تصفير</button><span class="muted" id="tasbihCycle">الدورة ١ من ٣</span></div></div></div>';
    },
    bind:function(){
      var n=document.getElementById('tasbihNum'),btn=document.getElementById('tasbihBtn'),
          rst=document.getElementById('tasbihReset'),cy=document.getElementById('tasbihCycle');
      if(!btn)return;
      var c=+(localStorage.getItem('roznamah.tasbih')||0);
      function paint(){n.textContent=window.ROZ.ad(c);cy.textContent='الدورة '+window.ROZ.ad(Math.min(Math.floor(c/33)+1,3))+' من ٣'}
      paint();
      btn.onclick=function(){c++;try{localStorage.setItem('roznamah.tasbih',c)}catch(e){};if(navigator.vibrate)try{navigator.vibrate(12)}catch(e){};paint()};
      rst.onclick=function(){c=0;try{localStorage.setItem('roznamah.tasbih',0)}catch(e){};paint()};
    } },
  { id:'zakat', name:'حاسبة الزكاة', cat:'islamiyat',
    icon:'<path d="M12 3v18M7 7h7a3 3 0 0 1 0 6H7h8a3 3 0 0 1 0 6H6"/>',
    render:function(){
      return '<div class="card"><div class="ttl">حاسبة الزكاة</div>'+
        '<div class="row"><label>النقد والمدخرات (جنيه)</label><input id="zCash" inputmode="numeric" value="0"></div>'+
        '<div class="row"><label>الذهب (جرام)</label><input id="zGold" inputmode="numeric" value="0"></div>'+
        '<div class="row"><label>الفضة (جرام)</label><input id="zSilver" inputmode="numeric" value="0"></div>'+
        '<div class="row"><label>سعر جرام الذهب (جنيه)</label><input id="zPrice" inputmode="numeric" value="4500"></div>'+
        '<div class="row"><label>سعر جرام الفضة (جنيه)</label><input id="zSPrice" inputmode="numeric" value="50"></div>'+
        '<div class="row"><label>ديون عليك (جنيه)</label><input id="zDebt" inputmode="numeric" value="0"></div>'+
        '<button class="btn" id="zCalc" style="width:100%;margin-top:6px">احسب</button>'+
        '<div id="zOut" class="muted" style="margin-top:10px"></div></div>';
    },
    bind:function(){
      var b=document.getElementById('zCalc');if(!b)return;
      b.onclick=function(){
        var cash=+(document.getElementById('zCash').value||0),gold=+(document.getElementById('zGold').value||0),
            sil=+(document.getElementById('zSilver').value||0),price=+(document.getElementById('zPrice').value||0),
            sprice=+(document.getElementById('zSPrice').value||0),debt=+(document.getElementById('zDebt').value||0);
        var assets=cash+gold*price+sil*sprice, net=assets-debt, nisab=85*price, o=document.getElementById('zOut');
        if(net<=0){o.innerHTML='مفيش مال خاضع للزكاة.';return}
        o.innerHTML='قيمة المال: '+window.ROZ.ad(Math.round(net))+' جنيه<br>النصاب (٨٥ جرام ذهب): '+window.ROZ.ad(Math.round(nisab))+' جنيه<br>'+
          (net>=nisab?'<b style="color:var(--gold2)">الزكاة المستحقة: '+window.ROZ.ad(Math.round(net*0.025))+' جنيه</b>':'المال أقل من النصاب، فمفيش زكاة.');
      };
    } },
  { id:'qibla', name:'اتجاه القبلة', cat:'islamiyat',
    icon:'<circle cx="12" cy="12" r="8"/><path d="M12 12l4-6"/>',
    render:function(){
      var q=window.ROZ.qiblaBearing(window.ROZ.CITY.lat,window.ROZ.CITY.lng);
      return '<div class="card"><div class="ttl">اتجاه القبلة</div>'+
        '<div class="qibla-dial"><div class="n">ش</div><div class="qibla-needle" style="transform:translate(-50%,-100%) rotate('+q.toFixed(1)+'deg)"></div><div class="deg">'+window.ROZ.ad(Math.round(q))+'° من الشمال</div></div>'+
        '<div class="muted" style="text-align:center">من '+window.ROZ.CITY.name+' ('+window.ROZ.ad(window.ROZ.CITY.lat.toFixed(2))+'، '+window.ROZ.ad(window.ROZ.CITY.lng.toFixed(2))+') ناحية الكعبة. خلي أعلى الشاشة ناحية الشمال.</div></div>';
    } },
  { id:'prayer', name:'أوقات الصلاة', cat:'islamiyat', builtin:true,
    icon:'<path d="M12 3v3M5 8h14M6 8v10h12V8M9 18v-4h6v4"/>' },
  { id:'qasas', name:'قصص الأنبياء', cat:'islamiyat', soon:true,
    icon:'<path d="M4 6h16v12H4z"/><path d="M8 10h8M8 14h5"/>' },
  { id:'adhan', name:'الأذان', cat:'islamiyat', soon:true,
    icon:'<path d="M6 18V9l6-4 6 4v9M10 18v-4h4v4"/>' },
  { id:'sadaqa', name:'صدقة جارية', cat:'islamiyat', soon:true,
    icon:'<path d="M12 20s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.7-7 9-7 9z"/>' },

  /* ---------- ثقافة (فيديوهات طبيب مستبعدة) ---------- */
  { id:'onthisday', name:'حدث في مثل هذا اليوم', cat:'thaqafa', soon:true,
    icon:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16M9 14h6"/>' },
  { id:'poetry', name:'الموسوعة الشعرية', cat:'thaqafa', soon:true,
    icon:'<path d="M6 4h9l3 3v13H6z"/><path d="M9 9h6M9 13h6M9 17h4"/>' },
  { id:'cards', name:'صور وبطاقات', cat:'thaqafa',
    icon:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 16l4-4 4 4 3-3 7 7"/><circle cx="8" cy="9" r="1.3"/>',
    render:function(){return window.ROZ_cardsHTML()},
    bind:function(){window.ROZ_bindCards(document.getElementById('view'))} },
  { id:'dreams', name:'تفسير الأحلام', cat:'thaqafa', soon:true,
    icon:'<path d="M20 14a8 8 0 1 1-9-9 6 6 0 0 0 9 9z"/>' },
  { id:'names', name:'معاني الأسماء', cat:'thaqafa', soon:true,
    icon:'<circle cx="12" cy="8" r="3.4"/><path d="M5 20a7 7 0 0 1 14 0"/>' },
  { id:'dict', name:'القاموس', cat:'thaqafa', soon:true,
    icon:'<path d="M5 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H5z"/><path d="M19 5h-4a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h4z"/>' },
  { id:'mobiles', name:'موسوعة الموبايلات', cat:'thaqafa', soon:true,
    icon:'<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M10.5 18h3"/>' },
  { id:'stamps', name:'موسوعة الطوابع', cat:'thaqafa', soon:true,
    icon:'<rect x="4" y="6" width="16" height="12" rx="1"/><path d="M8 6v12M16 6v12"/>' },
  { id:'coins', name:'موسوعة العملات', cat:'thaqafa', soon:true,
    icon:'<circle cx="12" cy="12" r="8"/><path d="M12 8v8M9.5 10h5"/>' },
  { id:'recipes', name:'وصفات أكلات', cat:'thaqafa', soon:true,
    icon:'<path d="M6 3v7a3 3 0 0 0 6 0V3M9 10v11"/><path d="M17 3c-1.6 1.5-2 3-2 5s.8 3 2 3v10"/>' },
  { id:'atlas', name:'أطلس العالم', cat:'thaqafa', soon:true,
    icon:'<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4a14 14 0 0 1 0 16 14 14 0 0 1 0-16z"/>' },
  { id:'didyouknow', name:'هل تعلم؟', cat:'thaqafa', soon:true,
    icon:'<circle cx="12" cy="12" r="8"/><path d="M9.5 9a2.6 2.6 0 1 1 3.2 2.5c-.5.2-.7.6-.7 1.1v.4"/><path d="M12 16.5h.01"/>' },
  { id:'quotes', name:'حكم وأقوال', cat:'thaqafa', soon:true,
    icon:'<path d="M8 6c-2 1-3 3-3 5v5h5v-5H6c0-2 .8-3 2-3z"/><path d="M18 6c-2 1-3 3-3 5v5h5v-5h-4c0-2 .8-3 2-3z"/>' },
  { id:'proverbs', name:'أمثال شعبية', cat:'thaqafa', soon:true,
    icon:'<path d="M4 5h16v10H9l-5 4z"/><path d="M8 9h8M8 12h5"/>' },
  { id:'messages', name:'مسجات ورسائل', cat:'thaqafa', soon:true,
    icon:'<path d="M4 6h13v9H8l-4 3z"/><path d="M17 9h3v8l-3-2"/>' },
  { id:'status', name:'حالات واتس اب', cat:'thaqafa', soon:true,
    icon:'<rect x="6" y="3" width="12" height="18" rx="3"/><path d="M9.5 8h5M9.5 11.5h5M9.5 15h3"/>' },
  { id:'papers', name:'صحف ومجلات', cat:'thaqafa', soon:true,
    icon:'<path d="M4 5h12v14H4z"/><path d="M16 9h4v8a2 2 0 0 1-4 0z"/><path d="M7 8h6M7 11h6M7 14h4"/>' },

  /* ---------- صحة (فيديوهات طبية مستبعدة) ---------- */
  { id:'medinfo', name:'معلومات طبية', cat:'seha', soon:true,
    icon:'<path d="M12 4v16M4 12h16"/>' },
  { id:'firstaid', name:'الإسعافات الأولية', cat:'seha', soon:true,
    icon:'<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M9 7V5h6v2M12 11v4M10 13h4"/>' },
  { id:'fitness', name:'اللياقة البدنية', cat:'seha', soon:true,
    icon:'<path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"/>' },
  { id:'period', name:'حاسبة الدورة الشهرية', cat:'seha', soon:true,
    icon:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>' },
  { id:'pregnancy', name:'حاسبة الحمل', cat:'seha', soon:true,
    icon:'<circle cx="12" cy="7" r="3"/><path d="M9 20a4 4 0 0 1 0-8h3a4 4 0 0 1 4 4v4"/>' },
  { id:'bmi', name:'حساب كتلة الجسم', cat:'seha',
    icon:'<path d="M12 20s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.7-7 9-7 9z"/>',
    render:function(){
      return '<div class="card"><div class="ttl">حساب كتلة الجسم</div>'+
        '<div class="row"><label>الوزن (كجم)</label><input id="bmiW" inputmode="decimal" value="70"></div>'+
        '<div class="row"><label>الطول (سم)</label><input id="bmiH" inputmode="decimal" value="170"></div>'+
        '<button class="btn" id="bmiGo" style="width:100%;margin-top:6px">احسب</button>'+
        '<div id="bmiOut" class="muted" style="margin-top:10px"></div></div>';
    },
    bind:function(){
      var b=document.getElementById('bmiGo');if(!b)return;
      b.onclick=function(){
        var w=+(document.getElementById('bmiW').value||0),h=+(document.getElementById('bmiH').value||0)/100;
        var o=document.getElementById('bmiOut');
        if(!w||!h){o.textContent='اكتب الوزن والطول.';return}
        var v=w/(h*h),t=v<18.5?'نقص في الوزن':v<25?'وزن طبيعي':v<30?'زيادة في الوزن':'سمنة';
        o.innerHTML='مؤشر كتلة الجسم: <b style="color:var(--gold2)">'+window.ROZ.ad(v.toFixed(1))+'</b><br>التقييم: <b style="color:var(--gold2)">'+t+'</b>';
      };
    } },
  { id:'calories', name:'السعرات الحرارية', cat:'seha', soon:true,
    icon:'<path d="M12 3c3 4 5 6 5 9a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3 1-5 1-8z"/>' },
  { id:'herbs', name:'موسوعة الأعشاب', cat:'seha', soon:true,
    icon:'<path d="M12 20V9M12 9c0-3 2-5 5-5 0 3-2 5-5 5zM12 12c0-3-2-5-5-5 0 3 2 5 5 5z"/>' },
  { id:'body', name:'جسم الإنسان', cat:'seha', soon:true,
    icon:'<circle cx="12" cy="5" r="2.2"/><path d="M12 8v7M8 11h8M9 21l3-6 3 6"/>' },
  { id:'meds', name:'موسوعة الدواء', cat:'seha', soon:true,
    icon:'<rect x="3" y="9" width="18" height="6" rx="3" transform="rotate(-45 12 12)"/><path d="M12 12l4-4"/>' },

  /* ---------- تقويم ---------- */
  { id:'calendar', name:'التقويم الشهري', cat:'taqwim', builtin:true,
    icon:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/>' },

  /* ---------- أدوات ---------- */
  { id:'agecalc', name:'أحسب عمرك', cat:'adawat', soon:true,
    icon:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5M9 3h6"/>' },
  { id:'occasions', name:'المناسبات والأعياد', cat:'adawat', soon:true,
    icon:'<path d="M12 4l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L4.8 9.3l5-.7z"/>' },
  { id:'weather', name:'حالة الطقس', cat:'adawat', soon:true,
    icon:'<circle cx="8" cy="9" r="3"/><path d="M4 16h11a3 3 0 0 0 0-6 5 5 0 0 0-9.6 1.5A2.8 2.8 0 0 0 4 16z"/>' },
  { id:'moon', name:'أطوار القمر', cat:'adawat', soon:true,
    icon:'<path d="M15 4a8 8 0 1 0 5 12 7 7 0 0 1-5-12z"/>' },
  { id:'worldclock', name:'التوقيت حول العالم', cat:'adawat', soon:true,
    icon:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2M3.5 12h17"/>' },
  { id:'dateconv', name:'تحويل التاريخ', cat:'adawat', soon:true,
    icon:'<path d="M4 8h16M4 16h16M9 4v16M15 4v16"/>' }
];
