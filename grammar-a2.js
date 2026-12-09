/* Lingua Academy: rewritten grammar for level A2 (units 5-9, English and French). Same format as grammar-a1.js. */
(function(){
 const D=window.LINGUA_COURSE_DATA;if(!D)return;
 const P=(title,arabicTitle,rule,form,example,exampleAr,example2,example2Ar,wrong,right,note,tip)=>({title,arabicTitle,rule,form,example,exampleAr,example2,example2Ar,mistake:{wrong,right,note},tip:tip||""});
 const q=(q,a,o,hint)=>({q,a,o,hint:hint||""});
 const EN={
  5:[
   P("Comparatives","المقارنة","للمقارنة بين اتنين: الصفة القصيرة + er + than (cheaper than). الصفة الطويلة نحط قبلها more (more expensive than). وفيه شواذ: good ← better، bad ← worse.","cheap → cheaper than, expensive → more expensive than, good → better than","This jacket is cheaper than that one.","الجاكيت ده أرخص من ده.","The blue shirt is more expensive than the red one.","القميص الأزرق أغلى من الأحمر.","This bag is more cheap than that one.","This bag is cheaper than that one.","الصفة القصيرة بنزوّد لها er ومبنستخدمش more.","الصفة اللي بتنتهي بـ y بتتغير: easy → easier, happy → happier."),
   P("How much / How many","How much و How many","how much مع غير المعدود ومع الأسعار. how many مع المعدود.","How much is…?, How much water?, How many shirts?","How much is this jacket?","الجاكيت ده بكام؟","How many bags do you want?","عايز كام شنطة؟","How many money do you have?","How much money do you have?","money غير معدود، فنستخدم how much.",""),
   P("this / that / these / those","this و that و these و those","this وthese للحاجة القريبة منك (مفرد وجمع). that وthose للحاجة البعيدة.","this, these, that, those","I like this shirt, but I don’t like those shoes.","عاجبني القميص ده، بس مش عاجبني الجزم اللي هناك.","How much are these socks?","الشرابات دي بكام؟","These shirt is nice.","This shirt is nice.","these مع الجمع، وthis مع المفرد.","")
  ],
  6:[
   P("Should / shouldn’t","should و shouldn’t","للنصيحة: should + الفعل من غير to. وللنفي shouldn’t.","You should rest, You shouldn’t smoke, Should I go?","You should drink more water.","المفروض تشرب مية أكتر.","He shouldn’t eat so much sugar.","ميصحش ياكل سكر كتير.","You should to see a doctor.","You should see a doctor.","بعد should الفعل بييجي على طول من غير to.","should ثابتة: مفيش s مع he/she. She should rest."),
   P("have got","have got (عنده)","have got معناها عنده، وبنستخدمها كتير مع الأعراض. have مع I/you/we/they، وhas مع he/she/it.","I/you/we/they have got, he/she/it has got","I have got a headache.","عندي صداع.","She has got a fever.","عندها حرارة.","She have got a fever.","She has got a fever.","مع she لازم has.","بتتقصر: I’ve got / She’s got."),
   P("Imperatives for advice","الأمر للنصيحة","للنصيحة المباشرة بنبدأ بالفعل: Rest, Drink water. وللنهي بنقول Don’t + فعل.","Rest, Drink water, Don’t work today","Drink water and rest.","اشرب مية وارتاح.","Don’t go to work today.","متروحش الشغل النهارده.","Don’t to go to work.","Don’t go to work.","بعد Don’t الفعل من غير to.","")
  ],
  7:[
   P("Past simple: regular verbs","الماضي البسيط: الأفعال المنتظمة","بنزوّد ed للفعل: visit ← visited. لو الفعل بينتهي بـ e بنزوّد d بس: live ← lived. وstudy ← studied.","visit → visited, live → lived, study → studied","We visited the coast last summer.","زرنا الساحل الصيف اللي فات.","She studied English in London.","هي درست إنجليزي في لندن.","We visit the coast last summer.","We visited the coast last summer.","الحاجة اللي حصلت وخلصت في الماضي بتاخد الشكل الماضي.","نطق ed: ممكن /t/ أو /d/ أو /ɪd/ حسب آخر الفعل."),
   P("Past simple: irregular verbs","الماضي البسيط: الأفعال الشاذة","فيه أفعال ماضيها شكل مختلف تمامًا ولازم تحفظه: go ← went, buy ← bought, see ← saw, eat ← ate.","go → went, buy → bought, see → saw, eat → ate","We bought a small souvenir.","اشترينا هدية تذكارية صغيرة.","I went to Alexandria last year.","رحت إسكندرية السنة اللي فاتت.","I goed to Alexandria.","I went to Alexandria.","ماضي go هو went مش goed.",""),
   P("Negatives and questions with did","النفي والسؤال مع did","للنفي didn’t + الفعل الأصلي. وللسؤال Did + الفاعل + الفعل الأصلي؟ والفعل بيرجع لشكله العادي.","I didn’t go, Did you visit…?","Did you enjoy the trip?","استمتعت بالرحلة؟","We didn’t buy anything.","ما اشترناش حاجة.","Did you went to the beach?","Did you go to the beach?","بعد did الفعل بيرجع لشكله الأصلي.",""),
   P("Time expressions","تعبيرات الزمن","للماضي بنستخدم: yesterday, last week, last summer, two days ago, in 2020. وago بتيجي بعد المدة.","yesterday, last summer, two days ago, in 2020","We arrived two days ago.","وصلنا من يومين.","I visited Cairo last summer.","زرت القاهرة الصيف اللي فات.","We arrived before two days.","We arrived two days ago.","«من يومين» بالإنجليزي two days ago.","")
  ],
  8:[
   P("be going to","be going to للخطط","للخطط والنوايا: am/is/are + going to + الفعل.","I am going to, she is going to, they are going to","We are going to take the next train.","هنركب القطر اللي بعده.","I am going to visit my aunt tomorrow.","هزور عمتي بكرة.","We going to take the train.","We are going to take the train.","لازم am/is/are قبل going to.",""),
   P("Present continuous for arrangements","المضارع المستمر للترتيبات","لترتيب مؤكد في المستقبل القريب (فيه معاد أو حجز) بنستخدم am/is/are + فعل ing.","I am meeting, she is flying, we are leaving","We are leaving at six tomorrow.","هنمشي الساعة ستة بكرة.","She is flying to Dubai on Friday.","هي مسافرة دبي يوم الجمعة.","We leaving at six tomorrow.","We are leaving at six tomorrow.","لازم am/is/are قبل الفعل اللي فيه ing.",""),
   P("Timetables: present simple","المواعيد الثابتة","للمواعيد الثابتة زي القطر والباص بنستخدم المضارع البسيط.","The train leaves at eight, The bus arrives at nine","The train leaves at eight.","القطر بيمشي الساعة تمانية.","The bus arrives at nine.","الباص بيوصل الساعة تسعة.","The train is leave at eight.","The train leaves at eight.","مفيش is قبل الفعل في المضارع البسيط.","")
  ],
  9:[
   P("like / love / enjoy + -ing","like و love و enjoy مع ing","بعد like وlove وenjoy بنستخدم الفعل + ing للكلام عن الهوايات.","like swimming, love reading, enjoy cycling","I enjoy cycling.","بستمتع بركوب العجل.","She loves reading books.","هي بتحب قراءة الكتب.","I enjoy to cycle.","I enjoy cycling.","enjoy دايمًا بعدها ing.","like وlove ممكن بعدهم to + فعل كمان، لكن enjoy لأ."),
   P("want to","want to (عايز)","want + to + الفعل: عايز أعمل حاجة.","I want to learn, she wants to join","I want to learn guitar.","عايز أتعلم جيتار.","He wants to join a club.","هو عايز ينضم لنادي.","I want learn guitar.","I want to learn guitar.","لازم to بين want والفعل.","مع he/she/it: wants."),
   P("Frequency adverbs","ظروف التكرار","always, usually, often, sometimes, never بتيجي قبل الفعل الأساسي وبعد to be.","always, usually, often, sometimes, never","I usually play football on Fridays.","غالبًا ألعب كورة يوم الجمعة.","She is never late.","هي عمرها ما بتتأخر.","I play usually football.","I usually play football.","الظرف قبل الفعل الأساسي، مش بعده.","")
  ]
 };
 const QEN={
  5:[q("This phone is ___ than that one.","cheaper",["cheaper","more cheap","cheapest"]),q("How ___ apples do you want?","many",["many","much","more"]),q("___ shoes are very comfortable.","These",["This","These","That"],"الجزم قريبة منك")],
  6:[q("She should ___ a doctor.","see",["see","sees","to see"]),q("He ___ got a cold.","has",["has","have","is"]),q("___ eat too much sugar.","Don’t",["Don’t","Not","No"])],
  7:[q("I ___ my friends yesterday.","visited",["visited","visit","visiting"]),q("We ___ to the beach last summer.","went",["went","goed","go"]),q("She didn’t ___ the museum.","visit",["visit","visited","visits"]),q("I visited Cairo three years ___.","ago",["ago","before","last"])],
  8:[q("She ___ going to travel by bus.","is",["is","are","am"]),q("They ___ leaving at six.","are",["are","is","am"]),q("The bus ___ at nine.","arrives",["arrives","arrive","arriving"])],
  9:[q("I enjoy ___ football.","playing",["playing","play","to play"]),q("I want ___ swim.","to",["to","for","at"]),null]
 };
 const FR={
  5:[
   P("Le verbe aller","الفعل aller (يروح)","aller معناه «يروح». بيتصرف: je vais, tu vas, il va, nous allons, vous allez, ils vont.","je vais, tu vas, il va, nous allons, vous allez, ils vont","Je vais à la gare.","رايح المحطة.","Nous allons au marché.","رايحين السوق.","Je va à la gare.","Je vais à la gare.","je ← vais.",""),
   P("Le verbe venir","الفعل venir (يجي)","venir معناه «يجي»، وvenir de + مكان معناها «جاي من». je viens, tu viens, il vient, nous venons, vous venez, ils viennent.","je viens, tu viens, il vient, nous venons","Je viens d’Égypte.","أنا جاي من مصر.","Elle vient de la gare.","هي جاية من المحطة.","Il viens de Paris.","Il vient de Paris.","مع il/elle بنشيل s: il vient.",""),
   P("à, au, aux","à و au و aux","à + la للمؤنث، وà l’ قبل حرف متحرك. وau بدل à + le للمذكر. وaux بدل à + les للجمع.","à la gare, au marché, aux toilettes, à l’hôpital","Je vais au marché.","رايح السوق.","Nous allons à la banque.","رايحين البنك.","Je vais à le marché.","Je vais au marché.","à + le بيتحولوا لـ au.","للاتجاهات: tourner à gauche, à droite, tout droit.")
  ],
  6:[
   P("Les adjectifs démonstratifs","أسماء الإشارة","ce للمذكر، وcet قبل حرف متحرك، وcette للمؤنث، وces للجمع. معناهم: ده / دي / دول.","ce pantalon, cet anorak, cette chemise, ces chaussures","Cette chemise est jolie.","القميص ده حلو.","J’aime ces chaussures.","عاجبني الجزم دي.","Ce chemise est jolie.","Cette chemise est jolie.","chemise مؤنثة فنستخدم cette.",""),
   P("Le comparatif","المقارنة","plus + صفة + que معناها أكتر، وmoins + صفة + que أقل، وaussi + صفة + que زي. وbon بيبقى meilleur.","plus cher que, moins cher que, aussi cher que","Cette chemise est moins chère que le pantalon.","القميص ده أرخص من البنطلون.","Ce manteau est plus grand que ce pull.","المعطف ده أكبر من البلوفر ده.","Cette chemise est plus chère de le pantalon.","Cette chemise est plus chère que le pantalon.","المقارنة بـ que مش de.","")
  ],
  7:[
   P("Avoir mal à","avoir mal à (عنده ألم)","بنقول عندي ألم في… بـ avoir mal à + العضو. à la للمؤنث، وau للمذكر، وaux للجمع، وà l’ قبل حرف متحرك.","j’ai mal à la tête, j’ai mal au dos, j’ai mal aux pieds","J’ai mal à la tête.","عندي صداع.","Il a mal au dos.","هو عنده ألم في ضهره.","J’ai mal à le dos.","J’ai mal au dos.","à + le بيتحولوا لـ au.",""),
   P("Le verbe devoir","الفعل devoir (لازم)","devoir معناه «لازم / المفروض» وبييجي بعده الفعل مباشرة: je dois, tu dois, il doit, nous devons, vous devez, ils doivent.","je dois, tu dois, il doit, nous devons, vous devez, ils doivent","Je dois me reposer.","لازم أرتاح.","Vous devez boire de l’eau.","لازم تشربوا مية.","Je dois de me reposer.","Je dois me reposer.","بعد devoir الفعل بييجي على طول.",""),
   P("Il faut","il faut (لازم)","il faut + فعل أو اسم معناها «لازم» بشكل عام. ومبتتصرفش، دايمًا بـ il.","il faut boire, il faut du repos","Il faut boire beaucoup d’eau.","لازم نشرب مية كتير.","Il faut aller chez le médecin.","لازم نروح للدكتور.","Je faut boire de l’eau.","Il faut boire de l’eau.","il faut دايمًا بـ il.","")
  ],
  8:[
   P("Passé composé avec avoir","الماضي المركب مع avoir","avoir (في المضارع) + اسم المفعول. مع أفعال -er الاسم المفعول بينتهي بـ é.","j’ai visité, tu as mangé, nous avons voyagé","Nous avons visité Alexandrie.","زرنا إسكندرية.","J’ai acheté un souvenir.","اشتريت هدية تذكارية.","Nous avons visiter Alexandrie.","Nous avons visité Alexandrie.","أفعال -er ينتهي ماضيها بـ é.",""),
   P("Passé composé avec être","الماضي المركب مع être","مع أفعال الحركة (aller, venir, partir, arriver) بنستخدم être، والاسم المفعول بيتفق مع الفاعل.","je suis allé, elle est allée, nous sommes partis","Elle est allée à la plage.","هي راحت الشاطئ.","Nous sommes partis tôt.","مشينا بدري.","Elle a allé à la plage.","Elle est allée à la plage.","aller من الأفعال اللي بتاخد être.","للمؤنث زوّد e: allé ← allée، وللجمع زوّد s."),
   P("Les expressions de temps","تعبيرات الزمن","hier (امبارح)، la semaine dernière (الأسبوع اللي فات)، l’été dernier (الصيف اللي فات)، وil y a + مدة (من… ).","hier, la semaine dernière, l’été dernier, il y a deux jours","Nous sommes arrivés hier.","وصلنا امبارح.","J’ai visité le musée il y a deux jours.","زرت المتحف من يومين.","J’ai visité le musée avant deux jours.","J’ai visité le musée il y a deux jours.","«من يومين» بالفرنسي il y a deux jours.","")
  ],
  9:[
   P("Les moyens de transport","وسائل المواصلات","en مع الوسيلة اللي بتركبها جواها: en train, en voiture, en avion. وà مع اللي بتركبه أو تمشيه بنفسك: à pied, à vélo.","en train, en voiture, en avion, à pied, à vélo","Je voyage en train.","بسافر بالقطر.","Il va à l’école à pied.","هو بيروح المدرسة ماشي.","Je voyage à train.","Je voyage en train.","train بيتقال معاه en.",""),
   P("Poser des questions","الأسئلة","بنسأل بكلمات زي où (فين)، quand (إمتى)، comment (إزاي)، combien (كام)، وà quelle heure (الساعة كام).","où, quand, comment, combien, à quelle heure","À quelle heure part le train ?","القطر بيمشي الساعة كام؟","Où est la gare ?","المحطة فين؟","Quelle heure part le train ?","À quelle heure part le train ?","السؤال عن الساعة بيبدأ بـ à quelle heure.","")
  ]
 };
 const QFR={
  5:[q("Ils ___ au cinéma.","vont",["vont","va","allons"]),q("Elle ___ de la gare.","vient",["vient","viens","venons"]),q("Il va ___ cinéma.","au",["au","à la","aux"])],
  6:[q("___ pantalon est grand.","Ce",["Ce","Cette","Ces"]),q("Ce sac est plus petit ___ l’autre.","que",["que","de","à"])],
  7:[q("Elle a mal ___ pieds.","aux",["aux","au","à la"]),q("Il ___ se reposer.","doit",["doit","dois","devons"]),q("___ faut se reposer.","Il",["Il","Je","Elle"])],
  8:[q("J’ai ___ un souvenir.","acheté",["acheté","acheter","achète"]),q("Elle ___ allée à la plage.","est",["est","a","suis"]),q("J’ai visité Paris ___ deux ans.","il y a",["il y a","depuis","dans"])],
  9:[q("Nous allons ___ voiture.","en",["en","à","par"]),q("___ quelle heure part le train ?","À",["À","En","De"])]
 };
 const apply=(units,map)=>Object.keys(map).forEach(i=>{if(units&&units[i])units[i].grammarParts=map[i];});
 const attach=(units,map)=>Object.keys(map).forEach(i=>{const ps=units&&units[i]&&units[i].grammarParts;if(ps)map[i].forEach((v,j)=>{if(ps[j])ps[j].quiz=v;});});
 apply(D.englishUnits,EN);apply(D.frenchUnits,FR);attach(D.englishUnits,QEN);attach(D.frenchUnits,QFR);
})();
