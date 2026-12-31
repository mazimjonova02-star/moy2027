/* Мой 2027 · звук: музыка заставки и тихие отклики на касания. Ни одного аудиофайла: ноты своей мелодии играет Web Audio.
   prefs.nomus = 1 — без музыки, prefs.noclk = 1 — касания без звука, prefs.nonat = 1 — без звуков природы.
   Регулятор всегда на экране (блок «регулятор» внизу): громкость и «без звука» живут на этом устройстве, localStorage moy2027.vol.
   Браузер не даёт звук до первого касания, поэтому заставка показывает кнопку «С музыкой», пока контекст закрыт. */
(A=>{
const AC=self.AudioContext||self.webkitAudioContext,hz=n=>440*Math.pow(2,(n-69)/12);
const VOL=1.7;
let C=null,bus=null,idle=0,cur=null,hold=0;
let V={v:.7,m:0};try{const q=JSON.parse(localStorage.getItem('moy2027.vol'));if(q&&q.v>=0&&q.v<=1)V={v:+q.v,m:q.m?1:0}}catch(e){}
let hu=0;const gain=()=>V.m||hu?0:1.9*V.v*V.v;
/* ---- зал: общий выход с мягким эхом ---- */
function room(c){
  const out=c.createDynamicsCompressor(),dry=c.createGain(),wet=c.createGain(),cv=c.createConvolver(),n=Math.floor(c.sampleRate*2.6),b=c.createBuffer(2,n,c.sampleRate);
  out.threshold.value=-14;out.ratio.value=3;out.attack.value=.01;out.release.value=.3;
  for(let k=0;k<2;k++){const d=b.getChannelData(k);let y=0,s=k?9173:4241;for(let i=0;i<n;i++){s=s*16807%2147483647;const t=i/n,a=.55-.47*t;y+=a*((s/1073741823-1)-y);d[i]=y*Math.pow(1-t,3.2)*Math.min(1,i/400)}}
  cv.buffer=b;dry.connect(out);wet.gain.value=.55;wet.connect(cv);cv.connect(out);const m=c.createGain();out.connect(m);m.connect(c.destination);return{dry,wet,m}}
/* голос: частичные тоны p=[кратность, громкость, затухание с]; send — сколько уходит в эхо */
function pluck(c,to,t,f,v,p,send,pan,att){
  const g=c.createGain(),s=c.createGain();let o=g;s.gain.value=send;
  if(pan&&c.createStereoPanner){o=c.createStereoPanner();o.pan.value=pan;g.connect(o)}
  o.connect(to.dry);o.connect(s);s.connect(to.wet);
  for(const[k,a,d]of p){if(f*k>14000)continue;const x=c.createOscillator(),e=c.createGain();x.frequency.value=f*k;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v*a,t+(att||.004));e.gain.exponentialRampToValueAtTime(v*a*.0008+1e-6,t+d);x.connect(e);e.connect(g);x.start(t);x.stop(t+d+.02)}
  return g}
const BOX=[[1,1,1.9],[2,.22,1.1],[4.07,.16,.35],[6.6,.05,.12]],HARP=[[1,1,1.5],[2,.42,.8],[3,.18,.45],[4,.07,.25]],BELL=[[1,1,3.4],[2.01,.35,2.2],[3.02,.16,1.4],[5.4,.06,.6]],WOOD=[[1,1,.30],[3.93,.16,.07]],KAL=[[1,1,.75],[2,.18,.4],[5.3,.07,.08]];
/* струнные: две чуть расстроенные пилы под фильтром, медленный вдох и выдох */
function strings(c,to,t,d,n,v,pan,a,open){
  const g=c.createGain(),l=c.createBiquadFilter(),s=c.createGain();l.type='lowpass';l.Q.value=.3;l.frequency.setValueAtTime(520,t);l.frequency.linearRampToValueAtTime(open||900,t+d*.7);l.frequency.linearRampToValueAtTime(480,t+d+1.4);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,t+Math.max(a,d-.1));g.gain.linearRampToValueAtTime(0,t+d+1.3);
  for(const q of[-6,5]){const x=c.createOscillator();x.type='sawtooth';x.frequency.value=hz(n);x.detune.value=q;x.connect(l);x.start(t);x.stop(t+d+1.4)}
  let o=g;l.connect(g);if(c.createStereoPanner){o=c.createStereoPanner();o.pan.value=pan;g.connect(o)}s.gain.value=.5;o.connect(to.dry);o.connect(s);s.connect(to.wet)}
/* ---- пьеса: ре мажор, в такт кадрам m/intro.js. [секунда, нота, громкость] ---- */
const FALL=[[.15,93,.5],[.62,90,.55],[1.05,88,.5],[1.44,85,.55],[1.80,81,.55],[2.12,78,.5],[2.40,76,.5],[2.66,74,.55]],      /* падаем сквозь звёзды */
 STAR=[[.40,98,.16],[.90,102,.12],[1.28,97,.14],[1.70,105,.10],[2.02,100,.13],[2.55,95,.12],[3.05,102,.10]],
 SONG=[[3.02,78,.75],[3.36,81,.7],[3.70,86,.85],[4.21,85,.65],[4.55,83,.7],[4.89,81,.7],[5.23,83,.6],[5.57,88,.75],[5.98,90,.95],[6.49,88,.6],[6.83,86,.8],[7.34,81,.6],[7.68,83,.55],[8.10,86,.8],[8.95,93,.35]], /* песенка принца */
 LOW=[[3.02,55],[3.36,62],[3.70,66],[4.21,52],[4.55,59],[4.89,64]],                                                          /* тихий вальс под ней */
 PAD=[[0,2.7,[50,57,66,73],.020,1.3,800],[2.7,1.5,[43,59,62,66],.022,.7,950],[4.2,1.65,[45,59,64,67],.030,.8,1700],[5.85,1.55,[50,62,66,69,76],.034,.35,2100],[7.4,.62,[43,59,62,69],.026,.35,1300],[8.05,2.1,[50,57,66,74],.020,.6,800]];
function score(c,to,T,from){
  const on=t=>t>=from-.01,at=t=>T+t-from;
  FALL.forEach(([t,n,v],i)=>on(t)&&pluck(c,to,at(t),hz(n),v*.13,BOX,.8,i%2?.35:-.35));
  STAR.forEach(([t,n,v],i)=>on(t)&&pluck(c,to,at(t),hz(n),v*.13,BELL,1,i%2?-.6:.6));
  SONG.forEach(([t,n,v])=>{if(!on(t))return;pluck(c,to,at(t),hz(n),v*.15,BOX,.6,.08);if(t>5.9&&t<8.5)pluck(c,to,at(t)+.012,hz(n-12),v*.06,HARP,.5,-.15)});
  LOW.forEach(([t,n])=>on(t)&&pluck(c,to,at(t),hz(n),.055,HARP,.4,-.25));
  /* роза раскрывается: арфа взбегает вверх всё быстрее */
  const G=[57,59,62,64,66,69,71,74,76,78,81,83,86,88,90,93];G.forEach((n,i)=>{const t=4.35+1.5*Math.pow(i/16,.8);if(on(t))pluck(c,to,at(t),hz(n),.026+.0022*i,HARP,.7,-.5+i/16)});
  /* «2027» и прощальный аккорд */
  [[5.86,62,.07],[5.88,69,.05],[5.90,74,.05],[5.93,78,.045],[8.10,50,.06],[8.14,57,.05],[8.18,66,.045]].forEach(([t,n,v])=>on(t)&&pluck(c,to,at(t),hz(n),v,BELL,.7,0));
  PAD.forEach(([t,d,N,v,a,o])=>{const e=t+d;if(e<=from+.3)return;const s=Math.max(t,from);N.forEach((n,i)=>strings(c,to,at(s),e-s,n,v*(i?1:1.25),(i/(N.length-1)-.5)*.9,Math.min(a,(e-s)*.6),o))})}
/* ---- контекст ---- */
function ctx(){if(!C&&AC){try{C=new AC({latencyHint:'interactive'});bus=room(C);bus.m.gain.value=gain();C.onstatechange=show}catch(e){C=null}}return C}
/* молчим — отпускаем звуковую карту, чтобы не ела батарею */
const rest=s=>{clearTimeout(idle);if(!hold||V.m)idle=setTimeout(()=>{if(C&&C.state==='running'&&(!hold||V.m))C.suspend().catch(()=>{})},s*1000)};
const wake=()=>{if(V.m)return Promise.reject();const c=ctx();if(!c)return Promise.reject();return c.state==='running'?Promise.resolve(c):c.resume().then(()=>{if(c.state!=='running')throw 0;return c})};
/* музыка с секунды from; вернёт функцию «затихнуть» */
function music(from){const c=ctx();if(!c)return()=>{};if(cur)cur();
  const v=c.createGain(),w=c.createGain();v.connect(bus.dry);w.connect(bus.wet);v.gain.value=w.gain.value=VOL;score(c,{dry:v,wet:w},c.currentTime+.04,from||0);rest(16);
  let off=0;const stop=()=>{if(off)return;off=1;if(cur===stop)cur=null;for(const g of[v,w]){g.gain.setValueAtTime(VOL,c.currentTime);g.gain.linearRampToValueAtTime(0,c.currentTime+.7)}setTimeout(()=>{v.disconnect();w.disconnect()},900)};setTimeout(()=>{if(cur===stop)cur=null},(12.5-(from||0))*1000);return cur=stop}
/* ---- касания ---- */
/* галочки подряд складываются в мелодию: каждая следующая звучит чуть выше, пауза возвращает к началу */
const UP=[74,76,78,81,83,86,88,90];let step=0,when=0,lastT=0;
const FX={
  tap:(c,t)=>pluck(c,bus,t,hz(74),.045,WOOD,.25),
  go:(c,t)=>pluck(c,bus,t,hz(69),.045,KAL,.4),
  off:(c,t)=>{pluck(c,bus,t,hz(69),.035,WOOD,.3);pluck(c,bus,t+.07,hz(64),.03,WOOD,.3)},
  del:(c,t)=>pluck(c,bus,t,hz(57),.05,WOOD,.3),
  done:(c,t)=>{const n=Date.now();step=n-when>9000?0:Math.min(step+1,UP.length-1);when=n;pluck(c,bus,t,hz(UP[step]),.06,KAL,.6);pluck(c,bus,t+.09,hz(UP[step]+(step%3===1?5:7)),.05,BOX,.8)},
  drop:(c,t)=>[0,.11,.2].forEach((d,i)=>pluck(c,bus,t+d,hz([86,81,90][i]),.035,KAL,.8,i-1?.3*(i-1):0)),
  /* лепим планету: глина, треск скорлупы, шлепок */
  clay:(c,t)=>pluck(c,bus,t,hz([57,59,62,64,66][Math.random()*5|0]),.030,WOOD,.35,Math.random()-.5),
  crack:(c,t)=>{for(let i=0;i<3;i++)pluck(c,bus,t+i*.035*Math.random(),hz(45+Math.random()*9),.06,WOOD,.3,Math.random()-.5);pluck(c,bus,t+.02,hz([86,90,93][Math.random()*3|0]),.018,BELL,1)},
  /* скорлупы: лёд и жемчуг звенят, кора и янтарь стучат глухо */
  ice:(c,t)=>{for(let i=0;i<4;i++)pluck(c,bus,t+i*.03+Math.random()*.03,hz([88,91,93,95,98,100][Math.random()*6|0]),.026,BELL,.8,Math.random()-.5);pluck(c,bus,t,hz(64),.04,WOOD,.3)},
  knock:(c,t)=>{pluck(c,bus,t,hz(48+Math.random()*4),.085,WOOD,.3);pluck(c,bus,t+.05,hz(55+Math.random()*4),.04,WOOD,.4,Math.random()-.5)},
  open:(c,t)=>[62,66,69,74,78,81,86,90].forEach((n,i)=>pluck(c,bus,t+i*.06,hz(n),.045,i%2?BOX:HARP,.8,(i-3.5)*.13)),
  /* салют: глухой хлопок издалека и россыпь колокольчиков */
  boom:(c,t)=>{const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(95,t);o.frequency.exponentialRampToValueAtTime(34,t+.30);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+.55);o.connect(g).connect(bus);o.start(t);o.stop(t+.6);for(let i=0;i<6;i++)pluck(c,bus,t+.12+i*.07+Math.random()*.05,hz([86,88,90,93,95,98][Math.random()*6|0]),.014,BELL,1,Math.random()*1.4-.7)},
  baa:(c,t)=>{const o=c.createOscillator(),l=c.createOscillator(),lg=c.createGain(),f=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(330,t);o.frequency.linearRampToValueAtTime(285,t+.55);l.frequency.value=9;lg.gain.value=26;l.connect(lg).connect(o.frequency);f.type='bandpass';f.frequency.value=950;f.Q.value=1.6;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.05,t+.06);g.gain.setValueAtTime(.05,t+.38);g.gain.linearRampToValueAtTime(.0001,t+.6);o.connect(f).connect(g).connect(bus);o.start(t);l.start(t);o.stop(t+.65);l.stop(t+.65)},
  joy:(c,t)=>[74,78,81,86,90].forEach((n,i)=>pluck(c,bus,t+i*.075,hz(n),.05,BOX,.8,(i-2)*.15))};
function fx(k){if(A.S.prefs.noclk||V.m||!AC||document.hidden)return;const n=performance.now();if(n-lastT<45)return;lastT=n;wake().then(c=>{FX[k](c,c.currentTime+.005);if(!cur)rest(5)}).catch(()=>{})}
/* какое касание что значит; поля ввода молчат, чтобы не щёлкать под руку */
function kind(e){const x=e.target.closest&&e.target.closest('button,a[href],summary,label,[role=button],input[type=checkbox],input[type=radio]');if(!x||x.disabled||x.closest('#intro')||x.closest('.vol'))return'';
  if(x.tagName==='LABEL')return'';const a=x.dataset.act||'';
  if(x.classList.contains('ck'))return x.classList.contains('on')?'off':'done';
  if(a==='setClk'||a==='setMus'||a==='intro')return'';
  if(a==='water')return'drop';if(a==='blossom'||a==='rFinish')return'joy';if(/^(del|wipe|qDel)/.test(a))return'del';
  return x.tagName==='A'||/^(side|close|yt|rNext|rBack|day|more|settings)$/.test(a)?'go':'tap'}
document.addEventListener('click',e=>{const k=e.isTrusted&&kind(e);if(k)fx(k)},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(cur)cur();if(C&&C.state==='running')C.suspend().catch(()=>{})}else if(hold&&!V.m)wake().catch(()=>{})});
/* ---- регулятор: одна и та же кнопка с ползунком в боковой панели, в шапке, в мире и на заставке ---- */
const IC={on:'<path d="M4 9.5v5h3.500l4.500 4v-13l-4.500 4z" fill="currentColor"/><path d="M15.500 9a4.300 4.300 0 0 1 0 6M18.200 6.500a8 8 0 0 1 0 11"/>',off:'<path d="M4 9.500v5h3.500l4.500 4v-13l-4.500 4z" fill="currentColor"/><path d="m15.500 9.500 5 5M20.500 9.500l-5 5"/>'};
const css=`.vol{display:flex;align-items:center;gap:10px}.vol button{position:relative;display:grid;place-items:center;flex:none;width:44px;height:44px;padding:0;border:0;border-radius:14px;color:#fff6e0;background:linear-gradient(#4a5796,#26315f);box-shadow:inset 0 1.5px 0 #ffffff5c,0 4px 0 #141b3d,0 9px 12px -7px #000a;cursor:pointer;touch-action:manipulation;font-family:inherit}.vol button:active{transform:translateY(3px);box-shadow:inset 0 1.5px 0 #ffffff40,0 1px 0 #141b3d}
.vol button svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.vol button:focus-visible,.vol input:focus-visible{outline:3px solid #f6c453;outline-offset:3px}.vol[data-s=off] button{color:#c9cbe6}.vol[data-s=wait] button{background:linear-gradient(#ffd982,#efa93a);color:#2a1d05;box-shadow:inset 0 1.5px 0 #fff3cf,0 4px 0 #a56f18,0 9px 12px -7px #000a}
.vol input,#wrld .vol input{-webkit-appearance:none;appearance:none;border:0;padding:0;box-shadow:none;min-height:0;border-radius:9px;flex:1;min-width:0;width:112px;height:44px;margin:0;background:none;cursor:pointer;touch-action:none;--p:70%}.vol input::-webkit-slider-runnable-track{height:10px;border-radius:9px;background:linear-gradient(90deg,#efa93a var(--p),#0b103040 0);box-shadow:inset 0 2px 3px #0005,0 1px 0 #ffffff40}.vol input::-moz-range-track{height:10px;border-radius:9px;background:linear-gradient(90deg,#efa93a var(--p),#0b103040 0);box-shadow:inset 0 2px 3px #0005}
.vol input::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;margin-top:-7px;border-radius:50%;background:radial-gradient(circle at 34% 28%,#fff,#ffe39a 45%,#efa93a);box-shadow:0 3px 0 #a56f18,0 5px 8px #0006}.vol input::-moz-range-thumb{width:24px;height:24px;border:0;border-radius:50%;background:radial-gradient(circle at 34% 28%,#fff,#ffe39a 45%,#efa93a);box-shadow:0 3px 0 #a56f18}.vol[data-s=off] input{opacity:.55}
.side .vol{padding:2px 6px 8px;flex:none}@media(max-width:360px){.top .bar{gap:8px}.top .bar .vol{gap:6px}.top .bar .vol input{width:58px!important}.top .brand{font-size:21px}}.top .bar .vol{margin-left:auto}.top .bar .sync{display:none}.top .bar .vol input{width:84px}@media(min-width:900px){.top .bar .vol{display:none}}
#intro .vol{z-index:1;position:absolute;right:calc(14px + env(safe-area-inset-right,0px));top:calc(14px + env(safe-area-inset-top,0px))}`;
/* on — слышно, off — человек выключил, wait — браузер ждёт первого касания */
const st=()=>V.m||!V.v?'off':C&&C.state==='running'||!hold?'on':'wait';
function show(){const s=st();document.querySelectorAll('.vol').forEach(e=>{if(e.dataset.s===s&&e._l===A.LANG)return;e.dataset.s=s;e._l=A.LANG;const b=e.querySelector('button'),t=A.t(s==='on'?'sn_off':'sn_on');b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[s==='on'?'on':'off']}</svg>`+(e.dataset.c?`<span>${A.esc(A.t('sn_cap'))}</span>`:'');b.setAttribute('aria-label',t);b.title=t;b.setAttribute('aria-pressed',s==='on');e.querySelector('input').setAttribute('aria-label',A.t('sn_vol'))});
  document.querySelectorAll('.vol input').forEach(i=>{if(document.activeElement!==i||+i.value!==Math.round(V.v*100))i.value=Math.round(V.v*100);i.style.setProperty('--p',V.v*100+'%')})}
function set(o){Object.assign(V,o);try{localStorage.setItem('moy2027.vol',JSON.stringify(V))}catch(e){}if(C){const g=bus.m.gain,n=C.currentTime;g.cancelScheduledValues(n);g.setTargetAtTime(gain(),n,.06)}if(V.m)rest(.6);else if(hold){clearTimeout(idle);wake().then(show).catch(()=>{})}show()}
/* cap — подпись под кнопкой (в мире на телефоне) */
function mount(box,first,cap){let e=box.querySelector(':scope>.vol');if(e)return e;e=document.createElement('div');e.className='vol';e.setAttribute('role','group');if(cap)e.dataset.c=1;e.innerHTML='<button type="button"></button><input type="range" min="0" max="100" step="1">';
  const i=e.querySelector('input');i.addEventListener('input',()=>{const v=+i.value/100;set({v,m:v?0:1})});i.addEventListener('change',()=>fx('tap'));
  e.addEventListener('click',q=>{q.stopPropagation();if(!q.target.closest('button'))return;const s=st();if(s==='wait'){wake().then(show).catch(()=>{});return}if(s==='off'){set({m:0,v:V.v||.5});wake().then(()=>{show();fx('done')}).catch(()=>{})}else set({m:1})});
  for(const n of['keydown','keyup','pointerdown'])e.addEventListener(n,q=>q.stopPropagation());first?box.prepend(e):box.appendChild(e);show();return e}
const place=()=>{const f=document.querySelector('.side .sdh'),b=document.querySelector('.top .bar');if(f&&!document.querySelector('.side>.vol')){const e=mount(f);f.after(e)}if(b)mount(b)};
/* любое первое касание будит звук, если фон его ждёт */
for(const n of['pointerdown','keydown'])addEventListener(n,()=>{if(hold&&!V.m&&C&&C.state!=='running')wake().then(show).catch(()=>{})},true);
A.reg('sound',{css,fx,music,wake,score,room,mount,show,after(){place();show()},get muted(){return!!V.m},
  /* пока пишется или звучит голос дневника (m/voice.js), сайт молчит */hush(v){hu=v?1:0;if(C)bus.m.gain.setTargetAtTime(gain(),C.currentTime,.05)},
  /* фон (m/amb.js): отдаём общий выход и голоса, пока фон играет, звуковую карту не отпускаем */
  bg(v){hold=v?1:0;if(!v)rest(3);show()},kit:()=>({C:ctx(),bus,pluck,strings,hz,BOX,HARP,BELL,KAL,WOOD,SONG}),
  state:()=>{const c=ctx();return c&&!V.m?c.state:''},
  i18n:{ru:{sn_on:'Включить звук',sn_off:'Выключить звук',sn_vol:'Громкость',sn_cap:'Звук',sn_n:'Звуки природы',sn_non:'Слышны',sn_noff:'Без них'},uz:{sn_on:'Ovozni yoqish',sn_off:'Ovozni oʻchirish',sn_vol:'Ovoz balandligi',sn_cap:'Ovoz',sn_n:'Tabiat tovushlari',sn_non:'Eshitiladi',sn_noff:'Ularsiz'}}});
place();
})(self.M27);
