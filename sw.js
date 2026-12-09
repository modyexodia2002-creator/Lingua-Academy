/* Lingua Academy service worker: works offline, always tries the network first so updates show up. */
const CACHE="lingua-v8";
const FILES=["./","index.html","config.js","css/style.css","data/course-data.js","data/grammar-a1.js","data/grammar-a2.js","js/backend.js","js/app-core.js","js/lessons.js","js/games.js","js/exams-teacher.js","js/app-extras.js","js/boost.js","assets/teacher-classroom.webp","manifest.webmanifest","favicon.svg","icon-192.png","privacy.html"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=="GET"||u.origin!==location.origin)return;   // never touch Supabase / translation / CDN requests
 e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy));}return res;}).catch(()=>caches.match(r).then(m=>m||caches.match("index.html"))));
});
