function buildTeacherSlides(data){
 const words=getLessonVocabulary(data,currentUnit).slice(0,15);
 const dialogue=(data.dialogue||[]).map((line,i)=>`${line}\n${(data.dialogueAr||[])[i]||''}`).join('\n\n');
 const parts=(data.grammarParts||[]).map(p=>`${p.title}: ${p.rule}\nالتكوين: ${p.form}\nمثال: ${p.example}\nالمعنى: ${p.exampleAr}`).join('\n\n');
 return [
  {title:'أهلاً بيك في درس جديد',label:'1 · هدف الدرس',text:`موضوعنا النهارده: ${data.title}.\nهدفنا: ${data.goalAr}\nباللغة: ${data.goal}\nفي نهاية الدرس هتقدر تستخدم الكلمات والقاعدة في كلام حقيقي.`,blocks:[['هنعمل إيه؟',data.goalAr,data.goal]]},
  {title:'الكلمات ومعناها واستخدامها',label:currentLang==='fr'?'2 · Vocabulaire':'2 · Vocabulary',text:`هنبدأ بالكلمات. اقرأ الكلمة باللغة الجديدة، وبعدها معناها بالعربي، ثم حاول تستخدمها في جملة.\n${words.map(w=>`${w[0]} = ${w[1]}`).join('\n')}`,blocks:words.map(w=>[w[0],w[1],'اقرأ الكلمة بصوت واضح ثم كوّن بها جملة.'])},
  {title:'الجرامر خطوة خطوة',label:'3 · Grammar',text:`القاعدة العامة: ${data.grammarAr}\n${parts}`,blocks:(data.grammarParts||[]).map(p=>[p.title+' · '+(p.arabicTitle||''),p.rule,`التكوين: ${p.form} | مثال: ${p.example} | ${p.exampleAr}`])},
  {title:'نفهم الجملة مع بعض',label:currentLang==='fr'?'4 · Exemple':'4 · Worked example',text:`الجملة: ${data.example}\nمعناها: ${data.exampleAr}\nاقرأ الجملة وحدد الفاعل والفعل والتركيب النحوي. بعد كده كررها بصوتك وحاول تغيّر كلمة أو كلمتين وتكوّن جملة جديدة.`,blocks:[[currentLang==='fr'?'الجملة الفرنسية':'الجملة الإنجليزية',data.example,data.exampleAr],['إزاي نفهمها؟','حدد الفاعل ثم الفعل ثم بقية الجملة.','لاحظ كيف يغيّر التركيب النحوي معنى الجملة.']]},
  {title:'محادثة وترجمة',label:currentLang==='fr'?'5 · Conversation':'5 · Speaking',text:`اسمع المحادثة واقرأ كل سطر بالإنجليزي ثم بالعربي.\n${dialogue}`,blocks:(data.dialogue||[]).map((line,i)=>[line,(data.dialogueAr||[])[i]||'',i%2===0?'كرر السؤال وحاول تجاوب من نفسك.':'كرر الإجابة وبدّل المعلومات لتناسبك.'])},
  {title:'تعبيرات وأمثال الوحدة',label:'6 · Expressions',text:`تعبيرات مرتبطة بموضوع الوحدة:\n${(data.expressions||[]).map(x=>x[0]+' = '+x[1]).join('\n')}`,blocks:(data.expressions||[]).map(x=>[x[0],x[1],'افهم المعنى واستخدم التعبير في موقف مناسب.'])},
  {title:'قراءة وفهم',label:currentLang==='fr'?'7 · Lecture':'7 · Reading',text:`النص: ${data.reading}\nالمعنى بالعربي: ${data.readingAr}\nاقرأ الفكرة العامة أولًا، ثم لاحظ الكلمات والقواعد التي تعلمتها.`,blocks:[[currentLang==="fr"?"Texte français":"English text",data.reading,data.readingAr]]},
  {title:'تدريب عملي قبل الامتحان',label:'8 · Practice',text:`مهمتك: ${data.taskAr}\nاكتبها بالإنجليزية: ${data.task}\nابدأ بجمل بسيطة، ثم راجع ترتيب الكلمات والجرامر وعلامات الترقيم.`,blocks:[['المطلوب بالعربي',data.taskAr,data.task],['نصيحة المدرس','اكتب بنفسك ولا تنسخ المثال.','راجع إجابتك وابحث عن خطأ واحد على الأقل لتصلحه.']]}
 ];
}
function renderTeacherScene(){
 const slides=window.currentTeacherSlides||[];const i=window.currentTeacherIndex||0;const slide=slides[i];if(!slide)return;
 document.getElementById("teacherSceneTitle").textContent=slide.title;
 const label=document.getElementById("teacherSceneLabel");if(label)label.textContent=slide.label||"شرح الوحدة";
 const content=document.getElementById("teacherSceneText");
 if(content){content.innerHTML=(slide.blocks||[]).map((b,j)=>`<article class="teacher-block"><b>${escapeHtml(b[0])}</b><p>${escapeHtml(b[1])}</p><small>${escapeHtml(b[2]||'')}</small></article>`).join('');}
 document.getElementById("teacherProgress").textContent=`المشهد ${i+1} من ${slides.length}`;
 document.getElementById("teacherProgressBar").style.width=((i+1)/slides.length*100)+"%";
}
function teacherSpeak(){
 const slide=(window.currentTeacherSlides||[])[window.currentTeacherIndex||0];if(!slide)return;
 speakWithVoice(slide.title+". "+slide.text,"ar-EG",0.9);
}
function teacherNext(){const slides=window.currentTeacherSlides||[];window.currentTeacherIndex=Math.min((window.currentTeacherIndex||0)+1,slides.length-1);renderTeacherScene();}
function teacherPrev(){window.currentTeacherIndex=Math.max((window.currentTeacherIndex||0)-1,0);renderTeacherScene();}

function jumpToLessonSection(id){
 const target=document.getElementById(id);if(target)target.scrollIntoView({behavior:'smooth',block:'start'});
}

function getCommonMistake(level,unit,data){
 const tips=[
  'انتبه إلى جنس الاسم الفرنسي: المذكر والمؤنث، واحفظ أداة التعريف مع كل اسم.',
  'راجع تصريف الفعل مع الضمير، ولا تخلط بين passé composé و imparfait.',
  'عندما تشرح رأيك بالفرنسية، ادعمه بسبب أو مثال واضح واستخدم رابطًا مناسبًا.',
  'في النقاشات المتقدمة، ميّز بين الرأي والدليل واستخدم أدوات التنازل والنتيجة بدقة.',
  'في الكتابة الرسمية، اختر مفردات دقيقة وحافظ على ترابط الجمل والفقرات.',
  'في المستوى المتقدم جدًا، راعِ النبرة والسياق والفروق الدقيقة بين التعبيرات الفرنسية.'
 ];
 if(currentLang==="fr") return tips[level]||tips[0];
 return [
  'لا تترجم ترتيب الكلمات من العربية حرفيًا. كوّن الجملة الإنجليزية بالترتيب الصحيح، وانتبه للفاعل والفعل.',
  'فرّق بين الكلمة التي تصف شيئًا والكلمة التي تصف عددًا أو كمية. راجع صيغة السؤال قبل اختيار الإجابة.',
  'عندما تشرح رأيك أو تجربتك، ادعم كلامك بسبب أو مثال واضح بدل الاكتفاء بجملة عامة.',
  'في النقاشات المتقدمة، لا تخلط بين الرأي والدليل. استخدم رابطًا مناسبًا واذكر مصدر الفكرة عند الحاجة.',
  'في الكتابة الرسمية، تجنب التكرار والحشو. اختر تعبيرًا دقيقًا وحافظ على ترابط الفقرات.',
  'في المستوى المتقدم جدًا، لا تعتمد على الترجمة الحرفية؛ راعِ النبرة والسياق والجمهور المقصود.'
 ][level]||'راجع القاعدة وحاول استخدامها في جملة من إنشائك.';
}
function buildExtraExamples(data){
 return buildGrammarExamples(data,currentUnit);
}
function escapeHtml(value){return String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}

function chooseSpeechVoice(lang){
 if(!("speechSynthesis" in window))return null;
 const voices=speechSynthesis.getVoices()||[];const prefix=lang.toLowerCase().split("-")[0];
 const matches=voices.filter(v=>String(v.lang||"").toLowerCase().startsWith(prefix));
 if(!matches.length)return null;
 const preferred=matches.find(v=>/google|microsoft|natural|neural|premium/i.test(v.name))||matches.find(v=>/enhanced|online/i.test(v.name))||matches[0];
 return preferred;
}
function speakWithVoice(text,lang,rate=0.88){
 if(!("speechSynthesis" in window)){alert("المتصفح لا يدعم تشغيل الصوت. جرّب Chrome على الموبايل.");return;}
 speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(String(text));utterance.lang=lang;utterance.rate=rate;utterance.pitch=1.02;
 const voice=chooseSpeechVoice(lang);if(voice)utterance.voice=voice;
 utterance.onerror=()=>{};speechSynthesis.speak(utterance);
}
function escapeText(s){return s.replace(/\\/g,"\\\\").replace(/'/g,"\\'").replace(/\n/g," ")}
function speak(text){
 const hasArabic=/[\u0600-\u06FF]/.test(String(text));
 const lang=hasArabic?"ar-EG":(courses[currentLang]?.code||"en-US");
 speakWithVoice(text,lang,0.86);
}
function completeLesson(){
 alert("النقاط لا تُمنح من زر إنهاء الدرس. لازم تجتاز اختبار الوحدة بنسبة 80% على الأقل.");
}
function checkParagraph(){
 const value=document.getElementById("paragraph").value.trim();
 const count=value?value.split(/\s+/).length:0;
 document.getElementById("paragraphResult").textContent="عدد الكلمات: "+count+" — "+(count>=30?"ممتاز، وصلت للحد المطلوب. راجع القواعد والإملاء قبل التسليم.":"حاول تكتب 30 كلمة على الأقل. المراجعة الحالية تحسب الكلمات فقط ولا تصحح القواعد تلقائيًا.");
}
function normalizeAnswer(value){
 return String(value||"").toLowerCase().trim().replace(/[.,!?؟،؛:؛\s]+/g," ").replace(/[’']/g,"'");
}
function grammarQuestionBank(unitIndex){
 const rows=[
  [
   ['Sara ___ from Egypt.','سارة ___ من مصر.',['am','is','are','be'],['أكون','تكون','يكونون','يكون'],1],
   ['I ___ a student.','أنا ___ طالب.',['am','is','are','be'],['أكون','تكون','يكونون','يكون'],0],
   ['They ___ new students.','هم ___ طلاب جدد.',['am','is','are','be'],['أكون','تكون','يكونون','يكون'],2]],
  [
   ['My sister ___ a small bedroom.','أختي ___ غرفة نوم صغيرة.',['have','has','having','had'],['لديّ','لديها','امتلاك','كان لديها'],1],
   ['I ___ two brothers.','أنا ___ أخوين.',['have','has','having','had'],['لديّ','لديها','امتلاك','كان لديّ'],0],
   ['Their house ___ a garden.','منزلهم ___ حديقة.',['have','has','having','had'],['لديهم','به / لديه','امتلاك','كان لديه'],1]],
  [
   ['Mona ___ up early every day.','منى ___ مبكرًا كل يوم.',['get','gets','getting','got'],['يستيقظ','تستيقظ','يستيقظ الآن','استيقظت'],1],
   ['I ___ breakfast at seven.','أنا ___ الإفطار في السابعة.',['have','has','having','had'],['أتناول','يتناول','أتناول الآن','تناولت'],0],
   ['He ___ English every evening.','هو ___ الإنجليزية كل مساء.',['study','studies','studying','studied'],['يدرس','يدرس (مع he)','يدرس الآن','درس'],1]],
  [
   ['I would like ___ rice, please.','أود ___ من الأرز من فضلك.',['some','any','many','few'],['بعض','أي (في السؤال/النفي)','عدد كبير من','قليل من المعدود'],0],
   ['There isn’t ___ milk left.','لا يتبقى ___ من الحليب.',['some','any','many','a few'],['بعض','أي / كمية من','عدد كبير من','عدد قليل من المعدود'],1],
   ['How ___ apples do we need?','كم ___ من التفاح نحتاج؟',['much','many','some','any'],['كمية (لغير المعدود)','عدد (للمعدود)','بعض','أي'],1]],
  [
   ['___ a pharmacy near the bank.','___ صيدلية بالقرب من البنك.',['There is','There are','There be','Are there'],0],
   ['The keys are ___ the table.','المفاتيح ___ الطاولة.',['under','between','into','during'],0],
   ['___ left at the next street.','___ يسارًا عند الشارع التالي.',['Turn','Turns','Turning','Turned'],0]],
  [
   ['This jacket is ___ than that one.','هذا الجاكيت ___ من ذاك.',['cheaper','cheapest','cheap','more cheap'],0],
   ['___ books are on the desk?','___ كتابًا على المكتب؟',['How much','How many','How often','How long'],1],
   ['___ shoes are mine, not those.','___ الحذاءين لي، وليس ذاكين.',['These','This','That','It'],0]],
  [
   ['You ___ rest if you have a fever.','ينبغي أن ___ إذا كانت لديك حمى.',['should','shouldn’t','should to','are'],0],
   ['You ___ drink dirty water.','___ أن تشرب ماءً غير نظيف.',['should','shouldn’t','should to','are'],1],
   ['I ___ got a headache.','أنا ___ بصداع.',['have','has','am','do'],0]],
  [
   ['We ___ the coast last summer.','نحن ___ الساحل الصيف الماضي.',['visit','visited','visiting','visits'],1],
   ['She ___ a photo yesterday.','هي ___ صورة أمس.',['take','takes','took','taking'],2],
   ['They ___ to the old town.','هم ___ إلى البلدة القديمة.',['go','goes','went','going'],2]],
  [
   ['We ___ going to take the next train.','نحن ___ سنستقل القطار التالي.',['are','is','am','be'],0],
   ['She ___ going to travel tomorrow.','هي ___ ستسافر غدًا.',['are','is','am','be'],1],
   ['They are ___ at nine.','هم ___ في التاسعة (ترتيب مستقبلي).',['depart','departing','departed','departs'],1]],
  [
   ['I enjoy ___ photographs.','أنا أستمتع ___ الصور.',['take','taking','to take','took'],1],
   ['He wants ___ a sports club.','هو يريد ___ نادٍ رياضي.',['join','joining','to join','joined'],2],
   ['We are going to ___ a course.','نحن سوف ___ دورة.',['start','starting','started','starts'],0]],
  [
   ['I ___ studied English for two years.','أنا ___ الإنجليزية منذ عامين.',['have','has','did','am'],0],
   ['She ___ lived here since 2020.','هي ___ هنا منذ عام 2020.',['have','has','did','is'],1],
   ['I ___ my first presentation last week.','أنا ___ أول عرض لي الأسبوع الماضي.',['have completed','completed','has completed','completing'],1]],
  [
   ['I ___ worked in customer service.','أنا ___ في خدمة العملاء.',['have','has','am','did'],0],
   ['He ___ managed a small team.','هو ___ فريقًا صغيرًا.',['have','has','is','do'],1],
   ['She ___ the report yesterday.','هي ___ التقرير أمس.',['has finished','have finished','finished','finishing'],2]],
  [
   ['If you share private data, you ___ risk your privacy.','إذا شاركت بيانات خاصة، فقد ___ خصوصيتك للخطر.',['may put','puts','putting','would have put'],0],
   ['A device ___ stores data is a computer.','الجهاز الذي ___ البيانات هو الكمبيوتر.',['who','which','where','when'],1],
   ['If it rains, we ___ at home.','إذا أمطرت، ___ في المنزل.',['will stay','stayed','would stayed','staying'],0]],
  [
   ['More plastic can ___ at home.','يمكن ___ مزيد من البلاستيك في المنزل.',['be recycled','recycled','recycling','be recycle'],0],
   ['Waste ___ separated before collection.','يجب أن ___ النفايات قبل جمعها.',['must be','must','must being','must is'],0],
   ['We ___ use less water.','نحن ___ استخدام ماء أقل.',['should','should to','are','did'],0]],
  [
   ['She apologised for ___ late.','اعتذرت عن ___ متأخرة.',['being','be','to be','been'],0],
   ['He suggested ___ earlier.','اقترح ___ مبكرًا.',['meet','meeting','to meeting','met'],1],
   ['They promised ___ us.','وعدوا ___ مساعدتنا.',['help','helping','to help','helped'],2]],
  [
   ['___ the proposal is expensive, it may help.','___ أن المقترح مكلف، فقد يكون مفيدًا.',['Although','Because','Unless','Despite of'],0],
   ['The evidence is limited; ___, the idea is worth testing.','الأدلة محدودة؛ ___، تستحق الفكرة الاختبار.',['nevertheless','because','unless','despite'],0],
   ['He ___ be at work; the lights are off.','هو ___ في العمل؛ فالأنوار مطفأة.',['must','might not','can’t to','should to'],1]],
  [
   ['If we invest, satisfaction ___ increase.','إذا استثمرنا، ___ رضا العملاء.',['may','may to','might have','is'],0],
   ['They decided ___ a new service.','قرروا ___ خدمة جديدة.',['launch','launching','to launch','launched'],2],
   ['Avoid ___ money without research.','تجنب ___ المال دون بحث.',['invest','to invest','investing','invested'],2]],
  [
   ['The film, ___ won an award, is unusual.','الفيلم الذي ___ جائزة غير معتاد.',['who','which','where','whose'],1],
   ['The audience felt ___ by the story.','شعر الجمهور بأنه ___ بالقصة.',['moving','moved','move','moves'],1],
   ['The story is ___ and thought-provoking.','القصة ___ وتدعو للتفكير.',['interest','interested','interesting','interests'],2]],
  [
   ['The results ___ published after the test.','___ النتائج بعد الاختبار.',['were','was','did','has'],0],
   ['The discovery is believed ___ important.','يُعتقد أن الاكتشاف ___ مهمًا.',['be','to be','being','been'],1],
   ['The experiment was repeated ___ the results.','أُعيدت التجربة ___ النتائج.',['to verify','verify','verifying','verified'],0]],
  [
   ['The report claims that the figures ___ checked.','يزعم التقرير أن الأرقام ___ فحصها.',['were','was','is','did'],0],
   ['The witness said that he ___ the event.','قال الشاهد إنه ___ الحدث.',['saw','has seen','see','seeing'],0],
   ['The source ___ to be reliable.','يبدو أن المصدر ___ موثوقًا.',['appears','appear','appearing','appeared to'],0]],
  [
   ['The study provides a clear ___.','تقدم الدراسة ___ واضحًا.',['analyse','analysis','analytical','analysing'],1],
   ['The findings appear ___ the claim.','تبدو النتائج أنها ___ الادعاء.',['support','to support','supporting','supported'],1],
   ['Although the sample is small, the result ___.','رغم أن العينة صغيرة، فإن النتيجة ___.',['is suggestive','suggest','suggesting','to suggest'],0]],
  [
   ['Only after the meeting ___ we agree.','لم نتفق إلا بعد الاجتماع. ___ نحن.',['did','do','have','are'],0],
   ['We could ___ the deadline.','يمكننا ___ الموعد النهائي.',['extend','extending','to extending','extended'],0],
   ['If the team had more time, it ___ deliver better work.','لو كان لدى الفريق وقت أكثر، ___ عملًا أفضل.',['could','can to','will have','is'],0]],
  [
   ['It is essential that he ___ present.','من الضروري أن ___ حاضرًا.',['be','is','being','was'],0],
   ['Never ___ such a powerful image.','لم ___ صورة قوية كهذه من قبل.',['I have seen','have I seen','I saw','did I saw'],1],
   ['The narrator seems ___ the truth.','يبدو أن الراوي ___ الحقيقة.',['hide','to hide','hiding','hid'],1]],
  [
   ['Even though the claim is popular, it ___ evidence.','رغم أن الادعاء شائع، فإنه ___ إلى دليل.',['requires','requiring','require','to require'],0],
   ['If the data were complete, we ___ a stronger conclusion.','لو كانت البيانات كاملة، ___ إلى نتيجة أقوى.',['could reach','can reached','will reaching','could reached'],0],
   ['The argument is convincing, ___ one assumption.','الحجة مقنعة، ___ افتراض واحد.',['despite','although','because','unless'],0]],
  [
   ['If I had listened, I ___ the mistake now.','لو كنت استمعت، ___ الخطأ الآن.',['would understand','will understand','would have understood','understand'],0],
   ['We might agree, provided that the terms ___.','قد نوافق بشرط أن ___ الشروط.',['are clarified','clarify','clarifying','is clarify'],0],
   ['Could you ___ the request more gently?','هل يمكنك ___ الطلب بلطف أكثر؟',['phrase','phrasing','to phrasing','phrased'],0]],
  [
   ['The short version is clearer, and the long one is ___.','النسخة القصيرة أوضح، والطويلة ___ كذلك.',['so','too','also','either'],0],
   ['I prefer this wording; it is more ___.','أفضل هذه الصياغة؛ فهي أكثر ___.',['precise','precision','precisely','precise manner'],0],
   ['We can remove repeated words without ___ meaning.','يمكننا حذف الكلمات المتكررة دون ___ المعنى.',['losing','lose','to lose','lost'],0]],
  [
   ['Why ___ the audience ignore the evidence?','لماذا ___ الجمهور الدليل؟',['should','does','is','has'],1],
   ['The speaker used contrast ___ emphasis.','استخدم المتحدث التضاد ___ التوكيد.',['for','to','by','at'],1],
   ['Not only ___ the claim, but she supported it.','لم ___ الادعاء فقط، بل دعمته أيضًا.',['she repeated','did she repeat','she did repeated','repeated she'],1]],
  [
   ['Calling the result “not ideal” is an ___.','وصف النتيجة بأنها «ليست مثالية» هو ___.',['understatement','overstatement','question','command'],0],
   ['His tone suggests ___ rather than praise.','نبرته توحي بـ ___ بدلًا من المدح.',['irony','literal meaning','agreement','certainty'],0],
   ['We understand the implication from the ___.','نفهم المعنى الضمني من ___.',['context','dictionary only','spelling','alphabet'],0]],
  [
   ['A literal translation may lose the intended ___.','قد تفقد الترجمة الحرفية ___ المقصودة.',['tone','tense only','spelling','article'],0],
   ['This phrase is a common word ___.','هذا التعبير تركيب لفظي شائع ___.',['collocation','collision','condition','conclusion'],0],
   ['The translator adapted the reference for the ___.','كيّف المترجم الإشارة لتناسب ___.',['target audience','source grammar','writer only','dictionary'],0]],
  [
   ['The speaker ___ the evidence into one clear argument.','المتحدث ___ الأدلة في حجة واحدة واضحة.',['synthesises','synthesise','synthesising','synthesis'],0],
   ['A coherent paragraph ___ ideas logically.','الفقرة المترابطة ___ الأفكار منطقيًا.',['connects','connecting','connection','connect'],0],
   ['The presentation should ___ a clear perspective.','ينبغي أن ___ العرض وجهة نظر واضحة.',['articulate','articulates','articulated','articulating'],0]]
 ];
 return rows[unitIndex]||rows[0];
}
function translateGrammarOption(value){
 const map={
  'There is':'يوجد (للمفرد)','There are':'يوجد (للجمع)','There be':'تركيب غير صحيح','Are there':'هل يوجد؟',
  'under':'تحت','between':'بين','into':'إلى الداخل','during':'أثناء','Turn':'انعطف','Turns':'ينعطف','Turning':'الانعطاف','Turned':'انعطف (ماضٍ)',
  'cheaper':'أرخص','cheapest':'الأرخص','cheap':'رخيص','more cheap':'أكثر رخصًا (صياغة غير سليمة)',
  'How much':'كمية / سعر','How many':'عدد','How often':'كم مرة','How long':'كم المدة',
  'These':'هؤلاء / هذه (جمع قريب)','This':'هذا / هذه (مفرد قريب)','That':'ذلك / تلك (مفرد بعيد)','It':'هو / هي لغير العاقل',
  'should':'ينبغي','shouldn’t':'لا ينبغي','should to':'تركيب غير صحيح','are':'يكونون / تكونون','have':'لديّ / لدينا','has':'لديه / لديها',
  'went':'ذهب','may':'قد / ربما','interested':'مهتم','goes':'يذهب (مع he/she/it)','going':'يذهب الآن','go':'يذهب','to take':'أن يلتقط','completing':'إكمال','have finished':'قد أنهيت','has finished':'قد أنهى','because':'لأن','unless':'ما لم','may to':'صياغة غير صحيحة','might have':'ربما كان قد','whose':'الذي يملك / التي تملك','interests':'يثير الاهتمام (مع he/she/it)','interesting':'مثير للاهتمام','interest':'اهتمام','suggesting':'يوحي / يقترح','to suggest':'أن يقترح','suggest':'يقترح','I saw':'رأيت','to':'أن / لكي','visit':'يزور','visited':'زار','visiting':'زيارة / يزور الآن','visits':'يزور (مع he/she/it)','take':'يأخذ','takes':'يأخذ (مع he/she/it)','took':'أخذ','taking':'يأخذ الآن',
  'are':'يكونون','is':'يكون','am':'أكون','be':'يكون (المصدر)','depart':'يغادر','departing':'يغادر الآن','departed':'غادر','departs':'يغادر (مع he/she/it)',
  'join':'ينضم','joining':'الانضمام','to join':'أن ينضم','joined':'انضم','start':'يبدأ','starting':'البدء','started':'بدأ','starts':'يبدأ (مع he/she/it)',
  'did':'فعل مساعد للماضي','completed':'أكمل','have completed':'قد أكملت','has completed':'قد أكمل','finishing':'ينهي الآن','finished':'أنهى',
  'may put':'قد يعرّض','puts':'يضع / يعرّض','putting':'وضع / تعريض','would have put':'كان سيعرّض','who':'الذي (للعاقل)','which':'الذي (لغير العاقل)','where':'حيث','when':'عندما','will stay':'سيبقى','stayed':'بقي','would stayed':'صياغة غير صحيحة','staying':'يبقى الآن',
  'be recycled':'يُعاد تدويره','recycled':'أُعيد تدويره','recycling':'إعادة التدوير','be recycle':'صياغة غير صحيحة','must be':'يجب أن يكون','must':'يجب','must being':'صياغة غير صحيحة','must is':'صياغة غير صحيحة',
  'being':'كون / وجود','to be':'أن يكون','been':'كان / تم','meet':'يلتقي','meeting':'الالتقاء','to meeting':'صياغة غير صحيحة','met':'التقى','help':'يساعد','helping':'المساعدة','to help':'أن يساعد','helped':'ساعد',
  'Although':'على الرغم من أن','Because':'لأن','Unless':'ما لم','Despite of':'صياغة غير صحيحة','nevertheless':'ومع ذلك','despite':'على الرغم من','might not':'قد لا','can’t to':'صياغة غير صحيحة','should to':'صياغة غير صحيحة',
  'launch':'يطلق','launching':'إطلاق','to launch':'أن يطلق','launched':'أطلق','invest':'يستثمر','to invest':'أن يستثمر','investing':'الاستثمار','invested':'استثمر',
  'moved':'متأثر / تحرك','moving':'مؤثر / يتحرك','move':'يتحرك','moves':'يتحرك (مع he/she/it)','to be':'أن يكون','to verify':'للتحقق من','verify':'يتحقق من','verifying':'التحقق من','verified':'تحقق من',
  'were':'كانوا / تم (جمع)','was':'كان / تم (مفرد)','saw':'رأى','has seen':'قد رأى','see':'يرى','seeing':'يرى الآن','appears':'يبدو','appear':'يبدون','appearing':'يبدو الآن','appeared to':'بدا أنه',
  'analyse':'يحلل','analysis':'تحليل','analytical':'تحليلي','analysing':'التحليل','support':'يدعم','to support':'أن يدعم','supporting':'يدعم الآن','supported':'مدعوم','is suggestive':'يوحي / يشير',
  'do':'يفعل','have':'لديّ / لدينا','extend':'يمدد','extending':'التمديد','to extending':'صياغة غير صحيحة','extended':'مدد','could':'يمكن / قد','can to':'صياغة غير صحيحة','will have':'سوف يكون لديه',
  'hide':'يخفي','to hide':'أن يخفي','hiding':'يخفي الآن','hid':'أخفى','I have seen':'لقد رأيت','have I seen':'هل رأيتُ (ترتيب توكيدي)','did I saw':'صياغة غير صحيحة',
  'requires':'يتطلب','requiring':'يتطلب الآن','require':'يتطلبون','to require':'أن يتطلب','could reach':'يمكن أن نصل','can reached':'صياغة غير صحيحة','will reaching':'صياغة غير صحيحة','could reached':'صياغة غير صحيحة',
  'despite':'على الرغم من','although':'رغم أن','would understand':'كنت سأفهم','will understand':'سأفهم','would have understood':'كنت سأكون قد فهمت','understand':'أفهم','are clarified':'يتم توضيحها','clarify':'يوضح','clarifying':'توضيح','is clarify':'صياغة غير صحيحة',
  'phrase':'يصوغ','phrasing':'الصياغة','to phrasing':'صياغة غير صحيحة','phrased':'صاغ','so':'كذلك / أيضًا','too':'أيضًا / أكثر من اللازم','also':'أيضًا','either':'أيضًا في النفي','precise':'دقيق','precision':'دقة','precisely':'بدقة','precise manner':'طريقة دقيقة','losing':'فقدان','lose':'يفقد','to lose':'أن يفقد','lost':'فقد',
  'for':'من أجل','by':'بواسطة','at':'عند','does':'يفعل (للسؤال أو النفي)','did she repeat':'هل كررت هي (ترتيب توكيدي)','she repeated':'هي كررت','she did repeated':'صياغة غير صحيحة','repeated she':'صياغة غير صحيحة',
  'understatement':'تقليل مقصود','overstatement':'مبالغة','question':'سؤال','command':'أمر','irony':'سخرية / مفارقة','literal meaning':'المعنى الحرفي','agreement':'موافقة','certainty':'يقين','context':'السياق','dictionary only':'القاموس فقط','spelling':'التهجئة','alphabet':'الأبجدية',
  'tone':'النبرة','tense only':'الزمن فقط','article':'أداة / مقال','collocation':'مصاحبة لفظية','collision':'تصادم','condition':'شرط','conclusion':'خاتمة','target audience':'الجمهور المستهدف','source grammar':'قواعد النص الأصلي','writer only':'الكاتب فقط','dictionary':'القاموس',
  'synthesises':'يجمع ويدمج','synthesise':'يجمع ويدمج','synthesising':'الدمج','synthesis':'عملية الدمج','connects':'يربط','connecting':'الربط','connection':'ترابط','connect':'يربط','articulate':'يعبّر بوضوح','articulates':'يعبّر بوضوح','articulated':'عبّر بوضوح','articulating':'التعبير بوضوح'
 };
 return map[value]||'الصيغة الإنجليزية: '+value;
}
function buildUnitQuestions(){
 const data=courseUnits()[currentLevel*5+currentUnit];
 if(currentLang === "fr"){
  const words=getLessonVocabulary(data,currentUnit).slice(0,15);
  const questions=[];
  [0,2,4,7,10].forEach((idx,n)=>{
   const word=words[idx];
   const distractors=words.filter((w,i)=>i!==idx).slice((idx+n)%7,(idx+n)%7+3).map(w=>w[0]);
   while(distractors.length<3) distractors.push(words[(idx+n+distractors.length+1)%words.length][0]);
   const opts=[word[0],...distractors].sort(()=>Math.random()-.5);
   questions.push({type:"choice",section:"vocabulary",q:`Quel mot français correspond à « ${word[1]} » ?`,qAr:`ما الكلمة الفرنسية التي تعني «${word[1]}»؟`,a:opts,c:opts.indexOf(word[0])});
  });
  const bank=courseUnits();
  const examples=Array.from(new Set([data.example,...(data.grammarParts||[]).map(p=>p.example),...(data.dialogue||[]).filter((line,i)=>i%2===1).map(line=>line.replace(/^B\s*:\s*/,''))].filter(Boolean)));
  const distractors=bank.filter((u,i)=>i!==currentLevel*5+currentUnit).map(u=>u.example).filter(Boolean);
  for(let n=0;n<5;n++){
   const correct=examples[n%examples.length]||data.example;
   const start=(currentLevel*5+currentUnit+n*3)%Math.max(1,distractors.length);
   const opts=[correct,...Array.from({length:3},(_,j)=>distractors[(start+j)%distractors.length])];
   while(opts.length<4)opts.push("Je suis apprendre le français.");
   const ordered=opts.sort(()=>Math.random()-.5);
   questions.push({type:"choice",section:"grammar",q:"Quelle phrase illustre correctement la règle de cette unité ?",qAr:"اختر الجملة الصحيحة التي تستخدم قاعدة الوحدة.",a:ordered,c:ordered.indexOf(correct)});
  }
  return questions;
 }
 const words=getLessonVocabulary(data,currentUnit).slice(0,15);const questions=[];
 const vocabIndexes=[0,2,5,9,14];
 vocabIndexes.forEach((idx,n)=>{const word=words[idx]||words[n];const pool=words.filter((w,i)=>i!==idx&&w[1]!==word[1]);const distractors=[];for(let k=0;k<pool.length&&distractors.length<3;k++){const candidate=pool[(idx+n+k)%pool.length];if(!distractors.some(x=>x[1]===candidate[1]))distractors.push(candidate);}const opts=[word[1],...distractors.map(w=>w[1])];const shift=(currentLevel+currentUnit+n)%opts.length;const ordered=opts.slice(shift).concat(opts.slice(0,shift));questions.push({type:'choice',section:'vocabulary',q:`What does “${word[0]}” mean?`,qAr:`ما معنى الكلمة الإنجليزية «${word[0]}»؟`,a:ordered,c:ordered.indexOf(word[1])});});
 [1,5,10].forEach((idx,n)=>{const word=words[idx]||words[0];const truth=n!==1;let meaning=word[1];if(!truth){const alt=words.find((w,i)=>i!==idx&&w[1]!==word[1]);meaning=alt?alt[1]:'معنى مختلف';}questions.push({type:'tf',section:'truefalse',q:`The word “${word[0]}” means “${meaning}”.`,qAr:`هل معنى كلمة «${word[0]}» هو «${meaning}»؟`,a:['True','False'],aAr:['صح','غلط'],c:truth?0:1});});
 questions.push({type:'tf',section:'truefalse',q:`The sentence “${data.example}” uses the grammar focus of this unit.`,qAr:`الجملة التالية تستخدم قاعدة هذه الوحدة: ${data.exampleAr}`,a:['True','False'],aAr:['صح','غلط'],c:0});
 const wrongGrammarUnit=courseUnits().find((u,i)=>i!==currentLevel*5+currentUnit&&u.grammar!==data.grammar)||{grammar:'Présent',grammarAr:'المضارع'};
 questions.push({type:'tf',section:'truefalse',q:`The grammar focus of this unit is: ${wrongGrammarUnit.grammar}.`,qAr:`هل قاعدة هذه الوحدة هي: ${wrongGrammarUnit.grammarAr}؟`,a:['True','False'],aAr:['صح','غلط'],c:1});
 grammarQuestionBank(currentLevel*5+currentUnit).forEach((row,n)=>{const [sentence,sentenceAr,opts,providedOptsAr,correct]=row;const optsAr=Array.isArray(providedOptsAr)?providedOptsAr:opts.map(translateGrammarOption);const shift=(currentUnit+currentLevel+n)%opts.length;const ordered=opts.slice(shift).concat(opts.slice(0,shift));const orderedAr=optsAr.slice(shift).concat(optsAr.slice(0,shift));questions.push({type:'grammar',section:'grammar',q:'Choose the correct grammar form to complete the sentence.',qAr:'اختر الصيغة النحوية الصحيحة لإكمال الجملة.',sentence,sentenceAr,a:ordered,aAr:orderedAr,c:ordered.indexOf(opts[correct])});});
 const extraCount=currentLevel*2+currentUnit+1;
 for(let n=0;n<extraCount;n++){const word=words[(n*3+currentUnit+2)%words.length];if(currentLevel<=1||n%3===0){questions.push({type:'text',section:'challenge',q:`Translate into English: “${word[1]}”`,qAr:`ترجم إلى الإنجليزية: «${word[1]}»`,a:[],c:0,accepted:[word[0]],displayAnswer:word[0]});}else if(n%3===1){const sentence=(data.dialogue[(n+1)%data.dialogue.length]||data.example).replace(/^A:\s*/,'');questions.push({type:'choice',section:'challenge',q:'Choose the sentence from the unit dialogue.',qAr:'اختر الجملة الواردة في محادثة الوحدة.',a:[sentence,data.example,`I can explain ${word[0]} clearly.`,`The lesson is difficult today.`],aAr:[(data.dialogueAr||[])[data.dialogue.indexOf(data.dialogue[(n+1)%data.dialogue.length])]||'ترجمة الجملة من الحوار',data.exampleAr,`أستطيع شرح كلمة ${word[0]} بوضوح.`,'الدرس صعب اليوم.'],c:0});}else{questions.push({type:'tf',section:'challenge',q:`The reading text is about “${data.title}”.`,qAr:`النص القرائي في هذه الوحدة يتناول موضوع «${data.title}».`,a:['True','False'],aAr:['صح','غلط'],c:0});}}
 return questions;
}
function startQuiz(){
 if(activeExam){alert("عندك امتحان مفتوح بالفعل. كمّله الأول.");go("exams");return;}
 quizQuestions=buildUnitQuestions();quizIndex=0;quizScore=0;
 quizAnswers=Array(quizQuestions.length).fill(null);
 activeExam={version:2,lang:currentLang,level:currentLevel,unit:currentUnit,questions:quizQuestions,answers:quizAnswers,startedAt:Date.now()};
 persistActiveExam();renderExamPaper();history.pushState({examLock:true},"","#exams");go("exams");
}
let quizAnswers=[];
function renderExamPaper(){
 const data=courseUnits()[currentLevel*5+currentUnit];
 const content=document.getElementById("quizContent");
 const answered=quizAnswers.filter(x=>x!==null&&x!=="").length;
 const sectionNames={vocabulary:currentLang==="fr"?"Partie 1 · Vocabulaire":"القسم الأول · الكلمات (5 أسئلة)",truefalse:"القسم الثاني · صح أم غلط (5 أسئلة)",grammar:currentLang==="fr"?"Partie 2 · Grammaire":"القسم الثالث · القواعد (3 أسئلة)",challenge:"القسم الرابع · تحديات إضافية"};
 let previousSection="";
 const questionsHtml=quizQuestions.map((q,i)=>{
  const heading=q.section!==previousSection?`<h3 class="exam-section-heading">${sectionNames[q.section]||"أسئلة إضافية"}</h3>`:"";
  previousSection=q.section;
  return `${heading}<fieldset class="exam-question" dir="auto"><legend>${i+1}. ${q.q}</legend>${currentLevel===0&&q.qAr?`<p class="exam-question-ar">${q.qAr}</p>`:''}${q.sentence?`<div class="exam-sentence"><p dir="ltr">${q.sentence}</p>${currentLevel===0&&q.sentenceAr?`<p>${q.sentenceAr}</p>`:''}</div>`:''}${q.type==="text"?`<label class="exam-text-label">${currentLang==="fr"?"Écrivez votre réponse en français :":"اكتب الترجمة بالإنجليزية:"}</label><input class="exam-translation" type="text" autocomplete="off" data-answer="${i}" value="${String(quizAnswers[i]||"").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;")}" placeholder="اكتب إجابتك هنا...">`:(q.a.map((a,j)=>`<label class="exam-option"><input type="radio" name="q${i}" value="${j}" ${quizAnswers[i]===j?'checked':''}> <span>${q.type==="tf"?(j===0?"✓":"✗"):String.fromCharCode(65+j)+"."}</span> <span class="exam-choice-text"><b>${a}</b></span></label>`).join(""))}</fieldset>`;
 }).join("");
 content.innerHTML=`<div class="exam-lock-banner">🔒 وضع الامتحان مفعّل — لن تستطيع الرجوع قبل تسليم الإجابات. لو الصفحة اتقفلت، هتلاقي إجاباتك محفوظة لما تفتح الموقع تاني. <button type="button" class="btn secondary small" onclick="cancelExam()">إلغاء الامتحان والخروج</button></div><div class="exam-paper" dir="ltr">
  <div class="exam-head"><div><strong>LINGUA ACADEMY</strong><br><span>${currentLang==="fr"?"EXAMEN DE LANGUE FRANÇAISE":"ENGLISH LANGUAGE EXAMINATION"}</span></div><div class="exam-stamp">STUDENT COPY</div></div>
  <h2>${data.title}</h2><div class="exam-meta"><span>${currentLang==="fr"?"Niveau":"Level"}: ${curriculum[currentLevel].level}</span><span>${currentLang==="fr"?"Unité":"Unit"}: ${currentUnit+1}</span><span>${currentLang==="fr"?"Questions":"Questions"}: ${quizQuestions.length}</span><span>${currentLang==="fr"?"Réussite":"Pass mark"}: 80%</span></div>
  <p class="exam-instructions" dir="rtl">${currentLang==="fr"?"التعليمات: أجب عن جميع الأسئلة بالفرنسية. تظهر ترجمة السؤال في المستوى A1 فقط، ولا تُترجم الاختيارات. النجاح من 80%.":"Instructions: Answer all questions. Pass mark: 80%.<br>التعليمات: أجب عن كل الأسئلة. في المستوى الأول تظهر ترجمة السؤال للمساعدة، أما المستويات التالية فتكون باللغة الإنجليزية فقط. النجاح من 80%."}</p>
  <div class="exam-student"><span>${currentLang==="fr"?"Étudiant":"Student"}: ${escapeHtml(currentUser?.username||"Learner")}</span><span>${currentLang==="fr"?"Date":"Date"}: ${new Date().toLocaleDateString("ar-EG")}</span></div>
  <form id="examForm">${questionsHtml}</form>
  <div class="exam-footer"><span>Lingua Academy · ${currentLang==="fr"?"Cours de français":"English Course"}</span><span>Complete all questions</span></div>
 </div><div class="exam-submit"><p id="examProgress">تمت الإجابة: ${answered} / ${quizQuestions.length}</p><button class="btn" onclick="submitExam()">تسليم ورقة الامتحان</button></div>`;
 document.querySelectorAll('#examForm input[type="radio"]').forEach(input=>input.addEventListener('change',()=>{const i=Number(input.name.slice(1));quizAnswers[i]=Number(input.value);saveExamAnswers();}));
 document.querySelectorAll('#examForm .exam-translation').forEach(input=>input.addEventListener('input',()=>{const i=Number(input.dataset.answer);quizAnswers[i]=input.value;saveExamAnswers();}));
}
function saveExamAnswers(){if(activeExam){activeExam.answers=quizAnswers;persistActiveExam();}const progress=document.getElementById('examProgress');if(progress)progress.textContent=`تمت الإجابة: ${quizAnswers.filter(x=>x!==null&&x!=="").length} / ${quizQuestions.length}`;}
function submitExam(){
 const unanswered=quizAnswers.filter(x=>x===null||String(x).trim()==="").length;
 if(unanswered){alert(`لسه فيه ${unanswered} سؤال من غير إجابة. كمّلهم الأول.`);return;}
 quizScore=quizQuestions.reduce((sum,q,i)=>{
  if(q.type==="text")return sum+(q.accepted.some(a=>normalizeAnswer(a)===normalizeAnswer(quizAnswers[i]))?1:0);
  return sum+(Number(quizAnswers[i])===q.c?1:0);
 },0);
 clearActiveExam();finishQuiz();
}
async function finishQuiz(){
 const percent=Math.round(quizScore/quizQuestions.length*100);
 const passed=percent>=80;
 const id=examId();
 let reward=0,saveWarning="";
 if(window.Backend&&Backend.enabled){
  document.getElementById("quizContent").innerHTML='<div class="card"><p>جاري حفظ نتيجتك...</p></div>';
  const r=await Backend.submitExam(id,quizScore,quizQuestions.length);
  if(r.error){saveWarning=r.error;}
  else{reward=r.reward||0;applyServerProfile(Backend.profile);updateStats();}
 }else{
 state.tests++;
 if(!state.examBest)state.examBest={};
 const previousBest=Number(state.examBest[id])||0;
 reward=Math.max(0,quizScore-previousBest);
 if(reward>0){state.points+=reward;state.examBest[id]=quizScore;}
 if(passed&&!state.passedExams.includes(id)){
  state.passedExams.push(id);
  state.lessons=Array.from(new Set([...state.lessons,id]));
 }
 save();
 }
 const review=quizQuestions.map((q,i)=>{
  const correct=q.type==="text"?q.accepted.some(a=>normalizeAnswer(a)===normalizeAnswer(quizAnswers[i])):Number(quizAnswers[i])===q.c;
  const right=q.type==="text"?q.displayAnswer:q.a[q.c];
  const given=q.type==="text"?quizAnswers[i]:q.a[Number(quizAnswers[i])];
  const questionHelp=currentLevel===0&&q.qAr?`<p class="review-ar">${q.qAr}</p>`:"";
  const sentenceHelp=q.sentence?`<p dir="ltr">${q.sentence}</p>${currentLevel===0&&q.sentenceAr?`<p>${q.sentenceAr}</p>`:""}`:"";
  return `<div class="review-row"><b>${i+1}. ${q.q}</b>${questionHelp}${sentenceHelp}<p>إجابتك: ${given} ${correct?'✓':'✗'}</p><p class="correct-answer">الإجابة الصحيحة: ${right}</p></div>`;
 }).join('');
 document.getElementById("quizContent").innerHTML=`<div class="exam-result ${passed?'passed':'failed'}"><div class="emoji">${passed?'🏆':'📝'}</div><h2>${passed?'مبروك! اجتزت الاختبار':'لم تجتز الاختبار هذه المرة'}</h2><h3>درجتك: ${quizScore} / ${quizQuestions.length} (${percent}%)</h3><p>${passed?(reward?`كسبت ${reward} نقطة جديدة مقابل إجاباتك الصحيحة.`:'أنت اجتزت الاختبار من قبل، ولا توجد نقاط جديدة أعلى من أفضل نتيجة سابقة.'):`تحتاج إلى 80% على الأقل. كسبت ${reward} نقطة جديدة مقابل إجاباتك الصحيحة. راجع الدرس وحاول مرة أخرى.`}</p></div>${saveWarning?`<p class="notice">${saveWarning}</p>`:""}<h3>مراجعة الإجابات</h3>${review}<div class="actions"><button class="btn" onclick="startQuiz()">إعادة الاختبار</button><button class="btn secondary" onclick="openLesson(currentUnit)">العودة للدرس</button><button class="btn secondary" onclick="chooseLevel(currentLevel)">الوحدات</button></div>`;
 if(passed)alert(reward?`عاش! حصلت على ${reward} نقطة جديدة مقابل إجاباتك الصحيحة.`:'أنت اجتزت الاختبار بالفعل.');
}

