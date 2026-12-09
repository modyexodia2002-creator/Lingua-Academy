const { courses, levelNames, curriculum, englishUnits, extraVocabulary } = window.LINGUA_COURSE_DATA;
const frenchUnits = window.LINGUA_COURSE_DATA.frenchUnits || [];
function courseUnits(){ return currentLang === "fr" ? frenchUnits : englishUnits; }
let currentLevel=0;
let currentLang=localStorage.getItem("linguaLang")||"en";
let currentUnit=0;
let quizIndex=0,quizScore=0,quizQuestions=[];
let state={points:0,lessons:[],tests:0,passedExams:[],examBest:{}};
let activeExam=null;
function activeExamKey(){return "linguaActiveExam_"+(currentUser?currentUser.id:"guest");}
function persistActiveExam(){if(activeExam)localStorage.setItem(activeExamKey(),JSON.stringify(activeExam));}
function clearActiveExam(){localStorage.removeItem(activeExamKey());activeExam=null;}
function restoreActiveExam(){
 try{const raw=localStorage.getItem(activeExamKey());if(!raw)return false;const saved=JSON.parse(raw);if(!saved||saved.version!==2||!Array.isArray(saved.questions)||!saved.questions.length){clearActiveExam();return false;}
  activeExam=saved;currentLang=saved.lang||"en";currentLevel=Number(saved.level)||0;currentUnit=Number(saved.unit)||0;quizQuestions=saved.questions;quizAnswers=Array.isArray(saved.answers)?saved.answers:Array(quizQuestions.length).fill(null);
  renderExamPaper();history.replaceState({examLock:true},"","#exams");document.querySelectorAll(".page").forEach(x=>x.classList.toggle("active",x.id==="exams"));return true;
 }catch(e){clearActiveExam();return false;}
}
let listeningIndex=0;
let currentUser=null;

const USERS_KEY="linguaDemoUsers";
const SESSION_KEY="linguaDemoSession";

function readUsers(){
 try{return JSON.parse(localStorage.getItem(USERS_KEY)||"{}");}
 catch(e){return {};}
}
function writeUsers(users){
 localStorage.setItem(USERS_KEY,JSON.stringify(users));
}
function progressKey(username){
 return "linguaProgress_"+username;
}
function save(){
 localStorage.setItem("linguaLang_"+(currentUser?currentUser.id:"guest"),currentLang);
 updateStats();
 if(!currentUser||(window.Backend&&Backend.enabled)) return;
 const payload={
  points:Number(state.points)||0,
  lessons:Array.isArray(state.lessons)?state.lessons:[],
  tests:Number(state.tests)||0,
  passedExams:Array.isArray(state.passedExams)?state.passedExams:[],
  examBest:state.examBest||{}
 };
 localStorage.setItem(progressKey(currentUser.id),JSON.stringify(payload));
}
function updateStats(){
 document.getElementById("points").textContent=state.points;
 document.getElementById("homeLessons").textContent=state.lessons.length;
 document.getElementById("profilePoints").textContent=state.points;
 document.getElementById("profileLessons").textContent=state.lessons.length;
 document.getElementById("profileTests").textContent=state.tests;
 document.getElementById("homeProgress").style.width=Math.min(state.passedExams.length/30*100,100)+"%";
 document.getElementById("badges").innerHTML=
  (state.points>=10?"<span class='tag'>⭐ أول 10 نقاط</span>":"")+
  (state.lessons.length>=1?"<span class='tag'>📚 أول درس</span>":"")+
  (state.tests>=1?"<span class='tag'>🎯 أول اختبار</span>":"")+
  (state.points>=100?"<span class='tag'>🏆 جامع النقاط</span>":"")+
  (state.points<10&&state.lessons.length===0&&state.tests===0?"لم تحصل على شارات بعد. ابدأ التعلم!":"");
}
function go(page){
 if(activeExam && page!=="exams"){
  alert("أنت داخل الامتحان الآن. لازم تسلّم ورقة الامتحان الأول قبل ما تخرج.");
  if(location.hash!=="#exams") history.pushState({examLock:true},"","#exams");
  return;
 }
 document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
 const target=document.getElementById(page);
 if(!target)return;
 target.classList.add("active");
 document.querySelectorAll(".bottom-nav button").forEach(b=>b.classList.toggle("active",b.dataset.page===page || (["levels","units","lesson","exams"].includes(page)&&b.dataset.page==="learn")));
 if(location.hash!=="#"+page) history.pushState(null,"","#"+page);
 if(page==="profile")updateStats();
 if(page==="dictionary")renderDictionary();
 if(page==="funzone")updateGamePoints();
 window.scrollTo(0,0);
}
window.addEventListener("popstate",()=>{
 if(activeExam){
  history.pushState({examLock:true},"","#exams");
  document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id==="exams"));
  window.scrollTo(0,0);
  alert("الامتحان لم ينتهِ بعد. أكمل الإجابات ثم اضغط تسليم ورقة الامتحان.");
  return;
 }
 const page=location.hash.replace("#","");
 if(document.getElementById(page)){
  document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===page));
  document.querySelectorAll(".bottom-nav button").forEach(b=>b.classList.toggle("active",b.dataset.page===page || (["levels","units","lesson","exams"].includes(page)&&b.dataset.page==="learn")));
  if(page==="profile")updateStats();
 }
});
window.addEventListener("beforeunload",e=>{
 if(activeExam){e.preventDefault();e.returnValue="الامتحان لم ينتهِ بعد. هل تريد مغادرة الصفحة؟";return e.returnValue;}
});
function buildLanguages(){
 const langs=["en","fr"];
 document.getElementById("languageCards").innerHTML=langs.map(key=>`
 <button class="card-button" onclick="chooseLanguage('${key}')">
 <div class="emoji">${courses[key].flag}</div><h3>${courses[key].name}</h3>
 <p class="muted">ابدأ رحلتك في تعلم ${courses[key].name}</p>
 <span class="tag">ابدأ الآن ←</span></button>`).join("");
}
function chooseLanguage(key){
 currentLang=key;save();
 document.getElementById("levelsTitle").textContent="مستويات "+courses[key].name;
 document.getElementById("levelCards").innerHTML=levelNames.map((level,i)=>`
 <button class="card-button" onclick="chooseLevel(${i})">
 <span class="tag">${level}</span><h3>${["الأساسيات","توسيع المحادثة","التواصل باستقلالية","الطلاقة والنقاش","اللغة المتقدمة","الإتقان الكامل"][i]}</h3>
 <p class="muted">${["ابدأ من الصفر وتعلم المواقف اليومية","تحدث عن مواقف أكثر تنوعاً","عبّر عن رأيك في موضوعات مختلفة","ناقش أفكاراً معقدة بثقة","استخدم اللغة أكاديمياً ومهنياً","أتقن الفروق الدقيقة والأساليب"][i]}</p><span class="tag">5 وحدات تعليمية ←</span></button>`).join("");
 go("levels");
}
function examId(){return currentLang+"-"+currentLevel+"-"+currentUnit;}
function isUnitPassed(level,unit){return state.passedExams.includes(currentLang+"-"+level+"-"+unit);}
function requiredPoints(level,unit){return Math.max(0,(level*5+unit)*10);}
function canUnlockUnit(level,unit){
 if(level===0&&unit===0)return true;
 const prevLevel=unit===0?level-1:level;
 const prevUnit=unit===0?4:unit-1;
 return prevLevel>=0&&isUnitPassed(prevLevel,prevUnit)&&state.points>=requiredPoints(level,unit);
}
function chooseLevel(index){
 currentLevel=index;
 const level=curriculum[index];
 document.getElementById("unitsTitle").textContent=(courses[currentLang]?.name||"Language")+" · "+level.level+" Course";
 document.getElementById("unitCards").innerHTML=level.units.map((unit,i)=>{
  const unlocked=canUnlockUnit(index,i);
  const passed=isUnitPassed(index,i);
  const title=courseUnits()[index*5+i].title;
  return `<button class="card-button" style="margin-bottom:12px" ${unlocked?`onclick="openLesson(${i})"`:'disabled'}><span class="tag">${level.level} · Unit ${i+1}</span><h3>${title} ${passed?'✓':unlocked?'':'🔒'}</h3><p class="muted">${courseUnits()[index*5+i].goal}</p><span class="tag">${passed?'تم الاجتياز':unlocked?'افتح الدرس والاختبار':`اجتز السابقة واجمع ${Math.max(0,requiredPoints(index,i)-state.points)} نقطة إضافية`} ←</span></button>`;
 }).join("");
 go("units");
}
