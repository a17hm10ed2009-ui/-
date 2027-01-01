/* ============================================================
   روزنامة — تدريب البرمجة على نمط TOFAS
   ٢٠ سؤال اختيار من متعدد · ٤٠ دقيقة · تصحيح فوري
   الأسئلة مكتوبة من الأول على منهج «برمجة وذكاء اصطناعي»
   الصف الثاني الثانوي — البكالوريا المصرية (٧ فصول / ٢٣ درس)
   ============================================================ */
(function(){
"use strict";
var AR='٠١٢٣٤٥٦٧٨٩';
function ad(n){return String(n).replace(/[0-9]/g,function(d){return AR[+d]})}
function p2(n){return (n<10?'0':'')+n}
function mmss(sec){if(sec<0)sec=0;var m=Math.floor(sec/60),s=sec%60;return ad(p2(m))+':'+ad(p2(s))}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
/* نص عربي فيه قطع كود: بلف كل قطعة كود في عزل LTR عشان ميتقلبش */
var CODE_RX=/(?:[A-Za-z][A-Za-z0-9_.]*[ \u00A0]+){1,3}[A-Za-z][A-Za-z0-9_.]*|[A-Za-z0-9_$<>=\-+*\/%&|!().\[\]]{2,}/g;
function isolateLTR(f){return '<span dir="ltr" style="unicode-bidi:isolate;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:.94em">'+esc(f)+'</span>'}
function rich(s){
  s=String(s==null?'':s);
  var out='',last=0,m;CODE_RX.lastIndex=0;
  while((m=CODE_RX.exec(s))){
    out+=esc(s.slice(last,m.index));
    var f=m[0];
    out+=(/[A-Za-z<>=&|]/.test(f))?isolateLTR(f):esc(f);
    last=m.index+f.length;
  }
  return out+esc(s.slice(last));
}
/* بلوك كود: النص العربي اللي جوه علامات تنصيص بيتلف في عزل RTL عشان التنصيص يبان صح */
function codeHTML(s){
  s=String(s==null?'':s);
  var out='',last=0,rx=/"[^"]*"|'[^']*'/g,m;
  while((m=rx.exec(s))){
    out+=esc(s.slice(last,m.index));
    var f=m[0];
    out+=(/[\u0600-\u06FF]/.test(f))?'<span dir="rtl" style="unicode-bidi:isolate">'+esc(f)+'</span>':esc(f);
    last=m.index+f.length;
  }
  return out+esc(s.slice(last));
}
/* تفسير الغلط: مصفوفة x مرتبة على الاختيارات الغلط بس (بدون الصح) */
function wrongWhy(q,pick){
  if(pick==null||pick===q.c)return '';
  var wi=(pick>q.c)?pick-1:pick;
  return q.x&&q.x[wi]!=null?q.x[wi]:'';
}
var MON=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function dstr(ts){var d=new Date(ts);return ad(d.getDate())+' '+MON[d.getMonth()]}
var LET=['أ','ب','ج','د'];
var LIMIT=40*60;
var TOTAL=20;

/* ---------- الأسئلة ---------- */
var QS=[
{t:'المتغيرات والعمليات',
 q:'إيه اللي هيطلع في الكونسول؟',
 code:'let x = 7;\nlet y = 3;\nx = x + y * 2;\nconsole.log(x);',
 o:['13','17','20','10'], c:0,
 w:'الضرب بيتنفذ قبل الجمع: y * 2 = 6، وبعدين 7 + 6 = 13.',
 x:['17 مفيش عملية بتوصلها: 7 + 3 × 2 = 13.',
    '20 تطلع لو حسبت (x + y) × 2 — الأقواس هي اللي بتغيّر الترتيب، ومفيش أقواس هنا.',
    '10 تطلع لو y × 2 كانت 3، والضرب مش جمع.']},

{t:'النصوص والأرقام',
 q:'إيه اللي هيطلع في الكونسول؟',
 code:'let a = "5";\nlet b = 2;\nconsole.log(a + b, typeof (a + b));',
 o:['52 string','7 number','10 string','52 number'], c:0,
 w:'a نص، فـ + بتلزق النصين ورا بعض: "5" + "2" = "52"، و typeof بتأكد إن الناتج نص (string) مش رقم.',
 x:['7 number تطلع لو a كان رقم 5 مش نص.',
    '10 string تطلع لو العملية كانت ضرب، والناتج وقتها رقم مش نص.',
    '52 number هي القيمة لو الاتنين كانوا أرقام، لكن واحد منهم نص فالناتج نص.']},

{t:'الشروط',
 q:'إيه اللي هيطلع في الكونسول؟',
 code:'let score = 45;\nif (score >= 50) {\n  console.log("نجحت");\n} else if (score >= 40) {\n  console.log("محتاج مراجعة");\n} else {\n  console.log("راسب");\n}',
 o:['نجحت','محتاج مراجعة','راسب','مفيش طباعة'], c:1,
 w:'45 مش >= 50، فبنروح لـ else if: و45 >= 40 صح، فبيطبع «محتاج مراجعة».',
 x:['عشان يطبع «نجحت» لازم score >= 50، و45 أقل من 50.',
    '«راسب» بتتنفذ بس لو الشرطين اللي قبلها فشلوا، و45 بتعدّي شرط الـ 40.',
    'شرط الـ else if بيتحقق، ففيه طباعة فعلًا.']},

{t:'العوامل المنطقية',
 q:'إيه اللي هيطلع في الكونسول؟',
 code:'let age = 16;\nlet hasID = false;\nif (age >= 15 && hasID) {\n  console.log("دخول مسموح");\n} else {\n  console.log("ممنوع");\n}',
 o:['دخول مسموح','ممنوع','الاتنين','الكود فيه خطأ'], c:1,
 w:'&& معناها لازم الشرطين صح. age >= 15 صح، لكن hasID = false، فالناتج كله false وبنروح للـ else.',
 x:['لو كانت || (أو) كان هيسمح بالدخول، لكن && بتطلب الشرطين مع بعض.',
    'الكود فيه if/else، فبيتنفذ فرع واحد بس مش الاتنين.',
    'مفيش خطأ: false قيمة منطقية عادية ومسموح تستخدمها في الشرط.']},

{t:'الحلقات',
 q:'إيه اللي هيطلع في الكونسول؟',
 code:'let s = 0;\nfor (let i = 1; i <= 4; i++) {\n  s += i;\n}\nconsole.log(s);',
 o:['4','10','15','9'], c:1,
 w:'الحلقة بتلف على 1 و2 و3 و4 (الشرط i <= 4 بيسمح بـ 4)، والمجموع 1+2+3+4 = 10.',
 x:['4 هو آخر قيمة لـ i، مش المجموع.',
    '15 مجموع 1..5، وده هيحصل لو الشرط كان i <= 5.',
    '9 مجموع 2+3+4، يعني لو الحلقة بدأت من 2.']},

{t:'الحلقات بتناقص',
 q:'إيه اللي هيطلع في الكونسول؟',
 code:'let out = "";\nfor (let i = 10; i > 0; i -= 3) {\n  out += i + "-";\n}\nconsole.log(out);',
 o:['10-7-4-1-','10-7-4-','10-9-8-7-','10-6-3-'], c:0,
 w:'i بتبدأ 10 وتنقص 3 كل لفة: 10، 7، 4، 1 — وبعد كده 1 - 3 = -2 والشرط i > 0 يفشل، فالحلقة تقف.',
 x:['ناقص 1: الشرط i > 0 بيتحقق عند 1، فبتتطبع قبل ما تنزل لـ -2.',
    'ده لو كانت بتنقص 1 كل لفة، لكن هنا i -= 3.',
    '10 - 3 = 7 مش 6، فالسلسلة مش مضاعفات 3.']},

{t:'حلقة while',
 q:'إيه اللي هيطلع في الكونسول؟',
 code:'let n = 24;\nlet c = 0;\nwhile (n > 1) {\n  n = Math.floor(n / 2);\n  c++;\n}\nconsole.log(c);',
 o:['3','4','5','12'], c:1,
 w:'n بتتغير: 24 ← 12 ← 6 ← 3 ← 1. أربع لفات، فالعدّاد c = 4.',
 x:['3 كانت هتطلع لو الحلقة وقفت عند n = 3، لكن 3 > 1 ففيه لفة كمان بتنزّلها لـ 1.',
    '5 لفات معناها إن الحلقة كملت بعد ما n بقت 1، والشرط n > 1 بيمنع ده.',
    '12 هو عدد اللفات لو كانت n بتنقص 2 كل مرة، مش بتتقسم على 2.']},

{t:'المصفوفات',
 q:'إيه اللي هيطلع في الكونسول؟',
 code:'let arr = [4, 8, 15, 16, 23, 42];\nconsole.log(arr[3] + arr.length);',
 o:['19','22','21','15'], c:1,
 w:'الفهرسة بتبدأ من 0، فـ arr[3] = 16، وعدد العناصر 6، والمجموع 22.',
 x:['19 مالهاش مصدر: arr[3] = 16 و arr.length = 6.',
    '21 تطلع لو الطول 5 بدل 6.',
    '15 هو العنصر arr[2]، ومش داخل العملية.']},

{t:'النصوص',
 q:'إيه اللي هيطلع في الكونسول؟',
 code:'let s = "ROZNAMAH";\nconsole.log(s.slice(0, 3).toLowerCase() + s.length);',
 o:['ROZ8','roz8','roz7','rozna8'], c:1,
 w:'slice(0, 3) بتاخد أول 3 حروف «ROZ»، وtoLowerCase بتخليها «roz»، وs.length = 8، فالناتج «roz8».',
 x:['toLowerCase بتحوّل الحروف لصغيرة، فمش هتفضل ROZ.',
    'طول الكلمة ROZNAMAH هو 8 حروف مش 7.',
    'slice(0, 3) بتوقف قبل الفهرس 3، فبتاخد 3 حروف بس مش 5.']},

{t:'الدوال',
 q:'إيه اللي هيطلع في الكونسول؟',
 code:'function calc(n) {\n  return n * 2 + 1;\n}\nconsole.log(calc(3) + calc(5));',
 o:['17','18','11','21'], c:1,
 w:'calc(3) = 3 × 2 + 1 = 7، وcalc(5) = 5 × 2 + 1 = 11، والمجموع 18.',
 x:['17 تطلع لو calc(5) كانت 10 (يعني نسيت + 1).',
    '11 هو ناتج calc(5) لوحده، مش المجموع.',
    '21 تطلع لو جمعت 7 + 14، وده مش ناتج calc(5).']},

{t:'حلقات متداخلة',
 q:'إيه اللي هيطلع في الكونسول؟',
 code:'let count = 0;\nfor (let i = 0; i < 3; i++) {\n  for (let j = 0; j < 4; j++) {\n    if (j % 2 === 0) count++;\n  }\n}\nconsole.log(count);',
 o:['12','6','3','8'], c:1,
 w:'الحلقة الداخلية بتلف 4 مرات، والشرط j % 2 === 0 بيتحقق عند j = 0 و 2 بس، يعني مرتين في كل لفة برة. 3 × 2 = 6.',
 x:['12 هو 3 × 4 لو مفيش شرط، لكن الشرط بيستبعد الأرقام الفردية.',
    '3 هي عدد لفات الحلقة الخارجية بس.',
    '8 تطلع لو الشرط كان بيتحقق 4 مرات في لفتين، والعكس هو الصح.']},

{t:'تصحيح منطق',
 q:'عايز دالة ترجّع أكبر رقم في مصفوفة ممكن تحتوي على أرقام سالبة. أي كود بيعمل ده صح؟',
 code:'',
 o:['let m = 0; for (let v of a) if (v > m) m = v;',
    'let m = a[0]; for (let v of a) if (v > m) m = v;',
    'let m = a[0]; for (let v of a) if (v < m) m = v;',
    'let m = a.length; for (let v of a) if (v > m) m = v;'], c:1, oc:1,
 w:'لازم نبدأ بأول عنصر من المصفوفة نفسها، وبعد كده نقارن كل عنصر بيه. كده بتشتغل مع السالب والموجب.',
 x:['البداية بـ 0 بتغلط لو كل الأرقام سالبة: أكبر رقم -5 هيطلع 0، وهو مش موجود في المصفوفة أصلًا.',
    'علامة < بتخليها ترجّع أصغر رقم مش أكبره.',
    'طول المصفوفة مش قيمة من قيمها، فالمقارنة بيه مالهاش معنى.']},

{t:'عامل الباقي',
 q:'أي شرط بيتحقق لو الرقم n زوجي؟',
 o:['n / 2 === 0','n % 2 === 0','n % 2 === 1','n * 2 === 0'], c:1, oc:1,
 w:'عامل الباقي % بيرجّع باقي القسمة على 2. الزوجي باقيه 0، فـ n % 2 === 0.',
 x:['القسمة على 2 بتدي النص (4 / 2 = 2) مش صفر؛ صفر بيطلع بس لو n = 0.',
    'n % 2 === 1 بيتحقق مع الفردي، مش الزوجي.',
    'n * 2 === 0 بتتحقق بس لو n = 0، وده مش معنى الزوجي.']},

{t:'الشروط المنطقية',
 q:'عندك متغيرين: isRaining (بتمطر) و hasUmbrella (معاك شمسية). عايز الكود يطبع «اخرج» لو مش بتمطر أو معاك شمسية. أي شرط صح؟',
 o:['!isRaining && hasUmbrella','!isRaining || hasUmbrella','isRaining || hasUmbrella','!(isRaining || hasUmbrella)'], c:1, oc:1,
 w:'«أو» = ||، و«مش بتمطر» = !isRaining. فالشرط !isRaining || hasUmbrella بيتحقق لو أي واحد منهم صح.',
 x:['&& بتطلب الشرطين مع بعض: هتطبع «اخرج» بس لو الشمسية معاك وفي نفس الوقت مش بتمطر، وده أضيق من المطلوب.',
    'ده بيتحقق لو بتمطر، وهو عكس المطلوب في الجزء الأول.',
    'الـ ! على القوسين بتقلب المعنى كله: دي معناها «مش بتمطر ومعندكش شمسية».']},

{t:'التعلم الآلي بإشراف',
 q:'مدرسة عايزة نموذج يتوقع درجة الطالب في آخر السنة من بيانات سنين فاتت، والبيانات فيها الدرجة الفعلية لكل طالب. ده أي نوع من التعلم الآلي؟',
 o:['تعلّم آلي بإشراف (Supervised)','تعلّم آلي بدون إشراف (Unsupervised)','تعلّم معزز (Reinforcement)','ده مش تعلم آلي خالص'], c:0,
 w:'البيانات فيها الإجابة الصح (الدرجة الفعلية) جنب المدخلات، فالنموذج بيتعلم من أمثلة محلولة — وده تعريف التعلم بإشراف.',
 x:['التعلم بدون إشراف بيشتغل على بيانات من غير إجابات جاهزة، وبيحاول يكتشف مجموعات أو أنماط بنفسه.',
    'التعلم المعزز بيتعلم بالمكافأة والعقاب من التفاعل مع بيئة، مش من جدول فيه الإجابة.',
    'وجود مدخلات ومخرجات معروفة ونموذج بيتدرب عليها هو بالظبط التعلم الآلي.']},

{t:'صيغة JSON',
 q:'تطبيق ويب بعت طلب للسيرفر، والرد رجع بالشكل ده: { "status": "ok", "items": [] }. إيه أنسب وصف للرد؟',
 o:['ده كود HTML فيه بيانات','ده JSON، و items مصفوفة فاضية','ده JSON غلط لأن فيه أقواس معقوفة','ده ملف صورة'], c:1,
 w:'الشكل { "مفتاح": قيمة } هو JSON، و [] معناها مصفوفة فاضية — يعني الرد سليم لكن مفيش عناصر.',
 x:['HTML بيتكتب بوسوم زي <div>، ومفيش ولا وسم هنا.',
    'الأقواس المعقوفة هي أساس صيغة JSON، ووجود النقطتين والفاصلة بالشكل ده يخليها صحيحة.',
    'الصور بتيجي بصيغة ثنائية أو base64، مش نص فيه مفاتيح وقيم.']},

{t:'تنظيف البيانات',
 q:'قبل ما تحلل جدول فيه أعمار الطلاب، لقيت خلايا فاضية وقيم زي 200. إيه الترتيب الصح؟',
 o:['تحذف كل صف فيه أي مشكلة','تتعامل مع القيم الناقصة والقيم الشاذة قبل التحليل، وتوثّق اللي عملته','تستبدل كل القيم الناقصة بـ 200','تحلل على طول لأن المشاكل دي مش بتأثر'], c:1,
 w:'تنظيف البيانات خطوة قبل التحليل: تتعامل مع الناقص (حذف أو تعويض بمنطق) وتفحص الشاذ زي عمر 200، وتوثّق القرار عشان النتيجة تبقى قابلة للمراجعة.',
 x:['حذف كل صف فيه مشكلة ممكن يضيّع جزء كبير من البيانات ويحوّل العينة لناس معينة بس.',
    'استبدال الناقص بـ 200 بيحط قيمة شاذة في مكان الفاضي ويلخبط المتوسط والتحليل.',
    'الناقص والشاذ بيغيّروا المتوسط والارتباط، وبيخلوا النتيجة مضللة.']},

{t:'الارتباط والسببية',
 q:'تحليل لقى ارتباط قوي بين ساعات المذاكرة والدرجة. إيه الاستنتاج الصح؟',
 o:['المذاكرة هي السبب المؤكد في الدرجة الأعلى','فيه ارتباط، لكن إثبات السببية محتاج تصميم أدق (تجربة أو ضبط عوامل تانية)','الارتباط معناه إن مفيش علاقة بينهم','الدرجة الأعلى هي اللي بتخلي الطالب يذاكر'], c:1,
 w:'الارتباط بيقيس إن المتغيرين بيتحركوا مع بعض، لكنه لوحده مش بيثبت إن واحد سبب التاني.',
 x:['الارتباط مش دليل سببية؛ ممكن عامل تالت (زي الوقت المتاح أو الدعم في البيت) بيأثر في الاتنين.',
    'ارتباط قوي معناه فيه علاقة إحصائية واضحة، مش إن مفيش علاقة.',
    'ده احتمال (سببية معكوسة) ومحتاج دليل، ومش الاستنتاج الوحيد المتاح.']},

{t:'الأمن السيبراني',
 q:'وصلك إيميل بيقول إنه من البنك، وفيه لينك بيطلب منك تكتب اسم المستخدم وكلمة السر «لتحديث بياناتك». إيه الصح؟',
 o:['تكتب البيانات، لأن الإيميل شكله رسمي','تدخل على موقع البنك بنفسك من المتصفح أو تتصل بالبنك، ومتكتبش بياناتك من لينك في إيميل','ترد على الإيميل وتطلب تأكيد','تحوّل الإيميل لأصحابك عشان يشوفوه'], c:1,
 w:'ده نمط تصيّد شائع (phishing): رسالة بتستدرجك لصفحة دخول مزيفة. القاعدة إن بياناتك تتكتب بس على عنوان إنت فتحته بنفسك.',
 x:['الشكل الرسمي سهل التقليد (لوجو وألوان ولغة رسمية)، وده مش دليل على المصدر.',
    'الرد بيأكد للمهاجم إن العنوان شغال، ومش بيحميك.',
    'تحويل الرسالة مش بيحمي حد، وممكن يودّي غيرك لنفس الفخ.']},

{t:'نماذج اللغة الكبيرة',
 q:'نموذج لغوي كبير (LLM) زي اللي في تطبيقات المحادثة، بيعمل إيه فعليًا وهو بيجاوب؟',
 o:['بيدور في الإنترنت عن الإجابة الصح وبيجيبها زي ما هي','بيتوقع الكلمة أو الجزء اللي بعده حسب أنماط اتعلمها، وممكن يطلع معلومة غلط بثقة','بيتحقق من كل رقم ومعلومة قبل ما يكتبها','بيخزّن كل الإجابات الصح في قاعدة بيانات وبيسترجعها'], c:1,
 w:'النموذج بيتدرب على نصوص كتير وبيتوقع الجزء اللي بعده. ده بيخليه يكتب بطلاقة، لكنه مش بيتحقق من الحقائق — وده سبب الهلوسة.',
 x:['البحث في الإنترنت ممكن يتحط كأداة حوالين النموذج، لكن النموذج نفسه مش بيدور على الإجابة.',
    'مفيش تحقق داخلي من الأرقام والمعلومات؛ ممكن يكتب معلومة غلط بنفس الثقة.',
    'مفيش قاعدة بيانات إجابات جاهزة بيسترجع منها؛ اللي عنده أوزان اتعلمها من النصوص.']}
];

/* توزيع الإجابة الصح على أ/ب/ج/د: كل موضع ٥ أسئلة بدل ما ١٦ سؤال إجابتهم على ب.
   بننقل الاختيار الصح لمكانه الجديد وبنعيد ترتيب اختيارات الغلط ومعاها تفسيرها في x
   عشان «ليه اختيارك غلط» يفضل مربوط بالاختيار اللي الطالب داس عليه. */
var BAL=[2,0,3,1,3,1,0,2,0,3,2,1,1,2,3,0,3,0,1,2];
(function(){
  for(var i=0;i<QS.length;i++){
    var q=QS[i],t=BAL[i%BAL.length];
    if(t==null||t===q.c||!q.o||q.o.length<2)continue;
    var c=q.c,o=q.o.slice(),x=(q.x||[]).slice();
    var correct=o[c],wrongs=[],wx=[];
    for(var k=0;k<o.length;k++){
      if(k===c)continue;
      wrongs.push(o[k]);
      if(x.length)wx.push(x[(k>c?k-1:k)]);
    }
    var no=[],nx=[];
    for(var p=0;p<o.length;p++){
      if(p===t){no.push(correct)}
      else{no.push(wrongs.shift());if(x.length)nx.push(wx.shift())}
    }
    q.o=no;q.c=t;
    if(x.length)q.x=nx;
  }
})();

/* ---------- الحالة ---------- */
var HKEY='roznamah.tofas.hist', EKEY='roznamah.tofas.exam';
var S={screen:'home',mode:'timed',answers:{},i:0,deadline:0,started:0,feedback:false};
var timerId=null;

function loadExam(){
  try{var e=JSON.parse(localStorage.getItem(EKEY)||'null');
    if(e&&e.started&&e.mode){S.mode=e.mode;S.answers=e.answers||{};S.i=e.i||0;S.deadline=e.deadline||0;S.started=e.started;S.screen='exam';S.feedback=false;return true}
  }catch(err){}
  return false;
}
function saveExam(){
  try{localStorage.setItem(EKEY,JSON.stringify({mode:S.mode,answers:S.answers,i:S.i,deadline:S.deadline,started:S.started}))}catch(e){}
}
function clearExam(){try{localStorage.removeItem(EKEY)}catch(e){}}
function hist(){
  try{var h=JSON.parse(localStorage.getItem(HKEY)||'[]');return h instanceof Array?h:[]}catch(e){return[]}
}
function addHist(rec){var h=hist();h.unshift(rec);if(h.length>10)h=h.slice(0,10);try{localStorage.setItem(HKEY,JSON.stringify(h))}catch(e){}}
function answeredCount(){var n=0;for(var k in S.answers){if(S.answers[k]!=null)n++}return n}
function scoreOf(){var n=0;for(var i=0;i<QS.length;i++){if(S.answers[i]===QS[i].c)n++}return n}

/* ---------- شاشة البداية ---------- */
function htmlHome(){
  var h='';
  h+='<div class="card"><div class="ttl">تدريب على شكل اختبار TOFAS</div>'+
     '<div class="muted">'+ad(TOTAL)+' سؤال اختيار من متعدد، '+ad(40)+' دقيقة في الوضع المحدد بوقت، وتصحيح فوري مع تفسير لكل اختيار — ليه الصح صح، وليه اختيارك غلط.</div>'+
     '<div class="pgrid" style="margin-top:11px">'+
       '<div class="ppill"><span class="n">الأسئلة</span><span class="v">'+ad(TOTAL)+'</span></div>'+
       '<div class="ppill"><span class="n">الوقت</span><span class="v">'+ad(40)+' دقيقة</span></div>'+
     '</div>';
  if(S.screen==='exam'){
    h+='<button class="btn" id="tfResume" style="width:100%;margin-top:4px">كمّل الاختبار اللي بدأته</button>'+
       '<button class="btn ghost" id="tfDrop" style="width:100%;margin-top:8px">إلغاء الاختبار</button>';
  }else{
    h+='<button class="btn" id="tfStart" style="width:100%;margin-top:4px">ابدأ الاختبار المحدد بوقت</button>'+
       '<button class="btn ghost" id="tfPractice" style="width:100%;margin-top:8px">الاختبار التجريبي — من غير وقت</button>';
  }
  h+='</div>';

  var H=hist();
  h+='<div class="card"><div class="ttl">محاولاتك السابقة</div>';
  if(!H.length){
    h+='<div class="muted">لسه مفيش محاولة محفوظة. أول ما تخلص اختبار بوقت، الدرجة بتتسجل هنا على جهازك.</div>';
  }else{
    for(var i=0;i<H.length;i++){
      var r=H[i];
      h+='<div class="row" style="justify-content:space-between;border-bottom:1px solid var(--line2);padding:7px 0">'+
         '<span style="font-size:12.5px;font-weight:800;color:var(--muted)">'+dstr(r.t)+'</span>'+
         '<span style="font-size:13px;font-weight:900;color:var(--gold2)">'+ad(r.s)+' / '+ad(r.n)+'</span>'+
         '<span style="font-size:11.5px;font-weight:800;color:var(--muted)">'+mmss(r.sec||0)+'</span></div>';
    }
  }
  h+='<div class="muted" style="margin-top:8px;font-size:11px">المحاولات محفوظة على جهازك بس. وضع التدريب من غير وقت مش بيتسجل في السجل.</div></div>';

  h+='<div class="card"><div class="ttl">المصادر وملاحظات</div>'+
     '<div class="muted" style="font-size:11.5px">'+
     '• الشكل ('+ad(20)+' سؤال / '+ad(40)+' دقيقة) على نمط محاكاة TOFAS المنشورة: '+
     '<a href="https://prime.it-nagy.com/tofas" target="_blank" rel="noopener" style="color:var(--accent);direction:ltr;unicode-bidi:isolate;display:inline-block;white-space:nowrap">prime.it-nagy.com/tofas</a> — '+
     'وصفحة التقييم الرسمية: <a href="https://sprixportal.jp/lp/programming/index.html" target="_blank" rel="noopener" style="color:var(--accent);direction:ltr;unicode-bidi:isolate;display:inline-block;white-space:nowrap">sprixportal.jp</a>.<br>'+
     '• الموضوعات من منهج «برمجة وذكاء اصطناعي» — الصف الثاني الثانوي، البكالوريا المصرية ('+ad(7)+' فصول / '+ad(23)+' درس): '+
     'تكنولوجيا المعلومات والمجتمع، الأمن السيبراني، تطبيقات الويب، جمع البيانات وتنقيتها، التحليل والتواصل، التعلم الآلي والذكاء الاصطناعي.<br>'+
     '• كل الأسئلة مكتوبة من الأول على المنهج، مش منقولة من امتحان ولا من كتاب إجابات، ومفيش فيها أي تسريب لامتحان حقيقي.<br>'+
     '• الدرجة هنا مؤشر تدريب مش نتيجة رسمية.'+
     '</div></div>';
  return h;
}

/* ---------- شاشة الاختبار ---------- */
function htmlExam(){
  var q=QS[S.i], pick=S.answers[S.i];
  var h='';
  var left=S.mode==='timed'?Math.max(0,Math.round((S.deadline-Date.now())/1000)):0;
  h+='<div class="card" style="padding:11px 13px">';
  h+='<div style="display:flex;align-items:center;justify-content:space-between;gap:8px">';
  h+='<span style="font-size:12px;font-weight:900;color:var(--muted)">سؤال '+ad(S.i+1)+' من '+ad(TOTAL)+'</span>';
  if(S.mode==='timed')h+='<span id="tfTimer" style="font-size:16px;font-weight:900;color:var(--gold2);font-variant-numeric:tabular-nums">'+mmss(left)+'</span>';
  else h+='<span style="font-size:11.5px;font-weight:900;color:var(--accent)">وضع التدريب — من غير وقت</span>';
  h+='</div>';
  h+='<div style="height:6px;background:var(--line2);border-radius:99px;margin-top:8px;overflow:hidden"><i id="tfProg" style="display:block;height:100%;width:'+Math.round((S.i+1)/TOTAL*100)+'%;background:var(--accent);border-radius:99px"></i></div>';
  h+='</div>';

  h+='<div class="card">';
  h+='<div style="font-size:10.5px;font-weight:900;color:var(--accent);background:var(--tint);border:1px solid var(--line);border-radius:999px;padding:3px 9px;display:inline-block;margin-bottom:8px">'+esc(q.t)+'</div>';
  h+='<div style="font-size:14.5px;font-weight:800;line-height:1.9;color:var(--text)">'+esc(q.q)+'</div>';
  if(q.code)h+='<pre dir="ltr" style="margin:10px 0 4px;padding:11px 12px;background:var(--field);border:1px solid var(--line);border-radius:12px;overflow-x:auto;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12.5px;line-height:1.75;color:var(--text);text-align:left">'+codeHTML(q.code)+'</pre>';
  h+='</div>';

  h+='<div class="optlist" id="tfOpts">';
  for(var i=0;i<q.o.length;i++){
    var on=pick===i;
    var cls='opt'+(on?' on':'');
    var extra='';
    if(S.feedback&&on&&i!==q.c)extra='border-color:var(--danger)';
    h+='<button class="'+cls+'" data-o="'+i+'" style="flex-direction:row;align-items:flex-start;gap:9px;'+(S.feedback?(i===q.c?'border-color:var(--accent);background:var(--tint);':''):'')+'">'+
       '<span style="font-size:12px;font-weight:900;color:var(--gold2);min-width:15px">'+LET[i]+'</span>'+
       '<span class="onm" style="font-weight:800;'+(q.oc?'font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;direction:ltr;text-align:left;':'')+'">'+esc(q.o[i])+'</span>'+
       (S.feedback&&i===q.c?'<span style="margin-inline-start:auto;color:var(--accent);font-weight:900">✓</span>':'')+
       (S.feedback&&on&&i!==q.c?'<span style="margin-inline-start:auto;color:var(--danger);font-weight:900">✗</span>':'')+
       '</button>';
  }
  h+='</div>';

  if(S.feedback){
    h+='<div class="card" style="background:var(--tint);border-color:var(--lineStrong);margin-bottom:12px">'+
       '<div style="font-size:12.5px;font-weight:900;color:var(--accent);margin-bottom:5px">ليه الإجابة الصح صح</div>'+
       '<div class="muted" style="color:var(--text)">'+rich(q.w)+'</div>';
    if(pick!=null&&pick!==q.c){
      h+='<div style="font-size:12.5px;font-weight:900;color:var(--danger);margin:10px 0 5px">ليه اختيارك غلط</div>'+
         '<div class="muted" style="color:var(--text)">'+rich(wrongWhy(q,pick))+'</div>';
    }
    h+='</div>';
  }

  h+='<div style="display:flex;gap:8px;margin-top:2px">';
  h+='<button class="btn ghost" id="tfPrev" '+(S.i===0?'disabled ':'')+'style="flex:1'+((S.i===0)?';opacity:.45':'')+'">السابق</button>';
  if(S.i<QS.length-1)h+='<button class="btn" id="tfNext" style="flex:1.4">التالي</button>';
  else h+='<button class="btn" id="tfSubmit" style="flex:1.4">سلّم واتصحح</button>';
  h+='</div>';

  if(S.mode==='timed'){
    var un=TOTAL-answeredCount();
    h+='<div class="muted" style="text-align:center;margin-top:10px;font-size:11px">جاوبت على '+ad(answeredCount())+' من '+ad(TOTAL)+(un?' · فاضل '+ad(un)+' بدون إجابة':'')+'</div>';
    if(S.i<QS.length-1)h+='<button class="btn ghost" id="tfSubmit2" style="width:100%;margin-top:8px;font-size:12px">سلّم دلوقتي واتصحح</button>';
  }
  return h;
}

/* ---------- شاشة النتيجة ---------- */
function htmlResult(){
  var sc=scoreOf(), pct=Math.round(sc/TOTAL*100);
  var used=S.usedSec!=null?S.usedSec:0;
  var h='';
  h+='<div class="card" style="text-align:center;padding:18px 13px">';
  h+='<div style="font-size:12px;font-weight:900;color:var(--muted)">نتيجتك</div>';
  h+='<div style="font-size:38px;font-weight:900;color:var(--teal);line-height:1.2;font-variant-numeric:tabular-nums">'+ad(sc)+' <span style="font-size:19px;color:var(--muted)">/ '+ad(TOTAL)+'</span></div>';
  h+='<div style="font-size:13px;font-weight:900;color:var(--gold2);margin-top:2px"><span style="display:inline-flex;flex-direction:row;align-items:baseline;gap:2px" dir="rtl"><span>'+ad(pct)+'</span><span>٪</span></span></div>';
  h+=(S.mode==='timed'?'<div class="muted" style="margin-top:6px">الوقت المستخدم: '+mmss(used)+' من '+ad(40)+' دقيقة</div>':'<div class="muted" style="margin-top:6px">وضع التدريب — من غير وقت</div>');
  h+='<div class="muted" style="margin-top:8px;font-size:11.5px">'+(sc>=16?'مستوى قوي. راجع الأخطاء تحت وثبّت النقطة اللي وقعت فيها.':sc>=11?'أساس كويس، وفيه نقط محددة محتاجة مراجعة.':'البداية إنك تشوف تفسير كل سؤال، وبعدين تعيد المحاولة.')+'</div>';
  h+='</div>';

  h+='<div style="display:flex;gap:8px;margin-bottom:12px">'+
     '<button class="btn" id="tfAgain" style="flex:1">حاول تاني</button>'+
     '<button class="btn ghost" id="tfHome" style="flex:1">رجوع</button></div>';

  h+='<div class="card"><div class="ttl">تصحيح كل سؤال</div><div class="muted" style="font-size:11.5px">تحت كل سؤال: إجابتك، الإجابة الصح، وليه كل واحدة صح أو غلط.</div></div>';

  for(var i=0;i<QS.length;i++){
    var q=QS[i], pick=S.answers[i];
    var ok=pick===q.c;
    h+='<div class="card" style="padding:12px">';
    h+='<div style="display:flex;align-items:center;gap:7px;margin-bottom:7px">'+
       '<span style="font-size:11px;font-weight:900;color:var(--cardHi);background:'+(ok?'var(--accent)':'var(--danger)')+';border-radius:999px;padding:2px 8px">'+ad(i+1)+'</span>'+
       '<span style="font-size:11px;font-weight:800;color:var(--muted)">'+esc(q.t)+'</span>'+
       '<span style="margin-inline-start:auto;font-size:12px;font-weight:900;color:'+(ok?'var(--accent)':'var(--danger)')+'">'+(ok?'صح ✓':(pick==null?'مختارتش':'غلط ✗'))+'</span></div>';
    h+='<div style="font-size:13px;font-weight:800;line-height:1.85;color:var(--text)">'+esc(q.q)+'</div>';
    if(q.code)h+='<pre dir="ltr" style="margin:8px 0 6px;padding:9px 10px;background:var(--field);border:1px solid var(--line);border-radius:10px;overflow-x:auto;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11.5px;line-height:1.7;text-align:left;color:var(--text)">'+codeHTML(q.code)+'</pre>';
    if(pick!=null){
      h+='<div style="font-size:12.5px;line-height:1.8;margin-top:5px"><b style="color:var(--muted)">إجابتك: </b><span style="color:'+(ok?'var(--accent)':'var(--danger)')+';font-weight:800;'+(q.oc?'font-family:ui-monospace,Menlo,Consolas,monospace;direction:ltr;display:inline-block':'')+'">'+esc(q.o[pick])+'</span></div>';
    }else{
      h+='<div style="font-size:12.5px;margin-top:5px;color:var(--danger);font-weight:800">إجابتك: مختارتش</div>';
    }
    h+='<div style="font-size:12.5px;line-height:1.8;margin-top:3px"><b style="color:var(--muted)">الصح: </b><span style="color:var(--accent);font-weight:800;'+(q.oc?'font-family:ui-monospace,Menlo,Consolas,monospace;direction:ltr;display:inline-block':'')+'">'+esc(q.o[q.c])+'</span></div>';
    h+='<div style="margin-top:8px;padding:9px 10px;background:var(--tint);border:1px solid var(--line);border-radius:11px">'+
       '<div style="font-size:11.5px;font-weight:900;color:var(--accent);margin-bottom:3px">ليه الصح صح</div>'+
       '<div style="font-size:12.5px;line-height:1.8;color:var(--text)">'+rich(q.w)+'</div>'+
       (pick!=null&&pick!==q.c?'<div style="font-size:11.5px;font-weight:900;color:var(--danger);margin:8px 0 3px">ليه اختيارك غلط</div><div style="font-size:12.5px;line-height:1.8;color:var(--text)">'+rich(wrongWhy(q,pick))+'</div>':'')+
       '</div>';
    h+='</div>';
  }
  return h;
}

function html(){
  if(S.screen==='exam')return htmlExam();
  if(S.screen==='result')return htmlResult();
  return htmlHome();
}

/* ---------- الحركة ---------- */
function stopTimer(){if(timerId){clearInterval(timerId);timerId=null}}
function paint(){
  var v=document.getElementById('view');
  if(!v)return;
  v.innerHTML=html();
  bindInner();
}
function startExam(mode){
  S.mode=mode;S.answers={};S.i=0;S.started=Date.now();S.feedback=false;S.screen='exam';
  S.deadline=mode==='timed'?Date.now()+LIMIT*1000:0;
  saveExam();paint();window.scrollTo(0,0);
}
function finish(auto){
  stopTimer();
  var used=S.mode==='timed'?Math.min(LIMIT,Math.round((Date.now()-S.started)/1000)):0;
  S.usedSec=used;S.screen='result';S.feedback=false;
  if(S.mode==='timed'){addHist({t:Date.now(),s:scoreOf(),n:TOTAL,sec:used})}
  clearExam();paint();window.scrollTo(0,0);
}
function pick(i){
  S.answers[S.i]=i;
  if(S.mode==='practice')S.feedback=true;
  saveExam();paint();
}
function go(i){
  if(i<0||i>=QS.length)return;
  S.i=i;S.feedback=(S.mode==='practice'&&S.answers[i]!=null);
  saveExam();paint();window.scrollTo(0,0);
}

function bindInner(){
  var g=function(id){return document.getElementById(id)};
  var b;
  if((b=g('tfStart')))b.onclick=function(){startExam('timed')};
  if((b=g('tfPractice')))b.onclick=function(){startExam('practice')};
  if((b=g('tfResume')))b.onclick=function(){S.screen='exam';paint();window.scrollTo(0,0)};
  if((b=g('tfDrop')))b.onclick=function(){clearExam();S.screen='home';S.answers={};S.mode='timed';paint()};
  if((b=g('tfPrev')))b.onclick=function(){go(S.i-1)};
  if((b=g('tfNext')))b.onclick=function(){go(S.i+1)};
  if((b=g('tfSubmit')))b.onclick=function(){finish(false)};
  if((b=g('tfSubmit2')))b.onclick=function(){
    if(b.getAttribute('data-armed')==='1'){finish(false);return}
    b.setAttribute('data-armed','1');b.textContent='متأكد؟ دوس تاني للتسليم';
  };
  if((b=g('tfAgain')))b.onclick=function(){startExam(S.mode)};
  if((b=g('tfHome')))b.onclick=function(){S.screen='home';paint();window.scrollTo(0,0)};

  var opts=document.querySelectorAll('#tfOpts .opt');
  [].forEach.call(opts,function(el){
    el.onclick=function(){
      if(S.feedback&&S.answers[S.i]!=null)return;
      pick(parseInt(el.getAttribute('data-o'),10));
    };
  });

  stopTimer();
  if(S.screen==='exam'&&S.mode==='timed'){
    var left=Math.max(0,Math.round((S.deadline-Date.now())/1000));
    if(left<=0){finish(true);return}
    timerId=setInterval(function(){
      var el=document.getElementById('tfTimer');
      if(!el){stopTimer();return}
      var l=Math.max(0,Math.round((S.deadline-Date.now())/1000));
      el.textContent=mmss(l);
      if(l<=0){stopTimer();finish(true)}
    },1000);
  }
}

/* ---------- التسجيل في التطبيق ---------- */
window.ROZ_TOFAS_RESET=function(){clearExam();S={screen:'home',mode:'timed',answers:{},i:0,deadline:0,started:0,feedback:false};paint()};
window.ROZ_TOOLS.push({id:'tofas',name:'تدريب البرمجة',cat:'thaqafa',
  icon:'<path d="M8.2 4.2l2 2L5.8 12l4.4 5.8-2 2L2 12zM15.8 4.2L22 12l-6.2 7.8-2-2L18.2 12l-4.4-5.8z"/>',
  render:function(){
    if(!loadExam()){S.screen='home';S.answers={};S.i=0;S.mode='timed'}
    return html();
  },
  bind:function(){
    if(S.screen==='exam'&&S.mode==='timed'&&S.deadline&&Date.now()>S.deadline){finish(true);return}
    bindInner();
  }});
})();
