/* Offline cache for "Мой 2027". Bump VERSION on each release. */
const VERSION='moy2027-v35';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./favicon.svg','./favicon-32.png','./w/kit.js','./m/plan.js','./m/goals.js','./m/stats.js','./m/diary.js','./m/cloud.js','./m/ladder.js'];
/* миры (w/<id>.js), каталог (w/cat.js), разбор аркана и карта желаний попадают в кэш, когда их открыли */
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
/* страница и скрипты — сначала из сети, чтобы новая версия была видна сразу; копия нужна без сети или если сеть молчит 4 с.
   картинки и шрифты — сразу из копии, обновляются в фоне. Записи (localStorage, IndexedDB) этот файл не трогает. */
const WAIT=4000;
const put=(q,r)=>{if(r.ok&&(r.type==='basic'||r.type==='cors')){const cp=r.clone();caches.open(VERSION).then(c=>c.put(q,cp)).catch(()=>{})}return r};
const saved=q=>caches.match(q).then(h=>h||(q.mode==='navigate'?caches.match('./index.html'):undefined));
async function fresh(q){
  const net=fetch(q).then(r=>put(q,r));
  const slow=new Promise(res=>setTimeout(res,WAIT)).then(()=>saved(q)).then(h=>h||net);
  try{const r=await Promise.race([net,slow]);return r.status>=500&&await saved(q)||r}
  catch(e){const h=await saved(q);if(h)return h;throw e}
}
async function quick(q){
  const h=await caches.match(q),net=fetch(q).then(r=>put(q,r));
  if(!h)return net;net.catch(()=>{});return h;
}
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET')return;
  if(/\.supabase\.(co|in)\//.test(q.url))return; /* аккаунт и синк — всегда из сети, мимо кэша */
  const own=new URL(q.url).origin===location.origin;
  e.respondWith(own&&(q.mode==='navigate'||/^(script|style|manifest|document)$/.test(q.destination)||/\.(js|html|json|webmanifest)$/.test(new URL(q.url).pathname))?fresh(q):quick(q));
});
