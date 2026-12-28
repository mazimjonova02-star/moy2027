/* Мой 2027 · звук: музыка заставки и тихие отклики на касания. Ни одного аудиофайла: ноты своей мелодии играет Web Audio.
   prefs.nomus = 1 — заставка без музыки, prefs.noclk = 1 — касания без звука.
   Браузер не даёт звук до первого касания, поэтому заставка показывает кнопку «С музыкой», пока контекст закрыт. */
(A=>{
const AC=self.AudioContext||self.webkitAudioContext,hz=n=>440*Math.pow(2,(n-69)/12);
const VOL=1.7;
let C=null,bus=null,idle=0,cur=null;
/* ---- зал: общий выход с мягким эхом ---- */
function room(c){
  const out=c.createDynamicsCompressor(),dry=c.createGain(),wet=c.createGain(),cv=c.createConvolver(),n=Math.floor(c.sampleRate*2.6),b=c.createBuffer(2,n,c.sampleRate);
  out.threshold.value=-14;out.ratio.value=3;out.attack.value=.01;out.release.value=.3;
  for(let k=0;k<2;k++){const d=b.getChannelData(k);let y=0,s=k?9173:4241;for(let i=0;i<n;i++){s=s*16807%2147483647;const t=i/n,a=.55-.47*t;y+=a*((s/1073741823-1)-y);d[i]=y*Math.pow(1-t,3.2)*Math.min(1,i/400)}}
  cv.buffer=b;dry.connect(out);wet.gain.value=.55;wet.connect(cv);cv.connect(out);out.connect(c.destination);return{dry,wet}}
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
function ctx(){if(!C&&AC){try{C=new AC({latencyHint:'interactive'});bus=room(C)}catch(e){C=null}}return C}
/* молчим — отпускаем звуковую карту, чтобы не ела батарею */
const rest=s=>{clearTimeout(idle);idle=setTimeout(()=>{if(C&&C.state==='running')C.suspend().catch(()=>{})},s*1000)};
const wake=()=>{const c=ctx();if(!c)return Promise.reject();return c.state==='running'?Promise.resolve(c):c.resume().then(()=>{if(c.state!=='running')throw 0;return c})};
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
  joy:(c,t)=>[74,78,81,86,90].forEach((n,i)=>pluck(c,bus,t+i*.075,hz(n),.05,BOX,.8,(i-2)*.15))};
function fx(k){if(A.S.prefs.noclk||!AC||document.hidden)return;const n=performance.now();if(n-lastT<45)return;lastT=n;wake().then(c=>{FX[k](c,c.currentTime+.005);if(!cur)rest(5)}).catch(()=>{})}
/* какое касание что значит; поля ввода молчат, чтобы не щёлкать под руку */
function kind(e){const x=e.target.closest&&e.target.closest('button,a[href],summary,label,[role=button],input[type=checkbox],input[type=radio]');if(!x||x.disabled||x.closest('#intro'))return'';
  if(x.tagName==='LABEL')return'';const a=x.dataset.act||'';
  if(x.classList.contains('ck'))return x.classList.contains('on')?'off':'done';
  if(a==='setClk'||a==='setMus'||a==='intro')return'';
  if(a==='water')return'drop';if(a==='blossom'||a==='rFinish')return'joy';if(/^(del|wipe|qDel)/.test(a))return'del';
  return x.tagName==='A'||/^(side|close|yt|rNext|rBack|day|more|settings)$/.test(a)?'go':'tap'}
document.addEventListener('click',e=>{const k=e.isTrusted&&kind(e);if(k)fx(k)},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(cur)cur();if(C&&C.state==='running')C.suspend().catch(()=>{})}});
A.reg('sound',{fx,music,wake,score,room,state:()=>{const c=ctx();return c?c.state:''}});
})(self.M27);
