/* Мой 2027 · личный дневник голосом: микрофон и тетрадь на пеньке у розы, та же панель открывается в планере из «Воспоминаний».
   Данные: S.diary.vox = [{id,d:'ГГГГ-ММ-ДД',at,t,a:'<id звука>',s:секунды,w:1 пока речь не стала текстом}].
   Звук лежит в IndexedDB moy2027-img рядом с фото, поэтому m/cloud.js сам возит его между устройствами.
   Речь → текст: /api/voice (functions/api/voice.js). Сначала сохраняется голос, потом текст: без сети и без входа запись не пропадает. */
(function(A){
const{sin,cos,PI,min,max,hypot,sqrt}=Math,TAU=PI*2,T=(k,o)=>A.t(k,o),esc=A.esc,LIM=600,RKEY='moy2027.vxr',KEY=['vxs','vxd'];
const L=()=>{const d=A.S.diary;return d&&Array.isArray(d.vox)?d.vox:[]},get=id=>L().find(x=>x.id===id);
const edit=f=>A.commit(['diary'],()=>{const S=A.S;if(!A.isObj(S.diary))S.diary={};if(!Array.isArray(S.diary.vox))S.diary.vox=[];f(S.diary.vox)});
const mmss=s=>(s/60|0)+':'+A.pad(Math.round(s)%60);
const tl=ms=>new Date(ms).toTimeString().slice(0,5);

/* ---------- запись ---------- */
let R=null,wait=0,err='',draft='',lang='',more=5,ed='',edT='',del='',er={},busy='';
try{lang=localStorage.getItem('moy2027.vxl')||''}catch(e){}
const lg=()=>lang==='ru'||lang==='uz'?lang:A.LANG==='uz'?'uz':'ru';
const flag=o=>{try{o?localStorage.setItem(RKEY,JSON.stringify(o)):localStorage.removeItem(RKEY)}catch(e){}};
const hush=v=>{const s=A.MOD.sound;if(s&&s.hush)s.hush(v)};
async function start(){
  if(R||wait)return;stopPlay();err='';await rescue(1);
  if(!navigator.mediaDevices||!self.MediaRecorder){err='no';paint();return}
  wait=1;paint();let st;
  try{st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:true,autoGainControl:true}})}
  catch(e){wait=0;err=/NotAllowed|Security/.test(e.name)?'deny':/NotFound/.test(e.name)?'none':'mic';paint();return}
  wait=0;if(!document.querySelector('.vx')){st.getTracks().forEach(t=>t.stop());return}
  const type=['audio/webm;codecs=opus','audio/mp4'].find(t=>MediaRecorder.isTypeSupported(t)),mr=new MediaRecorder(st,Object.assign({audioBitsPerSecond:32000},type?{mimeType:type}:{}));
  const r=R={id:A.uid(),a:'a'+A.uid(),d:A.todayK(),at:Date.now(),C:[],mr,st,lv:Array(28).fill(0),keep:true,sv:Promise.resolve()};
  r.blob=()=>new Blob(r.C,{type:(mr.mimeType||type||'audio/webm').split(';')[0]});r.sec=()=>min(LIM,(Date.now()-r.at)/1000);
  /* каждые 4 секунды кладём уже сказанное на диск: если вкладка умрёт, запись восстановится */
  mr.ondataavailable=e=>{if(!e.data.size)return;r.C.push(e.data);if(R===r)r.sv=r.sv.then(()=>A.IMG.db('readwrite',s=>s.put(r.blob(),r.a))).then(()=>{if(R===r)flag({id:r.id,a:r.a,d:r.d,at:r.at,s:Math.round(r.sec())})}).catch(()=>{})};
  mr.onstop=()=>done(r);mr.onerror=()=>stop(true);st.getAudioTracks()[0].onended=()=>stop(true);
  hush(1);mr.start(4000);
  try{const c=r.ac=new(self.AudioContext||self.webkitAudioContext)(),n=c.createAnalyser();n.fftSize=1024;c.createMediaStreamSource(st).connect(n);r.an=n;r.buf=new Uint8Array(1024)}catch(e){}
  try{navigator.wakeLock.request('screen').then(w=>{R===r?r.wl=w:w.release()}).catch(()=>{})}catch(e){}
  r.tm=setInterval(meter,90);paint();
}
function meter(){const r=R;if(!r)return;
  if(!document.querySelector('.vx')||r.sec()>=LIM){stop(true);return} /* панель закрыли: сказанное сохраняем */
  let q=0;if(r.an){r.an.getByteTimeDomainData(r.buf);for(const v of r.buf)q+=(v-128)*(v-128);q=min(1,sqrt(q/1024)/22)}r.lv.push(q);r.lv.shift();
  document.querySelectorAll('.vxw i').forEach((e,i)=>e.style.transform=`scaleY(${(.08+.92*r.lv[i%28]).toFixed(2)})`);
  document.querySelectorAll('.vxt').forEach(e=>{const s=mmss(Math.floor(r.sec()));if(e.textContent!==s)e.textContent=s})}
function stop(keep){const r=R;if(!r)return;R=null;r.keep=keep;r.s=max(1,Math.round(r.sec()));clearInterval(r.tm);hush(0);if(r.wl)r.wl.release().catch(()=>{});if(r.ac)r.ac.close().catch(()=>{});
  r.mr.state==='inactive'?done(r):r.mr.stop();r.st.getTracks().forEach(t=>{t.onended=null;t.stop()});paint()}
async function done(r){if(r.end)return;if(R===r){stop(true);return}r.end=1;await r.sv;
  if(!r.keep||!r.C.length){await A.IMG.db('readwrite',s=>s.delete(r.a)).catch(()=>{});flag(null);paint();return}
  const b=r.blob();
  try{await A.IMG.put(r.a,b)}catch(e){err='disk';paint();return}
  add({id:r.id,d:r.d,at:r.at,t:'',a:r.a,s:r.s,w:1});flag(null);folder(r.a,b);words(r.id)}
const add=o=>edit(V=>{if(!V.some(x=>x.id===o.id))V.push(o)});
async function folder(id,b){try{const F=A.FS;if(!F||!F.ok||!F.h)return;const d=await F.h.getDirectoryHandle('voice',{create:true}),h=await d.getFileHandle(id+(/mp4/.test(b.type)?'.m4a':'.webm'),{create:true}),w=await h.createWritable();await w.write(b);await w.close()}catch(e){}}
/* вкладка закрылась посреди записи: достаём то, что успело лечь на диск */
async function rescue(now){let o=null;try{o=JSON.parse(localStorage.getItem(RKEY))}catch(e){}if(!o||!o.a||R||!now&&Date.now()-o.at-o.s*1000<12000)return;
  const b=await A.IMG.get(o.a).catch(()=>null);flag(null);if(b&&!get(o.id)){await A.IMG.put(o.a,b).catch(()=>{});add({id:o.id,d:o.d,at:o.at,t:'',a:o.a,s:o.s,w:1})}}

/* ---------- речь → текст ---------- */
/* режем на куски до 50 с по самому тихому месту, тишину не отправляем: на ней Whisper выдумывает слова */
function cut(x,sr){const W=sr/5|0,E=[];for(let i=0;i<x.length;i+=W){let q=0;const n=min(W,x.length-i);for(let j=0;j<n;j++)q+=x[i+j]*x[i+j];E.push(sqrt(q/n))}
  const O=[];let a=0;while(a<E.length){let b=min(E.length,a+250);if(b<E.length){let m=b;for(let i=b-60;i<b;i++)if(E[i]<E[m])m=i;b=m+1}if(max(...E.slice(a,b))>.006)O.push(x.subarray(a*W,min(x.length,b*W)));a=b}return O}
function wav(x,sr){const v=new DataView(new ArrayBuffer(44+x.length*2)),s=(o,q)=>{for(let i=0;i<q.length;i++)v.setUint8(o+i,q.charCodeAt(i))};
  s(0,'RIFF');v.setUint32(4,36+x.length*2,true);s(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);s(36,'data');v.setUint32(40,x.length*2,true);
  for(let i=0;i<x.length;i++)v.setInt16(44+i*2,max(-1,min(1,x[i]))*32767,true);
  const u=new Uint8Array(v.buffer);let o='';for(let i=0;i<u.length;i+=32766)o+=btoa(String.fromCharCode.apply(null,u.subarray(i,i+32766)));return o}
const GHOST=/^(продолжение следует|субтитры .*|редактор субтитров.*|спасибо за просмотр|спасибо за внимание)[.!… ]*$/i;
const cloud=()=>A.MOD.cloud?Promise.resolve(A.MOD.cloud):new Promise((ok,no)=>{if(A.need('cloud',()=>ok(A.MOD.cloud),no))ok(A.MOD.cloud)});
async function words(id){const o=get(id);if(!o||!o.a||busy)return;delete er[id];
  if(!localStorage.getItem('moy2027.sb')){er[id]='login';paint();return}
  if(!navigator.onLine){er[id]='off';paint();return}
  busy=id;paint();let bad='';
  try{
    const b=await A.IMG.get(o.a);if(!b)throw'gone';
    const at=await(await cloud()).token();if(!at)throw'login';
    const SR=16000,AC=self.OfflineAudioContext||self.webkitOfflineAudioContext,buf=await new AC(1,1,SR).decodeAudioData(await b.arrayBuffer()),x=new Float32Array(buf.length);
    for(let c=0;c<buf.numberOfChannels;c++){const q=buf.getChannelData(c);for(let i=0;i<x.length;i++)x[i]+=q[i]/buf.numberOfChannels}
    const out=[];for(const p of cut(x,SR)){
      const r=await fetch('/api/voice',{method:'POST',cache:'no-store',headers:{'content-type':'text/plain',authorization:'Bearer '+at,'x-lang':lg()},body:wav(p,SR)}),j=await r.json().catch(()=>({}));
      if(!r.ok||typeof j.t!=='string')throw j.e||'busy';if(j.t&&!GHOST.test(j.t))out.push(j.t)}
    edit(V=>{const y=V.find(q=>q.id===id);if(y&&y.w){y.t=[y.t,out.join(' ')].filter(Boolean).join('\n');delete y.w}});
  }catch(e){bad=typeof e==='string'?e:e instanceof TypeError?'off':'busy'}
  busy='';if(bad)er[id]=bad;paint();
  const n=!bad&&L().find(q=>q.w&&q.a&&!er[q.id]);if(n)words(n.id)}
const retry=()=>{const n=L().find(q=>q.w&&q.a);if(n&&!busy){er={};words(n.id)}};
addEventListener('online',retry);

/* ---------- прослушать ---------- */
let au=null,pl='';
function stopPlay(){if(au)au.pause();au=null;if(pl){pl='';hush(0)}}
async function play(id){const was=pl;stopPlay();if(was===id){paint();return}const o=get(id),u=o&&await A.IMG.url(o.a);if(!u){er[id]='gone';paint();return}
  pl=id;hush(1);const a=au=new Audio(u);a.onended=a.onerror=()=>{if(au===a){stopPlay();paint()}};a.play().catch(()=>{if(au===a){stopPlay();paint()}});paint()}

/* ---------- панель ---------- */
const sv=p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`,I={mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21M8.500 21h7"/>',stop:'<rect x="7" y="7" width="10" height="10" rx="2"/>',play:'<path d="M8 5.500v13l10.500-6.500z"/>'};
const b_=(a,id,tx,c)=>`<button type="button" class="vxb ${c||''}" data-act="${a}" data-id="${esc(id||'')}">${tx}</button>`;
const recH=()=>R?`<div class="vxr on"><button type="button" class="vxm" data-act="vxStop" aria-label="${esc(T('vx_stop'))}">${sv(I.stop)}</button><div class="vxi"><b class="vxt" role="timer">${mmss(Math.floor(R.sec()))}</b><div class="vxw" aria-hidden="true">${R.lv.map(()=>'<i></i>').join('')}</div></div></div><p>${esc(T('vx_on'))}</p>${b_('vxDrop','',esc(T('vx_drop')))}`
  :`<div class="vxr"><button type="button" class="vxm" data-act="vxRec" aria-label="${esc(T('vx_rec'))}"${wait?' disabled':''}>${sv(I.mic)}</button><div class="vxi"><b>${esc(T(wait?'vx_wait':'vx_rec'))}</b><div class="vxg" role="group" aria-label="${esc(T('vx_lang'))}">${[['ru','По-русски'],['uz','Oʻzbekcha']].map(([k,n])=>`<button type="button" data-act="vxLang" data-id="${k}" lang="${k}" aria-pressed="${lg()===k}">${n}</button>`).join('')}</div></div></div>${err?`<p class="vxe" role="alert">${esc(T('vx_e_'+err))}</p>`:''}`;
const item=o=>{const h=`<p class="vxd">${esc(A.fmtDate(o.d))}, ${tl(o.at)}</p>`;
  if(ed===o.id)return`<li>${h}<textarea rows="6" maxlength="20000" data-vx="ed" aria-label="${esc(T('vx_edit'))}">${esc(edT)}</textarea><div class="vxa">${b_('vxOk',o.id,esc(T('vx_save')),'go')}${b_('vxNo',o.id,esc(T('vx_no')))}</div></li>`;
  if(del===o.id)return`<li>${h}<p>${esc(T('vx_del_q'))}</p><div class="vxa">${b_('vxDelOk',o.id,esc(T('vx_del_ok')),'bad')}${b_('vxNo',o.id,esc(T('vx_no')))}</div></li>`;
  const e=er[o.id];return`<li>${h}${o.t?`<p class="vxx">${esc(o.t)}</p>`:!o.w?`<p>${esc(T('vx_empty'))}</p>`:''}${busy===o.id?`<p role="status">${esc(T('vx_busy'))}</p>`:o.w||e?`<p class="vxe">${esc(T('vx_e_'+(e||'later')))}</p>`:''}<div class="vxa">${o.a?`<button type="button" class="vxb" data-act="vxPlay" data-id="${esc(o.id)}" aria-label="${esc(T(pl===o.id?'vx_pause':'vx_play'))}">${sv(pl===o.id?I.stop:I.play)}${mmss(o.s||0)}</button>`:''}${o.w&&busy!==o.id?b_(e==='login'?'vxIn':'vxTxt',o.id,esc(T(e==='login'?'vx_in':'vx_txt')),'go'):''}${b_('vxEd',o.id,esc(T('vx_edit')))}${b_('vxDel',o.id,esc(T('vx_del')))}</div></li>`};
const listH=()=>{const X=L().slice().sort((a,b)=>b.at-a.at);return X.length?`<h3>${esc(T('vx_l'))}</h3><ul>${X.slice(0,more).map(item).join('')}</ul>${X.length>more?b_('vxMore','',esc(T('vx_more'))):''}`:''};
const inner=()=>`<div class="vx"><p>${esc(T('vx_p'))}</p><div data-vxp="rec">${recH()}</div><textarea class="vxn" rows="3" maxlength="20000" data-vx="new" aria-label="${esc(T('vx_ph'))}" placeholder="${esc(T('vx_ph'))}">${esc(draft)}</textarea><div class="vxa vxs"${draft.trim()?'':' hidden'}>${b_('vxSave','',esc(T('vx_save')),'go')}</div><div data-vxp="list">${listH()}</div><p class="vxh">${esc(T('vx_priv'))}</p></div>`;
/* обновляем по частям: поле, где человек печатает, не трогаем */
function paint(){for(const[k,f]of[['rec',recH],['list',listH]])document.querySelectorAll(`[data-vxp=${k}]`).forEach(e=>{const a=document.activeElement,i=e.contains(a);if(i&&a.tagName==='TEXTAREA')return;const h=f();if(e._h===h)return;e._h=h;e.innerHTML=h;
  if(i){const q=a.dataset.act&&e.querySelector(`[data-act="${a.dataset.act}"][data-id="${a.dataset.id||''}"]`)||e.querySelector('button');if(q)q.focus({preventScroll:true})}})}
const focusEd=()=>{const e=document.querySelector('[data-vx=ed]');if(e)e.focus()};
function act(a,b){const id=b.dataset.id;switch(a){
  case'vxRec':start();break;case'vxStop':stop(true);break;case'vxDrop':stop(false);break;
  case'vxLang':lang=id;try{localStorage.setItem('moy2027.vxl',id)}catch(e){}paint();break;
  case'vxSave':{const t=draft.trim();if(!t)break;draft='';document.querySelectorAll('[data-vx=new]').forEach(e=>e.value='');document.querySelectorAll('.vxs').forEach(e=>e.hidden=true);add({id:A.uid(),d:A.todayK(),at:Date.now(),t});break}
  case'vxPlay':play(id);break;case'vxTxt':words(id);break;case'vxMore':more+=20;paint();break;
  case'vxIn':{const w=A.MOD.world;if(w&&w.on)w.leave('today');else A.closeSheet();setTimeout(()=>{const e=document.getElementById('acB');if(e)e.click()},300);break}
  case'vxEd':ed=id;del='';edT=(get(id)||{}).t||'';paint();focusEd();break;
  case'vxOk':{const t=edT.trim();ed='';b.focus();edit(V=>{const y=V.find(q=>q.id===id);if(y){y.t=t;if(t)delete y.w}});break}
  case'vxNo':ed=del='';paint();break;case'vxDel':del=id;ed='';paint();break;
  case'vxDelOk':{const o=get(id);del='';if(pl===id)stopPlay();edit(V=>{const i=V.findIndex(q=>q.id===id);if(i>=0)V.splice(i,1)});
    if(o&&o.a){A.IMG.db('readwrite',s=>s.delete(o.a)).catch(()=>{});if(localStorage.getItem('moy2027.sb'))cloud().then(c=>c.rm(o.a)).catch(()=>{})}break}
  default:return false}return true}
function input(e){const k=e.dataset&&e.dataset.vx;if(!k)return false;if(k==='ed')edT=e.value;else{draft=e.value;document.querySelectorAll('.vxs').forEach(q=>q.hidden=!draft.trim())}return true}
/* открыть в планере листом */
const open=()=>{A.sheet(T('vx_t'),inner());rescue().then(retry)};

/* ---------- предмет в мире: пенёк, тетрадь и старый микрофон ---------- */
const SP=[[-2.9,-2.7],[-4.2,.2],[3.4,5.2],[-5.6,6.4]];let AT=SP[0];
const place=()=>{const O=((A.S.year||{}).land||[]).filter(Array.isArray);return AT=SP.find(p=>!O.some(o=>hypot(o[2]-p[0],o[3]-p[1])<1.9))||SP[0]};
function mesh(k){const kit=A.MOD.intro.kit,m=kit.mesh(),{surf,vert,mc,ns}=kit;
  const lathe=(P,x,z,col,n)=>surf(m,(u,v)=>{const q=v*(P.length-1),i=min(P.length-2,q|0),f=q-i,r=P[i][0]+(P[i+1][0]-P[i][0])*f,y=P[i][1]+(P[i+1][1]-P[i][1])*f,a=u*TAU;return[x+sin(a)*r,y,z+cos(a)*r]},n||20,(P.length-1)*3,col,(u,v)=>{const q=v*(P.length-1),i=min(P.length-2,q|0);return[x,(P[i][1]+P[i+1][1])/2-(P[i+1][0]-P[i][0])*.01,z]});
  if(k==='vxs'){/* пенёк: кора и годовые кольца */
    surf(m,(u,v)=>{const a=u*TAU,r=(.50+.22*Math.pow(1-v,3)*(1+.5*sin(a*5)))*(1+.03*sin(a*9)+.04*(ns(u*12,v*4,2)-.5));return[sin(a)*r,v*.72-.08,cos(a)*r]},40,10,(u,v)=>{const a=u*TAU;return mc([.24,.15,.10],[.56,.38,.25],ns(sin(a)*6,v*3,cos(a)*6)*.8+.2*Math.abs(sin(a*11+v*2)))},(u,v)=>[0,v*.72-.08,0]);
    const c=m.n;vert(m,[0,.645,0],[0,1,0],[.94,.72,.46],0);for(let j=1;j<=6;j++)for(let i=0;i<=30;i++){const a=i/30*TAU,r=.505*j/6;vert(m,[sin(a)*r,.64+.005*(1-j/6),cos(a)*r],[0,1,0],j===6?[.34,.21,.13]:j%2?[.80,.57,.35]:[.93,.72,.47],0);if(i){const q=c+1+(j-1)*31+i;if(j===1)m.i.push(c,q-1,q);else m.i.push(q-1,q-32,q,q,q-32,q-31)}}return m}
  const co=cos(.35),si=sin(.35),rt=(x,z)=>[x*co+z*si-.13,-x*si+z*co+.06],
    box=(c,s,col)=>{for(let a=0;a<3;a++)for(const e of[-1,1]){const n=[0,0,0],b=(a+1)%3,d=(a+2)%3,q=m.n;n[a]=e;const[nx,nz]=[n[0]*co+n[2]*si,-n[0]*si+n[2]*co];for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const p=[0,0,0];p[a]=c[a]+e*s[a];p[b]=c[b]+i*s[b];p[d]=c[d]+j*s[d];const[x,z]=rt(p[0],p[2]);vert(m,[x,p[1],z],[nx,n[1],nz],col,0)}m.i.push(q,q+1,q+2,q,q+2,q+3)}};
  const red=[.52,.10,.16],gold=[1.05,.76,.30];
  box([0,.665,0],[.23,.012,.30],red);box([.005,.705,0],[.215,.032,.285],[.97,.91,.77]);box([0,.748,0],[.23,.012,.30],red);box([-.225,.705,0],[.012,.055,.30],[.42,.07,.12]);box([.225,.706,0],[.012,.05,.035],gold);
  for(const s of[-1,1])box([.19,.75,s*.26],[.041,.014,.041],gold);box([.07,.64,.315],[.018,.006,.08],[.95,.72,.30]);
  {const P=[];for(let i=0;i<10;i++){const a=i*PI/5,r=i%2?.045:.10,[x,z]=rt(sin(a)*r,cos(a)*r);P.push([x,.763,z])}const[x,z]=rt(0,0),c=m.n;vert(m,[x,.78,z],[0,1,0],[1.2,.95,.45],0);for(let i=0;i<=10;i++)vert(m,P[i%10],[0,1,0],gold,0);for(let i=1;i<=10;i++)m.i.push(c,c+i,c+i+1)}
  /* микрофон: латунная ножка, головка в сетку с поясками */
  const X=.27,Z=-.17;lathe([[0,.64],[.13,.64],[.13,.665],[.06,.69],[.022,.72],[.018,1.02],[.03,1.03]],X,Z,[.86,.60,.24]);
  lathe([[.03,1.02],[.09,1.05],[.115,1.12],[.115,1.27],[.09,1.35],[.045,1.395],[0,1.41]],X,Z,(u,v)=>{const g=Math.abs(v-.5)<.055||v<.10;return g?gold:mc([.20,.23,.34],[.78,.82,.92],.5+.5*sin(u*TAU*12)*sin(v*60))},36);
  return m}
A.reg('voice',{KEY,mesh,place,get AT(){return AT},cut,wav,open,act,input,paint,body:()=>`<h2>${esc(T('vx_t'))}</h2>`+inner(),seen(){rescue().then(retry)},none:()=>!L().length,get rec(){return !!R},
  after(){paint()},
  draw(D){const[x,z]=AT;if(!D.seen(x,D.gnd(x,z)+.8,z,1.6))return;const y=D.gnd(x,z);D.need('vxs');D.need('vxd');D.B(.03);D.O(x,y,z,1.15,.2);D.draw('vxs',x,z);D.B(R?.35:.10+.12*(1-D.dl));D.O(x,y,z,1.15,.2);D.draw('vxd',x,z)},
  /* пока сегодня пусто, над микрофоном кружат искры; во время записи он светится */
  pts(add,a,D){const[x,z]=AT,y=D.gnd(x,z)+1.45;if(!D.seen(x,y,z,2))return;const t=D.t;if(R)add(a,[x,y,z],-(1.2+1.6*R.lv[27]),0,[1,.55,.25,.55]);else if(!L().some(o=>o.d===A.todayK()))for(let i=0;i<5;i++){const q=(t*.22+i/5)%1,b=i*2.5+t*.7;add(a,[x+sin(b)*.38,y-.45+q*.9,z+cos(b)*.38],.045,0,[1,.86,.5,sin(q*PI)*.9])}},
  css:`.vx{color:#2c2740}.vx p{margin:4px 0 12px;font-size:15px;line-height:1.45}.vx [hidden]{display:none!important}.vx textarea{display:block;width:100%;box-sizing:border-box;margin:0;padding:12px 14px;border:0;border-radius:12px;background:#fffaf0;box-shadow:inset 0 0 0 1.5px #b98a3a;color:#2c2740;font:500 16px/1.5 var(--fb);resize:vertical}.vx textarea::placeholder{color:#6d6480}
.vxr{display:flex;align-items:center;gap:16px;margin:6px 0 14px}.vxm{flex:none;display:grid;place-items:center;width:76px;height:76px;padding:0;border:0;border-radius:50%;color:#2a1d05;background:linear-gradient(#ffd982,#efa93a);box-shadow:inset 0 1.5px 0 #fff3cf,0 5px 0 #a56f18;cursor:pointer}.vxm:active{transform:translateY(3px);box-shadow:inset 0 1.5px 0 #fff3cf,0 2px 0 #a56f18}.vxm svg{width:34px;height:34px}.vx svg{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.vxr.on .vxm{color:#fff6ea;background:linear-gradient(#c8374a,#9d1f35);box-shadow:inset 0 1.5px 0 #ef8c98,0 5px 0 #641021}.vxr.on .vxm svg{fill:currentColor}
.vxi{flex:1;min-width:0}.vxi b{display:block;font:600 18px/1.2 var(--fb);color:#2b2b45;margin-bottom:8px}.vxt{font-variant-numeric:tabular-nums}.vxw{display:flex;align-items:center;gap:3px;height:36px}.vxw i{flex:1;height:100%;border-radius:3px;background:#b3283f;transform:scaleY(.08)}
.vxg{display:flex;gap:4px;padding:4px;border-radius:14px;background:#e6d3a6}.vxg button{flex:1;min-height:44px;padding:0 4px;border:0;border-radius:11px;background:none;color:#3a2606;font:600 14px/1 var(--fb);cursor:pointer}.vxg button[aria-pressed=true]{background:#fffaf0;box-shadow:0 2px 5px #0003}
.vx h3{margin:20px 0 8px;font:600 15px/1.2 var(--fb);color:#4b4460}.vx ul,#wrld .wp .vx ul{list-style:none;margin:0 0 12px;padding:0;display:grid;gap:10px}.vx li,#wrld .wp .vx li{display:block;min-height:0;padding:12px 14px;border:0;border-radius:12px;background:#fff8e6;box-shadow:inset 0 0 0 1px #d9c493;font-size:16px}.vx .vxd{margin:0 0 6px;font-weight:600;font-size:14px;color:#8a4014}.vx .vxx{font-size:17px;line-height:1.5;white-space:pre-line;overflow-wrap:anywhere;color:#2c2740;margin:0 0 10px}.vx .vxe{color:#8c1c2f}.vx .vxh{margin:18px 0 0;font-size:14px;color:#5d5570}
[data-vxp=rec]>.vxb{margin-bottom:14px}.vxa{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.vxb{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 14px;border:0;border-radius:12px;background:#ecdcb4;color:#2c2740;font:600 14.5px/1.15 var(--fb);font-variant-numeric:tabular-nums;cursor:pointer}.vxb svg{width:18px;height:18px}.vxb.go{background:linear-gradient(#ffd982,#efa93a);color:#2a1d05}.vxb.bad{background:#9d1f35;color:#fff6ea}.vx button:focus-visible,.vx textarea:focus-visible{outline:3px solid #a56f18;outline-offset:2px}@media(hover:hover){.vxb:hover{filter:brightness(1.05)}}`,
  i18n:{ru:{vx_t:'Личный дневник',vx_a:'Открыть личный дневник',vx_p:'Нажми на микрофон и говори, что на душе. Голос сохранится, а слова сами станут текстом.',vx_rec:'Говорить',vx_wait:'Включаю микрофон…',vx_stop:'Закончить и сохранить',vx_on:'Слушаю. Красная кнопка сохранит запись.',vx_drop:'Не сохранять',vx_lang:'На каком языке говоришь',vx_ph:'Или напиши здесь',vx_save:'Сохранить',vx_no:'Отмена',vx_l:'Записи',vx_more:'Показать ещё',vx_play:'Прослушать',vx_pause:'Остановить',vx_edit:'Исправить',vx_del:'Удалить',vx_del_q:'Удалить запись вместе с голосом? Вернуть её не получится.',vx_del_ok:'Удалить навсегда',vx_txt:'Превратить в текст',vx_in:'Войти в аккаунт',vx_busy:'Превращаю голос в текст…',vx_empty:'Слов не слышно, но голос сохранён.',vx_priv:'Записи видны только тебе. Чтобы голос стал текстом, звук уходит на сервер Cloudflare. Он не хранит его и не учит на нём ИИ.',
      vx_e_no:'Этот браузер не умеет записывать звук. Открой сайт в Chrome.',vx_e_deny:'Микрофон запрещён. Нажми на значок слева от адреса сайта, разреши микрофон и попробуй снова.',vx_e_none:'Микрофон не найден.',vx_e_mic:'Микрофон не включился. Может быть, его занимает другое приложение.',vx_e_disk:'Не получилось сохранить голос: на устройстве нет места.',vx_e_later:'Голос сохранён, текста пока нет.',vx_e_login:'Голос сохранён. Чтобы он стал текстом, войди в аккаунт.',vx_e_off:'Голос сохранён. Текст появится, когда будет интернет.',vx_e_all:'Голос сохранён. Бесплатный запас распознавания на сегодня закончился, попробуй завтра.',vx_e_busy:'Голос сохранён, но текст не получился. Попробуй ещё раз.',vx_e_bad:'Голос сохранён, но текст не получился. Попробуй ещё раз.',vx_e_gone:'Звук ещё не скачался на это устройство. Открой сайт с интернетом чуть позже.'},
    uz:{vx_t:'Shaxsiy kundalik',vx_a:'Shaxsiy kundalikni ochish',vx_p:'Mikrofonni bosing va koʻnglingizdagini ayting. Ovoz saqlanadi, soʻzlar esa matnga aylanadi.',vx_rec:'Gapirish',vx_wait:'Mikrofon yoqilmoqda…',vx_stop:'Tugatish va saqlash',vx_on:'Eshityapman. Qizil tugma yozuvni saqlaydi.',vx_drop:'Saqlamaslik',vx_lang:'Qaysi tilda gapirasiz',vx_ph:'Yoki shu yerga yozing',vx_save:'Saqlash',vx_no:'Bekor qilish',vx_l:'Yozuvlar',vx_more:'Yana koʻrsatish',vx_play:'Tinglash',vx_pause:'Toʻxtatish',vx_edit:'Tuzatish',vx_del:'Oʻchirish',vx_del_q:'Yozuv ovozi bilan birga oʻchirilsinmi? Uni qaytarib boʻlmaydi.',vx_del_ok:'Butunlay oʻchirish',vx_txt:'Matnga aylantirish',vx_in:'Akkauntga kirish',vx_busy:'Ovoz matnga aylanmoqda…',vx_empty:'Soʻzlar eshitilmadi, lekin ovoz saqlandi.',vx_priv:'Yozuvlar faqat sizga koʻrinadi. Ovoz matnga aylanishi uchun Cloudflare serveriga yuboriladi. U ovozni saqlamaydi va sunʼiy intellektni unda oʻqitmaydi.',
      vx_e_no:'Bu brauzer ovoz yoza olmaydi. Saytni Chrome’da oching.',vx_e_deny:'Mikrofonga ruxsat yoʻq. Sayt manzilining chap tomonidagi belgini bosib, mikrofonga ruxsat bering va qayta urinib koʻring.',vx_e_none:'Mikrofon topilmadi.',vx_e_mic:'Mikrofon yoqilmadi. Balki uni boshqa ilova band qilgandir.',vx_e_disk:'Ovoz saqlanmadi: qurilmada joy yoʻq.',vx_e_later:'Ovoz saqlandi, matn hali yoʻq.',vx_e_login:'Ovoz saqlandi. U matnga aylanishi uchun akkauntga kiring.',vx_e_off:'Ovoz saqlandi. Matn internet paydo boʻlganda chiqadi.',vx_e_all:'Ovoz saqlandi. Bugungi bepul tanib olish zaxirasi tugadi, ertaga urinib koʻring.',vx_e_busy:'Ovoz saqlandi, lekin matn chiqmadi. Qayta urinib koʻring.',vx_e_bad:'Ovoz saqlandi, lekin matn chiqmadi. Qayta urinib koʻring.',vx_e_gone:'Ovoz bu qurilmaga hali yuklanmagan. Birozdan keyin internet bilan oching.'}}});
})(self.M27);
