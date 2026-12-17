/* Каталог миров «В какой мир ты хочешь попасть сегодня?».
   Грузится только по кнопке. Карточка — арка-портал, в которой живёт сцена мира (та же, что на фоне приложения).
   Сцены подгружаются по одной, пока видна заглушка из палитры мира. Переход — круг, раскрывающийся из точки нажатия
   (View Transitions; без них — мягкая вуаль). Данные пользователя не трогаются, меняется только prefs.world. */
(()=>{
const A=self.MWapi;if(!A)return;
const T={ru:{k:'Шесть миров',t:'В какой мир ты хочешь попасть сегодня?',s:'Меняется всё оформление. Цели, привычки и фото остаются на месте.',open:'Открыть мир',here:'Ты здесь',home:'Домашний мир',other:'Другие темы',close:'Закрыть',pal:'Палитра'},
 uz:{k:'Olti dunyo',t:'Bugun qaysi dunyoga kirmoqchisiz?',s:'Butun koʻrinish oʻzgaradi. Maqsadlar, odatlar va suratlar joyida qoladi.',open:'Dunyoni ochish',here:'Siz shu yerdasiz',home:'Uy dunyosi',other:'Boshqa mavzular',close:'Yopish',pal:'Ranglar'}};
const DS={
 deja:{ru:'Старинная сказка, где часы идут назад, а чай всегда в шесть. Розы, карты и двери, которые ведут не туда, куда ждёшь.',uz:'Soatlar orqaga yuradigan, choy esa doim oltida boʻladigan eski ertak. Atirgullar, kartalar va kutilmagan joyga olib boradigan eshiklar.'},
 bloom:{ru:'За старой садовой дверью заросший сад, который оживает вместе с твоими делами. Засушенные цветы, ключ и бабочки.',uz:'Eski bogʻ eshigi ortida ishlaring bilan birga jonlanadigan chakalakzor bogʻ. Quritilgan gullar, kalit va kapalaklar.'},
 forest:{ru:'Тихая долина у реки: лодка, мостик, грибные поляны и светлячки над тропинкой. Место, где можно выдохнуть.',uz:'Daryo boʻyidagi sokin vodiy: qayiq, koʻprikcha, qoʻziqorinli yalangliklar va soʻqmoq ustida yaltiroq qoʻngʻizlar.'},
 nora:{ru:'Круглая дверь в холме, камин, книги и карта на столе. Дом, куда возвращаешься после большого пути.',uz:'Tepalikdagi dumaloq eshik, kamin, kitoblar va stoldagi xarita. Katta yoʻldan keyin qaytadigan uy.'},
 never:{ru:'Ночное небо, большая луна и острова, которые летают. Мир, где ещё можно всё.',uz:'Tungi osmon, katta oy va uchib yuradigan orollar. Hali hammasi mumkin boʻlgan dunyo.'},
 emerald:{ru:'Дорога из золотого кирпича ведёт к изумрудному городу. Мир смелости и пути к жизни, которую ты строишь.',uz:'Oltin gʻisht yoʻl zumrad shaharga olib boradi. Jasorat va oʻzingiz qurayotgan hayotga yoʻl dunyosi.'},
 prince:{ru:'Ночное небо, золотые звёзды и маленькая планета с розой.',uz:'Tungi osmon, oltin yulduzlar va atirgulli kichkina sayyora.'}};
/* фон карточки, текст, акцент, шрифт названия, палитра */
const C={
 deja:['#2b1a17','#f3e6cc','#c9a45c','Alice',['#f3e6cc','#d8a3a0','#7a2335','#3b2420','#8fa4b8','#c9a45c']],
 bloom:['#e9e6d6','#2f3524','#c0694a',"'Cormorant Garamond'",['#9caf88','#6b7445','#f6f1e4','#d9a5a0','#c0694a','#d4b062']],
 forest:['#1d2b2c','#f4ecd8','#e2c46a','Kurale',['#2f5a3c','#7d9a4e','#f4ecd8','#8fa9bf','#7a5236','#e2c46a']],
 nora:['#241a12','#f3e6c8','#d99a3c',"'Old Standard TT'",['#2e4a2f','#5b3a24','#b5563a','#f3e6c8','#d99a3c','#c9a24a']],
 never:['#0c1533','#eef0fb','#f2cc6b',"'Amatic SC'",['#0e1a3d','#1b2a5c','#b8a6e6','#9cc6ee','#d5dbe8','#f2cc6b']],
 emerald:['#0b2a20','#f7f2e2','#d4af37',"'Poiret One'",['#1f8a5c','#0d3b2b','#f7f2e2','#d4af37','#5cc1b0','#c9efdd']],
 prince:['#152241','#f8ecd0','#f6c453',"'Marck Script'",['#152241','#22366b','#f7ecd3','#f6c453','#e8b27e']]};
const GF='family=Alice&family=Cormorant+Garamond:ital,wght@1,600&family=Kurale&family=Old+Standard+TT:wght@700&family=Amatic+SC:wght@700&family=Poiret+One&family=Marck+Script';
/* значок-замковый камень над названием */
const MK={deja:'<circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 13V8.5M12 13l3 2M12 3v2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
 bloom:'<circle cx="7" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M11 12h10M18 12v4M21 12v3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
 forest:'<path d="M12 3c3 0 7 3 7 7H5c0-4 4-7 7-7ZM10 10v8a2 2 0 0 0 4 0v-8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="9" cy="6.5" r="1" fill="currentColor"/><circle cx="14.5" cy="7" r="1.2" fill="currentColor"/>',
 nora:'<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 5l2 7-2 7-2-7Z" fill="currentColor"/>',
 never:'<path d="M15 3a9 9 0 1 0 6 13A7 7 0 0 1 15 3Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M7 5l.8 1.7L9.5 7.5 7.8 8.3 7 10 6.2 8.3 4.5 7.5 6.2 6.7Z" fill="currentColor"/>',
 emerald:'<path d="M6 4h12l4 6-10 11L2 10Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M2 10h20M9 4l3 17 3-17" fill="none" stroke="currentColor" stroke-width="1.1"/>',
 prince:'<path d="M12 2l2.6 6.4L21 9l-5 4.3L17.6 20 12 16.5 6.4 20 8 13.3 3 9l6.4-.6Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>'};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rm=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const css=`.wcat{position:fixed;inset:0;z-index:45;overflow:auto;overscroll-behavior:contain;color:#f4ecdf;background:radial-gradient(900px 600px at 15% -10%,#3a2a4a,transparent 60%),radial-gradient(800px 600px at 100% 30%,#123a2e,transparent 60%),#110d12;font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
.wcat[hidden]{display:none}.wcat.in{animation:wcIn .45s cubic-bezier(.2,.7,.2,1) both}@keyframes wcIn{from{opacity:0}}
.wcw{max-width:1180px;margin:0 auto;padding:calc(18px + env(safe-area-inset-top,0px)) max(16px,4vw) 64px}
.wctop{display:flex;justify-content:flex-end}.wcx{width:48px;height:48px;border-radius:50%;display:grid;place-items:center;color:inherit;background:#ffffff12;box-shadow:inset 0 0 0 1px #ffffff26}.wcx svg{width:22px;height:22px}
.wch{text-align:center;max-width:760px;margin:4px auto 30px}.wck{font-size:12px;letter-spacing:.24em;text-transform:uppercase;color:#d8c39a;display:flex;align-items:center;justify-content:center;gap:12px}.wck::before,.wck::after{content:"";width:36px;height:1px;background:currentColor;opacity:.6}
.wch h2{font:400 clamp(32px,7.4vw,58px)/1.04 "Cormorant Garamond",Georgia,serif;font-style:italic;margin:14px 0 12px;letter-spacing:-.01em;text-wrap:balance}.wch p{color:#cfc4b4;max-width:46ch;margin:0 auto}
.wcg{display:grid;gap:18px;grid-template-columns:minmax(0,1fr)}@media(min-width:640px){.wcg{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(min-width:1000px){.wcg{grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}}
.wci{position:relative;border-radius:26px;padding:12px 12px 20px;background:var(--b);color:var(--c);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--a) 40%,transparent),0 30px 50px -30px #000;display:flex;flex-direction:column;transition:transform .5s cubic-bezier(.2,.7,.2,1),box-shadow .5s}
.wci:hover{transform:translateY(-4px);box-shadow:inset 0 0 0 1px var(--a),0 40px 60px -30px #000,0 0 40px -14px var(--a)}
.wca{position:relative;aspect-ratio:9/10;border-radius:50% 50% 16px 16px/34% 34% 16px 16px;overflow:hidden;background:var(--ph);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--a) 70%,transparent);isolation:isolate}
.wca::after{content:"";position:absolute;inset:7px;border-radius:inherit;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--a) 55%,transparent);pointer-events:none;z-index:2}
.wca>div{position:absolute;inset:0;transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}.wca svg{width:100%;height:100%;display:block}
.wci:hover .wca>div{transform:scale(1.045)}
.wci:not(.vis) .wfx *{animation-play-state:paused!important}
.wca .ld{position:absolute;inset:0;display:grid;place-items:center}.wca .ld i{width:36px;height:36px;border-radius:50%;border:2px solid color-mix(in srgb,var(--c) 30%,transparent);border-top-color:var(--a);animation:wcSp 1s linear infinite}@keyframes wcSp{to{transform:rotate(1turn)}}
.wcb{padding:16px 8px 0;display:flex;flex-direction:column;gap:8px;flex:1}
.wcm{display:flex;align-items:center;gap:10px;color:var(--a);font-size:12px;letter-spacing:.18em;text-transform:uppercase}.wcm svg{width:22px;height:22px;flex:none}.wcm::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,currentColor,transparent);opacity:.5}
.wci h3{font:400 calc(30px*var(--hs,1))/1.05 var(--f),Georgia,serif;margin:2px 0 0;color:var(--c);letter-spacing:.005em}
.wci p{margin:0;color:color-mix(in srgb,var(--c) 78%,var(--b));font-size:15px;line-height:1.5}
.wcp{display:flex;gap:6px;margin:4px 0 6px}.wcp i{width:22px;height:22px;border-radius:50%;box-shadow:inset 0 0 0 1px #ffffff30,0 0 0 1px #00000030}
.wco{margin-top:auto;min-height:48px;border-radius:999px;font-weight:600;font-size:15px;background:var(--a);color:var(--b);display:flex;align-items:center;justify-content:center;gap:10px;box-shadow:0 10px 24px -12px var(--a);transition:transform .2s}
.wco:hover{transform:translateY(-1px)}.wco svg{width:18px;height:18px;transition:transform .3s}.wco:hover svg{transform:translateX(3px)}
.wci.cur .wco{background:transparent;color:var(--a);box-shadow:inset 0 0 0 1.5px var(--a)}
.wci.cur::before{content:attr(data-here);position:absolute;z-index:3;top:22px;left:50%;transform:translateX(-50%);font-size:12px;font-weight:700;letter-spacing:.08em;padding:4px 12px;border-radius:99px;background:var(--a);color:var(--b);white-space:nowrap}
.wchome{margin-top:22px}.wchome .wci{flex-direction:row;gap:16px;align-items:stretch}.wchome .wca{width:38%;flex:none;aspect-ratio:auto;min-height:200px;border-radius:999px 999px 16px 16px/44% 44% 16px 16px}
@media(max-width:520px){.wchome .wci{flex-direction:column}.wchome .wca{width:auto;aspect-ratio:16/10;min-height:0}}
.wcoth{margin-top:30px}.wcoth h4{font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:#bdb2a3;margin:0 0 10px;font-weight:600}
.wcl{display:flex;flex-wrap:wrap;gap:8px}.wcl button{min-height:44px;display:flex;align-items:center;gap:10px;padding:6px 16px 6px 6px;border-radius:999px;background:#ffffff0d;box-shadow:inset 0 0 0 1px #ffffff22;color:inherit;font-size:14px}.wcl button i{width:32px;height:32px;border-radius:50%}.wcl button[aria-pressed=true]{box-shadow:inset 0 0 0 1.5px #f4ecdf}
.wcat :focus-visible{outline:3px solid #f4ecdf;outline-offset:3px}.wcat #wcT:focus{outline:0}
.wcveil{position:fixed;inset:0;z-index:70;pointer-events:none;opacity:0;transition:opacity .28s}
html.wvt::view-transition-old(root){animation:none}
html.wvt::view-transition-new(root){animation:wvtIn .95s cubic-bezier(.65,0,.25,1) both}
@keyframes wvtIn{from{clip-path:circle(0 at var(--cx,50%) var(--cy,50%))}to{clip-path:circle(150vmax at var(--cx,50%) var(--cy,50%))}}
@media(prefers-reduced-motion:reduce){.wcat.in,.wca>div,.wci{animation:none;transition:none}}`;
let el=null,ret=null,io=null,fontsOn=false;const got={},cssIn={};
const L=()=>T[A.lang()]||T.ru;
const ARR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
function cardH(w,i,home){const c=C[w],n=A.names()[w],cur=A.get()===w,d=DS[w][A.lang()]||DS[w].ru,l=L();
 return `<article class="wci${cur?' cur':''}" data-k="${w}" data-here="${esc(l.here)}" style="--b:${c[0]};--c:${c[1]};--a:${c[2]};--f:${c[3]};--ph:${A.meta[w]?A.meta[w][1]:c[0]};${w==='never'?'--hs:1.3':''}">
 <div class="wca" aria-hidden="true"><div class="ld"><i></i></div></div>
 <div class="wcb"><div class="wcm"><svg viewBox="0 0 24 24" aria-hidden="true">${MK[w]}</svg><span>${home?esc(l.home):'0'+(i+1)}</span></div>
 <h3>${esc(n[0])}</h3><p>${esc(d)}</p>
 <div class="wcp" role="img" aria-label="${esc(l.pal)}">${c[4].map(x=>`<i style="background:${x}"></i>`).join('')}</div>
 <button type="button" class="wco" data-go="${w}">${cur?esc(l.here):esc(l.open)+ARR}</button></div></article>`}
function build(){const l=L(),others=A.list.filter(w=>!A.fairy.includes(w)&&w!=='prince');
 el.innerHTML=`<div class="wcw"><div class="wctop"><button type="button" class="wcx" data-x="1" aria-label="${esc(l.close)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
 <header class="wch"><p class="wck">${esc(l.k)}</p><h2 id="wcT" tabindex="-1">${esc(l.t)}</h2><p>${esc(l.s)}</p></header>
 <div class="wcg">${A.fairy.map((w,i)=>cardH(w,i)).join('')}</div>
 <div class="wchome">${cardH('prince',0,1)}</div>
 <div class="wcoth"><h4>${esc(l.other)}</h4><div class="wcl">${others.map(w=>`<button type="button" data-go="${w}" aria-pressed="${A.get()===w}"><i style="background:${A.meta[w][1]}"></i>${esc(A.names()[w][0])}</button>`).join('')}</div></div></div>`;
 el.setAttribute('aria-labelledby','wcT');
 if(io)io.disconnect();
 io='IntersectionObserver' in self?new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('vis',e.isIntersecting)),{rootMargin:'40px'}):null;
 el.querySelectorAll('.wci').forEach(x=>{io?io.observe(x):x.classList.add('vis');if(self.MW&&MW[x.dataset.k])paint(x.dataset.k)});
}
/* сцена мира в арке: статичный слой + живой слой */
function paint(w){const m=self.MW&&MW[w];if(!m||!el)return;
 if(!cssIn[w]&&m.css){cssIn[w]=1;const st=document.createElement('style');st.textContent=m.css;document.head.appendChild(st)}
 el.querySelectorAll(`.wci[data-k="${w}"] .wca`).forEach(box=>{const home=!!box.closest('.wchome'),W=home?420:360,H=home?300:400;
  const h={rng:K0.rng,f:K0.f,L:A.lang(),rit:false,rm:rm()};let r;
  try{r=m.card?m.card(W,H,h):m.bg?m.bg(W,H,h):m.scene(W,H,h)}catch(e){r=''}
  if(!Array.isArray(r))r=[r,''];
  const sv=(c,cl)=>c?`<div class="${cl}"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMin slice">${c}</svg></div>`:'';
  box.innerHTML=sv(r[0],'wst')+sv(r[1],'wfx')})}
const K0={rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}},f:n=>Math.round(n*10)/10};
function need(w){if(got[w])return;got[w]=1;if(self.MW&&MW[w]){paint(w);return}
 const src='w/'+w+'.js';let sc=document.querySelector(`script[src="${src}"]`);
 if(!sc){sc=document.createElement('script');sc.src=src;document.head.appendChild(sc)}
 sc.addEventListener('load',()=>{if(self.MW&&MW[w])paint(w)})}
addEventListener('mwready',e=>paint(e.detail));
function go(w,ev){const cur=A.get();if(w===cur){close();return}
 const r=document.documentElement,b=ev&&ev.target.closest('button'),bb=b?b.getBoundingClientRect():null;
 r.style.setProperty('--cx',(bb?bb.left+bb.width/2:innerWidth/2)+'px');r.style.setProperty('--cy',(bb?bb.top+bb.height/2:innerHeight/2)+'px');
 const run=()=>{A.set(w);close(true);A.render();scrollTo(0,0)};
 if(rm()){run();return}
 if(document.startViewTransition){r.classList.add('wvt');try{const t=document.startViewTransition(run);t.finished.finally(()=>r.classList.remove('wvt'))}catch(e){r.classList.remove('wvt');run()}return}
 const v=document.createElement('div');v.className='wcveil';v.style.background=(C[w]||[A.meta[w]?A.meta[w][0]:'#000'])[0];document.body.appendChild(v);
 requestAnimationFrame(()=>{v.style.opacity=1;setTimeout(()=>{run();v.style.opacity=0;setTimeout(()=>v.remove(),400)},300)})}
function open(){
 if(!el){const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  el=document.createElement('div');el.className='wcat';el.hidden=true;el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');document.body.appendChild(el);
  el.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){go(g.dataset.go,e);return}if(e.target.closest('[data-x]'))close()});
  el.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();close()}})}
 ret=document.activeElement;build();el.hidden=false;el.classList.remove('in');void el.offsetWidth;el.classList.add('in');el.scrollTop=0;
 document.documentElement.classList.add('lock');
 const h=el.querySelector('#wcT');if(h)h.focus({preventScroll:true});
 /* шрифты названий — одним маленьким запросом только с нужными буквами */
 if(!fontsOn&&!(navigator.connection&&navigator.connection.saveData)){fontsOn=true;const txt=[...new Set(Object.values(T).map(x=>x.t).join('')+A.list.map(w=>{const n=A.names()[w];return n[0]}).join('')+'ДежавюГербарийЧащаНораНеверлендИзумрудныймирDejavyuGerbariyChangalzorInichaNeverlendZumraddunyoМаленькийпринцKichkinashahzoda')].join('');
  const lk=document.createElement('link');lk.rel='stylesheet';lk.href='https://fonts.googleapis.com/css2?'+GF+'&display=swap&text='+encodeURIComponent(txt);document.head.appendChild(lk)}
 /* сцены грузим по очереди: сначала текущий мир и первые карточки */
 [A.get(),...A.fairy,'prince'].forEach((w,i)=>setTimeout(()=>need(w),i*60));
}
function close(silent){if(!el||el.hidden)return;el.hidden=true;document.documentElement.classList.remove('lock');if(io)io.disconnect();el.innerHTML='';
 if(!silent&&ret&&document.contains(ret))ret.focus()}
self.MWC={open,close};
})();
