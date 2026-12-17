/* Offline cache for "Мой 2027". Bump VERSION on each release. */
const VERSION='moy2027-v15';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./w/space.js','./w/diary.js','./w/forest.js','./w/romance.js','./w/calm.js','./w/prince.js','./w/bloom.js','./w/deja.js','./w/hygge.js','./arc/ru.js','./m/plan.js','./m/goals.js','./m/stats.js','./m/diary.js','./b/board.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r.ok&&(r.type==='basic'||r.type==='cors')){const cp=r.clone();caches.open(VERSION).then(c=>c.put(e.request,cp))}return r}).catch(()=>hit);
    return hit||net;
  }));
});
