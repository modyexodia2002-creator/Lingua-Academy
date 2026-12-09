/* Lingua Academy: rewritten grammar for level A1 (5 units each for English and French).
   Merged into window.LINGUA_COURSE_DATA before the app starts. Each part:
   title, arabicTitle, rule, form (comma-separated chips), example(+Ar), example2(+Ar), mistake{wrong,right,note}, tip */
(function(){
 const D=window.LINGUA_COURSE_DATA;if(!D)return;
 const P=(title,arabicTitle,rule,form,example,exampleAr,example2,example2Ar,wrong,right,note,tip)=>({title,arabicTitle,rule,form,example,exampleAr,example2,example2Ar,mistake:{wrong,right,note},tip:tip||""});
 const EN={
  0:[
   P("Verb to be","فعل to be (الإثبات)","to be معناه «يكون». بنستخدمه نقول مين إحنا ومن فين وبنشتغل إيه. شكله بيتغير حسب الشخص: am مع I، وis مع he/she/it، وare مع you/we/they.","I am, you are, he/she/it is, we/they are","She is from Egypt.","هي من مصر.","I am a student.","أنا طالب.","I is a student.","I am a student.","مع I نستخدم am بس، مهما كان اللي بعدها.","في الكلام السريع بنختصر: I’m, you’re, he’s, she’s, we’re, they’re."),
   P("Negative and questions","النفي والسؤال","للنفي حط not بعد am/is/are. وللسؤال بنقدّم am/is/are على الفاعل. مفيش do مع to be.","I am not, he/she is not, you are not, Are you…?, Is she…?","Are you from Egypt?","هل أنت من مصر؟","No, I am not. I am from Jordan.","لا، أنا مش مصري. أنا من الأردن.","Do you are from Egypt?","Are you from Egypt?","to be بيشتغل لوحده في السؤال والنفي من غير do.","الرد المختصر: Yes, I am. / No, I’m not."),
   P("Question words","كلمات السؤال","حط كلمة السؤال في الأول (What, Where, Who, How old) وبعدها am/is/are ثم الفاعل.","What is…?, Where are…?, How old is…?","Where are you from?","أنت منين؟","How old is your brother?","أخوك عمره كام؟","Where you are from?","Where are you from?","بعد كلمة السؤال الفعل بييجي قبل الفاعل.","What is your name? بتتقصر لـ What’s your name?")
  ],
  1:[
   P("Possessive adjectives","صفات الملكية","بتيجي قبل الاسم علشان توضح ده بتاع مين. وبتتغير حسب صاحب الحاجة مش حسب الاسم اللي بعدها.","my, your, his, her, our, their","This is my brother.","ده أخويا.","Her house has a garden.","بيتها فيه جنينة.","Sara loves his brother.","Sara loves her brother.","his للمذكر وher للمؤنث، حسب صاحب الحاجة (سارة مؤنث).","my مش me: I love my family."),
   P("have / has","have و has","بنستخدمهم نقول إن حد عنده حاجة. have مع I/you/we/they، وhas مع he/she/it.","I/you/we/they have, he/she/it has","We have a big house.","عندنا بيت كبير.","My father has two brothers.","أبويا عنده أخوين.","He have a car.","He has a car.","مع he/she/it لازم has.","في النفي: He doesn’t have a car."),
   P("Possession with ’s","الملكية بـ ’s","بنزوّد ’s بعد اسم الشخص علشان نقول إن الحاجة بتاعته: Omar’s room يعني أوضة عمر.","Omar’s room, my mother’s kitchen","This is Omar’s room.","دي أوضة عمر.","Where is Sara’s bag?","شنطة سارة فين؟","This is Omar room.","This is Omar’s room.","من غير ’s الجملة ناقصة ومش بتوضح الملكية.","")
  ],
  2:[
   P("Present simple","المضارع البسيط","بنستخدمه للعادات والحاجات اللي بتتكرر كل يوم. بنستخدم الفعل زي ما هو مع I/you/we/they.","I wake, you work, we study, they play","I wake up at seven.","بصحى الساعة سبعة.","They work in a bank.","هما بيشتغلوا في بنك.","I am wake up at seven.","I wake up at seven.","مفيش am/is/are قبل الفعل العادي في المضارع البسيط.","كلمات بتساعدك: every day, usually, always, never."),
   P("he / she / it + s","s مع he و she و it","مع he/she/it بنزوّد s آخر الفعل: works. لو الفعل بينتهي بـ s أو sh أو ch أو x أو o بنزوّد es: watches, goes. وstudy بتبقى studies.","he works, she studies, it goes","She works in a hospital.","هي بتشتغل في مستشفى.","He watches TV at night.","هو بيتفرج على التلفزيون بالليل.","She work in a hospital.","She works in a hospital.","s علامة المفرد الغايب، ولازم تتحط.","في النفي والسؤال بنستخدم does والفعل يرجع من غير s: She doesn’t work."),
   P("at + time","at مع الساعة","بنستخدم at مع الساعة بالظبط: at seven, at half past eight, at noon.","at seven, at half past eight, at noon","The class starts at nine.","الحصة بتبدأ الساعة تسعة.","I have lunch at two o’clock.","بتغدى الساعة اتنين.","I wake up in seven.","I wake up at seven.","الساعة بالظبط ← at، مش in.","مع الأيام on (on Monday)، ومع الصبح والمساء in (in the morning).")
  ],
  3:[
   P("Countable and uncountable","معدود وغير معدود","المعدود نقدر نعده: an apple, two apples. غير المعدود مش بنعده ومالوش جمع زي rice و water و bread.","an apple, two apples / some rice, some water","I eat an apple every day.","باكل تفاحة كل يوم.","I drink water every day.","بشرب مية كل يوم.","I want two rices.","I want some rice.","rice غير معدود، فمفيش s ولا رقم قبله.","مع غير المعدود: a bottle of water, a piece of bread."),
   P("some and any","some و any","some في الإثبات: I have some bread. any في النفي والسؤال: I don’t have any bread. / Do you have any water?","some (+), not any (−), any (?)","Do you have any water?","هل عندك مية؟","I have some bread.","عندي شوية عيش.","I don’t have some milk.","I don’t have any milk.","في النفي بنستخدم any مش some.","في الطلب المؤدب بنستخدم some: Would you like some tea?"),
   P("would like","would like للطلب المؤدب","I would like طريقة مؤدبة للطلب، أحسن من I want. وبتتختصر I’d like.","I would like, Would you like…?","I would like some rice, please.","لو سمحت، عايز شوية رز.","Would you like some tea?","تحب شاي؟","I would to like a coffee.","I would like a coffee.","would like كتلة واحدة، ومفيش to قبل like.","ضيف please في الآخر علشان تبقى أدب أكتر.")
  ],
  4:[
   P("There is / There are","There is و There are","معناهم «فيه / يوجد». There is للمفرد وغير المعدود، وThere are للجمع.","There is a bank, There are two banks","There is a pharmacy near my house.","فيه صيدلية قريبة من بيتي.","There are two parks in the city.","فيه حديقتين في المدينة.","There is two parks.","There are two parks.","الجمع ← are.","السؤال: Is there a bank near here?"),
   P("Prepositions of place","حروف المكان","بتحدد مكان الحاجة: next to (جنب)، opposite (قصاد)، between (بين)، behind (ورا)، in front of (قدام)، near (قريب من).","next to, opposite, between, behind, near","The bank is next to the pharmacy.","البنك جنب الصيدلية.","The school is opposite the park.","المدرسة قصاد الحديقة.","The bank is in next to the pharmacy.","The bank is next to the pharmacy.","next to كلمة مركبة ومتحتاجش in أو on قبلها.",""),
   P("Imperatives","الأمر (الاتجاهات)","الأمر بنبدأه بالفعل مباشرة من غير فاعل: Go, Turn, Cross. وللنهي حط Don’t قبل الفعل.","Go straight, Turn left, Turn right, Don’t turn","Turn left at the bank.","لف شمال عند البنك.","Go straight and cross the street.","امشي على طول واعبر الشارع.","You go straight.","Go straight.","في الاتجاهات بنبدأ بالفعل على طول من غير you.","للتأدب ضيف please: Turn left, please.")
  ]
 };
 const FR={
  0:[
   P("Le verbe être","الفعل être (يكون)","être معناه «يكون». بيتصرف حسب الشخص: je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont.","je suis, tu es, il/elle est, nous sommes, vous êtes, ils sont","Je suis égyptienne.","أنا مصرية.","Nous sommes étudiants.","إحنا طلاب.","Je es étudiant.","Je suis étudiant.","je ← suis، وtu ← es.","tu مع صاحبك، وvous مع الكبير أو في الكلام الرسمي."),
   P("S’appeler","s’appeler (اسمه كذا)","للتعريف بالاسم بنقول je m’appelle ومعناها «اسمي». وبنسأل: Comment tu t’appelles ?","je m’appelle, tu t’appelles, il/elle s’appelle","Je m’appelle Lina.","اسمي لينا.","Comment tu t’appelles ?","اسمك إيه؟","Je suis appelle Lina.","Je m’appelle Lina.","s’appeler فعل انعكاسي، ومبنستخدمش être معاه.",""),
   P("La négation","النفي ne … pas","للنفي بنحط ne قبل الفعل وpas بعده. وne بتبقى n’ قبل حرف متحرك: tu n’es pas.","ne … pas: je ne suis pas, tu n’es pas","Je ne suis pas étudiante.","أنا مش طالبة.","Il n’est pas français.","هو مش فرنسي.","Je suis pas étudiante.","Je ne suis pas étudiante.","في الكتابة لازم ne قبل الفعل، رغم إن الناس بتحذفها في الكلام السريع.","")
  ],
  1:[
   P("Les articles définis","أدوات التعريف","le للمذكر، la للمؤنث، les للجمع. وقبل حرف متحرك أو h بنقول l’ للمذكر والمؤنث.","le père, la mère, les parents, l’oncle","Le père de Lina travaille.","أبو لينا بيشتغل.","Les parents sont à la maison.","الوالدين في البيت.","Le mère","La mère","mère مؤنثة فنستخدم la.","لازم تحفظ مع كل اسم جديد هو مذكر ولا مؤنث."),
   P("Les adjectifs possessifs","صفات الملكية","mon/ton/son للمذكر، وma/ta/sa للمؤنث، وmes/tes/ses للجمع. بتتغير حسب الاسم اللي بعدها، مش حسب صاحب الحاجة.","mon père, ma mère, mes parents","Ma sœur habite avec mes parents.","أختي ساكنة مع والديّ.","Mon frère est grand.","أخويا طويل.","Mon mère est enseignante.","Ma mère est enseignante.","مع الاسم المؤنث نستخدم ma.","قبل اسم مؤنث يبدأ بحرف متحرك نقول mon: mon amie.")
  ],
  2:[
   P("Il y a","il y a (فيه / يوجد)","il y a معناها «فيه». بتتقال للمفرد والجمع من غير ما تتغير.","il y a un salon, il y a des chaises","Il y a une table dans la cuisine.","فيه ترابيزة في المطبخ.","Il y a deux chambres.","فيه أوضتين نوم.","Il y a sont deux chambres.","Il y a deux chambres.","il y a ثابتة ومبتتصرفش مع الجمع.","السؤال: Est-ce qu’il y a un balcon ?"),
   P("Les articles indéfinis","أدوات التنكير","un للمذكر، وune للمؤنث، وdes للجمع. بنستخدمهم لما نذكر حاجة لأول مرة.","un salon, une cuisine, des chaises","Nous avons une cuisine.","عندنا مطبخ.","Il y a un canapé.","فيه كنبة.","Une salon","Un salon","salon مذكر فنقول un.",""),
   P("Les prépositions de lieu","حروف المكان","dans (جوه)، sur (على)، sous (تحت)، devant (قدام)، derrière (ورا)، à côté de (جنب)، près de (قريب من).","dans, sur, sous, devant, derrière, à côté de","Le livre est sur la table.","الكتاب على الترابيزة.","Le chat est sous le lit.","القطة تحت السرير.","Le livre est en la table.","Le livre est sur la table.","«على» بالفرنسي sur، مش en.","")
  ],
  3:[
   P("Les verbes en -er","أفعال المجموعة الأولى","شيل -er من آخر الفعل وزوّد النهاية حسب الشخص: e, es, e, ons, ez, ent.","je travaille, tu travailles, nous travaillons, ils travaillent","Je travaille le matin.","بشتغل الصبح.","Nous étudions le soir.","بنذاكر بالليل.","Je travaillons le matin.","Je travaille le matin.","النهاية ons خاصة بـ nous بس.","النهايات e / es / ent بتتنطق نفس النطق تقريبًا."),
   P("Les verbes pronominaux","الأفعال الانعكاسية","بنحط ضمير انعكاسي قبل الفعل: me, te, se, nous, vous, se. زي se lever (يصحى) وse coucher (ينام).","je me lève, tu te lèves, il se lève, nous nous levons","Je me lève à sept heures.","بصحى الساعة سبعة.","Il se couche à dix heures.","هو بينام الساعة عشرة.","Je lève à sept heures.","Je me lève à sept heures.","لازم الضمير me قبل الفعل.",""),
   P("L’heure","الساعة","نقول Il est + الرقم + heures. ونزوّد et quart (وربع) أو et demie (ونص) أو moins le quart (إلا ربع).","il est sept heures, sept heures et quart, sept heures et demie","Il est sept heures et demie.","الساعة سبعة ونص.","Le cours commence à huit heures.","الحصة بتبدأ الساعة تمانية.","Il est sept heure.","Il est sept heures.","heures بتتجمع بعد أي رقم أكبر من واحد.","")
  ],
  4:[
   P("Les articles partitifs","أدوات التجزئة","du للمذكر، وde la للمؤنث، وde l’ قبل حرف متحرك، وdes للجمع. بنستخدمهم للكمية غير المحددة من الأكل والشرب.","du pain, de la salade, de l’eau, des légumes","Je prends du pain.","باخد عيش.","Elle mange de la soupe.","هي بتاكل شوربة.","Je bois du eau.","Je bois de l’eau.","eau بتبدأ بحرف متحرك فنقول de l’.","في النفي: Je ne mange pas de pain."),
   P("Vouloir et prendre","vouloir و prendre","je voudrais أدب من je veux. وprendre معناها «يطلب / ياخد»: je prends, tu prends, il prend, nous prenons.","je voudrais, je veux, je prends, nous prenons","Je voudrais une salade, s’il vous plaît.","عايز سلطة لو سمحت.","Nous prenons un café.","هنطلب قهوة.","Il prends un café.","Il prend un café.","مع il/elle بنشيل s: il prend.","ضيف s’il vous plaît في الآخر علشان تبقى مؤدب.")
  ]
 };

 /* hand-written quick checks (null = no quick check for that part) */
 const q=(q,a,o,hint)=>({q,a,o,hint:hint||""});
 const QEN={0:[undefined,q("___ you from Egypt?","Are",["Are","Is","Do"]),q("___ are you from?","Where",["Where","What","Who"])],
  1:[q("Sara loves ___ brother.","her",["his","her","their"],"سارة بنت"),q("We ___ a big house.","have",["have","has","having"]),null],
  2:[q("They ___ in a bank.","work",["work","works","working"]),q("She ___ in a hospital.","works",["work","works","working"]),q("The class starts ___ nine.","at",["at","in","on"])],
  3:[q("I eat ___ apple every day.","an",["an","some","two"]),q("I don’t have ___ milk.","any",["any","some","an"]),q("I ___ like a coffee, please.","would",["would","want","am"])],
  4:[q("There ___ two parks in the city.","are",["is","are","am"]),q("The bank is ___ to the pharmacy.","next",["next","in","at"]),q("___ left at the bank.","Turn",["Turn","You turn","Turning"])]};
 const QFR={0:[undefined,undefined,q("Je ne suis ___ étudiante.","pas",["pas","ne","non"])],
  1:[q("___ mère de Lina travaille.","La",["La","Le","Les"]),q("___ sœur habite avec mes parents.","Ma",["Ma","Mon","Mes"])],
  2:[q("Il y a ___ chaises dans la cuisine.","des",["des","un","une"]),q("Nous avons ___ cuisine.","une",["un","une","des"]),q("Le livre est ___ la table.","sur",["sur","sous","dans"],"الكتاب على الترابيزة")],
  3:[q("Nous ___ le matin.","travaillons",["travaille","travaillons","travaillez"]),q("Je ___ lève à sept heures.","me",["me","te","se"]),null],
  4:[q("Je mange ___ pain.","du",["du","de la","des"]),q("Il ___ un café.","prend",["prend","prends","prenons"])]};
 const attach=(units,map)=>Object.keys(map).forEach(i=>{const ps=units&&units[i]&&units[i].grammarParts;if(ps)map[i].forEach((v,j)=>{if(ps[j])ps[j].quiz=v;});});
 const apply=(units,map)=>Object.keys(map).forEach(i=>{if(units&&units[i])units[i].grammarParts=map[i];});
 apply(D.englishUnits,EN);apply(D.frenchUnits,FR);
 attach(D.englishUnits,QEN);attach(D.frenchUnits,QFR);
})();
