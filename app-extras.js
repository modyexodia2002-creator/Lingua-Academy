async function translateNow(){
 const textValue=document.getElementById("translateText").value.trim();
 const from=document.getElementById("fromLang").value;
 const to=document.getElementById("toLang").value;
 const result=document.getElementById("translateResult");
 if(!textValue){alert("اكتب النص اللي عايز تترجمه الأول.");return}
 if(from===to){result.style.display="block";result.textContent=textValue;return}
 result.style.display="block";result.textContent="جاري الترجمة...";
 try{
  const url="https://api.mymemory.translated.net/get?q="+encodeURIComponent(textValue)+"&langpair="+from+"|"+to;
  if(textValue.length>450){result.textContent="النص طويل. اكتب أقل من 450 حرف.";return}
  const response=await fetch(url);
  const data=await response.json();
  const out=data&&data.responseData&&data.responseData.translatedText;
  if(!out||Number(data.responseStatus)!==200||/MYMEMORY WARNING|QUERY LENGTH LIMIT/i.test(out)){result.textContent="خدمة الترجمة مشغولة أو وصلت للحد اليومي. جرّب بعد شوية.";return}
  result.textContent=out;
 }catch(e){result.textContent="حصلت مشكلة في الاتصال بخدمة الترجمة. حاول مرة تانية."}
}
function safeHTML(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
const listeningSentences={
 en:["I would like to learn something new.","Where can I find the nearest hotel?"],
 fr:["Je voudrais apprendre quelque chose de nouveau.","Où se trouve l'hôtel le plus proche ?"],
 de:["Ich möchte etwas Neues lernen.","Wo ist das nächste Hotel?"],
 ar:["أريد أن أتعلم شيئاً جديداً.","أين أقرب فندق؟"]
};
function playListening(){
 const lang=document.getElementById("listenLang").value;
 listeningIndex=0;
 document.getElementById("listenSentence").textContent="استمع جيداً...";
 const u=new SpeechSynthesisUtterance(listeningSentences[lang][0]);
 u.lang=courses[lang].code;speechSynthesis.cancel();speechSynthesis.speak(u);
 document.getElementById("listenSentence").dataset.lang=lang;
}
function showListeningAnswer(){
 const lang=document.getElementById("listenSentence").dataset.lang||"en";
 const answers={
  en:"أريد أن أتعلم شيئاً جديداً.",
  fr:"أريد أن أتعلم شيئاً جديداً.",
  de:"أريد أن أتعلم شيئاً جديداً.",
  ar:"I want to learn something new."
 };
 document.getElementById("listenAnswer").textContent=answers[lang];
}
async function resetProgress(){
 if(confirm("هل أنت متأكد إنك عايز تمسح كل النقاط والدروس والاختبارات؟")){
  if(window.Backend&&Backend.enabled){
   const r=await Backend.resetProgress();
   if(r.error){alert(r.error);return;}
   applyServerProfile(Backend.profile);updateStats();updateGamePoints();alert("تمت إعادة ضبط التقدم.");return;
  }
  state={points:0,lessons:[],tests:0,passedExams:[],examBest:{}};save();updateStats();alert("تمت إعادة ضبط التقدم على هذا الجهاز.");
 }
}


function getAllDictionaryWords(){
 const rows=[];
 courseUnits().forEach((unit,i)=>{
  const level=Math.floor(i/5);
  const all=[...(unit.words||[]),...(currentLang==="fr"?[]:(extraVocabulary[i]||[]))];
  all.forEach(item=>rows.push({word:item[0],meaning:item[1],unit:unit.title,level:levelNames[level]}));
 });
 const seen=new Set();
 return rows.filter(row=>{const key=row.word.toLowerCase();if(seen.has(key))return false;seen.add(key);return true;});
}
function renderDictionary(query=""){
 const results=document.getElementById("dictionaryResults");if(!results)return;
 const term=String(query||"").trim().toLowerCase();
 const all=getAllDictionaryWords();
 const filtered=term?all.filter(row=>row.word.toLowerCase().includes(term)||row.meaning.toLowerCase().includes(term)||row.unit.toLowerCase().includes(term)):all;
 document.getElementById("dictionaryCount").textContent=`${filtered.length} كلمة من أصل ${all.length}`;
 results.innerHTML=filtered.slice(0,100).map(row=>`<article class="vocab-card"><div class="vocab-picture vocab-letter-tile">${escapeHtml(row.word.charAt(0).toUpperCase())}</div><h4 dir="ltr">${escapeHtml(row.word)}</h4><p class="vocab-ar">${escapeHtml(row.meaning)}</p><small class="muted">${escapeHtml(row.level)} · ${escapeHtml(row.unit)}</small><button class="btn secondary small" onclick="speak('${escapeText(row.word)}')">🔊 اسمع النطق</button></article>`).join("")||"<p class='muted'>مفيش كلمة مطابقة. جرّب كتابة جزء من الكلمة أو معناها.</p>";
 if(filtered.length>100)document.getElementById("dictionaryCount").textContent+=` · يتم عرض أول 100 نتيجة؛ ضيّق البحث لنتائج أدق`;
}

function localDateKey(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;}
function dailyGiftKey(){return "linguaDailyGift_"+(currentUser?currentUser.id:"guest");}
function renderDailyGift(){
 const box=document.getElementById("dailyGiftBox");if(!box)return;
 let record={};try{record=JSON.parse(localStorage.getItem(dailyGiftKey())||"{}");}catch(e){}
 const srv=window.Backend&&Backend.enabled;
 const today=srv?(Backend.profile&&Backend.profile.server_today):localDateKey();
 const claimed=srv?!!(Backend.profile&&Backend.profile.last_gift_date===today):record.date===today;
 box.innerHTML=claimed
  ? `<div class="daily-gift-inner"><span class="daily-gift-icon">🎁</span><div><h3>هدية اليوم استلمتها بالفعل</h3><p>ارجع بكرة عشان تستلم هديتك الجديدة.</p><span class="tag">+5 نقاط تمت إضافتها اليوم</span></div></div>`
  : `<div class="daily-gift-inner"><span class="daily-gift-icon">🎁</span><div><h3>هدية يومية مستنياك!</h3><p>افتح هديتك وخد 5 نقاط تشجعك تكمل التعلم.</p><button class="btn" onclick="claimDailyGift()">استلم هديتي</button></div></div>`;
}
async function claimDailyGift(){
 if(window.Backend&&Backend.enabled){
  const r=await Backend.claimGift();
  if(r.error){alert(r.error);return;}
  applyServerProfile(Backend.profile);updateStats();renderDailyGift();return;
 }
 const key=dailyGiftKey();let record={};try{record=JSON.parse(localStorage.getItem(key)||"{}");}catch(e){}
 const today=localDateKey();
 if(record.date===today){renderDailyGift();return;}
 state.points+=5;localStorage.setItem(key,JSON.stringify({date:today,points:5}));save();renderDailyGift();
}

function authMessage(message){
 const el=document.getElementById("authMessage");
 if(el) el.textContent=message;
}
function authInputs(){
 return {
  username:document.getElementById("authUsername").value.trim(),
  password:document.getElementById("authPassword").value
 };
}
function normalizeUsername(value){
 return String(value||"").trim().toLowerCase().replace(/<[^>]*>/g,"").replace(/\s+/g," ");
}
async function passwordHash(password,salt){
 const bytes=new TextEncoder().encode(salt+":"+password);
 if(window.crypto && crypto.subtle){
  const digest=await crypto.subtle.digest("SHA-256",bytes);
  return Array.from(new Uint8Array(digest)).map(b=>b.toString(16).padStart(2,"0")).join("");
 }
 // Fallback for older browsers: demo-only checksum, not suitable for production.
 let hash=2166136261;
 for(const byte of bytes) hash=Math.imul(hash^byte,16777619);
 return String(hash>>>0);
}
function openApp(username,serverProfile){
 currentUser={id:serverProfile&&Backend.user?Backend.user.id:username,username};
 currentLang=localStorage.getItem("linguaLang_"+currentUser.id)||"en";
 localStorage.setItem("linguaLang_"+currentUser.id,currentLang);
 if(serverProfile){
  applyServerProfile(serverProfile);
 }else{
  let saved={points:0,lessons:[],tests:0,passedExams:[]};
  try{
   saved=JSON.parse(localStorage.getItem(progressKey(username))||"{}");
   if(!Array.isArray(saved.passedExams)) saved={points:0,lessons:[],tests:0,passedExams:[]};
  }catch(e){}
  state={
   points:Number(saved.points)||0,
   lessons:Array.isArray(saved.lessons)?saved.lessons:[],
   tests:Number(saved.tests)||0,
   passedExams:Array.isArray(saved.passedExams)?saved.passedExams:[],
   examBest:saved.examBest&&typeof saved.examBest==="object"?saved.examBest:{}
  };
  localStorage.setItem(SESSION_KEY,username);
 }
 const account=document.getElementById("accountEmail");
 if(account) account.textContent="اسم المستخدم: "+username;
 buildLanguages();
 updateStats();
 updateGamePoints();
 renderDailyGift();
 document.body.classList.add("logged-in");
 const initial=location.hash.replace("#","");
 if(restoreActiveExam()){
  history.replaceState({examLock:true},"","#exams");
  return;
 }
 go(document.getElementById(initial)?initial:"home");
}
async function signUp(){
 if(window.Backend&&Backend.enabled)return Backend.uiSignUp();
 const {username,password}=authInputs();
 const clean=normalizeUsername(username);
 if(clean.length<3){
  authMessage("اسم المستخدم لازم يكون 3 أحرف على الأقل.");
  return;
 }
 if(password.length<4){
  authMessage("كلمة المرور لازم تكون 4 أحرف على الأقل.");
  return;
 }
 const users=readUsers();
 if(users[clean]){
  authMessage("اسم المستخدم ده موجود بالفعل. اختار اسم تاني أو سجّل دخولك.");
  return;
 }
 authMessage("جاري إنشاء الحساب...");
 const salt=window.crypto&&crypto.getRandomValues
  ?Array.from(crypto.getRandomValues(new Uint8Array(16))).map(b=>b.toString(16).padStart(2,"0")).join("")
  :String(Date.now())+Math.random();
 users[clean]={salt,hash:await passwordHash(password,salt)};
 writeUsers(users);
 localStorage.setItem(progressKey(clean),JSON.stringify({points:0,lessons:[],tests:0}));
 authMessage("تم إنشاء الحساب بنجاح. أهلاً بيك!");
 openApp(clean);
}
async function signIn(){
 if(window.Backend&&Backend.enabled)return Backend.uiSignIn();
 const {username,password}=authInputs();
 const clean=normalizeUsername(username);
 if(!clean || !password){
  authMessage("اكتب اسم المستخدم وكلمة المرور.");
  return;
 }
 const user=readUsers()[clean];
 if(!user){
  authMessage("اسم المستخدم مش موجود. اضغط «إنشاء حساب جديد» الأول.");
  return;
 }
 authMessage("جاري تسجيل الدخول...");
 const hash=await passwordHash(password,user.salt);
 if(hash!==user.hash){
  authMessage("كلمة المرور غير صحيحة. جرّب تاني.");
  return;
 }
 authMessage("تم تسجيل الدخول بنجاح.");
 openApp(clean);
}
function signOut(){
 if(activeExam){alert("لا يمكن تسجيل الخروج أثناء الامتحان. سلّم الامتحان أولاً.");return;}
 if(window.Backend&&Backend.enabled)Backend.signOut();
 localStorage.removeItem(SESSION_KEY);
 currentUser=null;
 state={points:0,lessons:[],tests:0,passedExams:[],examBest:{}};
 document.body.classList.remove("logged-in");
 document.getElementById("authPassword").value="";
 authMessage("تم تسجيل الخروج. نتمنى نشوفك تاني!");
 window.scrollTo(0,0);
}
function initAuth(){
 if(window.Backend&&Backend.enabled){Backend.restore();return;}
 const username=localStorage.getItem(SESSION_KEY);
 if(username && readUsers()[username]){
  openApp(username);
 }
}
initAuth();

