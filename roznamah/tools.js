/* ============================================================
   روزنامة — قائمة الأدوات
   كل أداة = عنصر واحد في المصفوفة اللي تحت.
   الحقول:
     id     : معرّف ثابت بالإنجليزي (مستخدم في الحفظ)
     name   : الاسم اللي يظهر للمستخدم
     icon   : شكل الأيقونة (SVG paths بسيط) أو إيموجي في نص
     cat    : التصنيف: islamiyat | thaqafa | seha | tarfeh | taqwim | adawat
     soon   : true معناها «قريبًا» ومش هتفتح
     render : دالة بترجّع HTML لشاشة الأداة (لو مش soon)
     bind   : دالة بتتربط بعد الرسم (اختياري)
   لإضافة أداة جديدة: ضيف عنصر واحد هنا وخلاص.
   ============================================================ */
window.ROZ_TOOLS = [

  /* ---------- إسلاميات ---------- */
  { id:'prayer', name:'مواقيت الصلاة', cat:'islamiyat', builtin:true,
    icon:'<path d="M12 3v3M5 8h14M6 8v10h12V8M9 18v-4h6v4"/>' },

  { id:'adhkar', name:'الأذكار', cat:'islamiyat', soon:true,
    icon:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>' },

  { id:'quran', name:'القرآن الكريم', cat:'islamiyat', soon:true,
    icon:'<path d="M4 5h7v14H4zM13 5h7v14h-7z"/>' },

  /* ---------- ثقافة ---------- */
  { id:'fact', name:'معلومة اليوم', cat:'thaqafa', soon:true,
    icon:'<circle cx="12" cy="12" r="8"/><path d="M12 8v.01M11 12h1v4h1"/>' },

  { id:'quote', name:'حكمة اليوم', cat:'thaqafa', soon:true,
    icon:'<path d="M7 7h4v6H7zM13 7h4v6h-4zM9 13v3M15 13v3"/>' },

  /* ---------- صحة ---------- */
  { id:'bmi', name:'حاسبة كتلة الجسم', cat:'seha',
    icon:'<path d="M12 20s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.7-7 9-7 9z"/>',
    render:function(){
      return '<div class="card"><div class="ttl">حاسبة كتلة الجسم</div>'+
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

  { id:'water', name:'حاسبة الماء اليومي', cat:'seha', soon:true,
    icon:'<path d="M12 3s6 6.5 6 10a6 6 0 0 1-12 0c0-3.5 6-10 6-10z"/>' },

  /* ---------- ترفيه ---------- */
  { id:'games', name:'تطبيق الألعاب', cat:'tarfeh', href:'../games/',
    icon:'<circle cx="12" cy="12" r="8"/><path d="M9 10h.01M15 10h.01M9 15h6"/>' },

  { id:'wordgame', name:'كلمات متقاطعة', cat:'tarfeh', soon:true,
    icon:'<path d="M4 6h16M4 12h16M4 18h10"/>' },

  { id:'sudoku', name:'سودوكو', cat:'tarfeh', soon:true,
    icon:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9.3 4v16M14.7 4v16M4 9.3h16M4 14.7h16"/>' },

  /* ---------- تقويم ---------- */
  { id:'calendar', name:'التقويم الشهري', cat:'taqwim', builtin:true,
    icon:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/>' },

  { id:'occasions', name:'المناسبات', cat:'taqwim', soon:true,
    icon:'<path d="M12 4l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L4.8 9.3l5-.7z"/>' },

  /* ---------- أدوات ---------- */
  { id:'qibla', name:'اتجاه القبلة', cat:'adawat',
    icon:'<circle cx="12" cy="12" r="8"/><path d="M12 12l4-6"/>',
    render:function(){
      var q=window.ROZ.qiblaBearing(window.ROZ.CITY.lat,window.ROZ.CITY.lng);
      return '<div class="card"><div class="ttl">اتجاه القبلة</div>'+
        '<div class="qibla-dial"><div class="n">ش</div><div class="qibla-needle" style="transform:translate(-50%,-100%) rotate('+q.toFixed(1)+'deg)"></div><div class="deg">'+window.ROZ.ad(Math.round(q))+'° من الشمال</div></div>'+
        '<div class="muted" style="text-align:center">من '+window.ROZ.CITY.name+' ('+window.ROZ.ad(window.ROZ.CITY.lat.toFixed(2))+'، '+window.ROZ.ad(window.ROZ.CITY.lng.toFixed(2))+') ناحية الكعبة. خلي أعلى الشاشة ناحية الشمال.</div></div>';
    } },

  { id:'tasbih', name:'عدّاد التسبيح', cat:'adawat',
    icon:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    render:function(){
      return '<div class="card"><div class="ttl">عدّاد التسبيح</div>'+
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

  { id:'zakat', name:'حاسبة الزكاة', cat:'adawat',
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

  { id:'dateconv', name:'تحويل التاريخ', cat:'adawat', soon:true,
    icon:'<path d="M4 8h16M4 16h16M9 4v16M15 4v16"/>' }

];
