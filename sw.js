/* Offline cache for "Мой 2027". Bump VERSION on each release. */
const VERSION='moy2027-v99';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./favicon-96.png','./favicon-32.png','./w/prince.js','./m/live.js','./m/world.js','./m/orb.js','./m/husk.js','./m/bench.js','./m/ny.js','./m/card.js','./m/yard.js','./m/parade.js','./m/lantern.js','./m/quest.js','./m/mail.js','./m/voice.js','./m/jar.js','./m/birds.js','./m/star.js','./m/air.js','./m/b612.js','./m/camp.js','./m/sun.js','./m/rose.js','./m/boat.js','./m/wise.js','./m/amb.js','./m/hand3d.js','./m/fox3d.js','./m/foxrun3d.js','./m/fox.js','./m/plan.js','./m/goals.js','./m/order.js','./m/map.js','./m/stats.js','./m/diary.js','./m/cloud.js','./m/ladder.js','./m/facts.js','./m/matrix.js','./m/ask.js','./m/photo.js','./m/intro.js','./m/prince3d.js','./m/sound.js','./assets/ui/home.webp','./assets/ui/goal.webp','./assets/ui/habit.webp','./assets/ui/year.webp','./assets/ui/stats.webp','./assets/ui/wins.webp','./assets/ui/mem.webp','./assets/ui/cap.webp','./assets/ui/let.webp','./assets/ui/jar.webp','./assets/ui/jar-big.webp','./assets/ui/board.webp','./assets/ui/flower.webp','./assets/ui/drop.webp','./assets/ui/set.webp','./assets/ui/star.webp','./assets/ui/lantern.webp','./assets/ui/feather.webp','./assets/ui/can.webp','./assets/ui/mood1.webp','./assets/ui/mood2.webp','./assets/ui/mood3.webp','./assets/ui/mood4.webp','./assets/ui/mood5.webp','./assets/worlds/prince/stickers/scene.webp'];
/* разбор аркана, карта желаний и остальные картинки попадают в кэш, когда их открыли */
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
