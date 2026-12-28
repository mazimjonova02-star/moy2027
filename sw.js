/* Offline cache for "Мой 2027". Bump VERSION on each release. */
const VERSION='moy2027-v53';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./favicon-96.png','./favicon-32.png','./w/kit.js','./m/plan.js','./m/goals.js','./m/stats.js','./m/diary.js','./m/cloud.js','./m/ladder.js','./m/facts.js','./m/matrix.js','./m/ask.js','./m/photo.js','./m/intro.js','./m/prince3d.js','./m/sound.js'];
/* миры (w/<id>.js), каталог (w/cat.js), разбор аркана и карта желаний попадают в кэш, когда их открыли */
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
/* свои файлы: сначала сеть, чтобы обновления были видны сразу; копия из кэша — только без сети или если сеть не ответила за 4 с.
   Чужие (шрифты и т. п.): как раньше, сначала копия, свежая подтягивается в фоне. */
self.addEventListener('fetch',e=>{
  const q=e.request;
  if(q.method!=='GET')return;
  if(/\.supabase\.(co|in)\//.test(q.url))return; /* аккаунт и синк — всегда из сети, мимо кэша */
  const own=new URL(q.url).origin===self.location.origin;
  const hit=caches.match(q);
  const net=fetch(q,own?{cache:'no-cache'}:undefined).then(r=>{
    if(r.ok&&(r.type==='basic'||r.type==='cors')){const cp=r.clone();e.waitUntil(caches.open(VERSION).then(c=>c.put(q,cp)))}
    return r});
  e.waitUntil(net.catch(()=>{}));
  if(!own){e.respondWith(hit.then(h=>h||net));return}
  e.respondWith(hit.then(h=>{
    if(!h)return net;
    const slow=new Promise(res=>setTimeout(res,4000,h));
    return Promise.race([net.then(r=>r.ok?r:h,()=>h),slow]);
  }));
});
