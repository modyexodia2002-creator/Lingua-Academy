/* Lingua Academy: Supabase backend adapter.
   If config.js is empty (or the library didn't load) Backend.enabled=false
   and the app keeps using the old local-only mode. */
(function(){
 const cfg=window.LINGUA_CONFIG||{};
 const B={enabled:false,client:null,user:null,profile:null,recovering:false};
 window.Backend=B;
 if(!(cfg.SUPABASE_URL&&cfg.SUPABASE_ANON_KEY&&window.supabase&&window.supabase.createClient))return;
 B.client=window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
 B.enabled=true;
 document.body.classList.add("server-mode");
 if(/type=recovery/.test(location.hash))B.recovering=true;

 const $=id=>document.getElementById(id);
 const pendingKey=()=>"linguaPending_"+(B.user?B.user.id:"x");
 function uuid(){
  if(window.crypto&&crypto.randomUUID)return crypto.randomUUID();
  const b=crypto.getRandomValues(new Uint8Array(16));b[6]=(b[6]&15)|64;b[8]=(b[8]&63)|128;
  const h=Array.from(b,x=>x.toString(16).padStart(2,"0")).join("");
  return `${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20)}`;
 }
 function isNetwork(err){return err&&!err.code&&/fetch|network|load failed/i.test(err.message||"")||!navigator.onLine;}
 function arMsg(err){
  const m=(err&&err.message||"").toLowerCase();
  if(isNetwork(err))return "مفيش اتصال بالإنترنت. جرّب تاني.";
  if(m.includes("invalid login"))return "الإيميل أو كلمة المرور غير صحيحة.";
  if(m.includes("already registered"))return "الإيميل ده مسجل بالفعل. سجّل دخولك.";
  if(m.includes("email not confirmed"))return "فعّل إيميلك الأول من الرابط اللي وصلك.";
  if(m.includes("rate limit")||m.includes("too many"))return "محاولات كتير. استنى شوية وجرّب تاني.";
  if(m.includes("password"))return "كلمة المرور ضعيفة. استخدم 6 أحرف على الأقل.";
  if(m.includes("valid email")||m.includes("invalid format"))return "اكتب إيميل صحيح.";
  return "حصلت مشكلة. جرّب تاني.";
 }
 B.refresh=async function(){
  const {data,error}=await B.client.rpc("get_my_profile");
  if(error)throw error;
  B.profile=data;return data;
 };
 async function call(fn,args){
  const {data,error}=await B.client.rpc(fn,args);
  if(error)return {error};
  if(data&&data.profile)B.profile=data.profile;
  return data||{};
 }
 // ---- points (all calculated on the server) ----
 B.submitExam=async function(examId,score,total){
  const job={attempt:uuid(),exam:examId,score,total};
  const r=await call("submit_exam",{p_attempt:job.attempt,p_exam_id:job.exam,p_score:job.score,p_total:job.total});
  if(!r.error)return r;
  if(isNetwork(r.error)){
   try{const q=JSON.parse(localStorage.getItem(pendingKey())||"[]");q.push(job);localStorage.setItem(pendingKey(),JSON.stringify(q));}catch(e){}
   return {queued:true,error:"مفيش اتصال حاليًا. نتيجتك اتحفظت وهتتبعت تلقائيًا لما النت يرجع."};
  }
  return {error:"تعذّر حفظ النتيجة على الخادم ("+(r.error.message||"خطأ")+")."};
 };
 B.flushPending=async function(){
  if(!B.user)return;
  let q=[];try{q=JSON.parse(localStorage.getItem(pendingKey())||"[]");}catch(e){}
  if(!q.length)return;
  const left=[];
  for(const j of q){
   const r=await call("submit_exam",{p_attempt:j.attempt,p_exam_id:j.exam,p_score:j.score,p_total:j.total});
   if(r.error&&isNetwork(r.error))left.push(j);
  }
  localStorage.setItem(pendingKey(),JSON.stringify(left));
  if(left.length<q.length&&B.profile){applyServerProfile(B.profile);updateStats();renderDailyGift();}
 };
 window.addEventListener("online",()=>B.flushPending());
 B.claimGift=async function(){const r=await call("claim_daily_gift");return r.error?{error:arMsg(r.error)}:r;};
 B.addGamePoints=async function(n){const r=await call("add_game_points",{p_points:n});return r.error?{error:arMsg(r.error)}:r;};
 B.resetProgress=async function(){const r=await call("reset_my_progress");return r.error?{error:arMsg(r.error)}:r;};

 // ---- auth ----
 async function enter(){
  const {data}=await B.client.auth.getUser();
  B.user=data&&data.user;
  if(!B.user)throw new Error("no user");
  await B.refresh();
  openApp(B.profile.username,B.profile);
  B.flushPending();
 }
 B.restore=async function(){
  try{
   const {data}=await B.client.auth.getSession();
   if(B.recovering){showRecovery();return;}
   if(data&&data.session)await enter();
  }catch(e){}
 };
 function showRecovery(){const b=$("recoveryBox");if(b)b.style.display="block";authMessage("اكتب كلمة المرور الجديدة.");}
 B.client.auth.onAuthStateChange(ev=>{if(ev==="PASSWORD_RECOVERY"){B.recovering=true;showRecovery();}});
 const val=id=>($(id)?$(id).value.trim():"");
 B.uiSignUp=async function(){
  const email=val("authEmail"),password=$("authPassword").value,username=normalizeUsername(val("authUsername"));
  if(!/^\S+@\S+\.\S+$/.test(email))return authMessage("اكتب إيميل صحيح.");
  if(username.length<3)return authMessage("اسم المستخدم لازم يكون 3 أحرف على الأقل.");
  if(password.length<6)return authMessage("كلمة المرور لازم تكون 6 أحرف على الأقل.");
  authMessage("جاري إنشاء الحساب...");
  const {data,error}=await B.client.auth.signUp({email,password,options:{data:{username},emailRedirectTo:location.origin+location.pathname}});
  if(error)return authMessage(arMsg(error));
  if(data.session){try{await enter();}catch(e){authMessage(arMsg(e));}}
  else authMessage("تم إنشاء الحساب. افتح الإيميل واضغط رابط التفعيل، وبعدها سجّل دخولك.");
 };
 B.uiSignIn=async function(){
  const email=val("authEmail"),password=$("authPassword").value;
  if(!email||!password)return authMessage("اكتب الإيميل وكلمة المرور.");
  authMessage("جاري تسجيل الدخول...");
  const {error}=await B.client.auth.signInWithPassword({email,password});
  if(error)return authMessage(arMsg(error));
  try{await enter();authMessage("");}catch(e){authMessage(arMsg(e));}
 };
 B.uiForgot=async function(){
  const email=val("authEmail");
  if(!/^\S+@\S+\.\S+$/.test(email))return authMessage("اكتب إيميلك فوق الأول، وبعدين اضغط «نسيت كلمة المرور».");
  const {error}=await B.client.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});
  authMessage(error?arMsg(error):"لو الإيميل مسجل، هيوصلك رابط لإعادة تعيين كلمة المرور.");
 };
 B.uiSetNewPassword=async function(){
  const pw=$("newPassword").value;
  if(pw.length<6)return authMessage("كلمة المرور لازم تكون 6 أحرف على الأقل.");
  const {error}=await B.client.auth.updateUser({password:pw});
  if(error)return authMessage(arMsg(error));
  B.recovering=false;$("recoveryBox").style.display="none";$("newPassword").value="";
  try{await enter();}catch(e){authMessage("تم تغيير كلمة المرور. سجّل دخولك.");}
 };
 B.signOut=async function(){await B.client.auth.signOut();B.user=null;B.profile=null;};
})();

// Shared helper (global): copy the server profile into the app state.
function applyServerProfile(p){
 if(!p)return;
 state={
  points:Number(p.points)||0,
  lessons:Array.isArray(p.lessons)?p.lessons:[],
  tests:Number(p.tests)||0,
  passedExams:Array.isArray(p.passed_exams)?p.passed_exams:[],
  examBest:p.exam_best&&typeof p.exam_best==="object"?p.exam_best:{}
 };
}
