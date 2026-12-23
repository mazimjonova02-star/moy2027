/* Offline cache for "Мой 2027". Bump VERSION on each release. */
const VERSION='moy2027-v34';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./favicon.svg','./favicon-32.png','./w/kit.js','./m/plan.js','./m/goals.js','./m/stats.js','./m/diary.js','./m/cloud.js','./m/ladder.js'];
/* миры (w/<id>.js), каталог (w/cat.js), разбор аркана и карта желаний попадают в кэш, когда их открыли */
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  if(/\.supabase\.(co|in)\//.test(e.request.url))return; /* аккаунт и синк — всегда из сети, мимо кэша */
  e.respondWith(caches.match(e.request).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r.ok&&(r.type==='basic'||r.type==='cors')){const cp=r.clone();caches.open(VERSION).then(c=>c.put(e.request,cp))}return r}).catch(()=>hit);
    return hit||net;
  }));
});
