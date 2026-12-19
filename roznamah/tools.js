/* ============================================================
   روزنامة — قائمة الأدوات (بنفس ترتيب وأسماء تطبيق روزنامة الأصلي)
   كل أداة = عنصر واحد في المصفوفة اللي تحت.
   الحقول: id / name / icon / cat / soon / render / bind
   cat: islamiyat | thaqafa | seha | tarfeh | taqwim | adawat
   ============================================================ */
var PV=[
 ['القرد في عين أمه غزال','كل واحد شايف اللي بتاعه أحلى من أي حاجة في الدنيا.'],
 ['اللي على راسه بطحة بيحسس عليها','اللي عنده غلطة بيتضايق أول ما حد يقرب من الموضوع.'],
 ['عصفور في اليد خير من عشرة على الشجرة','اللي في إيدك أضمن من اللي بتتمناه.'],
 ['اللي فات مات','متقعدش تندم على حاجة خلصت، شوف اللي جاي.'],
 ['الصبر مفتاح الفرج','الاستنى والصبر بيحلوا حاجات مفيش حل تاني بيحلها.'],
 ['يد واحدة ماتسقفش','الشغل الكبير محتاج تعاون، مش واحد لوحده.'],
 ['الطيور على أشكالها تقع','كل واحد بيلاقي اللي شبهه ويرتاح له.'],
 ['الجار قبل الدار','الجار الطيب أهم من البيت نفسه.'],
 ['الجمل ما بيشوفش حدبته','الواحد بيشوف عيوب الناس ومش شايف عيوبه.'],
 ['اللي بيته من إزاز مايرميش الناس بالحجارة','اللي عنده عيب مايعيبش على غيره.'],
 ['على قد لحافك مد رجليك','متصرفش أكتر من اللي تقدر عليه.'],
 ['باب النجار مخلع','اللي شغال في حرفة بيقصّر في بيته.'],
 ['القرش الأبيض للنهار الأسود','اللي بتوفره النهاردة بيفيدك وقت الشدة.'],
 ['كل تأخيرة وفيها خيرة','أحيانًا التأخير بيجيب حاجة أحسن من اللي كنت مستنيها.'],
 ['الغريق بيتعلق بقشة','اللي في ضيقة بيتمسك بأي أمل، حتى لو صغير.'],
 ['ابن الوز عوام','الولد بيطلع على أصله.'],
 ['اللي يعيش ياما يشوف','الدنيا فيها حاجات مش متوقعة.'],
 ['مكتوب على الجبين هتشوفه العين','النصيب بيوصل في وقته.'],
 ['اللي يتكسف من بنت عمه مايجيبش منها ولد',"اللي بيخاف ومبيتكلمش بيخسر حاجته."],
 ['الحيط اللي مايل مايتعدلش','الحاجة اللي فاسدة من الأصل صعب تتصلح.'],
 ['الفاضي يعمل قاضي','اللي مالوش شغل بيقعد يحكم على الناس.'],
 ['اللي بيته في الهوا مايباتش','اللي مفيش عنده أساس ثابت مايرتاحش.']
];

function pvBind(){
  var T=document.getElementById('pvT'),M=document.getElementById('pvM'),
      C=document.getElementById('pvC'),i=0,shown=false;
  if(!T)return;
  function paint(){
    var e=PV[i];
    T.textContent=e[0];
    M.textContent=shown?e[1]:'';
    M.style.display=shown?'block':'none';
    C.textContent=ad2(i+1)+' من '+ad2(PV.length);
  }
  function next(){i=(i+1)%PV.length;shown=false;paint()}
  document.getElementById('pvShow').onclick=function(){
    if(shown)return;shown=true;M.textContent=PV[i][1];M.style.display='block';
  };
  document.getElementById('pvNext').onclick=next;
  i=Math.floor(Math.random()*PV.length);
  paint();
}
function ad2(n){var A='٠١٢٣٤٥٦٧٨٩';return String(n).replace(/[0-9]/g,function(d){return A[+d]})}

var MSGS=[
 ['صباح الخير','صباح الفل والياسمين ☀️ يومك سعيد إن شاء الله.'],
 ['صباح الخير','كل صباح وأنت بخير، وربنا يفتحها في وشك النهاردة.'],
 ['مساء الخير','مساء الورد 🌙 ارتاح شوية، اليوم خلص خلاص.'],
 ['شكر','شكرًا من قلبي، مش عارف أرد الجميل ده إزاي.'],
 ['شكر','تسلم إيدك، الفرحة فرحتي والله.'],
 ['اعتذار','معلش، أنا غلطت في حقك وأنا آسف بجد. هصلحها.'],
 ['اعتذار','آسف على التأخير في الرد، مكنتش قادر أرد قبل كده.'],
 ['تهنئة','ألف مبروك 🎉 تستاهل كل خير، وعقبال اللي أحسن منه.'],
 ['تهنئة','مبروك النجاح، تعبك جاب نتيجة والحمد لله.'],
 ['تهنئة','مبروك البيت الجديد، ربنا يباركلك فيه ويجعله عامر.'],
 ['رمضان','رمضان كريم 🌙 كل سنة وأنت طيب وبخير.'],
 ['عيد','كل سنة وأنت طيب، وعيد سعيد عليك وعلى اللي بتحبهم.'],
 ['عيد','عيد أضحى مبارك، ربنا يتقبل منا ومنكم.'],
 ['دعوة','تشرفنا على الغدا الجمعة، البيت بيتك.'],
 ['دعوة','عازمك على قعدة صغيرة الأسبوع الجاي، لازم تيجي.'],
 ['مواساة','البقاء لله، ربنا يرحمه ويصبركم على فراقه.'],
 ['مواساة','أنا معاك في اللي إنت فيه، لو محتاج أي حاجة كلمني في أي وقت.'],
 ['مرض','سلامتك ألف سلامة، ربنا يشفيك وتقوم بالسلامة.'],
 ['سؤال','إنت عامل إيه؟ وحشتني والله، أخبارك إيه.'],
 ['مباركة سفر','رحلة سعيدة، ربنا يرجّعك بالسلامة.'],
 ['تذكير','فاكر ميعادنا بكرة الساعة كام؟ متتأخرش عليّا.'],
 ['شكر للعمل','شكرًا على شغلك النهاردة، تعبك باين ومحسوس.'],
 ['مباركة مولود','ألف مبروك المولود، ربنا يجعله من الصالحين.'],
 ['خير','ربنا يوفقك في اللي جاي، وأنا واثق إنك هتعملها.']
];
function msgCopy(txt){
  try{
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt);if(window.toast)window.toast('اتنسخت');return}
  }catch(e){}
  if(window.toast)window.toast('مش عارف أنسخ، اختار النص بإيدك');
}
function msgBind(){
  var T=document.getElementById('msT'),C=document.getElementById('msC');
  if(!T)return;
  var i=Math.floor(Math.random()*MSGS.length);
  function paint(){
    T.textContent=MSGS[i][1];
    document.getElementById('msK').textContent=MSGS[i][0];
    C.textContent=ad2(i+1)+' من '+ad2(MSGS.length);
  }
  document.getElementById('msNext').onclick=function(){i=(i+1)%MSGS.length;paint()};
  document.getElementById('msCopy').onclick=function(){msgCopy(MSGS[i][1])};
  paint();
}

var STATS=[
 'اللي بيجري ورا حاجة مش بتاعته، بيتعب مرتين.',
 'مفيش حاجة تستاهل تزعل عليها أكتر من يومها.',
 'اللي إيده في الماية مش زي اللي إيده في النار.',
 'الصبر مفتاح الفرج، والفرج بييجي في وقت مش متوقع.',
 'خد الأمور ببساطة، الدنيا مش محتاجة كل ده.',
 'اللي بيتعلم من غلطه، مبيغلطش نفس الغلطة مرتين.',
 'الرزق مش بالسرعة، الرزق بالتوفيق.',
 'سيبها على الله، وسيب همّك وراك.',
 'الكلام الطيب بيفتح أبواب مقفولة.',
 'اللي بيزرع خير بيحصد حب.',
 'مش كل يوم شمس، بس كل يوم فيه سبب تشكر عليه.',
 'قيمتك مش في اللي بتاخده، قيمتك في اللي بتديه.',
 'اللي بيرضى بالقليل، بيعيش مرتاح.',
 'متقارنش نفسك بحد، كل واحد ليه طريقه.',
 'الصحة تاج على رأس الأصحاء، محدش شايفه غير المريض.',
 'لو الدنيا ضاقت، فكّر في اللي عدّى منها قبلك.',
 'الأصل في الناس الخير، لحد ما يثبت العكس.',
 'اطلب العلم من المهد إلى اللحد.',
 'اللي بيصون العشرة، بيفضل عنده ناس في الضيق.',
 'متأجلش شغلك لبكرة، بكرة ليه شغل كتير.',
 'السمعة بتتبني في سنين، وبتتهد في دقيقة.',
 'خليك زي الشجرة: الناس بتاخد منها وهي واقفة.',
 'الأهل هما اللي بيفضلوا، مهما حصل.',
 'ادعي ربنا بيقين، واعمل اللي عليك.'
];
function stCopy(txt){
  try{
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt);if(window.toast)window.toast('اتنسخت');return}
  }catch(e){}
  if(window.toast)window.toast('مش عارف أنسخ، اختار النص بإيدك');
}
function stBind(){
  var T=document.getElementById('stT'),C=document.getElementById('stC');
  if(!T)return;
  var i=Math.floor(Math.random()*STATS.length);
  function paint(){
    T.textContent=STATS[i];
    C.textContent=ad2(i+1)+' من '+ad2(STATS.length);
  }
  document.getElementById('stNext').onclick=function(){i=(i+1)%STATS.length;paint()};
  document.getElementById('stCopy').onclick=function(){stCopy(STATS[i])};
  paint();
}

var SRC={
 'المتنبي':'ديوان المتنبي',
 'الإمام الشافعي':'ديوان الإمام الشافعي',
 'أحمد شوقي':'ديوان الشوقيات',
 'حافظ إبراهيم':'ديوان حافظ إبراهيم',
 'عنترة بن شداد':'معلقة عنترة',
 'أبو القاسم الشابي':'ديوان أغاني الحياة',
 'ابن خلدون':'المقدمة، الفصل ٤٣'
};
var POEMS=[
 {p:'المتنبي',b:'على قدرِ أهلِ العزمِ تأتي العزائمُ\nوتأتي على قدرِ الكرامِ المكارمُ'},
 {p:'المتنبي',b:'الخيلُ والليلُ والبيداءُ تعرفُني\nوالسيفُ والرمحُ والقرطاسُ والقلمُ'},
 {p:'المتنبي',b:'إذا أنتَ أكرمتَ الكريمَ ملكتَه\nوإن أنتَ أكرمتَ اللئيمَ تمرّدا'},
 {p:'المتنبي',b:'ومن يكُ ذا فمٍ مُرٍّ مريضٍ\nيجد مُرًّا به الماءَ الزلالا'},
 {p:'الإمام الشافعي',b:'دعِ الأيامَ تفعلْ ما تشاءُ\nوطِبْ نفسًا إذا حكمَ القضاءُ'},
 {p:'الإمام الشافعي',b:'بقدرِ الكدِّ تُكتسبُ المعالي\nومن طلبَ العلا سهِرَ الليالي'},
 {p:'الإمام الشافعي',b:'ما حكَّ جلدَك مثلَ ظفرِك\nفتولَّ أنتَ جميعَ أمرِك'},
 {p:'أحمد شوقي',b:'قُمْ للمعلمِ وفِّهِ التبجيلا\nكادَ المعلمُ أن يكونَ رسولا'},
 {p:'حافظ إبراهيم',b:'أنا البحرُ في أحشائهِ الدرُّ كامنٌ\nفهل سألوا الغوّاصَ عن صدفاتي'},
 {p:'عنترة بن شداد',b:'هل غادرَ الشعراءُ من مُتردَّمِ\nأم هل عرفتَ الدارَ بعدَ توهُّمِ'},
 {p:'أبو القاسم الشابي',b:'إذا الشعبُ يومًا أرادَ الحياةَ\nفلا بُدَّ أن يستجيبَ القدرْ'}
];
function poCopy(t){
  try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t);if(window.toast)window.toast('اتنسخ');return}}catch(e){}
  if(window.toast)window.toast('مش عارف أنسخ، اختار النص بإيدك');
}
function poBind(){
  var B=document.getElementById('poB'),P=document.getElementById('poP'),C=document.getElementById('poC');
  if(!B)return;
  var i=Math.floor(Math.random()*POEMS.length);
  function paint(){
    B.innerHTML=POEMS[i].b.split('\n').map(function(l){return '<div>'+l+'</div>'}).join('');
    P.textContent=POEMS[i].p;
    var ps=document.getElementById('poS'); if(ps)ps.textContent=SRC[POEMS[i].p]?('المصدر: '+SRC[POEMS[i].p]):'';
    C.textContent=ad2(i+1)+' من '+ad2(POEMS.length);
  }
  document.getElementById('poNext').onclick=function(){i=(i+1)%POEMS.length;paint()};
  document.getElementById('poCopy').onclick=function(){poCopy(POEMS[i].b+'\n'+POEMS[i].p)};
  paint();
}

var NAMES=[
 ['محمد','ولد','الذي كثرت فيه الخصال الحميدة، ويُحمد على أفعاله.'],
 ['أحمد','ولد','الأكثر حمدًا وشكرًا لله على نِعَمه.'],
 ['محمود','ولد','المحمود على ما فيه من خير وصفات.'],
 ['مصطفى','ولد','المُختار المُصطفى من بين غيره.'],
 ['يوسف','ولد','اسم نبي الله يوسف، ومعناه الجميل الحسن.'],
 ['عمر','ولد','من العُمر، أي الحياة والبقاء.'],
 ['علي','ولد','العالي المرتفع الشأن والقدر.'],
 ['حسن','ولد','الجميل الحسن الخِلقة والخُلق.'],
 ['حسين','ولد','تصغير الحسن، أي الحسن الصغير.'],
 ['إبراهيم','ولد','اسم نبي الله إبراهيم، ومعناه أبو الأمم.'],
 ['خالد','ولد','الباقي الدائم الذي لا يزول.'],
 ['كريم','ولد','الجواد السخي كثير العطاء.'],
 ['زياد','ولد','الزيادة والنماء والكثرة.'],
 ['أنس','ولد','الأُنس والطمأنينة ورفقة الناس.'],
 ['طارق','ولد','النجم المضيء في الليل، ومنه سورة الطارق.'],
 ['سيف','ولد','السيف المعروف، ويُقصد به القوة والقطع.'],
 ['فاطمة','بنت','التي فُطم صغيرها عن الرضاع، ويُقصد بها العفة.'],
 ['مريم','بنت','اسم السيدة مريم، ومعناه العابدة الخادمة لله.'],
 ['سارة','بنت','الفرح والسرور، ويُقال الأميرة.'],
 ['نور','بنت','الضياء والنور الذي يُهتدى به.'],
 ['هدى','بنت','الدلالة والرشاد والطريق المستقيم.'],
 ['سلمى','بنت','السليمة من كل عيب، والمسالمة.'],
 ['ياسمين','بنت','اسم زهرة عطرية جميلة الرائحة.'],
 ['ليلى','بنت','الليلة المظلمة، ويُقصد بها شدة السواد.'],
 ['رنا','بنت','إطالة النظر إلى الشيء لجماله.'],
 ['دعاء','بنت','الرجاء والطلب من الله.'],
 ['آية','بنت','العلامة والدليل، ومنها آيات القرآن.'],
 ['سندس','بنت','الحرير الرقيق الراقي.'],
 ['ملك','بنت','السُلطة والحُكم، ويُقصد به الجمال أيضًا.'],
 ['رقية','بنت','الرُّقية والعلو، ومنها رُقية القرآن.'],
 ['جميلة','بنت','الجميلة الحسنة الصورة والخُلق.'],
 ['شيماء','بنت','التي في وجهها شامة أو علامة جمال.'],
 ['أمل','بنت','الرجاء والانتظار لما فيه خير.'],
 ['سماح','بنت','الكرم والتسامح والعفو.'],
 ['نهى','بنت','العقل والرأي، ويُقصد به النهي عن السوء.'],
 ['ندى','بنت','الجود والعطاء، ويُقال بمعنى الندى والمطر.']
];
function nmBind(){
  var N=document.getElementById('nmN'),M=document.getElementById('nmM'),G=document.getElementById('nmG'),C=document.getElementById('nmC'),Q=document.getElementById('nmQ');
  if(!N)return;
  var i=Math.floor(Math.random()*NAMES.length);
  function paint(){
    N.textContent=NAMES[i][0];
    G.textContent=NAMES[i][1];
    M.textContent=NAMES[i][2];
    C.textContent=ad2(i+1)+' من '+ad2(NAMES.length);
    if(Q)Q.value='';
  }
  document.getElementById('nmNext').onclick=function(){i=(i+1)%NAMES.length;paint()};
  if(Q){Q.oninput=function(){
    var v=Q.value.trim();
    if(!v)return;
    for(var k=0;k<NAMES.length;k++){
      if(NAMES[k][0].indexOf(v)===0||NAMES[k][0].indexOf(v)>-1){i=k;paint();return}
    }
  }}
  paint();
}

var RECS=[
 {t:'كشري مصري',m:'٣٥ دقيقة',i:['رز مسلوق','مكرونة','عدس','حمص','بصل مقلي','صلصة طماطم','كمون وشطة'],s:['اسلق العدس والحمص والمكرونة كل واحد لوحده.','اعمل الصلصة: طماطم وثوم وخل وكمون على النار.','اقلي البصل لحد ما يبقى ذهبي ومقرمش.','رتّبي الطبق: رز ثم مكرونة ثم عدس وحمص، وغطّيه بالصلصة والبصل.']},
 {t:'ملوخية بالدجاج',m:'٤٠ دقيقة',i:['ملوخية','دجاجة','ثوم','كزبرة جافة','سمن أو زيت','ملح وفلفل'],s:['اسلق الدجاجة مع ورق لاورا وحبهان.','ضيف الملوخية على الشوربة واتركها تغلي بهدوء.','اعمل الطشة: ثوم مفروم مع كزبرة في السمن.','ضيف الطشة للملوخية وقلّب، وقدّمها مع الرز.']},
 {t:'فتة باللحمة',m:'٥٠ دقيقة',i:['لحمة مسلوقة','رز','خبز محمص','ثوم وخل','مرقة','زبادي'],s:['اسلق اللحمة واحتفظ بالمرقة.','حمّص الخبز وافركه بالثوم.','رتّبي الخبز في الصينية ورشّيه بالمرقة.','ضيف الرز واللحمة والزبادي، وقدّمها سخنة.']},
 {t:'مسقعة بالباذنجان',m:'٣٠ دقيقة',i:['باذنجان','طماطم','فلفل أخضر','بصل','ثوم','صلصة'],s:['قطّع الباذنجان شرائح واقليه أو اشويه.','شوّح البصل والفلفل والثوم.','ضيف الطماطم والصلصة واتركها تتسبك.','رتّبي الطبقات في صينية وادخلها الفرن ١٥ دقيقة.']},
 {t:'طعمية',m:'٢٥ دقيقة',i:['فول مدشوش منقوع','بصل','ثوم','كزبرة خضراء','شبت','سمسم'],s:['انقع الفول ليلة كاملة وصفّيه كويس.','افرم الفول مع البصل والثوم والخضرة.','ضيف الملح والكمون واعجن الخليط.','اقلي أقراص في زيت سخن لحد ما تبقى ذهبية.']},
 {t:'بامية بالطماطم',m:'٣٥ دقيقة',i:['بامية','طماطم','بصل','ثوم','صلصة','سمنة'],s:['شوّح البصل والثوم في السمنة.','ضيف الطماطم والصلصة واتركها تغلي.','ضيف البامية وقلّب وغطّي الحلة.','اتركها على نار هادية لحد ما تستوي، وقدّمها مع الرز.']},
 {t:'كبدة إسكندراني',m:'٢٠ دقيقة',i:['كبدة','فلفل أخضر حار','ثوم','كمون','ليمون','زيت'],s:['قطّع الكبدة شرائح رقيقة.','شوّح الثوم والفلفل في الزيت.','ضيف الكبدة على نار عالية وقلّب بسرعة.','ضيف الكمون والليمون والملح، وقدّمها فورًا.']},
 {t:'شكشوكة',m:'١٥ دقيقة',i:['بيض','طماطم','بصل','فلفل','ثوم','كمون'],s:['شوّح البصل والفلفل والثوم.','ضيف الطماطم واتركها تتسبك ٥ دقايق.','اعمل حفر صغيرة واكسر فيها البيض.','غطّي الحلة لحد ما البيض يستوي، ورشّ الكمون.']},
 {t:'رز باللبن',m:'٣٠ دقيقة',i:['رز','لبن','سكر','فانيليا','قرفة أو مكسرات'],s:['اسلق الرز في ماء لحد ما ينضج.','ضيف اللبن والسكر وقلّب على نار هادية.','ضيف الفانيليا واتركه يغلي ٥ دقايق.','اسكبه في أطباق ورشّ عليه القرفة والمكسرات.']},
 {t:'أم علي',m:'٤٠ دقيقة',i:['رقاق أو عجين مورق','لبن','سكر','مكسرات','زبيب','قشطة'],s:['حمّص الرقاق وافرمه في صينية.','ضيف المكسرات والزبيب.','اغلي اللبن بالسكر واسكبه فوق الخليط.','ضيف القشطة وادخل الصينية الفرن لحد ما الوش يحمّر.']},
 {t:'حمام محشي',m:'٩٠ دقيقة',i:['حمام','رز','لحمة مفرومة','بصل','بهارات','سمنة'],s:['حضّر الحشوة: رز ولحمة وبصل وتوابل.','احشي الحمام واقفله كويس.','اسلقه في شوربة مع بهارات لحد ما ينضج.','ادهنه بالسمنة وحمّره في الفرن.']},
 {t:'سلطة بلدي',m:'١٠ دقايق',i:['طماطم','خيار','بصل','فلفل','بقدونس','ليمون وزيت'],s:['قطّع كل الخضار مكعبات صغيرة.','ضيف البقدونس المفروم.','تبّل بالليمون والزيت والملح.','قلّب وقدّمها مع أي أكلة.']}
];
function rcBind(){
  var T=document.getElementById('rcT'),M=document.getElementById('rcM'),I=document.getElementById('rcI'),S=document.getElementById('rcS'),C=document.getElementById('rcC');
  if(!T)return;
  var i=Math.floor(Math.random()*RECS.length);
  function paint(){
    var r=RECS[i];
    T.textContent=r.t; M.textContent=r.m;
    I.innerHTML=r.i.map(function(x){return '<li>'+x+'</li>'}).join('');
    S.innerHTML=r.s.map(function(x){return '<li>'+x+'</li>'}).join('');
    C.textContent=ad2(i+1)+' من '+ad2(RECS.length);
  }
  document.getElementById('rcNext').onclick=function(){i=(i+1)%RECS.length;paint()};
  paint();
}

var QUOTES=[
 ['الإمام الشافعي','ما حكَّ جلدَك مثلَ ظفرِك، فتولَّ أنت جميعَ أمرِك.'],
 ['الإمام الشافعي','بقدرِ الكدِّ تُكتسبُ المعالي، ومن طلبَ العلا سهِرَ الليالي.'],
 ['المتنبي','على قدرِ أهلِ العزمِ تأتي العزائمُ، وتأتي على قدرِ الكرامِ المكارمُ.'],
 ['المتنبي','إذا أنتَ أكرمتَ الكريمَ ملكتَه، وإن أنتَ أكرمتَ اللئيمَ تمرّدا.'],
 ['أحمد شوقي','قُمْ للمعلمِ وفِّهِ التبجيلا، كادَ المعلمُ أن يكونَ رسولا.'],
 ['ابن خلدون','الظلم مؤذنٌ بخراب العُمران.'],
 ['من كلام الناس','اللي يشتري رخيص، بيدفع غالي مرتين.'],
 ['من كلام الناس','الوقت من ذهب، واللي بيضيّعه بيصرف أغلى حاجة عنده.'],
 ['من كلام الناس','مفيش نجاح من غير تعب، ومفيش تعب بيضيع.'],
 ['من كلام الناس','اللي بيتعلم من غيره، بيوفّر على نفسه سنين.'],
 ['من كلام الناس','خير الكلام ما قلّ ودلّ.'],
 ['من كلام الناس','الصبر مفتاح الفرج، بس المفتاح محتاج إيد تلفّه.'],
 ['من كلام الناس','اللي عنده مبدأ، بيبقى عنده طريق.'],
 ['من كلام الناس','اللي بيخاف من التجربة، بيفضل مكانه.'],
 ['من كلام الناس','القراءة بتفتح عقول مقفولة.'],
 ['من كلام الناس','اللي بيحترم وقته، الناس بتحترم وقته.'],
 ['من كلام الناس','الشغل الصح في الوقت الصح، نص النجاح.'],
 ['من كلام الناس','العلم بيزيد صاحبه تواضعًا، مش غرورًا.'],
 ['من كلام الناس','اللي بيساعد الناس، بيلاقي ناس لما يحتاج.'],
 ['من كلام الناس','السمعة الطيبة أصعب حاجة تتبني وأسهل حاجة تتهد.'],
 ['من كلام الناس','مفيش حد بيعرف كل حاجة، واسأل اللي يعرف.'],
 ['من كلام الناس','الإتقان في الشغل الصغير، بيخليك تتاخد بجد في الشغل الكبير.'],
 ['من كلام الناس','اللي بيوعد لازم ينفّذ، واللي مش قادر ميُوعدش.']
];
function qoCopy(t){
  try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t);if(window.toast)window.toast('اتنسخ');return}}catch(e){}
  if(window.toast)window.toast('مش عارف أنسخ، اختار النص بإيدك');
}
function qoBind(){
  var T=document.getElementById('qoT'),A=document.getElementById('qoA'),C=document.getElementById('qoC');
  if(!T)return;
  var i=Math.floor(Math.random()*QUOTES.length);
  function paint(){T.textContent=QUOTES[i][1];A.textContent=QUOTES[i][0];C.textContent=ad2(i+1)+' من '+ad2(QUOTES.length);
    var qs=document.getElementById('qoS'); if(qs)qs.textContent=SRC[QUOTES[i][0]]?('المصدر: '+SRC[QUOTES[i][0]]):''}
  document.getElementById('qoNext').onclick=function(){i=(i+1)%QUOTES.length;paint()};
  document.getElementById('qoCopy').onclick=function(){qoCopy(QUOTES[i][1])};
  paint();
}

var DYK=[
 ['هل تعلم؟','عظام الإنسان البالغ عددها ٢٠٦ عظمة، والطفل بيبدأ بحوالي ٣٠٠ عظمة بتلتحم مع النمو.'],
 ['هل تعلم؟','الضوء بياخد حوالي ٨ دقايق و٢٠ ثانية عشان يوصل من الشمس للأرض.'],
 ['هل تعلم؟','الماء بيغلي عند ١٠٠ درجة مئوية على سطح البحر، وعند قمم الجبال أقل من كده.'],
 ['هل تعلم؟','القلب بينبض حوالي ١٠٠ ألف نبضة في اليوم.'],
 ['هل تعلم؟','العسل بيقدر يفضل سليم لفترات طويلة جدًا لو اتحفظ صح في مكان جاف.'],
 ['هل تعلم؟','النملة بتشيل أوزان أكتر من وزن جسمها بأضعاف.'],
 ['هل تعلم؟','الأخطبوط عنده ٣ قلوب ودمه أزرق.'],
 ['هل تعلم؟','الصحراء الكبرى أكبر صحراء حارة في العالم.'],
 ['هل تعلم؟','النيل أطول أنهار العالم بطول حوالي ٦٦٥٠ كيلومتر.'],
 ['هل تعلم؟','الجمل بيقدر يعيش أسبوعين بدون ماء في الظروف الصحراوية.'],
 ['هل تعلم؟','سرعة الصوت في الهوا حوالي ٣٤٣ متر في الثانية.'],
 ['هل تعلم؟','المخ البشري بيستهلك حوالي ٢٠٪ من طاقة الجسم وهو مرتاح.'],
 ['هل تعلم؟','الفيل هو الحيوان الوحيد اللي مبيعرفش يقفز.'],
 ['هل تعلم؟','الشمس أكبر من الأرض بحوالي ١.٣ مليون مرة في الحجم.'],
 ['هل تعلم؟','الفراولة مش فاكهة بالمعنى النباتي، هي امتداد لزهرة النبات.'],
 ['هل تعلم؟','القمر بيبعد عن الأرض حوالي ٣.٨ سنتيمتر كل سنة.'],
 ['هل تعلم؟','الليمون فيه فيتامين C بكمية عالية، وكان بيُستخدم في الرحلات الطويلة ضد الإسقربوط.'],
 ['هل تعلم؟','الجاذبية على القمر حوالي سُدس جاذبية الأرض.'],
 ['هل تعلم؟','النوم المنتظم بيحسّن الذاكرة والتركيز.'],
 ['هل تعلم؟','المشي ٣٠ دقيقة يوميًا بيساعد على صحة القلب والمفاصل.'],
 ['هل تعلم؟','البرتقال والليمون من عيلة واحدة، واسمها الحمضيات.'],
 ['هل تعلم؟','الدماغ البشري فيه حوالي ٨٦ مليار خلية عصبية.']
];
function dkBind(){
  var T=document.getElementById('dkT'),C=document.getElementById('dkC');
  if(!T)return;
  var i=Math.floor(Math.random()*DYK.length);
  function paint(){T.textContent=DYK[i][1];C.textContent=ad2(i+1)+' من '+ad2(DYK.length)}
  document.getElementById('dkNext').onclick=function(){i=(i+1)%DYK.length;paint()};
  document.getElementById('dkCopy').onclick=function(){
    try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(DYK[i][1]);if(window.toast)window.toast('اتنسخ');return}}catch(e){}
    if(window.toast)window.toast('مش عارف أنسخ، اختار النص بإيدك');
  };
  paint();
}

var DREAMS=[
 ['الحية','في التراث الشعبي بتُفسّر على إن في حد حاسد أو كلام وحش حواليك، وبتُقال كمان على العدو القريب.'],
 ['المية','المية الصافية بتُفسّر على الرزق والسعة، والمية العكرة على همّ أو حاجة مش واضحة.'],
 ['الطيران','الطيران في الحلم بيرتبط بالطموح والحرية، ولو الطيران عالي أوي ممكن يعكس خوف من فقدان السيطرة.'],
 ['السقوط','السقوط من مكان عالي بيتفسّر على إحساس بعدم الأمان أو خوف من الفشل.'],
 ['الموت','في التراث، موت حد في الحلم بيتفسّر على طول عمر أو تغيير كبير في حياة صاحب الحلم، مش على موت حقيقي.'],
 ['العرس','العرس في الحلم بيرتبط بفرحة جاية أو التزام جديد، وممكن يكون تعب لو الحلم كان مزدحم.'],
 ['السنّ بيقع','سقوط الأسنان بيتفسّر على القلق على الأهل أو على فلوس، وبعض التفاسير بتربطه بالكلام اللي بتقوله.'],
 ['الذهب','الذهب في الحلم بيتفسّر على الفرح والرزق، ولو ضاع ممكن يعكس خوف من ضياع حاجة غالية.'],
 ['العيون','العين في الحلم بترتبط بالحسد والنظر، والحلم بيهدي إنك تحصن نفسك وتستعيذ.'],
 ['البحر','البحر الهادي بيتفسّر على راحة وسعة رزق، والبحر الهائج على فترة صعبة بتعدّي.'],
 ['القصر أو البيت الجديد','بيتفسّر على تغيير في الحال أو مكان جديد، وبيت الجديد بيُقال عليه سعة في الرزق.'],
 ['الكلب','الكلب في التراث بيتفسّر على صاحب أو حد بيحميك، ولو الكلب عقور ممكن يعكس خصومة.'],
 ['القطة','القطة بتُفسّر على حد قريب من البيت أو خدم، ولونها بيفرق في التفسير الشعبي.'],
 ['الضرس','وجع الضرس في الحلم بيتفسّر على قلق على حد من الأهل أو مشكلة في البيت.'],
 ['الحمل','الحمل في الحلم بيتفسّر على همّ أو مسؤولية جاية، أو خير في الطريق.'],
 ['الشمس','الشمس الساطعة بتُفسّر على الخير والسُلطة، والشمس اللي تغيب على نهاية مرحلة.'],
 ['المطر','المطر بيتفسّر على رحمة وخير ورزق، والمطر الغزير أوي ممكن يعكس إحساس إن الأمور زيادة عن طاقتك.'],
 ['الشعر بيقع','سقوط الشعر بيتفسّر على قلق أو إحساس بفقدان هيبة أو مكانة.'],
 ['الضياع','الضياع في مكان مجهول بيتفسّر على حاجة مش واضحة في حياتك أو قرار محتاج تفكير.'],
 ['الطيور','الطيور بتُفسّر على أخبار وأرزاق، والطيور البيضا على خير، والسودا على كلام مش مريح.']
];
function drBind(){
  var W=document.getElementById('drW'),M=document.getElementById('drM'),C=document.getElementById('drC');
  if(!W)return;
  var i=Math.floor(Math.random()*DREAMS.length);
  function paint(){W.textContent=DREAMS[i][0];M.textContent=DREAMS[i][1];C.textContent=ad2(i+1)+' من '+ad2(DREAMS.length)}
  document.getElementById('drNext').onclick=function(){i=(i+1)%DREAMS.length;paint()};
  paint();
}

window.ROZ_TOOLS=[

  /* ---------- إسلاميات (فيديوهات إسلامية مستبعدة) ---------- */
  { id:'quransrch', name:'البحث في القرآن الكريم', cat:'islamiyat',
    icon:'<circle cx="11" cy="11" r="6"/><path d="M15.5 15.5L21 21"/>',
    render:function(){
      var chips=['الصبر','الرزق','الدعاء','التوبة','الوالدين','الشفاء','الذكر','الجنة'];
      var ch='';
      chips.forEach(function(c){ch+='<button data-q="'+c+'">'+c+'</button>'});
      return '<div class="card"><div class="ttl">البحث في القرآن الكريم</div>'+
        '<div class="muted">اكتب كلمة أو جملة، وبيجيبلك الآيات اللي فيها. البحث بيتجاهل التشكيل وهمزات الألف.</div>'+
        '<div class="qbar"><input id="qsIn" placeholder="مثال: الصبر" style="flex:1;background:var(--field);border:1px solid var(--line);border-radius:10px;color:var(--text);font-family:inherit;font-size:14px;padding:9px 10px"><button class="btn" id="qsGo" style="width:auto">ابحث</button></div>'+
        '<div class="occrow" id="qsChips" style="margin-top:9px">'+ch+'</div></div>'+
        '<div class="card" id="qsOutCard" hidden><div class="muted" id="qsCount" style="margin-bottom:8px"></div><div id="qsOut"></div></div>';
    },
    bind:function(){ qSearchBind(); } },
  { id:'tilawa', name:'تلاوة القرآن الكريم', cat:'islamiyat', soon:true,
    icon:'<path d="M4 14a8 8 0 0 1 16 0"/><rect x="9" y="14" width="4" height="7" rx="2"/>' },
  { id:'quran', name:'القرآن الكريم', cat:'islamiyat',
    icon:'<path d="M4 5h7v14H4zM13 5h7v14h-7z"/>',
    render:function(){
      return '<div class="card">'+
        '<div class="ttl">القرآن الكريم</div>'+
        '<div class="muted">المصحف كامل، ١١٤ سورة بالرسم العثماني. بيتحفظ مكان وقوفك لوحده.</div>'+
        '<div class="qbar"><button class="btn" id="qContinue" style="flex:1" hidden></button>'+
          '<button class="btn ghost" id="qFsm" style="width:46px" aria-label="تصغير الخط">أ−</button>'+
          '<button class="btn ghost" id="qFsp" style="width:46px" aria-label="تكبير الخط">أ+</button></div></div>'+
        '<div class="card" id="qListCard"><div id="qList"><div class="muted">بنجهّز النص…</div></div></div>'+
        '<div id="qReadWrap" hidden><div class="card">'+
          '<div class="qhead"><button class="back2" id="qToList">‹ السور</button>'+
            '<div class="qtitle" id="qSuraName"></div>'+
            '<button class="back2" id="qPrevS">السابقة</button>'+
            '<button class="back2" id="qNextS">التالية</button></div>'+
          '<div id="qAyahs" class="ayahs"></div>'+
          '<div class="qfoot">نص القرآن من <a href="https://tanzil.net" target="_blank" rel="noopener">مشروع تنزيل</a> — الرسم العثماني، رواية حفص.</div>'+
        '</div></div>';
    },
    bind:function(){ quranBind(); } },
  { id:'qurantr', name:'ترجمة القرآن الكريم', cat:'islamiyat', soon:true,
    icon:'<path d="M4 6h10M9 6v12M6 18h6"/><path d="M15 11h5M17.5 11v7M15.5 18h4"/>' },
  { id:'tafsir', name:'تفسير القرآن', cat:'islamiyat', soon:true,
    icon:'<path d="M5 4h9l3 3v13H5z"/><path d="M9 10h6M9 14h6M9 18h3"/>' },
  { id:'irab', name:'إعراب القرآن الكريم', cat:'islamiyat', soon:true,
    icon:'<path d="M4 7h16M4 12h10M4 17h13"/>' },
  { id:'adhkar', name:'أدعية وأذكار', cat:'islamiyat',
    icon:'<path d="M12 4v3M7 8h10a3 3 0 0 1 0 6H7a3 3 0 0 1 0-6z"/><path d="M8 14v3a4 4 0 0 0 8 0v-3"/>',
    render:function(){
      return '<div class="card"><div class="ttl">أدعية وأذكار</div>'+
        '<div class="muted">أدعية من القرآن الكريم، كل دعاء مكتوب تحت آيته. الأذكار من السنة هتتضاف بعد ما أتأكد من مراجعها.</div>'+
        '<div class="occrow" id="dwTags" style="margin-top:9px"></div></div>'+
        '<div class="card"><div id="dwOut"><div class="muted">بنجهّز النص…</div></div>'+
        '<div class="qfoot">نصوص الأدعية من <a href="https://tanzil.net" target="_blank" rel="noopener">مشروع تنزيل</a> — الرسم العثماني، رواية حفص.</div></div>';
    },
    bind:function(){ duasBind(); } },
  { id:'hadith', name:'الأحاديث النبوية', cat:'islamiyat', soon:true,
    icon:'<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M9 9h6M9 13h6M9 17h4"/>' },
  { id:'names99', name:'أسماء الله الحسنى', cat:'islamiyat',
    icon:'<circle cx="12" cy="12" r="8"/><path d="M9 15V9l6 6V9"/>',
    render:function(){
      var l=window.ROZ_NAMES99||[],h='';
      l.forEach(function(n,i){h+='<div class="ncell"><span class="nn">'+quranAd(i+1)+'</span><span class="nt">'+n+'</span></div>'});
      return '<div class="card"><div class="ttl">أسماء الله الحسنى</div>'+
        '<div class="muted">القائمة دي هي سرد الأسماء في حديث الترمذي (جامع الترمذي ٣٥٠٧). العدد المشهور ٩٩، والنص المنشور فيه ٩٨ اسم، والحديث نفسه ضعّفه الترمذي وابن حجر وابن تيمية. وأهل العلم على أن أسماء الله مش محصورة في عدد.</div>'+
        '<div class="ngrid" style="margin-top:10px">'+h+'</div>'+
        '<div class="qfoot">المصدر: <a href="https://sunnah.com/tirmidhi:3507" target="_blank" rel="noopener">جامع الترمذي ٣٥٠٧</a> · وفتوى <a href="https://islamqa.info/ar/answers/72318" target="_blank" rel="noopener">الإسلام سؤال وجواب ٧٢٣١٨</a> في أن الأسماء غير محصورة في تسعة وتسعين.</div></div>';
    } },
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
  { id:'poetry', name:'الموسوعة الشعرية', cat:'thaqafa',
    icon:'<path d="M6 4h9l3 3v13H6z"/><path d="M9 9h6M9 13h6M9 17h4"/>',
    render:function(){
      return '<div class="card"><div class="ttl">الموسوعة الشعرية</div>'+
        '<div class="muted">أبيات من عيون الشعر العربي، واسم صاحبها تحت كل بيت.</div>'+
        '<div style="background:var(--field);border:1px solid var(--line);border-radius:12px;padding:18px 12px;margin-top:10px;text-align:center">'+
          '<div id="poB" style="font-size:16px;font-weight:800;line-height:2.2"></div>'+
          '<div id="poP" style="font-size:12.5px;font-weight:900;color:var(--gold2);margin-top:10px"></div>'+
          '<div id="poS" style="font-size:11px;font-weight:700;color:var(--muted);margin-top:4px"></div>'+
        '</div>'+
        '<div style="display:flex;gap:8px;margin-top:10px">'+
          '<button class="btn" id="poCopy" style="flex:1">انسخ</button>'+
          '<button class="btn" id="poNext" style="flex:1">بيت تاني</button></div>'+
        '<div class="muted" id="poC" style="text-align:center;margin-top:8px;font-size:12px"></div></div>';
    },
    bind:function(){ poBind(); } },
  { id:'cards', name:'صور وبطاقات', cat:'thaqafa',
    icon:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 16l4-4 4 4 3-3 7 7"/><circle cx="8" cy="9" r="1.3"/>',
    render:function(){return window.ROZ_cardsHTML()},
    bind:function(){window.ROZ_bindCards(document.getElementById('view'))} },
  { id:'dreams', name:'تفسير الأحلام', cat:'thaqafa',
    icon:'<path d="M20 14a8 8 0 1 1-9-9 6 6 0 0 0 9 9z"/>',
    render:function(){
      return '<div class="card"><div class="ttl">تفسير الأحلام</div>'+
        '<div class="muted">ده تراث شعبي مصري في تفسير الرموز، مش علم ومش فتوى، والحلم مبيغيّرش حاجة في الواقع.</div>'+
        '<div style="background:var(--field);border:1px solid var(--line);border-radius:12px;padding:16px 14px;margin-top:10px">'+
          '<div id="drW" style="font-size:19px;font-weight:900;text-align:center"></div>'+
          '<div id="drM" style="font-size:14px;font-weight:700;line-height:2;text-align:center;margin-top:10px"></div>'+
        '</div>'+
        '<button class="btn" id="drNext" style="width:100%;margin-top:10px">رمز تاني</button>'+
        '<div class="muted" id="drC" style="text-align:center;margin-top:8px;font-size:12px"></div></div>';
    },
    bind:function(){ drBind(); } },
  { id:'names', name:'معاني الأسماء', cat:'thaqafa',
    icon:'<circle cx="12" cy="8" r="3.4"/><path d="M5 20a7 7 0 0 1 14 0"/>',
    render:function(){
      return '<div class="card"><div class="ttl">معاني الأسماء</div>'+
        '<div class="muted">اكتب اسم أو اختار من القائمة وشوف معناه.</div>'+
        '<input id="nmQ" placeholder="اكتب اسم…" style="margin-top:10px;width:100%;box-sizing:border-box;padding:11px 12px;border:1px solid var(--line);border-radius:10px;background:var(--field);font-family:inherit;font-size:14px;font-weight:700;text-align:right;color:inherit">'+
        '<div style="background:var(--field);border:1px solid var(--line);border-radius:12px;padding:16px 12px;margin-top:10px;text-align:center">'+
          '<div style="font-size:11px;font-weight:900;color:var(--gold2)" id="nmG"></div>'+
          '<div id="nmN" style="font-size:24px;font-weight:900;margin-top:4px"></div>'+
          '<div id="nmM" style="font-size:14px;font-weight:700;line-height:1.95;margin-top:8px"></div>'+
        '</div>'+
        '<button class="btn" id="nmNext" style="width:100%;margin-top:10px">اسم تاني</button>'+
        '<div class="muted" id="nmC" style="text-align:center;margin-top:8px;font-size:12px"></div></div>';
    },
    bind:function(){ nmBind(); } },
  { id:'dict', name:'القاموس', cat:'thaqafa', soon:true,
    icon:'<path d="M5 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H5z"/><path d="M19 5h-4a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h4z"/>' },
  { id:'mobiles', name:'موسوعة الموبايلات', cat:'thaqafa', soon:true,
    icon:'<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M10.5 18h3"/>' },
  { id:'stamps', name:'موسوعة الطوابع', cat:'thaqafa', soon:true,
    icon:'<rect x="4" y="6" width="16" height="12" rx="1"/><path d="M8 6v12M16 6v12"/>' },
  { id:'coins', name:'موسوعة العملات', cat:'thaqafa', soon:true,
    icon:'<circle cx="12" cy="12" r="8"/><path d="M12 8v8M9.5 10h5"/>' },
  { id:'recipes', name:'وصفات أكلات', cat:'thaqafa',
    icon:'<path d="M6 3v7a3 3 0 0 0 6 0V3M9 10v11"/><path d="M17 3c-1.6 1.5-2 3-2 5s.8 3 2 3v10"/>',
    render:function(){
      return '<div class="card"><div class="ttl">وصفات أكلات</div>'+
        '<div class="muted">أكلات بيتي مصري، المقادير والخطوات بالترتيب.</div>'+
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px">'+
          '<div id="rcT" style="font-size:17px;font-weight:900"></div>'+
          '<div id="rcM" style="font-size:11.5px;font-weight:900;color:var(--gold2)"></div></div>'+
        '<div style="font-size:12.5px;font-weight:900;margin-top:12px;color:var(--muted)">المقادير</div>'+
        '<ul id="rcI" style="margin:6px 0 0;padding-inline-start:18px;font-size:13.5px;font-weight:700;line-height:2"></ul>'+
        '<div style="font-size:12.5px;font-weight:900;margin-top:12px;color:var(--muted)">الخطوات</div>'+
        '<ol id="rcS" style="margin:6px 0 0;padding-inline-start:18px;font-size:13.5px;font-weight:700;line-height:2"></ol>'+
        '<button class="btn" id="rcNext" style="width:100%;margin-top:14px">وصفة تانية</button>'+
        '<div class="muted" id="rcC" style="text-align:center;margin-top:8px;font-size:12px"></div></div>';
    },
    bind:function(){ rcBind(); } },
  { id:'atlas', name:'أطلس العالم', cat:'thaqafa', soon:true,
    icon:'<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4a14 14 0 0 1 0 16 14 14 0 0 1 0-16z"/>' },
  { id:'didyouknow', name:'هل تعلم؟', cat:'thaqafa',
    icon:'<circle cx="12" cy="12" r="9"/><path d="M12 8v.01M11 12h1v4h1"/>',
    render:function(){
      return '<div class="card"><div class="ttl">هل تعلم؟</div>'+
        '<div class="muted">معلومة كل مرة، بسيطة ومظبوطة.</div>'+
        '<div style="background:var(--field);border:1px solid var(--line);border-radius:12px;padding:18px 14px;margin-top:10px;min-height:110px;display:flex;align-items:center">'+
          '<div id="dkT" style="font-size:15px;font-weight:800;line-height:2.05;text-align:center;width:100%"></div>'+
        '</div>'+
        '<div style="display:flex;gap:8px;margin-top:10px">'+
          '<button class="btn" id="dkCopy" style="flex:1">انسخ</button>'+
          '<button class="btn" id="dkNext" style="flex:1">معلومة تانية</button></div>'+
        '<div class="muted" id="dkC" style="text-align:center;margin-top:8px;font-size:12px"></div></div>';
    },
    bind:function(){ dkBind(); } },
  { id:'quotes', name:'حكم وأقوال', cat:'thaqafa',
    icon:'<path d="M4 5h7v7H6v6H4z"/><path d="M14 5h7v7h-5v6h-2z"/>',
    render:function(){
      return '<div class="card"><div class="ttl">حكم وأقوال</div>'+
        '<div class="muted">قول قصير كل مرة، ومكتوب تحت القول صاحبه.</div>'+
        '<div style="background:var(--field);border:1px solid var(--line);border-radius:12px;padding:18px 12px;margin-top:10px;text-align:center">'+
          '<div id="qoT" style="font-size:16px;font-weight:800;line-height:2.1"></div>'+
          '<div id="qoA" style="font-size:12.5px;font-weight:900;color:var(--gold2);margin-top:10px"></div>'+
          '<div id="qoS" style="font-size:11px;font-weight:700;color:var(--muted);margin-top:4px"></div>'+
        '</div>'+
        '<div style="display:flex;gap:8px;margin-top:10px">'+
          '<button class="btn" id="qoCopy" style="flex:1">انسخ</button>'+
          '<button class="btn" id="qoNext" style="flex:1">قول تاني</button></div>'+
        '<div class="muted" id="qoC" style="text-align:center;margin-top:8px;font-size:12px"></div></div>';
    },
    bind:function(){ qoBind(); } },
  { id:'proverbs', name:'أمثال شعبية', cat:'thaqafa',
    icon:'<path d="M4 5h16v10H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
    render:function(){
      return '<div class="card"><div class="ttl">أمثال شعبية</div>'+
        '<div class="muted">مثل مصري، ومعناه تحت لما تحتاجه.</div>'+
        '<div style="background:var(--field);border:1px solid var(--line);border-radius:12px;padding:14px 12px;margin-top:10px">'+
          '<div id="pvT" style="font-size:16px;font-weight:900;line-height:1.95;text-align:center"></div>'+
          '<div id="pvM" style="font-size:13px;font-weight:800;line-height:1.95;color:var(--muted);margin-top:10px;text-align:center;display:none"></div>'+
        '</div>'+
        '<div style="display:flex;gap:8px;margin-top:10px"><button class="btn" id="pvShow" style="flex:1">إيه معناه؟</button>'+
        '<button class="btn" id="pvNext" style="flex:1">مثل تاني</button></div>'+
        '<div class="muted" id="pvC" style="text-align:center;margin-top:8px;font-size:12px"></div></div>';
    },
    bind:function(){ pvBind(); } },
  { id:'messages', name:'مسجات ورسائل', cat:'thaqafa',
    icon:'<path d="M4 6h13v9H8l-4 3z"/><path d="M17 9h3v8l-3-2"/>',
    render:function(){
      return '<div class="card"><div class="ttl">مسجات ورسائل</div>'+
        '<div class="muted">رسالة جاهزة لكل مناسبة، وانسخها وابعت على طول.</div>'+
        '<div style="background:var(--field);border:1px solid var(--line);border-radius:12px;padding:14px 12px;margin-top:10px">'+
          '<div id="msK" style="font-size:11.5px;font-weight:900;color:var(--gold2);text-align:center;margin-bottom:6px"></div>'+
          '<div id="msT" style="font-size:15px;font-weight:800;line-height:1.95;text-align:center"></div>'+
        '</div>'+
        '<div style="display:flex;gap:8px;margin-top:10px">'+
          '<button class="btn" id="msCopy" style="flex:1">انسخ</button>'+
          '<button class="btn" id="msNext" style="flex:1">رسالة تانية</button></div>'+
        '<div class="muted" id="msC" style="text-align:center;margin-top:8px;font-size:12px"></div></div>';
    },
    bind:function(){ msgBind(); } },
  { id:'status', name:'حالات واتس اب', cat:'thaqafa',
    icon:'<rect x="6" y="3" width="12" height="18" rx="3"/><path d="M9.5 8h5M9.5 11.5h5M9.5 15h3"/>',
    render:function(){
      return '<div class="card"><div class="ttl">حالات واتس اب</div>'+
        '<div class="muted">كلام قصير ينفع حالة، انسخه وابعته.</div>'+
        '<div style="background:var(--field);border:1px solid var(--line);border-radius:12px;padding:16px 14px;margin-top:10px;min-height:96px;display:flex;align-items:center;justify-content:center">'+
          '<div id="stT" style="font-size:15.5px;font-weight:800;line-height:2;text-align:center"></div>'+
        '</div>'+
        '<div style="display:flex;gap:8px;margin-top:10px">'+
          '<button class="btn" id="stCopy" style="flex:1">انسخ</button>'+
          '<button class="btn" id="stNext" style="flex:1">حالة تانية</button></div>'+
        '<div class="muted" id="stC" style="text-align:center;margin-top:8px;font-size:12px"></div></div>';
    },
    bind:function(){ stBind(); } },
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
  { id:'agecalc', name:'أحسب عمرك', cat:'adawat',
    icon:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5M9 3h6"/>',
    render:function(){
      return '<div class="card"><div class="ttl">أحسب عمرك</div>'+
        '<div class="row"><label>تاريخ الميلاد</label><input type="date" id="ageD" style="width:150px"></div>'+
        '<button class="btn" id="ageGo" style="width:100%;margin-top:6px">احسب عمري</button>'+
        '<div id="ageOut" class="muted" style="margin-top:10px"></div></div>';
    },
    bind:function(){
      var b=document.getElementById('ageGo');if(!b)return;
      b.onclick=function(){
        var v=document.getElementById('ageD').value,o=document.getElementById('ageOut'),ad=window.ROZ.ad;
        if(!v){o.textContent='اختار تاريخ الميلاد الأول.';return}
        var d=new Date(v+'T00:00:00'),n=new Date();
        if(isNaN(d.getTime())){o.textContent='التاريخ مش مفهوم.';return}
        if(d>n){o.textContent='التاريخ ده في المستقبل.';return}
        var y=n.getFullYear()-d.getFullYear(),m=n.getMonth()-d.getMonth(),dd=n.getDate()-d.getDate();
        if(dd<0){m--;dd+=new Date(n.getFullYear(),n.getMonth(),0).getDate()}
        if(m<0){y--;m+=12}
        var days=Math.floor((n-d)/86400000);
        var nb=new Date(n.getFullYear(),d.getMonth(),d.getDate());
        if(nb<n)nb.setFullYear(nb.getFullYear()+1);
        var left=Math.ceil((nb-n)/86400000);
        o.innerHTML='عمرك: <b style="color:var(--gold2)">'+ad(y)+' سنة و'+ad(m)+' شهر و'+ad(dd)+' يوم</b><br>'+
          'بالأيام: '+ad(days)+' يوم<br>عيد ميلادك الجاي بعد '+ad(left)+' يوم.';
      };
    } },
  { id:'occasions', name:'المناسبات والأعياد', cat:'adawat',
    icon:'<path d="M12 4l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L4.8 9.3l5-.7z"/>',
    render:function(){
      var list=nextOccasions(new Date()),ad=window.ROZ.ad,rows='';
      list.forEach(function(o){
        rows+='<div style="display:flex;align-items:center;gap:8px;padding:9px 0;border-bottom:1px solid var(--line2)">'+
          '<div style="flex:1"><div style="font-size:13.5px;font-weight:900;color:var(--text)">'+o.name+'</div>'+
          '<div class="muted" style="font-size:11px">'+o.date+' · '+o.hijri+'</div></div>'+
          '<div style="font-size:12px;font-weight:900;color:var(--gold2);white-space:nowrap">'+(o.days===0?'النهارده':o.days===1?'بكرة':'بعد '+ad(o.days)+' يوم')+'</div></div>';
      });
      return '<div class="card"><div class="ttl">المناسبات والأعياد الجاية</div>'+rows+
        '<div class="muted" style="margin-top:10px">المناسبات الإسلامية بتتحسب من التقويم الهجري (أم القرى) في المتصفح، والعيد الرسمي في مصر بيتحدد بالرؤية فممكن يفرق يوم.</div></div>';
    } },
  { id:'weather', name:'حالة الطقس', cat:'adawat',
    icon:'<circle cx="8" cy="9" r="3"/><path d="M4 16h11a3 3 0 0 0 0-6 5 5 0 0 0-9.6 1.5A2.8 2.8 0 0 0 4 16z"/>',
    render:function(){
      return '<div class="card"><div class="ttl">حالة الطقس في '+window.ROZ.CITY.name+'</div>'+
        '<div id="wxOut" class="muted">بيحمّل…</div>'+
        '<div class="muted" style="margin-top:10px">البيانات من Open-Meteo مباشرة ومحتاجة إنترنت. لو الشبكة مش متاحة بيظهر «مش متاح دلوقتي».</div></div>';
    },
    bind:function(){
      var out=document.getElementById('wxOut');if(!out)return;
      var c=window.ROZ.CITY,ad=window.ROZ.ad;
      var url='https://api.open-meteo.com/v1/forecast?latitude='+c.lat+'&longitude='+c.lng+
        '&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code'+
        '&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto&forecast_days=3';
      fetch(url).then(function(r){return r.json()}).then(function(j){
        var cur=j.current||{},d=j.daily||{};
        var h='<div style="display:flex;align-items:baseline;gap:10px"><div style="font-size:38px;font-weight:900;color:var(--teal)">'+ad(Math.round(cur.temperature_2m))+'°</div>'+
          '<div style="font-size:13px;font-weight:900">'+wxText(cur.weather_code)+'</div></div>'+
          '<div class="muted">رطوبة '+ad(Math.round(cur.relative_humidity_2m||0))+'٪ · رياح '+ad(Math.round(cur.wind_speed_10m||0))+' كم/س</div>';
        if(d.time&&d.time.length){
          h+='<div style="margin-top:10px">';
          for(var i=0;i<d.time.length;i++){
            h+='<div style="display:flex;justify-content:space-between;gap:6px;font-size:12px;font-weight:800;padding:6px 0;border-top:1px solid var(--line2)">'+
              '<span>'+d.time[i].slice(5)+'</span><span style="color:var(--muted)">'+wxText(d.weather_code[i])+'</span>'+
              '<span>'+ad(Math.round(d.temperature_2m_min[i]))+'° / '+ad(Math.round(d.temperature_2m_max[i]))+'°</span></div>';
          }
          h+='</div>';
        }
        out.innerHTML=h;
      }).catch(function(){out.textContent='مش متاح دلوقتي.'});
    } },
  { id:'moon', name:'أطوار القمر', cat:'adawat',
    icon:'<path d="M15 4a8 8 0 1 0 5 12 7 7 0 0 1-5-12z"/>',
    render:function(){
      var p=moonPhase(new Date());
      var names=['قمر جديد','هلال متزايد','تربيع أول','أحدب متزايد','بدر','أحدب متناقص','تربيع أخير','هلال متناقص'];
      var d=Math.round(p.illum*100);
      return '<div class="card"><div class="ttl">أطوار القمر النهارده</div>'+
        '<div style="display:flex;align-items:center;gap:14px"><canvas id="moonCv" width="150" height="150" style="width:96px;height:96px"></canvas>'+
        '<div><div style="font-size:15px;font-weight:900;color:var(--teal)">'+names[p.idx]+'</div>'+
        '<div class="muted">نسبة الإضاءة: '+window.ROZ.ad(d)+'٪</div>'+
        '<div class="muted">عمر القمر: '+window.ROZ.ad(Math.floor(p.age))+' يوم</div></div></div>'+
        '<div class="muted" style="margin-top:9px">حساب فلكي بسيط (الشهر القمري ٢٩٫٥٣ يوم) من لحظة القمر الجديد، مش رصد فلكي. التاريخ الهجري الرسمي في مصر بيتحدد بالرؤية.</div></div>';
    },
    bind:function(){
      var cv=document.getElementById('moonCv');if(!cv)return;
      var c=cv.getContext('2d'),p=moonPhase(new Date()),W2=cv.width,H2=cv.height;
      var img=c.createImageData(W2,H2),data=img.data;
      var r=W2/2-4,cx=W2/2,cy=H2/2,k=Math.cos(2*Math.PI*p.phase),waxing=p.phase<0.5;
      for(var y=0;y<H2;y++){
        for(var x=0;x<W2;x++){
          var dx=(x-cx)/r,dy=(y-cy)/r,i=(y*W2+x)*4;
          if(dx*dx+dy*dy>1){data[i+3]=0;continue}
          var t=Math.sqrt(Math.max(0,1-dy*dy));
          var lit=waxing?(dx>k*t):(dx<-k*t);
          if(lit){data[i]=240;data[i+1]=232;data[i+2]=208}else{data[i]=47;data[i+1]=43;data[i+2]=63}
          data[i+3]=255;
        }
      }
      c.putImageData(img,0,0);
      c.beginPath();c.arc(cx,cy,r,0,Math.PI*2);c.strokeStyle='#5E5D6E';c.lineWidth=2;c.stroke();
    } },
  { id:'worldclock', name:'التوقيت حول العالم', cat:'adawat',
    icon:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2M3.5 12h17"/>',
    render:function(){
      var zs=[['القاهرة','Africa/Cairo'],['مكة المكرمة','Asia/Riyadh'],['دبي','Asia/Dubai'],['لندن','Europe/London'],['باريس','Europe/Paris'],['نيويورك','America/New_York'],['إسطنبول','Europe/Istanbul'],['كوالالمبور','Asia/Kuala_Lumpur'],['طوكيو','Asia/Tokyo']];
      var rows='';
      zs.forEach(function(z){
        rows+='<tr data-tz="'+z[1]+'"><td class="nm">'+z[0]+'</td><td class="tm" data-clock="1">—</td></tr>';
      });
      return '<div class="card"><div class="ttl">التوقيت حول العالم</div><table class="ptable">'+rows+'</table>'+
        '<div class="muted" style="margin-top:9px">بيتحسب من توقيت جهازك ومن بيانات المناطق الزمنية في المتصفح، فبيظبط مع التوقيت الصيفي لوحده.</div></div>';
    },
    bind:function(){
      function tick(){
        [].forEach.call(document.querySelectorAll('tr[data-tz]'),function(tr){
          var tz=tr.getAttribute('data-tz'),cell=tr.querySelector('[data-clock]');
          try{
            var t=new Intl.DateTimeFormat('ar-EG',{timeZone:tz,hour:'2-digit',minute:'2-digit',hour12:true}).format(new Date());
            cell.textContent=t;
          }catch(e){cell.textContent='—'}
        });
      }
      tick();
      if(window.__wcTimer)clearInterval(window.__wcTimer);
      window.__wcTimer=setInterval(tick,15000);
    } },
  { id:'dateconv', name:'تحويل التاريخ', cat:'adawat',
    icon:'<path d="M4 8h16M4 16h16M9 4v16M15 4v16"/>',
    render:function(){
      var mn=HIJRI_MONTHS.map(function(m,i){return '<option value="'+(i+1)+'">'+m+'</option>'}).join('');
      return '<div class="card"><div class="ttl">ميلادي ← هجري</div>'+
        '<div class="row"><label>التاريخ الميلادي</label><input type="date" id="dcG" style="width:150px"></div>'+
        '<button class="btn" id="dcGo" style="width:100%;margin-top:6px">حوّل</button>'+
        '<div id="dcOut" class="muted" style="margin-top:10px"></div></div>'+
       '<div class="card"><div class="ttl">هجري ← ميلادي</div>'+
        '<div class="row"><label>اليوم</label><input id="dcHD" inputmode="numeric" value="1" style="width:70px"></div>'+
        '<div class="row"><label>الشهر</label><select id="dcHM" style="width:130px">'+mn+'</select></div>'+
        '<div class="row"><label>السنة</label><input id="dcHY" inputmode="numeric" value="1448" style="width:90px"></div>'+
        '<button class="btn ghost" id="dcGo2" style="width:100%;margin-top:6px">حوّل للميلادي</button>'+
        '<div id="dcOut2" class="muted" style="margin-top:10px"></div></div>';
    },
    bind:function(){
      var ad=window.ROZ.ad;
      var b=document.getElementById('dcGo');
      if(b)b.onclick=function(){
        var v=document.getElementById('dcG').value,o=document.getElementById('dcOut');
        if(!v){o.textContent='اختار تاريخ الأول.';return}
        var d=new Date(v+'T00:00:00'),h=hijriOf(d);
        if(!h){o.textContent='المتصفح مش قادر يحوّل التاريخ.';return}
        o.innerHTML='<b style="color:var(--gold2)">'+ad(h.d)+' '+HIJRI_MONTHS[h.m-1]+' '+ad(h.y)+' هـ</b>';
      };
      var b2=document.getElementById('dcGo2');
      if(b2)b2.onclick=function(){
        var d0=+(document.getElementById('dcHD').value||0),m0=+(document.getElementById('dcHM').value||0),
            y0=+(document.getElementById('dcHY').value||0),o=document.getElementById('dcOut2');
        if(!d0||!m0||!y0||d0>30){o.textContent='اكتب يوم وشهر وسنة صح.';return}
        var g=findGregorian(y0,m0,d0);
        if(!g){o.textContent='مش لاقي التاريخ ده، راجع الأرقام.';return}
        o.innerHTML='<b style="color:var(--gold2)">'+ad(g.getDate())+' '+AR_MONTHS[g.getMonth()]+' '+ad(g.getFullYear())+'</b>';
      };
    } }
];

/* حساب طور القمر: من لحظة قمر جديد معروفة (٦ يناير ٢٠٠٠) والشهر القمري ٢٩٫٥٣٠٥٨٨٨٥٣ يوم */
function moonPhase(d){
  var syn=29.530588853;
  var epoch=Date.UTC(2000,0,6,18,14,0);
  var days=(d.getTime()-epoch)/86400000;
  var phase=((days/syn)%1+1)%1;
  var idx=Math.round(phase*8)%8;
  var illum=(1-Math.cos(2*Math.PI*phase))/2;
  return {phase:phase,idx:idx,illum:illum,age:phase*syn};
}

/* ---------- تحويل التاريخ والمناسبات ---------- */
var HIJRI_MONTHS=['محرم','صفر','ربيع الأول','ربيع الآخر','جمادى الأولى','جمادى الآخرة','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة'];
var AR_MONTHS=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function hijriOf(d){
  try{
    var f=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric',year:'numeric'});
    var o={};
    f.formatToParts(d).forEach(function(p){o[p.type]=p.value});
    if(!o.day||!o.month||!o.year)return null;
    return {d:+o.day,m:+o.month,y:+o.year};
  }catch(e){return null}
}
function findGregorian(hy,hm,hd){
  var gy=621.57+hy*0.970224+((hm-1)/12)*0.970224;
  var est=new Date(Math.round(gy),0,1),base=new Date(est.getTime()-120*86400000);
  for(var i=0;i<420;i++){
    var d=new Date(base.getTime()+i*86400000),h=hijriOf(d);
    if(h&&h.y===hy&&h.m===hm&&h.d===hd)return d;
  }
  return null;
}
function nextOccasions(now){
  var out=[],start=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  var fixed=[
    [0,1,'رأس السنة الميلادية'],[0,7,'عيد الميلاد المجيد'],[0,25,'عيد الشرطة وثورة ٢٥ يناير'],
    [2,21,'عيد الأم'],[3,25,'عيد تحرير سيناء'],[4,1,'عيد العمال'],
    [5,30,'ثورة ٣٠ يونيو'],[6,23,'ثورة ٢٣ يوليو'],[9,6,'عيد القوات المسلحة']
  ];
  fixed.forEach(function(f){
    var d=new Date(start.getFullYear()+((start.getMonth()>f[0]||(start.getMonth()===f[0]&&start.getDate()>f[1]))?1:0),f[0],f[1]);
    var h=hijriOf(d);
    out.push({name:f[2],date:d,days:Math.round((d-start)/86400000),
      hijri:h?(HIJRI_MONTHS[h.m-1]+' '+h.y):''});
  });
  var islamic=[[1,1,'رأس السنة الهجرية'],[3,12,'المولد النبوي'],[10,1,'عيد الفطر'],[12,9,'يوم عرفة'],[12,10,'عيد الأضحى']];
  islamic.forEach(function(f){
    for(var i=0;i<400;i++){
      var d=new Date(start.getTime()+i*86400000),h=hijriOf(d);
      if(h&&h.m===f[0]&&h.d===f[1]){
        out.push({name:f[2],date:d,days:i,hijri:HIJRI_MONTHS[h.m-1]+' '+h.y});
        break;
      }
    }
  });
  out.sort(function(a,b){return a.days-b.days});
  return out.slice(0,8).map(function(o){
    return {name:o.name,days:o.days,
      date:AR_MONTHS[o.date.getMonth()]+' '+o.date.getDate(),
      hijri:o.hijri?o.hijri+' هـ':''};
  });
}
function wxText(c){
  if(c===0)return 'صافي';
  if(c<=2)return 'صافي جزئيًا';
  if(c<=3)return 'غيوم';
  if(c<=48)return 'شبورة';
  if(c<=57)return 'رزاز';
  if(c<=67)return 'مطر';
  if(c<=77)return 'تلج';
  if(c<=82)return 'زخات مطر';
  if(c<=86)return 'زخات تلج';
  return 'عواصف رعدية';
}


/* ============================================================
   القرآن الكريم — قارئ المصحف
   ============================================================ */
var QS={s:0,a:0};
function quranLoad(cb,fail){
  if(window.QURAN_TEXT)return cb();
  var sc=document.createElement('script');
  sc.src='quran.js';
  sc.onload=function(){cb()};
  sc.onerror=function(){fail()};
  document.head.appendChild(sc);
}
function quranAd(n){return window.ROZ&&window.ROZ.ad?window.ROZ.ad(n):String(n)}
function quranVerses(){
  return window.QURAN_TEXT.split('\n');
}
function quranBind(){
  var listEl=document.getElementById('qList');
  if(!listEl)return;
  var wrap=document.getElementById('qReadWrap'),listCard=document.getElementById('qListCard'),
      nameEl=document.getElementById('qSuraName'),ayEl=document.getElementById('qAyahs'),
      cont=document.getElementById('qContinue');
  var V=null;
  try{var sv=JSON.parse(localStorage.getItem('roznamah.quran')||'null');if(sv&&sv.s)QS=sv}catch(e){}
  var fs=+(localStorage.getItem('roznamah.qfs')||27);
  function applyFs(){ayEl.style.fontSize=fs+'px';try{localStorage.setItem('roznamah.qfs',fs)}catch(e){}}
  document.getElementById('qFsp').onclick=function(){fs=Math.min(40,fs+2);applyFs()};
  document.getElementById('qFsm').onclick=function(){fs=Math.max(19,fs-2);applyFs()};

  function paintList(){
    if(!V)V=quranVerses();
    var h='';
    window.QURAN_SURA.forEach(function(s){
      h+='<button class="qrow" data-s="'+s.n+'"><span class="qn">'+quranAd(s.n)+'</span>'+
         '<span class="qs">'+s.name+'</span><span class="qm">'+s.type+' · '+quranAd(s.ayah)+' آية</span></button>';
    });
    listEl.innerHTML=h;
    [].forEach.call(listEl.querySelectorAll('[data-s]'),function(b){
      b.onclick=function(){openSura(+b.getAttribute('data-s'))};
    });
    if(QS.s&&window.QURAN_SURA[QS.s-1]){
      cont.hidden=false;
      cont.textContent='كمّل من حيث وقفت: '+window.QURAN_SURA[QS.s-1].name+' · آية '+quranAd(QS.a||1);
      cont.onclick=function(){openSura(QS.s,QS.a)};
    }
  }
  function openSura(n,ayah){
    if(!V)V=quranVerses();
    var s=window.QURAN_SURA[n-1];if(!s)return;
    var from=window.QURAN_SURA.slice(0,n-1).reduce(function(a,x){return a+x.ayah},0);
    var h='';
    if(n!==1&&n!==9)h+='<div class="basmala">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>';
    for(var i=0;i<s.ayah;i++){
      h+='<span class="ay" data-a="'+(i+1)+'">'+V[from+i]+'<span class="aynum">'+quranAd(i+1)+'</span></span> ';
    }
    nameEl.textContent='سورة '+s.name;
    ayEl.innerHTML=h;
    applyFs();
    listCard.hidden=true;wrap.hidden=false;
    QS={s:n,a:ayah||1};
    try{localStorage.setItem('roznamah.quran',JSON.stringify(QS))}catch(e){}
    document.getElementById('qPrevS').disabled=(n<=1);
    document.getElementById('qNextS').disabled=(n>=114);
    window.scrollTo(0,0);
    if(ayah){
      setTimeout(function(){
        var t=ayEl.querySelector('[data-a="'+ayah+'"]');
        if(t){t.classList.add('hit');t.scrollIntoView({block:'center'});}
      },60);
    }
  }
  document.getElementById('qToList').onclick=function(){
    wrap.hidden=true;listCard.hidden=false;window.scrollTo(0,0);
    if(QS.s&&window.QURAN_SURA[QS.s-1]){
      cont.hidden=false;
      cont.textContent='كمّل من حيث وقفت: '+window.QURAN_SURA[QS.s-1].name+' · آية '+quranAd(QS.a||1);
    }
  };
  document.getElementById('qPrevS').onclick=function(){if(QS.s>1)openSura(QS.s-1)};
  document.getElementById('qNextS').onclick=function(){if(QS.s<114)openSura(QS.s+1)};
  var jump=window.ROZ_QJUMP;window.ROZ_QJUMP=null;
  quranLoad(function(){paintList();if(jump)openSura(jump.s,jump.a)},function(){
    listEl.innerHTML='<div class="muted">مش عارف أحمّل نص القرآن. اتأكد إن فيه نت وجرّب تفتح الأداة تاني.</div>';
  });
}


/* ============================================================
   البحث في القرآن الكريم
   ============================================================ */
function qNorm(s){
  return String(s).replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'')
    .replace(/[إأآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ئ/g,'ي').replace(/ؤ/g,'و').replace(/ة/g,'ه')
    .replace(/\s+/g,' ').trim();
}
function qFlexRe(q){
  var out='';
  for(var i=0;i<q.length;i++){
    var ch=q.charAt(i);
    if(ch===' '){out+='\\s+';continue}
    var cls;
    if(ch==='ا')cls='[اأإآٱ]';
    else if(ch==='ي')cls='[يىئ]';
    else if(ch==='ه')cls='[هة]';
    else if(ch==='و')cls='[وؤ]';
    else cls=ch.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    out+=cls+'[\\u064B-\\u0652\\u0670\\u0640]*';
  }
  return new RegExp(out,'g');
}
function qSearchBind(){
  var inp=document.getElementById('qsIn');
  if(!inp)return;
  var outCard=document.getElementById('qsOutCard'),out=document.getElementById('qsOut'),
      cnt=document.getElementById('qsCount'),go=document.getElementById('qsGo');
  var V=null,starts=null;
  function prep(){
    if(V)return true;
    if(!window.QURAN_TEXT)return false;
    V=quranVerses();
    starts=[];var acc=0;
    window.QURAN_SURA.forEach(function(s){starts.push(acc);acc+=s.ayah});
    return true;
  }
  function locate(i){
    var lo=0,hi=starts.length-1;
    while(lo<hi){var mid=(lo+hi+1)>>1;if(starts[mid]<=i)lo=mid;else hi=mid-1}
    return {s:lo+1,a:i-starts[lo]+1};
  }
  function run(q){
    q=String(q||'').trim();
    if(!q)return;
    if(!prep()){
      outCard.hidden=false;
      out.innerHTML='<div class="muted">بنجهّز النص… جرّب تاني بعد ثانية.</div>';
      quranLoad(function(){run(q)},function(){out.innerHTML='<div class="muted">مش عارف أحمّل النص. اتأكد من النت.</div>'});
      return;
    }
    var nq=qNorm(q);
    if(!nq)return;
    var re=qFlexRe(nq),hits=[],LIMIT=60;
    for(var i=0;i<V.length&&hits.length<LIMIT;i++){
      re.lastIndex=0;
      if(re.test(V[i]))hits.push(i);
    }
    outCard.hidden=false;
    if(!hits.length){
      cnt.textContent='مفيش آية فيها «'+q+'».';
      out.innerHTML='<div class="muted">جرّب كلمة أقصر، أو شيل «ال» من أول الكلمة.</div>';
      return;
    }
    cnt.textContent=hits.length+(hits.length>=LIMIT?' نتيجة (الأول '+LIMIT+' بس)':' نتيجة')+' — دوس على أي آية تفتحها في المصحف.';
    var h='';
    hits.forEach(function(i){
      var p=locate(i),s=window.QURAN_SURA[p.s-1];
      var txt=V[i].replace(re,'<mark>$&</mark>');
      h+='<button class="qres" data-s="'+p.s+'" data-a="'+p.a+'">'+
         '<div class="qrhead"><span class="qsura">سورة '+s.name+'</span><span class="qay">آية '+quranAd(p.a)+'</span></div>'+
         '<div class="qrtext">'+txt+'</div></button>';
    });
    out.innerHTML=h;
    [].forEach.call(out.querySelectorAll('.qres'),function(b){
      b.onclick=function(){
        var ss=+b.getAttribute('data-s'),aa=+b.getAttribute('data-a');
        try{localStorage.setItem('roznamah.quran',JSON.stringify({s:ss,a:aa}))}catch(e){}
        window.ROZ_QJUMP={s:ss,a:aa};
        if(window.ROZ_goTool)window.ROZ_goTool('quran');
        else if(window.renderView){window.state&&(window.state.tool='quran');window.renderView();window.scrollTo(0,0)}
      };
    });
    window.scrollTo(0,0);
  }
  go.onclick=function(){run(inp.value)};
  inp.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();run(inp.value)}};
  [].forEach.call(document.querySelectorAll('#qsChips [data-q]'),function(b){
    b.onclick=function(){inp.value=b.getAttribute('data-q');run(inp.value)};
  });
}


/* ============================================================
   أدعية من القرآن
   ============================================================ */
function duasBind(){
  var out=document.getElementById('dwOut'),tagsEl=document.getElementById('dwTags');
  if(!out)return;
  var list=window.ROZ_DUAS||[],cur='الكل',V=null;
  function tags(){
    var seen={},h='<button data-t="الكل" class="on">الكل</button>';
    list.forEach(function(d){if(!seen[d.t]){seen[d.t]=1;h+='<button data-t="'+d.t+'">'+d.t+'</button>'}});
    tagsEl.innerHTML=h;
    [].forEach.call(tagsEl.querySelectorAll('[data-t]'),function(b){
      b.onclick=function(){
        cur=b.getAttribute('data-t');
        [].forEach.call(tagsEl.querySelectorAll('[data-t]'),function(x){x.classList.toggle('on',x===b)});
        paint();
      };
    });
  }
  function paint(){
    if(!V){out.innerHTML='<div class="muted">بنجهّز النص…</div>';return}
    var h='';
    list.forEach(function(d){
      if(cur!=='الكل'&&d.t!==cur)return;
      var s=window.QURAN_SURA[d.s-1];if(!s)return;
      var from=window.QURAN_SURA.slice(0,d.s-1).reduce(function(a,x){return a+x.ayah},0);
      h+='<div class="dua"><div class="dtext">'+V[from+d.a-1]+'</div>'+
         '<div class="drow"><span class="dref">سورة '+s.name+' · آية '+quranAd(d.a)+'</span>'+
         '<button class="back2" data-s="'+d.s+'" data-a="'+d.a+'">افتح في المصحف</button></div></div>';
    });
    out.innerHTML=h||'<div class="muted">مفيش أدعية في القسم ده.</div>';
    [].forEach.call(out.querySelectorAll('[data-s]'),function(b){
      b.onclick=function(){
        var ss=+b.getAttribute('data-s'),aa=+b.getAttribute('data-a');
        try{localStorage.setItem('roznamah.quran',JSON.stringify({s:ss,a:aa}))}catch(e){}
        window.ROZ_QJUMP={s:ss,a:aa};
        if(window.ROZ_goTool)window.ROZ_goTool('quran');
      };
    });
  }
  tags();
  quranLoad(function(){V=quranVerses();paint()},function(){out.innerHTML='<div class="muted">مش عارف أحمّل النص. اتأكد من النت وجرّب تاني.</div>'});
}
