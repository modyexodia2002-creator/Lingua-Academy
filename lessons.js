function emojiImageUrl(emoji){
 const code=[...emoji].map(ch=>ch.codePointAt(0)).filter(cp=>cp!==0xfe0f).map(cp=>cp.toString(16)).join('-');
 return `https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/${code}.svg`;
}
function getLessonVocabulary(data,unitIndex){
 if(currentLang === "fr") return data.words.map(w=>[w[0],w[1],null]);
 const additions=extraVocabulary[currentLevel*5+unitIndex]||[];
 return [...data.words.map((w,i)=>[w[0],w[1],['👋','🌍','🏙️','🎓','🗣️','🧠'][i%6]]),...additions];
}
function buildDialogue(data,unitIndex){
 const original=Array.isArray(data.dialogue)?data.dialogue:[];
 const ar=Array.isArray(data.dialogueAr)?data.dialogueAr:[];
 const pairs=[];
 for(let i=0;i+1<original.length;i+=2){
  const q=String(original[i]||'').replace(/^A\s*:\s*/,'');
  const a=String(original[i+1]||'').replace(/^B\s*:\s*/,'');
  if(!q||!a)continue;
  pairs.push({question:q,answer:a,questionAr:String(ar[i]||'راجع معنى السؤال من سياق الحوار.'),answerAr:String(ar[i+1]||'راجع معنى الإجابة من سياق الحوار.'),number:pairs.length+1});
 }
 return pairs;
}

function buildUsefulExpressions(data,unitIndex){
 return Array.isArray(data.expressions)?data.expressions.map(item=>[item[0],item[1]]):[];
}

function buildGrammarExamples(data,unitIndex){
 const parts=Array.isArray(data.grammarParts)?data.grammarParts:[];
 const examples=[];
 parts.forEach(part=>{
  if(part.example)examples.push([part.example,part.exampleAr||'مثال يوضح استخدام القاعدة.']);
  if(part.example2)examples.push([part.example2,part.example2Ar||'مثال إضافي على القاعدة.']);
 });
 if(data.example)examples.unshift([data.example,data.exampleAr||'المثال الأساسي من الوحدة.']);
 const unique=[];const seen=new Set();
 examples.forEach(x=>{const key=x[0].trim().toLowerCase();if(key&&!seen.has(key)){seen.add(key);unique.push(x);}});
 return unique.slice(0,8);
}

function openLesson(index){
 currentUnit=index;
 const data=courseUnits()[currentLevel*5+index];
 const passed=isUnitPassed(currentLevel,index);
 const vocab=getLessonVocabulary(data,index);
 const dialogue=buildDialogue(data,index);
 const expressions=buildUsefulExpressions(data,index);
 const grammarExamples=buildGrammarExamples(data,index);
 document.getElementById("lessonTitle").textContent=data.title+" · "+(courses[currentLang]?.name||"");
 const teacherSlides=buildTeacherSlides(data);
 window.currentTeacherSlides=teacherSlides;
 window.currentTeacherIndex=0;
 const teacherHtml=`<div class="teacher-video card" id="teacherVideo">
  <div class="teacher-stage"><img class="teacher-avatar" src="assets/teacher-classroom.webp" width="660" height="920" decoding="async" alt="مدرس Lingua Academy داخل الفصل">
   <div class="teacher-caption"><span class="teacher-live">● المدرس بيشرح</span><span class="teacher-scene-label" id="teacherSceneLabel">${teacherSlides[0].label||"شرح الوحدة"}</span><h3 id="teacherSceneTitle">${teacherSlides[0].title}</h3><div id="teacherSceneText" class="teacher-scene-content">${teacherSlides[0].text}</div></div>
  </div>
  <div class="teacher-controls"><button class="btn" onclick="teacherSpeak()">🔊 اسمع الشرح</button><button class="btn secondary" onclick="teacherPrev()">السابق</button><button class="btn secondary" onclick="teacherNext()">التالي ←</button></div>
  <div class="teacher-shortcuts"><button onclick="jumpToLessonSection('vocabularySection')">الكلمات</button><button onclick="jumpToLessonSection('grammarSection')">الجرامر</button><button onclick="jumpToLessonSection('dialogueSection')">المحادثة</button><button onclick="jumpToLessonSection('readingSection')">القراءة</button><button onclick="jumpToLessonSection('writingSection')">الكتابة</button></div>
  <div class="teacher-progress"><span id="teacherProgress">المشهد 1 من ${teacherSlides.length}</span><div><i id="teacherProgressBar"></i></div></div>
  <p class="muted teacher-note">المدرس موجود داخل الدرس فقط، ويشرح محتوى الوحدة خطوة بخطوة.</p>
 </div>`;
 const vocabularyHtml=vocab.map((w,i)=>`<article class="vocab-card">
   <div class="vocab-picture vocab-letter-tile" aria-hidden="true">${String(w[0]).trim().charAt(0).toUpperCase()}</div>
   <div class="vocab-number">${String(i+1).padStart(2,'0')}</div>
   <h4 lang="${currentLang}" dir="ltr">${w[0]}</h4><p class="vocab-ar">${w[1]}</p>
   <button class="btn secondary small" onclick="speak('${escapeText(w[0])}')">🔊 اسمع النطق</button>
  </article>`).join('');
 const dialogueHtml=dialogue.map(item=>`<div class="dialogue-pair"><span class="dialogue-number">سؤال ${item.number}</span><div class="speech speech-a"><b>الشخص الأول</b><p dir="ltr">${item.question}</p><p class="dialogue-ar">${item.questionAr}</p><button class="btn secondary small" onclick="speak('${escapeText(item.question)}')">🔊</button></div><div class="speech speech-b"><b>الشخص الثاني</b><p dir="ltr">${item.answer}</p><p class="dialogue-ar">${item.answerAr}</p><button class="btn secondary small" onclick="speak('${escapeText(item.answer)}')">🔊</button></div><p class="dialogue-ar">${item.number===1?'ابدأ بالاستماع للسؤال ثم اقرأ الإجابة وحاول تبديل الأدوار.':'تدرّب على السؤال والإجابة بصوت واضح، ثم حاول الإجابة من نفسك.'}</p></div>`).join('');
 document.getElementById("lessonContent").innerHTML=teacherHtml+`
 <div class="lesson-intro card"><span class="tag">${curriculum[currentLevel].level} · Unit ${index+1} of 5</span><h3>🎯 هدف الوحدة</h3><p dir="ltr" lang="${currentLang}" class="lesson-en">${data.goal}</p><p class="lesson-ar">${data.goalAr||"شرح الهدف بالعربية."}</p><div class="lesson-meta"><span>📘 15 كلمة جديدة</span><span>💬 3 تبادلات في المحادثة</span><span>🧩 قاعدة + مثالان</span></div></div>
 <section class="lesson-section" id="vocabularySection"><div class="section-heading"><span class="section-icon">🖼️</span><div><h3>مفردات الوحدة</h3><p>اقرأ الكلمة ومعناها، ثم اسمع النطق. أزلنا الصور غير المطابقة للكلمات.</p></div><span class="section-count">15 كلمة</span></div><div class="vocab-grid">${vocabularyHtml}</div></section>
 <section class="lesson-section grammar-section" id="grammarSection"><div class="section-heading"><span class="section-icon">🧩</span><div><h3>Grammar · القاعدة</h3><p>افهم القاعدة أولاً، ثم شاهد استخدامها في جمل حقيقية.</p></div></div><div class="grammar-explain"><h4>الفكرة العامة للقاعدة</h4><p dir="ltr" lang="${currentLang}" class="lesson-en">${data.grammar}</p><p class="lesson-ar">${data.grammarAr||"شرح القاعدة بالعربية."}</p></div><h4 class="subheading">كل جزء من الجرامر لوحده</h4><div class="grammar-parts">${(data.grammarParts||[]).map((part,i)=>`<article class="grammar-part"><span class="grammar-part-no">الجزء ${i+1}</span><h4>${part.title} <small>${part.arabicTitle||""}</small></h4><p>${part.rule}</p><div class="grammar-form"><b>التكوين:</b> <span dir="ltr">${part.form}</span></div><div class="grammar-example"><span>مثال</span><p class="example-en" lang="${currentLang}" dir="ltr">${part.example}</p><p class="example-ar">${part.exampleAr}</p><button class="btn secondary small" onclick="speak('${escapeText(part.example)}')">🔊 اسمع المثال</button></div></article>`).join('')}</div><h4 class="subheading">أمثلة إضافية</h4>${grammarExamples.map((x,i)=>`<div class="grammar-example"><span>مثال ${i+1}</span><p class="example-en" dir="ltr">${x[0]}</p><p class="example-ar">${x[1]}</p><button class="btn secondary small" onclick="speak('${escapeText(x[0])}')">🔊 اسمع المثال</button></div>`).join('')}</section>
 <section class="lesson-section dialogue-section" id="dialogueSection"><div class="section-heading"><span class="section-icon">💬</span><div><h3>محادثة بين شخصين</h3><p>حوار مترابط من موقف الوحدة، بسؤال وإجابة وترجمة واضحة.</p></div><span class="section-count">${dialogue.length} تبادلات</span></div><div class="dialogue-context">الموقف: ${data.title}. اقرأ الحوار كأنك تتحدث مع شخص أمامك.</div>${dialogueHtml}</section>
 <section class="lesson-section extras-section practical-skills-section">
  <div class="section-heading"><span class="section-icon">🎓</span><div><h3>أكاديمية التدريب العملي</h3><p>تدريبات حقيقية تساعدك تستخدم لغة الوحدة في الكتابة والمحادثة والفهم وتصحيح الأخطاء.</p></div></div>
  <div class="practical-skills-grid">
   <button class="practical-skill-card" onclick="openTrainingLab('writing')"><span>✍️</span><b>معمل الكتابة</b><small>اكتب جملة أو فقرة وتعلّم من النموذج.</small></button>
   <button class="practical-skill-card" onclick="openTrainingLab('speaking')"><span>🗣️</span><b>معمل المحادثة</b><small>اختر الرد المناسب في مواقف يومية.</small></button>
   <button class="practical-skill-card" onclick="openTrainingLab('reading')"><span>📖</span><b>الفهم والاستيعاب</b><small>اقرأ نص الوحدة وأجب عن أسئلة الفهم.</small></button>
   <button class="practical-skill-card" onclick="openTrainingLab('correction')"><span>🛠️</span><b>عيادة الأخطاء</b><small>اكتشف الخطأ وصحّح الجملة بنفسك.</small></button>
   <button class="practical-skill-card" onclick="openTrainingLab('vocabulary')"><span>🧠</span><b>بنك المفردات</b><small>راجع كلمات الوحدة في سياق جديد.</small></button>
  </div>
 </section>
 <section class="lesson-section vocabulary-game-section"><div class="section-heading"><span class="section-icon">🧠</span><div><h3>تحدي تثبيت الكلمات</h3><p>اختار المعنى الصحيح للكلمة. تدريب للتعلم من غير صور مضللة أو نقاط قابلة للتكرار.</p></div></div><div id="vocabularyGame" class="vocabulary-game"><p>جاهز تختبر ذاكرتك في كلمات الوحدة؟</p><button class="btn" onclick="startVocabularyGame()">ابدأ التحدي</button></div></section>
 <section class="lesson-section reading-section" id="readingSection"><div class="section-heading"><span class="section-icon">📖</span><div><h3>اقرأ وافهم</h3><p>اقرأ النص وحاول فهم الفكرة العامة قبل الترجمة.</p></div></div><div class="reading-paper"><p dir="ltr" lang="${currentLang}" class="reading-en">${data.reading}</p><p class="reading-ar">${data.readingAr||"الترجمة العربية للنص."}</p><button class="btn secondary small" onclick="speak('${escapeText(data.reading)}')">🔊 استمع للنص</button></div></section>
 <section class="lesson-section writing-section" id="writingSection"><div class="section-heading"><span class="section-icon">✍️</span><div><h3>تدريب الكتابة</h3><p>اكتب بنفسك ولا تكتفِ بقراءة الأمثلة.</p></div></div><p dir="ltr" lang="${currentLang}" class="lesson-en">${data.task}</p><p class="lesson-ar">${data.taskAr||"نفّذ المهمة باللغة الإنجليزية."}</p><textarea id="paragraph" class="field" rows="4" placeholder="اكتب إجابتك باللغة الإنجليزية هنا..."></textarea><button class="btn secondary" onclick="checkParagraph()">راجع عدد الكلمات</button><p id="paragraphResult"></p></section>
 <div class="notice">${passed?'اجتزت اختبار هذه الوحدة بالفعل. يمكنك مراجعة الدرس والاختبار.':'بعد مراجعة الكلمات والقاعدة والمحادثة والتدريبات، ادخل الاختبار. كل إجابة صحيحة تضيف نقطة، وتُحتسب النقاط الجديدة حسب أفضل نتيجة لك. لا تُفتح الوحدة التالية إلا بعد اجتياز الاختبار واستيفاء رصيد النقاط المطلوب.'}</div>
 <button class="btn lesson-exam-button" onclick="startQuiz()">ابدأ اختبار الوحدة ←</button>`;
 go("lesson");
 renderTeacherScene();
}
let vocabularyGameQuestions=[],vocabularyGameIndex=0,vocabularyGameScore=0;
function startVocabularyGame(){
 const data=courseUnits()[currentLevel*5+currentUnit];
 const words=getLessonVocabulary(data,currentUnit).slice();
 vocabularyGameQuestions=words.slice(0,Math.min(5,words.length)).map((word,i)=>{
  const distractors=words.filter((w,j)=>j!==words.indexOf(word)).sort(()=>Math.random()-.5).slice(0,3).map(w=>w[1]);
  const options=[word[1],...distractors].sort(()=>Math.random()-.5);
  return {word:word[0],options,correct:options.indexOf(word[1])};
 });
 vocabularyGameIndex=0;vocabularyGameScore=0;renderVocabularyGameQuestion();
}
function renderVocabularyGameQuestion(){
 const box=document.getElementById('vocabularyGame');if(!box)return;
 if(vocabularyGameIndex>=vocabularyGameQuestions.length){
  box.innerHTML=`<h3>خلصت التحدي! 🎉</h3><p>إجاباتك الصحيحة: ${vocabularyGameScore} من ${vocabularyGameQuestions.length}</p><p class="muted">التحدي للتدريب فقط؛ النقاط الأساسية تُكتسب من أفضل نتيجة في الامتحان.</p><button class="btn secondary" onclick="startVocabularyGame()">تدرب مرة أخرى</button>`;return;
 }
 const q=vocabularyGameQuestions[vocabularyGameIndex];
 box.innerHTML=`<span class="tag">السؤال ${vocabularyGameIndex+1} من ${vocabularyGameQuestions.length}</span><h3 dir="ltr" class="game-word">${escapeHtml(q.word)}</h3><p>اختار المعنى الصحيح:</p><div class="game-options">${q.options.map((option,i)=>`<button class="answer" onclick="answerVocabularyGame(${i})">${escapeHtml(option)}</button>`).join('')}</div>`;
}
function answerVocabularyGame(index){
 const q=vocabularyGameQuestions[vocabularyGameIndex];const buttons=document.querySelectorAll('#vocabularyGame .answer');
 buttons.forEach((b,i)=>{b.disabled=true;if(i===q.correct)b.classList.add('correct');if(i===index&&i!==q.correct)b.classList.add('wrong');});
 if(index===q.correct)vocabularyGameScore++;
 setTimeout(()=>{vocabularyGameIndex++;renderVocabularyGameQuestion();},650);
}



// Practical Training Academy: lesson-linked activities. No points are awarded just for opening a task.
let activeTrainingType = "";
function openTrainingLab(type){
 activeTrainingType=type;
 const data=courseUnits()[currentLevel*5+currentUnit];
 const vocab=getLessonVocabulary(data,currentUnit);
 const titleMap={writing:"معمل الكتابة",speaking:"معمل المحادثة",reading:"الفهم والاستيعاب",correction:"عيادة الأخطاء",vocabulary:"بنك المفردات"};
 document.getElementById("trainingTitle").textContent=titleMap[type]||"أكاديمية التدريب العملي";
 document.getElementById("trainingIntro").textContent="تدريب مرتبط بوحدة: "+data.title+" · "+(courses[currentLang]?.name||"");
 const box=document.getElementById("trainingWorkspace");
 if(type==="writing"){
  box.innerHTML=`<h3>✍️ اكتب بنفسك</h3><p dir="ltr" lang="${currentLang}">${escapeHtml(data.task||"Write a short paragraph about this unit.")}</p><p>${escapeHtml(data.taskAr||"اكتب إجابتك باللغة التي تتعلمها.")}</p><textarea id="trainingAnswer" class="field" rows="5" placeholder="اكتب إجابتك هنا..." dir="auto"></textarea><button class="btn" onclick="checkTrainingWriting()">راجع إجابتي</button><div id="trainingFeedback" class="training-feedback" aria-live="polite"></div>`;
 }else if(type==="speaking"){
  const lines=buildDialogue(data,currentUnit);
  const line=lines[Math.min(1,lines.length-1)]||["Hello!","مرحباً!"];
  const opts=[line[0],...(lines.filter((x,i)=>i!==1).slice(0,2).map(x=>x[0]))].sort(()=>Math.random()-.5);
  box.innerHTML=`<h3>🗣️ اختر الرد المناسب</h3><p>أنت في محادثة من موضوع الوحدة. ما الرد الأنسب للموقف التالي؟</p><div class="training-prompt" dir="ltr">${escapeHtml(lines[0]?.[0]||"Hello!")}</div><div class="game-options">${opts.map((x,i)=>`<button class="answer" onclick="answerTrainingChoice(${i},${opts.indexOf(line[0])})">${escapeHtml(x)}</button>`).join("")}</div><div id="trainingFeedback" class="training-feedback" aria-live="polite"></div><p class="muted">استمع إلى الجمل من أزرار النطق داخل الدرس، ثم جرّب تمثيل الحوار بصوتك.</p>`;
 }else if(type==="reading"){
  const questions=data.questions||[];
  const q=questions[0];
  box.innerHTML=`<h3>📖 اقرأ ثم أجب</h3><div class="reading-paper"><p dir="ltr" lang="${currentLang}">${escapeHtml(data.reading||"")}</p><p>${escapeHtml(data.readingAr||"")}</p></div>${q?`<p><b>${escapeHtml(q.q)}</b></p><div class="game-options">${q.a.map((a,i)=>`<button class="answer" onclick="answerTrainingReading(${i},${q.c})">${escapeHtml(a)}</button>`).join("")}</div>`:`<p>استخرج ثلاث كلمات جديدة من النص واكتب معانيها في دفتر الملاحظات.</p>`}<div id="trainingFeedback" class="training-feedback" aria-live="polite"></div>`;
 }else if(type==="correction"){
  const sample=vocab.find(w=>w&&w[0])||["word","كلمة"];
  const wrong=currentLang==="en"?"I are learning "+sample[0]+".":currentLang==="fr"?"Je sont "+sample[0]+".":currentLang==="de"?"Ich sind "+sample[0]+".":"أنا يكون أتعلم "+sample[1]+".";
  const right=currentLang==="en"?"I am learning "+sample[0]+".":currentLang==="fr"?"J'apprends "+sample[0]+".":currentLang==="de"?"Ich lerne "+sample[0]+".":"أنا أتعلم "+sample[1]+".";
  box.innerHTML=`<h3>🛠️ اكتشف الخطأ</h3><p>الجملة التالية فيها خطأ. اكتبها بشكل صحيح:</p><div class="training-prompt" dir="ltr">${escapeHtml(wrong)}</div><input id="trainingCorrection" class="field" dir="auto" placeholder="اكتب الجملة بعد التصحيح"><button class="btn" onclick="checkTrainingCorrection()">تحقق من التصحيح</button><div id="trainingFeedback" class="training-feedback" aria-live="polite"></div><p class="muted">النموذج الصحيح يظهر بعد محاولتك.</p>`;
  window.trainingExpectedCorrection=right;
 }else{
  const picks=vocab.slice(0,Math.min(5,vocab.length));
  box.innerHTML=`<h3>🧠 مراجعة المفردات</h3><p>راجع كلمات الوحدة ومعانيها، ثم أخفِ المعاني وحاول تذكرها.</p><div class="training-vocab-list">${picks.map((w,i)=>`<div class="training-vocab-row"><b dir="ltr">${escapeHtml(w[0])}</b><span id="trainingMeaning${i}">${escapeHtml(w[1])}</span><button class="btn secondary small" onclick="speak('${escapeText(w[0])}')">🔊</button><button class="btn secondary small" onclick="toggleTrainingMeaning(${i})">إخفاء/إظهار</button></div>`).join("")}</div><div class="training-feedback">راجع الكلمات بصوت عالٍ، ثم كوّن جملة من عندك بكل كلمة.</div>`;
 }
 go("trainingLab");
}
function checkTrainingWriting(){
 const answer=(document.getElementById("trainingAnswer")?.value||"").trim();
 const feedback=document.getElementById("trainingFeedback");
 if(!answer){feedback.textContent="اكتب إجابتك أولاً، وبعدها راجعها.";return;}
 const count=answer.split(/\s+/).filter(Boolean).length;
 feedback.innerHTML=`أحسنت إنك بدأت الكتابة! كتبت ${count} كلمة. راجع ترتيب الجملة، واستخدام الكلمات والقواعد، ثم قارن إجابتك بمطلوب الوحدة: <b>${escapeHtml(courseUnits()[currentLevel*5+currentUnit].task||"")}</b>.`;
}
function answerTrainingChoice(selected,correct){
 const fb=document.getElementById("trainingFeedback");
 fb.textContent=selected===correct?"إجابة موفقة! اقرأ الحوار كاملاً وحاول تمثيله بصوتك.":"مش الاختيار الأنسب. ارجع للحوار في الدرس واقرأ الردود مرة أخرى.";
 document.querySelectorAll("#trainingWorkspace .answer").forEach(b=>b.disabled=true);
}
function answerTrainingReading(selected,correct){
 const fb=document.getElementById("trainingFeedback");
 fb.textContent=selected===correct?"إجابة صحيحة! حاول تلخيص النص في جملة واحدة.":"راجع النص مرة أخرى وابحث عن الكلمة المفتاحية في السؤال.";
 document.querySelectorAll("#trainingWorkspace .answer").forEach(b=>b.disabled=true);
}
function checkTrainingCorrection(){
 const answer=(document.getElementById("trainingCorrection")?.value||"").trim();
 const fb=document.getElementById("trainingFeedback");
 const expected=window.trainingExpectedCorrection||"";
 if(!answer){fb.textContent="اكتب التصحيح أولاً.";return;}
 fb.innerHTML=(answer.toLowerCase().replace(/[.!?]/g,"").trim()===expected.toLowerCase().replace(/[.!?]/g,"").trim()?"ممتاز!":"راجع المثال") + ` · النموذج الصحيح: <b dir="ltr">${escapeHtml(expected)}</b>`;
}
function toggleTrainingMeaning(i){
 const el=document.getElementById("trainingMeaning"+i);if(!el)return;
 el.hidden=!el.hidden;
}

// Fun Zone: six self-contained mini-games. Game rewards are kept separate from exam points.
