/* Lingua Boost: clearer grammar cards + more fun games. Loaded last; wraps existing functions only. */
(function(){
 const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
 const STOP=new Set(["and","or","the","to","of","in","for","with","et","ou","le","la","les","de","du","des","un","une"]);
 const rx=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
 function wrap(name,fn){const o=window[name];if(typeof o!=="function")return;window[name]=function(){return fn(o,arguments);};}

 /* ---------- sound ---------- */
 let sfxOn=localStorage.getItem("linguaSfx")!=="off",ac=null;
 function tone(freqs,d){if(!sfxOn)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();freqs.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*d;o.frequency.value=f;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d);});}catch(e){}}
 const sfx={ok:()=>tone([660,880],.09),no:()=>tone([240,170],.12),win:()=>tone([523,659,784,1047],.12)};
 window.toggleSfx=function(){sfxOn=!sfxOn;localStorage.setItem("linguaSfx",sfxOn?"on":"off");const b=$("#sfxBtn");if(b)b.textContent=sfxOn?"🔊 المؤثرات: شغالة":"🔇 المؤثرات: مقفولة";};
 const hero=$(".fun-hero");
 if(hero){const b=document.createElement("button");b.id="sfxBtn";b.className="btn secondary small";b.type="button";b.onclick=toggleSfx;hero.appendChild(b);sfxOn=!sfxOn;toggleSfx();}

 /* ---------- bigger word pool for games (450 words per course instead of 12) ---------- */
 const pools={};
 function unitWords(lang){
  if(pools[lang])return pools[lang];
  const D=window.LINGUA_COURSE_DATA||{},units=lang==="en"?D.englishUnits:lang==="fr"?D.frenchUnits:null,seen=new Set(),out=[];
  (units||[]).forEach(u=>(u.words||[]).forEach(w=>{const k=String(w[0]||"").trim();if(/^\p{L}{3,10}$/u.test(k)&&w[1]&&!seen.has(k.toLowerCase())){seen.add(k.toLowerCase());out.push([k,w[1]]);}}));
  return pools[lang]=out;
 }
 wrap("gameLangWords",(o)=>{const base=o(),extra=unitWords(funSelectedLang),have=new Set(base.map(w=>w[0].toLowerCase()));return base.concat(extra.filter(w=>!have.has(w[0].toLowerCase())));});

 /* ---------- game feel: combo, sounds, shake, stars, confetti ---------- */
 const fx={combo:0,best:0};
 const TOTAL={builder:5,quick:10,memory:6,detective:5,puzzle:5,adventure:5};
 function pop(text,cls){const box=$("#activeGame");if(!box)return;let t=$("#fxToast");if(!t){t=document.createElement("div");t.id="fxToast";box.appendChild(t);}t.className="fx-toast "+cls;t.textContent=text;t.style.animation="none";void t.offsetWidth;t.style.animation="";}
 function hit(){fx.combo++;fx.best=Math.max(fx.best,fx.combo);sfx.ok();pop(fx.combo>=3?"🔥 كومبو ×"+fx.combo:"✔ صح!","good");}
 function miss(){fx.combo=0;sfx.no();pop("✖ حاول تاني","bad");const b=$("#activeGame");if(b){b.classList.add("fx-shake");setTimeout(()=>b.classList.remove("fx-shake"),420);}}
 ["answerQuick","checkBuilder","answerDetective","answerPuzzle","answerAdventure","flipMemory"].forEach(n=>wrap(n,(o,a)=>{
  const s0=funGame.score,t0=funGame.tries,r=o.apply(null,a),right=funGame.score>s0;
  if(n==="flipMemory"){if(funGame.tries>t0)right?hit():miss();}else right?hit():miss();
  return r;}));
 wrap("launchFunGame",(o,a)=>{fx.combo=0;fx.best=0;return o.apply(null,a);});
 function confetti(){const w=document.createElement("div");w.className="confetti-wrap";const c=["#7155dc","#20ad7a","#ffb020","#ff5d8f","#3aa0ff"];for(let i=0;i<40;i++){const p=document.createElement("i");p.style.cssText=`left:${Math.random()*100}%;background:${c[i%5]};animation-delay:${Math.random()*.6}s;animation-duration:${1.6+Math.random()*1.4}s`;w.appendChild(p);}document.body.appendChild(w);setTimeout(()=>w.remove(),3200);}
 wrap("finishFunGame",(o,a)=>{
  const type=funGame.type,total=TOTAL[type]||5,ratio=Math.min(1,funGame.score/total),stars=ratio>=.9?3:ratio>=.6?2:funGame.score>0?1:0;
  const r=o.apply(null,a),f=$("#gamePlayArea .game-finish");
  if(f){const d=document.createElement("div");d.className="fx-result";d.innerHTML=`<div class="fx-stars" aria-label="${stars} من 3 نجوم">${"★".repeat(stars)}<span>${"★".repeat(3-stars)}</span></div>`+(fx.best>=2?`<p class="fx-best">🔥 أفضل كومبو: ×${fx.best}</p>`:"");f.insertBefore(d,f.children[1]||null);}
  if(stars>=2){confetti();sfx.win();}
  return r;});

 /* ---------- grammar cards ---------- */
 /* quick-check helpers */
 function optionsRow(q,blank,ans,opts){
  const row=document.createElement("div");row.className="gq-options";
  opts.forEach(t=>{const bt=document.createElement("button");bt.type="button";bt.className="btn secondary small";bt.textContent=t;bt.dir="ltr";
   bt.onclick=()=>{if(q.dataset.done)return;if(t.toLowerCase()===ans.toLowerCase()){q.dataset.done="1";blank.textContent=ans;blank.classList.add("ok");bt.classList.add("ok");sfx.ok();}else{bt.classList.add("no");bt.disabled=true;sfx.no();}};row.appendChild(bt);});
  return row;
 }
 function customQuiz(pq){
  const q=document.createElement("div");q.className="grammar-quiz";q.innerHTML="<b>⚡ تمرين سريع: كمّل الجملة</b>"+(pq.hint?`<span class="gq-hint">${escapeHtml(pq.hint)}</span>`:"");
  const s=document.createElement("p");s.className="gq-sentence";s.lang=currentLang;const parts=pq.q.split("___"),blank=document.createElement("span");blank.className="blank";blank.textContent="_____";
  s.append(parts[0],blank,parts[1]||"");q.appendChild(s);q.appendChild(optionsRow(q,blank,pq.a,shuffle(pq.o.slice())));return q;
 }
 function enhance(){
  $$("#lessonContent .grammar-part").forEach((card,idx)=>{
   if(card.dataset.boost)return;card.dataset.boost="1";
   const part=(((window.courseUnits&&courseUnits()[currentLevel*5+currentUnit])||{}).grammarParts||[])[idx]||{};
   if(part.mistake&&part.mistake.wrong){const m=document.createElement("div");m.className="grammar-mistake";m.innerHTML=`<b>⚠️ غلطة شائعة</b><p class="gm-line" dir="ltr"><span class="gm-x">✖ ${escapeHtml(part.mistake.wrong)}</span><span class="gm-ok">✔ ${escapeHtml(part.mistake.right)}</span></p>`+(part.mistake.note?`<p>${escapeHtml(part.mistake.note)}</p>`:"");card.appendChild(m);}
   if(part.tip){const t=document.createElement("div");t.className="grammar-tip";t.innerHTML="💡 "+escapeHtml(part.tip);card.appendChild(t);}
   if(part.quiz)card.appendChild(customQuiz(part.quiz));
   const h=$("h4",card),sm=h&&$("small",h);
   if(sm&&h.firstChild){const t=h.firstChild.textContent.trim().replace(/[.:]$/,""),a=sm.textContent.trim().replace(/[.:]$/,"");h.firstChild.textContent=t+" ";if(!a||a.toLowerCase()===t.toLowerCase())sm.remove();else sm.textContent=a;}
   const fe=$(".grammar-form span",card),ex=$(".example-en",card);if(!fe||!ex)return;
   const form=fe.textContent,chips=form.split(/[,،;]|\s\/\s/).map(x=>x.trim().replace(/\.$/,"")).filter(Boolean);
   fe.innerHTML=chips.map(c=>`<span class="chip">${escapeHtml(c)}</span>`).join("");
   const toks=[...new Set((form.match(/[\p{L}’]{2,}/gu)||[]).filter(t=>!STOP.has(t.toLowerCase())))];
   if(!toks.length)return;
   ex.innerHTML=escapeHtml(ex.textContent).replace(new RegExp("(?<![\\p{L}])("+toks.map(rx).join("|")+")(?![\\p{L}])","giu"),"<mark>$1</mark>");
   const marks=$$("mark",ex);
   if(marks.length>4){$$("mark",ex).forEach(m=>m.replaceWith(m.textContent));return;}
   if(part.quiz!==undefined||!marks.length||toks.length<2)return;
   const PRON=new Set(["i","you","he","she","it","we","they","je","tu","il","elle","nous","vous","ils","elles","on"]);
   const tgt=marks.find(m=>!PRON.has(m.textContent.toLowerCase()))||marks[0],ans=tgt.textContent,pool=toks.filter(t=>t.toLowerCase()!==ans.toLowerCase()),good=pool.filter(t=>!PRON.has(t.toLowerCase())),
   opts=shuffle([ans,...shuffle(PRON.has(ans.toLowerCase())||good.length<2?pool:good).slice(0,2)]);
   const c=ex.cloneNode(true);c.className="gq-sentence";c.removeAttribute("id");
   const blank=document.createElement("span");blank.className="blank";blank.textContent="_____";
   const tIdx=marks.indexOf(tgt);$$("mark",c).forEach((m,i)=>i===tIdx?m.replaceWith(blank):m.replaceWith(m.textContent));
   const q=document.createElement("div");q.className="grammar-quiz";q.innerHTML="<b>⚡ تمرين سريع: كمّل الجملة</b>";q.appendChild(c);
   q.appendChild(optionsRow(q,blank,ans,opts));card.appendChild(q);
  });
 }
 const lc=document.getElementById("lessonContent");
 if(lc){let busy=false;new MutationObserver(()=>{if(busy)return;busy=true;requestAnimationFrame(()=>{busy=false;try{enhance();}catch(e){}});}).observe(lc,{childList:true,subtree:true});}

 /* ---------- launch helpers ---------- */
 window.cancelExam=function(){
  if(!confirm("لو خرجت دلوقتي الامتحان هيتلغي وإجاباتك مش هتتحسب. متأكد؟"))return;
  clearActiveExam();chooseLevel(currentLevel);
 };
 window.deleteAccount=async function(){
  if(!confirm("هتحذف حسابك وكل نقاطك وتقدمك نهائيًا ومينفعش ترجعهم. متأكد؟"))return;
  const id=currentUser&&currentUser.id,name=currentUser&&currentUser.username;
  if(window.Backend&&Backend.enabled){
   const {error}=await Backend.client.rpc("delete_my_account");
   if(error){alert("تعذّر حذف الحساب. جرّب تاني بعد شوية.");return;}
  }else{
   const users=readUsers();delete users[name];writeUsers(users);
   Object.keys(localStorage).filter(k=>id&&k.includes(id)).forEach(k=>localStorage.removeItem(k));
   localStorage.removeItem(progressKey(name));
  }
  activeExam=null;
  signOut();
  alert("تم حذف حسابك.");
 };
 if("serviceWorker" in navigator&&/^https?:/.test(location.protocol)){window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));}
})();
