/* Мой 2027 · личный дневник голосом: микрофон и тетрадь на пеньке у розы, та же панель открывается в планере из «Воспоминаний».
   Данные: S.diary.vox = [{id,d:'ГГГГ-ММ-ДД',at,t,a:'<id звука>',s:секунды,w:1 пока речь не стала текстом}].
   Звук лежит в IndexedDB moy2027-img рядом с фото; m/cloud.js отправляет его в аккаунт, а на другое устройство он качается, только когда его слушают.
   open:'ГГГГ-12-31' у записи = письмо себе в декабрь: до этого дня его хранит роза, ни текста, ни голоса нигде не видно.
   Здесь же небо дня (настроение из слов записи, считается на устройстве) и звёзды-голоса: каждая запись горит в небе, тап включает её.
   Речь → текст: /api/voice (functions/api/voice.js). Сначала сохраняется голос, потом текст: без сети и без входа запись не пропадает. */
(function(A){
const{sin,cos,PI,min,max,hypot,sqrt}=Math,TAU=PI*2,T=(k,o)=>A.t(k,o),esc=A.esc,LIM=600,RKEY='moy2027.vxr',KEY=['vxs','vxd','vxe'];
const L=()=>{const d=A.S.diary;return d&&Array.isArray(d.vox)?d.vox:[]},get=id=>L().find(x=>x.id===id);
const shutL=o=>!!o.open&&A.todayK()<o.open,dec=()=>L().filter(o=>o.open),due=()=>dec().filter(o=>!shutL(o)),opn=()=>{const k=A.todayK(),y=k.slice(0,4);return k<'2027-12-31'?'2027-12-31':(k.slice(5)==='12-31'?+y+1:y)+'-12-31'};
let mode='';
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
  const type=['audio/webm;codecs=opus','audio/mp4'].find(t=>MediaRecorder.isTypeSupported(t)),mr=new MediaRecorder(st,Object.assign({audioBitsPerSecond:24000},type?{mimeType:type}:{}));
  const r=R={id:A.uid(),a:'vxa_'+A.uid(),op:mode?opn():'',d:A.todayK(),at:Date.now(),C:[],mr,st,lv:Array(28).fill(0),keep:true,sv:Promise.resolve()};
  r.blob=()=>new Blob(r.C,{type:(mr.mimeType||type||'audio/webm').split(';')[0]});r.sec=()=>min(LIM,(Date.now()-r.at)/1000);
  /* каждые 4 секунды кладём уже сказанное на диск: если вкладка умрёт, запись восстановится */
  mr.ondataavailable=e=>{if(!e.data.size)return;r.C.push(e.data);if(R===r)r.sv=r.sv.then(()=>A.IMG.db('readwrite',s=>s.put(r.blob(),r.a))).then(()=>{if(R===r)flag({id:r.id,a:r.a,d:r.d,at:r.at,op:r.op,s:Math.round(r.sec())})}).catch(()=>{})};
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
  add({id:r.id,d:r.d,at:r.at,t:'',a:r.a,s:r.s,w:1},r.op);flag(null);folder(r.a,b);words(r.id)}
const add=(o,op)=>{if(op)o.open=op;edit(V=>{if(!V.some(x=>x.id===o.id))V.push(o)});const w=A.MOD.world&&A.MOD.world.w;if(w&&w.eng&&w.eng.ready){w.eng.say('joy');if(op)w.eng.puff([.3,w.eng.world.gnd(0,0)+.5,.3],40);w.ui.tell(T(op?'vx_sealed':'vx_star',{d:A.fmtDate(op||o.d)}),6000)}};
/* звук записи: с устройства, а если его тут нет, из аккаунта */
async function sound(id){const b=await A.IMG.get(id).catch(()=>null);if(b||!localStorage.getItem('moy2027.sb')||!navigator.onLine)return b;
  const c=await(await cloud()).grab(id);if(c)await A.IMG.db('readwrite',s=>s.put(c,id)).catch(()=>{});return c}
/* удалить файл из аккаунта; не вышло без сети — в следующий раз */
async function wipe(id){const K='moy2027.vxdl';let q=[];try{q=JSON.parse(localStorage.getItem(K))||[]}catch(e){}if(id)q.push(id);if(!q.length||!localStorage.getItem('moy2027.sb'))return;const left=[];
  for(const x of q)try{const r=await(await cloud()).rm(x);if(!r||!r.ok&&r.status!==404&&r.status!==400)throw 0}catch(e){left.push(x)}try{left.length?localStorage.setItem(K,JSON.stringify(left)):localStorage.removeItem(K)}catch(e){}}
async function folder(id,b){try{const F=A.FS;if(!F||!F.ok||!F.h)return;const d=await F.h.getDirectoryHandle('voice',{create:true}),h=await d.getFileHandle(id+(/mp4/.test(b.type)?'.m4a':'.webm'),{create:true}),w=await h.createWritable();await w.write(b);await w.close()}catch(e){}}
/* вкладка закрылась посреди записи: достаём то, что успело лечь на диск */
async function rescue(now){let o=null;try{o=JSON.parse(localStorage.getItem(RKEY))}catch(e){}if(!o||!o.a||R||!now&&Date.now()-o.at-o.s*1000<12000)return;
  const b=await A.IMG.get(o.a).catch(()=>null);flag(null);if(b&&!get(o.id)){await A.IMG.put(o.a,b).catch(()=>{});add({id:o.id,d:o.d,at:o.at,t:'',a:o.a,s:o.s,w:1},o.op)}}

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
    const b=await sound(o.a);if(!b)throw'gone';
    const at=await(await cloud()).token();if(!at)throw'login';
    const SR=16000,AC=self.OfflineAudioContext||self.webkitOfflineAudioContext,buf=await new AC(1,1,SR).decodeAudioData(await b.arrayBuffer()),x=new Float32Array(buf.length);
    for(let c=0;c<buf.numberOfChannels;c++){const q=buf.getChannelData(c);for(let i=0;i<x.length;i++)x[i]+=q[i]/buf.numberOfChannels}
    const out=[];for(const p of cut(x,SR)){
      const r=await fetch('/api/voice',{method:'POST',cache:'no-store',headers:{'content-type':'text/plain',authorization:'Bearer '+at,'x-lang':lg()},body:wav(p,SR)}),j=await r.json().catch(()=>({}));
      if(!r.ok||typeof j.t!=='string')throw j.e||'busy';if(j.t&&!GHOST.test(j.t))out.push(j.t)}
    edit(V=>{const y=V.find(q=>q.id===id);if(y&&y.w){y.t=[y.t,out.join(' ')].filter(Boolean).join('\n');delete y.w}});
  }catch(e){bad=typeof e==='string'?e:e instanceof TypeError?'off':'busy'}
  busy='';if(bad)er[id]=bad;paint();
  if(!bad)retry()}
/* сами берёмся только за записи, чей звук лежит здесь: чужие расшифрует то устройство, где их наговорили */
async function retry(){if(busy)return;for(const o of L())if(o.w&&o.a&&!er[o.id]&&await A.IMG.get(o.a).catch(()=>null)){if(!busy)words(o.id);return}}
addEventListener('online',()=>{er={};retry()});

/* ---------- прослушать ---------- */
let au=null,pl='';
function stopPlay(){if(au)au.pause();au=null;if(pl){pl='';hush(0)}}
async function play(id){const was=pl;stopPlay();if(was===id){paint();return}const o=get(id);if(!o||shutL(o))return;pl=id;paint();const b=await sound(o.a).catch(()=>null);if(pl!==id)return;const u=b&&await A.IMG.url(o.a);if(!u){pl=''}if(!u){er[id]='gone';paint();return}
  pl=id;hush(1);const a=au=new Audio(u);a.onended=a.onerror=()=>{if(au===a){stopPlay();paint()}};a.play().catch(()=>{if(au===a){stopPlay();paint()}});paint()}

/* ---------- панель ---------- */
const sv=p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`,I={mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21M8.500 21h7"/>',stop:'<rect x="7" y="7" width="10" height="10" rx="2"/>',play:'<path d="M8 5.500v13l10.500-6.500z"/>'};
const b_=(a,id,tx,c)=>`<button type="button" class="vxb ${c||''}" data-act="${a}" data-id="${esc(id||'')}">${tx}</button>`;
const recH=()=>R?`<div class="vxr on"><button type="button" class="vxm" data-act="vxStop" aria-label="${esc(T('vx_stop'))}">${sv(I.stop)}</button><div class="vxi"><b class="vxt" role="timer">${mmss(Math.floor(R.sec()))}</b><div class="vxw" aria-hidden="true">${R.lv.map(()=>'<i></i>').join('')}</div></div></div><p>${esc(T('vx_on'))}</p>${b_('vxDrop','',esc(T('vx_drop')))}`
  :`<div class="vxr"><button type="button" class="vxm" data-act="vxRec" aria-label="${esc(T('vx_rec'))}"${wait?' disabled':''}>${sv(I.mic)}</button><div class="vxi"><b>${esc(T(wait?'vx_wait':'vx_rec'))}</b><div class="vxg" role="group" aria-label="${esc(T('vx_lang'))}">${[['ru','По-русски'],['uz','Oʻzbekcha']].map(([k,n])=>`<button type="button" data-act="vxLang" data-id="${k}" lang="${k}" aria-pressed="${lg()===k}">${n}</button>`).join('')}</div></div></div>${err?`<p class="vxe" role="alert">${esc(T('vx_e_'+err))}</p>`:''}`;
const item=o=>{const h=`<p class="vxd">${esc(A.fmtDate(o.d))}, ${tl(o.at)}</p>`;
  if(ed===o.id)return`<li>${h}<textarea rows="6" maxlength="20000" data-vx="ed" aria-label="${esc(T('vx_edit'))}">${esc(edT)}</textarea><div class="vxa">${b_('vxOk',o.id,esc(T('vx_save')),'go')}${b_('vxNo',o.id,esc(T('vx_no')))}</div></li>`;
  if(del===o.id)return`<li>${h}<p>${esc(T('vx_del_q'))}</p><div class="vxa">${b_('vxDelOk',o.id,esc(T('vx_del_ok')),'bad')}${b_('vxNo',o.id,esc(T('vx_no')))}</div></li>`;
  if(shutL(o))return`<li>${h}<p>${esc(T('vx_shut',{s:o.a?mmss(o.s||0):T('vx_txt1'),d:A.fmtDate(o.open)}))}</p><div class="vxa">${b_('vxDel',o.id,esc(T('vx_del')))}</div></li>`;
  const e=er[o.id];return`<li>${h}${o.t?`<p class="vxx">${esc(o.t)}</p>`:!o.w?`<p>${esc(T('vx_empty'))}</p>`:''}${busy===o.id?`<p role="status">${esc(T('vx_busy'))}</p>`:o.w||e?`<p class="vxe">${esc(T('vx_e_'+(e||'later')))}</p>`:''}<div class="vxa">${o.a?`<button type="button" class="vxb" data-act="vxPlay" data-id="${esc(o.id)}" aria-label="${esc(T(pl===o.id?'vx_pause':'vx_play'))}">${sv(pl===o.id?I.stop:I.play)}${mmss(o.s||0)}</button>`:''}${o.w&&busy!==o.id?b_(e==='login'?'vxIn':'vxTxt',o.id,esc(T(e==='login'?'vx_in':'vx_txt')),'go'):''}${b_('vxEd',o.id,esc(T('vx_edit')))}${inW()&&!shutL(o)?b_('vxSky',o.id,esc(T('vx_sky'))):''}${b_('vxDel',o.id,esc(T('vx_del')))}</div></li>`};
const inW=()=>!!(A.MOD.world&&A.MOD.world.on);
const listH=()=>{const X=L().filter(o=>mode?o.open:!shutL(o)).sort((a,b)=>b.at-a.at);return X.length?`<h3>${esc(T(mode?'vx_ld':'vx_l'))}</h3><ul>${X.slice(0,more).map(item).join('')}</ul>${X.length>more?b_('vxMore','',esc(T('vx_more'))):''}`:''};
/* небо сегодня: пять состояний, подсвечено нынешнее */
const skyH=()=>mode?'':`<h3>${esc(T('vx_m'))}</h3><div class="vxa vxms" role="group">${[1,2,3,4,5].map(i=>`<button type="button" class="vxb" data-act="vxMood" data-id="${i}" aria-pressed="${(moodOf(A.todayK())||3)===i}">${esc(T('vx_m'+i))}</button>`).join('')}</div>`;
const inner=()=>`<div class="vx"><div class="vxg vxtb" role="group">${['','dec'].map(k=>`<button type="button" data-act="vxMode" data-id="${k}" aria-pressed="${mode===k}">${esc(T(k?'vx_dec':'vx_day'))}</button>`).join('')}</div><p>${esc(T(mode?'vx_pd':'vx_p',{d:A.fmtDate(opn())}))}</p><div data-vxp="rec">${recH()}</div><textarea class="vxn" rows="3" maxlength="20000" data-vx="new" aria-label="${esc(T(mode?'vx_phd':'vx_ph'))}" placeholder="${esc(T(mode?'vx_phd':'vx_ph'))}">${esc(draft)}</textarea><div class="vxa vxs"${draft.trim()?'':' hidden'}>${b_('vxSave','',esc(T(mode?'vx_seal':'vx_save')),'go')}</div><div data-vxp="sky">${skyH()}</div><div data-vxp="list">${listH()}</div><p class="vxh">${esc(T('vx_priv'))}</p></div>`;
/* обновляем по частям: поле, где человек печатает, не трогаем */
function paint(){for(const[k,f]of[['rec',recH],['sky',skyH],['list',listH],['one',oneH]])document.querySelectorAll(`[data-vxp=${k}]`).forEach(e=>{const a=document.activeElement,i=e.contains(a);if(i&&a.tagName==='TEXTAREA')return;const h=f();if(e._h===h)return;e._h=h;e.innerHTML=h;
  if(i){const q=a.dataset.act&&e.querySelector(`[data-act="${a.dataset.act}"][data-id="${a.dataset.id||''}"]`)||e.querySelector('button');if(q)q.focus({preventScroll:true})}})}
const focusEd=()=>{const e=document.querySelector('[data-vx=ed]');if(e)e.focus()};
function act(a,b){const id=b.dataset.id;switch(a){
  case'vxRec':start();break;case'vxStop':stop(true);break;case'vxDrop':stop(false);break;
  case'vxLang':lang=id;try{localStorage.setItem('moy2027.vxl',id)}catch(e){}paint();break;
  case'vxSave':{const t=draft.trim();if(!t)break;draft='';document.querySelectorAll('[data-vx=new]').forEach(e=>e.value='');document.querySelectorAll('.vxs').forEach(e=>e.hidden=true);add({id:A.uid(),d:A.todayK(),at:Date.now(),t},mode?opn():'');break}
  case'vxMode':case'vxDec':{const w=A.MOD.world&&A.MOD.world.w;if(a==='vxDec'){if(w){w.ui.close();mode='dec';w.ui.panel('vox')}break}mode=id;ed=del='';document.querySelectorAll('.vx').forEach(e=>{e.outerHTML=inner()});const q=document.querySelector(`[data-act=vxMode][data-id="${id}"]`);if(q)q.focus({preventScroll:true});break}
  case'vxMood':A.commit(['days'],()=>{const k=A.todayK(),D=A.S.days,d=D[k]||(D[k]={});d.mood=+id});break;
  case'vxSky':{const w=A.MOD.world.w,o=get(id);if(!w||!o)break;w.ui.close();lit=id;lt=w.eng.tm;const v=dir(o),P=w.eng.P;w.eng.face_([P.x+v[0]*50,P.y+1.6+v[1]*50,P.z+v[2]*50]);w.ui.tell(T('vx_tap'),6000);break}
  case'vxNb':{const X=stars(),i=X.findIndex(o=>o.id===star);stopPlay();star=(X[(i+ +id+X.length)%X.length]||{}).id||'';paint();play(star);break}
  case'vxPlay':play(id);break;case'vxTxt':words(id);break;case'vxMore':more+=20;paint();break;
  case'vxIn':{const w=A.MOD.world;if(w&&w.on)w.leave('today');else A.closeSheet();setTimeout(()=>{const e=document.getElementById('acB');if(e)e.click()},300);break}
  case'vxEd':ed=id;del='';edT=(get(id)||{}).t||'';paint();focusEd();break;
  case'vxOk':{const t=edT.trim();ed='';b.focus();edit(V=>{const y=V.find(q=>q.id===id);if(y){y.t=t;if(t)delete y.w}});break}
  case'vxNo':ed=del='';paint();break;case'vxDel':del=id;ed='';paint();break;
  case'vxDelOk':{const o=get(id);del='';if(pl===id)stopPlay();edit(V=>{const i=V.findIndex(q=>q.id===id);if(i>=0)V.splice(i,1)});
    if(o&&o.a){A.IMG.db('readwrite',s=>s.delete(o.a)).catch(()=>{});wipe(o.a)}break}
  default:return false}return true}
function input(e){const k=e.dataset&&e.dataset.vx;if(!k)return false;if(k==='ed')edT=e.value;else{draft=e.value;document.querySelectorAll('.vxs').forEach(q=>q.hidden=!draft.trim())}return true}
/* открыть в планере листом */
const open=()=>{mode='';A.sheet(T('vx_t'),inner());rescue().then(retry)};

/* ---------- небо дня: настроение из слов, всё на устройстве ---------- */
/* [вес, начала слов]; «не»/«без» перед словом и «emas» после него переворачивают смысл */
const LEX=[[-2,/^(т[яе]жел|тяжк|ужас|плака|плачу|слез|невыносим|кошмар|депресс|одинок|тоск|разбит|выгоре|og'ir|yig'la|yolg'iz|dahshat)/],[-1,/^(груст|печал|устал|устаю|плох|больно|болит|тревог|тревож|страшн|боюсь|злюсь|злость|злая|бесит|обид|стресс|скучно|скучаю|пусто$|пустот|xafa|g'amgin|charcha|yomon|qo'rq|xavotir|zerik|jahl|og'ri|siqil)/],
  [3,/^(счаст|восторг|восхит|кайф|обалденн|лучший|лучшая|лучшее|baxt|hayrat)/],[2,/^(радост|рад$|рада$|рады$|радую|радова|отличн|прекрасн|замечательн|чудесн|горжусь|вдохнов|круто|супер|весел|ajoyib|zo'r$|quvon|xursand|sevin|g'urur|ilhom)/],[1,/^(хорош|люблю|любов|спокойн|благодар|уютн|улыб|смея|классн|приятн|получилось|нравит|yaxshi|tinch|minnatdor|shukur|rahmat|sevaman|yoqimli)/]];
const mc={};
function mind(t){if(mc[t]!==undefined)return mc[t];const w=t.toLowerCase().replace(/ё/g,'е').replace(/[ʻʼ‘’`]/g,"'").split(/[^\p{L}']+/u).filter(Boolean);let s=0,n=0;
  w.forEach((x,i)=>{const e=LEX.find(l=>l[1].test(x));if(!e)return;n++;const no=/^(не|нет|без)$/.test(w[i-1]||'')||/^(очень|так|особо)$/.test(w[i-1]||'')&&w[i-2]==='не'||/^emas/.test(w[i+1]||'');s+=no?(e[0]>0?-1:1):e[0]});
  return mc[t]=!n?0:s<=-2?1:s<0?2:!s?3:s<3?4:5}
/* выбранное рукой важнее; иначе последняя запись дня, где слышно настроение */
const moodOf=k=>{const m=+((A.S.days[k]||{}).mood);if(m)return m;const X=L().filter(o=>o.d===k&&o.t&&!shutL(o)).sort((a,b)=>b.at-a.at);for(const o of X){const q=mind(o.t);if(q)return q}return 0};
let rn=null,gd=0,lm=0,tl_=0,chk=-9;
/* палитру мира сдвигаем плавно: дождь серит и гасит свет, золото греет */
function tint(U,t){if(t-chk>.7||t<chk){chk=t;const m=moodOf(A.todayK());lm=m||3}const d=Math.min(.1,Math.max(0,t-tl_));tl_=t;const a=lm===1?1:lm===2?.45:0,b=lm===5?1:lm===4?.45:0;
  if(rn===null){rn=a;gd=b}else{const k=1-Math.exp(-d*.7);rn+=(a-rn)*k;gd+=(b-gd)*k}
  const v=U.v;if(rn>.01)for(const[k,g,f]of[['ZC',.80,.62],['HC',.75,.74],['LC',.55,.62],['AC',.45,.92],['GC',.6,.8]]){const c=v[k],l=c[0]*.3+c[1]*.5+c[2]*.2,q=[l*.92,l*.99,l*1.14];v[k]=c.map((x,i)=>(x+(q[i]-x)*g*rn)*(1+(f-1)*rn))}
  if(rn>.01)v.SC=v.SC.map(x=>x*(1-.9*rn));
  if(gd>.01){const n=.12+.88*U.dl;v.HC=v.HC.map((x,i)=>x+([1.05,.60,.17][i]*n-x)*.80*gd);v.ZC=v.ZC.map((x,i)=>x+([.60,.42,.30][i]*n-x)*.62*gd);v.SC=v.SC.map((x,i)=>x+[.42,.24,.06][i]*n*gd);v.LC=v.LC.map((x,i)=>x*(1+[.10,.0,-.24][i]*gd));v.AC=v.AC.map((x,i)=>x*(1+[.16,.04,-.14][i]*gd))}}

/* ---------- звёзды-голоса ---------- */
let star='',lit='',lt=0;
const stars=()=>L().filter(o=>!shutL(o)&&(o.a||o.t)).sort((a,b)=>a.at-b.at).slice(-400),dc={};
const dir=o=>dc[o.id]||(dc[o.id]=(()=>{const h=k=>(A.MOD.orb.hsh(o.id+k)%9973)/9973,a=h('v')*TAU,e=.40+.62*h('w');return[sin(a)*cos(e),sin(e),-cos(a)*cos(e)]})());
const COL=[[1,.96,.88],[.55,.72,1],[.70,.82,1],[1,.96,.88],[1,.84,.60],[1,.74,.32]];
const oneH=()=>{const o=get(star);if(!o||shutL(o))return`<p>${esc(T('vx_none'))}</p>`;const e=er[o.id];return`<p class="vxd">${esc(A.fmtDate(o.d))}, ${tl(o.at)}</p><p class="vxx">${esc(o.t||T(o.w?'vx_e_later':'vx_empty'))}</p>${e?`<p class="vxe">${esc(T('vx_e_'+e))}</p>`:''}<div class="vxa">${o.a?`<button type="button" class="vxb go" data-act="vxPlay" data-id="${esc(o.id)}" aria-label="${esc(T(pl===o.id?'vx_pause':'vx_play'))}">${sv(pl===o.id?I.stop:I.play)}${esc(T(pl===o.id?'vx_pause':'vx_play'))}, ${mmss(o.s||0)}</button>`:''}${stars().length>1?b_('vxNb','-1',esc(T('vx_prev')))+b_('vxNb','1',esc(T('vx_next'))):''}</div>`};
/* роза: что лежит под куполом */
const rose=()=>{const a=dec().filter(shutL).length,b=due().length;return`<h3>${esc(T('vx_dec'))}</h3><p>${esc(b?T('vx_rd'):a?T('vx_rs',{n:a,d:A.fmtDate(opn())}):T('vx_r0',{d:A.fmtDate(opn())}))}</p><div class="wrow"><button type="button" class="wb ${b?'go':'pr'}" data-act="vxDec">${esc(T(b?'vx_ro':a?'vx_rm':'vx_rw'))}</button></div>`};

/* ---------- предмет в мире: пенёк, тетрадь и старый микрофон ---------- */
const SP=[[-2.9,-2.7],[-4.2,.2],[3.4,5.2],[-5.6,6.4]];let AT=SP[0];
const place=()=>{const O=((A.S.year||{}).land||[]).filter(Array.isArray);return AT=SP.find(p=>!O.some(o=>hypot(o[2]-p[0],o[3]-p[1])<1.9))||SP[0]};
function mesh(k){const kit=A.MOD.intro.kit,m=kit.mesh(),{surf,vert,mc,ns}=kit;
  const lathe=(P,x,z,col,n)=>surf(m,(u,v)=>{const q=v*(P.length-1),i=min(P.length-2,q|0),f=q-i,r=P[i][0]+(P[i+1][0]-P[i][0])*f,y=P[i][1]+(P[i+1][1]-P[i][1])*f,a=u*TAU;return[x+sin(a)*r,y,z+cos(a)*r]},n||20,(P.length-1)*3,col,(u,v)=>{const q=v*(P.length-1),i=min(P.length-2,q|0);return[x,(P[i][1]+P[i+1][1])/2-(P[i+1][0]-P[i][0])*.01,z]});
  if(k==='vxe'){/* письмо с сургучом, прислонилось к колпаку изнутри */
    const Q=(p,n,c)=>{const b=m.n;for(const v of p)vert(m,v,n,c,0);for(let i=2;i<p.length;i++)m.i.push(b,b+i-1,b+i)},pa=[1.0,.93,.78],W_=.19,H_=.13;
    Q([[-W_,0,.012],[W_,0,.012],[W_,2*H_,.012],[-W_,2*H_,.012]],[0,0,1],pa);Q([[W_,0,-.012],[-W_,0,-.012],[-W_,2*H_,-.012],[W_,2*H_,-.012]],[0,0,-1],pa);Q([[-W_,2*H_,.012],[W_,2*H_,.012],[W_,2*H_,-.012],[-W_,2*H_,-.012]],[0,1,0],pa);
    for(const s of[-1,1])Q([[s*W_,0,.012],[s*W_,0,-.012],[s*W_,2*H_,-.012],[s*W_,2*H_,.012]],[s,0,0],pa);
    Q([[-W_,2*H_,.014],[0,.105,.022],[W_,2*H_,.014]],[0,.25,.97],[.88,.76,.56]);Q([[-W_,2*H_,.0145],[0,.118,.0235],[W_,2*H_,.0145]],[0,.35,.94],[.99,.90,.72]);
    const P=[];for(let i=0;i<18;i++){const a=i/18*TAU,r=.040+.004*sin(i*2.3);P.push([sin(a)*r,.12+cos(a)*r,.030])}Q(P,[0,.1,.99],[.70,.10,.16]);Q(P.map(p=>[p[0]*.6,.12+(p[1]-.12)*.6,.034]),[0,.3,.95],[.92,.22,.26]);return m}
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
A.reg('voice',{KEY,mesh,place,get AT(){return AT},cut,wav,open,act,input,paint,body:()=>`<h2>${esc(T('vx_t'))}</h2>`+inner(),seen(){rescue().then(retry);wipe()},none:()=>!L().length,
  tint,rose,mind,moodOf,due:()=>due().length,get rain(){return rn||0},one(){return`<h2>${esc(T('vx_voice'))}</h2><div class="vx"><div data-vxp="one">${oneH()}</div></div>`},
  shut(){mode='';star='';stopPlay()},
  /* тап по звезде: d — луч взгляда */
  hit(d){let b=.9982,r='';for(const o of stars()){const v=dir(o),q=v[0]*d[0]+v[1]*d[1]+v[2]*d[2];if(q>b){b=q;r=o.id}}return r},pick(id){star=id;const o=get(id);if(o&&o.a)play(id)},get rec(){return !!R},
  after(){paint()},
  draw(D){if(dec().length&&D.seen(0,D.gnd(0,0)+.5,0,1.2)){D.need('vxe');D.B(due().length?.6:.10+.14*(1-D.dl));D.O(.17,D.gnd(0,0)+.03,.37,1.05,.42);D.draw('vxe',0,0)}
    const[x,z]=AT;if(!D.seen(x,D.gnd(x,z)+.8,z,1.6))return;const y=D.gnd(x,z);D.need('vxs');D.need('vxd');D.B(.03);D.O(x,y,z,1.15,.2);D.draw('vxs',x,z);D.B(R?.35:.10+.12*(1-D.dl));D.O(x,y,z,1.15,.2);D.draw('vxd',x,z)},
  /* пока сегодня пусто, над микрофоном кружат искры; во время записи он светится */
  pts(add,a,D){const g_=A.MOD.world.w.eng,E=g_.C.E,nt=1-D.dl,t_=D.t;
    if(!g_.bn&&A.MOD.orb)for(const o of stars()){const v=dir(o),p=[E[0]+v[0]*236,E[1]+v[1]*236,E[2]+v[2]*236],c=COL[mind(o.t||'')],on=pl===o.id,k=(on?1.5+.35*sin(t_*7):1)*(o.id===lit&&t_-lt<9?1.7+.4*sin(t_*4):1),tw=.85+.15*sin(t_*1.3+v[0]*30);add(a,p,(2.6+1.0*nt)*k*tw,0,[...c,.70+.3*nt]);add(a,p,-(13+4*nt)*k,0,[...c,(.30+.22*nt)*tw])}
    /* дождь: два слоя струй поверх холста, движет их сам браузер */
    const h_=A.MOD.world.w.host;let r_=h_.querySelector('.vxrn');if(!r_&&rn>.05){r_=document.createElement('div');r_.className='vxrn';r_.setAttribute('aria-hidden','true');r_.innerHTML='<i></i><i></i>';g_.cv.after(r_)}
    if(r_){const o=lm===3&&rn<.05||g_.bn?0:Math.max(0,(rn-.45)/.55);if(!o&&rn<.05)r_.remove();else if(r_._o!==(r_._o=o.toFixed(2)))r_.style.opacity=o}
    const[x,z]=AT,y=D.gnd(x,z)+1.45;if(!D.seen(x,y,z,2))return;const t=D.t;if(R)add(a,[x,y,z],-(1.2+1.6*R.lv[27]),0,[1,.55,.25,.55]);else if(!L().some(o=>o.d===A.todayK()))for(let i=0;i<5;i++){const q=(t*.22+i/5)%1,b=i*2.5+t*.7;add(a,[x+sin(b)*.38,y-.45+q*.9,z+cos(b)*.38],.045,0,[1,.86,.5,sin(q*PI)*.9])}},
  css:`.vxrn{position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:0;transition:opacity .3s}.vxrn i{position:absolute;left:0;right:0;top:-512px;bottom:0;background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27300%27 height=%27512%27%3E%3Cpath d=%27M4 47l-2.3 38M4 -465l-2.3 38M28 41l-1.6 26M28 -471l-1.6 26M45 422l-1.6 27M45 -90l-1.6 27M60 247l-2.0 34M60 -265l-2.0 34M90 380l-2.0 34M90 -132l-2.0 34M98 427l-2.0 34M98 -85l-2.0 34M128 89l-2.1 35M128 -423l-2.1 35M137 399l-2.2 37M137 -113l-2.2 37M152 279l-2.3 38M152 -233l-2.3 38M178 82l-2.5 41M178 -430l-2.5 41M193 435l-2.6 43M193 -77l-2.6 43M222 3l-2.1 35M222 -509l-2.1 35M236 406l-2.5 42M236 -106l-2.5 42M247 195l-2.1 35M247 -317l-2.1 35M271 74l-2.1 35M271 -438l-2.1 35M286 367l-1.7 28M286 -145l-1.7 28%27 stroke=%27%23f2f7ff%27 stroke-opacity=%270.55%27 stroke-width=%271.5%27 stroke-linecap=%27round%27 fill=%27none%27/%3E%3C/svg%3E");animation:vxrn .85s linear infinite}.vxrn i+i{background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27300%27 height=%27512%27%3E%3Cpath d=%27M1 288l-1.1 18M1 -224l-1.1 18M21 298l-1.1 19M21 -214l-1.1 19M29 310l-0.9 15M29 -202l-0.9 15M47 93l-1.4 24M47 -419l-1.4 24M61 85l-1.2 20M61 -427l-1.2 20M78 148l-1.3 22M78 -364l-1.3 22M85 149l-0.8 14M85 -363l-0.8 14M105 128l-1.4 23M105 -384l-1.4 23M117 109l-1.1 19M117 -403l-1.1 19M135 134l-0.8 14M135 -378l-0.8 14M137 321l-1.1 18M137 -191l-1.1 18M160 442l-0.8 14M160 -70l-0.8 14M168 148l-1.0 16M168 -364l-1.0 16M188 189l-1.4 23M188 -323l-1.4 23M200 36l-1.4 23M200 -476l-1.4 23M207 204l-1.0 16M207 -308l-1.0 16M222 275l-1.0 16M222 -237l-1.0 16M236 4l-0.8 14M236 -508l-0.8 14M252 168l-1.1 19M252 -344l-1.1 19M273 263l-1.3 21M273 -249l-1.3 21M286 195l-1.0 17M286 -317l-1.0 17M288 29l-1.0 16M288 -483l-1.0 16%27 stroke=%27%23f2f7ff%27 stroke-opacity=%270.42%27 stroke-width=%271%27 stroke-linecap=%27round%27 fill=%27none%27/%3E%3C/svg%3E");background-position:130px 0;animation-duration:1.25s}@keyframes vxrn{to{transform:translate3d(0,512px,0)}}.vx{color:#2c2740}.vx p{margin:4px 0 12px;font-size:15px;line-height:1.45}.vx [hidden]{display:none!important}.vx textarea{display:block;width:100%;box-sizing:border-box;margin:0;padding:12px 14px;border:0;border-radius:12px;background:#fffaf0;box-shadow:inset 0 0 0 1.5px #b98a3a;color:#2c2740;font:500 16px/1.5 var(--fb);resize:vertical}.vx textarea::placeholder{color:#6d6480}
.vxr{display:flex;align-items:center;gap:16px;margin:6px 0 14px}.vxm{flex:none;display:grid;place-items:center;width:76px;height:76px;padding:0;border:0;border-radius:50%;color:#2a1d05;background:linear-gradient(#ffd982,#efa93a);box-shadow:inset 0 1.5px 0 #fff3cf,0 5px 0 #a56f18;cursor:pointer}.vxm:active{transform:translateY(3px);box-shadow:inset 0 1.5px 0 #fff3cf,0 2px 0 #a56f18}.vxm svg{width:34px;height:34px}.vx svg{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.vxr.on .vxm{color:#fff6ea;background:linear-gradient(#c8374a,#9d1f35);box-shadow:inset 0 1.5px 0 #ef8c98,0 5px 0 #641021}.vxr.on .vxm svg{fill:currentColor}
.vxi{flex:1;min-width:0}.vxi b{display:block;font:600 18px/1.2 var(--fb);color:#2b2b45;margin-bottom:8px}.vxt{font-variant-numeric:tabular-nums}.vxw{display:flex;align-items:center;gap:3px;height:36px}.vxw i{flex:1;height:100%;border-radius:3px;background:#b3283f;transform:scaleY(.08)}
.vxg{display:flex;gap:4px;padding:4px;border-radius:14px;background:#e6d3a6}.vxg button{flex:1;min-height:44px;padding:0 4px;border:0;border-radius:11px;background:none;color:#3a2606;font:600 14px/1 var(--fb);cursor:pointer}.vxg button[aria-pressed=true]{background:#fffaf0;box-shadow:0 2px 5px #0003}
.vx h3{margin:20px 0 8px;font:600 15px/1.2 var(--fb);color:#4b4460}.vx ul,#wrld .wp .vx ul{list-style:none;margin:0 0 12px;padding:0;display:grid;gap:10px}.vx li,#wrld .wp .vx li{display:block;min-height:0;padding:12px 14px;border:0;border-radius:12px;background:#fff8e6;box-shadow:inset 0 0 0 1px #d9c493;font-size:16px}.vx .vxd{margin:0 0 6px;font-weight:600;font-size:14px;color:#8a4014}.vx .vxx{font-size:17px;line-height:1.5;white-space:pre-line;overflow-wrap:anywhere;color:#2c2740;margin:0 0 10px}.vx .vxe{color:#8c1c2f}.vx .vxh{margin:18px 0 0;font-size:14px;color:#5d5570}
[data-vxp=rec]>.vxb{margin-bottom:14px}.vxtb{margin:8px 0 12px}.vxms .vxb[aria-pressed=true]{background:#2b2b45;color:#fff6e0}.vxa{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.vxb{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 14px;border:0;border-radius:12px;background:#ecdcb4;color:#2c2740;font:600 14.5px/1.15 var(--fb);font-variant-numeric:tabular-nums;cursor:pointer}.vxb svg{width:18px;height:18px}.vxb.go{background:linear-gradient(#ffd982,#efa93a);color:#2a1d05}.vxb.bad{background:#9d1f35;color:#fff6ea}.vx button:focus-visible,.vx textarea:focus-visible{outline:3px solid #a56f18;outline-offset:2px}@media(hover:hover){.vxb:hover{filter:brightness(1.05)}}`,
  i18n:{ru:{vx_day:'Сегодня',vx_voice:'Звезда-голос',vx_dec:'Письмо в декабрь',vx_pd:'Наговори себе письмо. Роза спрячет его под куполом и отдаст {d}.',vx_phd:'Или напиши письмо здесь',vx_seal:'Запечатать',vx_sealed:'Письмо под куполом у розы. Откроется {d}.',vx_star:'Запись сохранена и стала звездой в небе.',vx_shut:'Запечатано ({s}). Откроется {d}.',vx_txt1:'текст',vx_ld:'Письма',vx_m:'Небо сегодня',vx_m1:'Тихий дождь',vx_m2:'Облака',vx_m3:'Обычное',vx_m4:'Тёплый свет',vx_m5:'Золотое',vx_sky:'Показать звезду',vx_tap:'Вот она, мерцает ярче других. Нажми, и услышишь себя.',vx_prev:'Раньше',vx_next:'Позже',vx_none:'Этой записи уже нет.',vx_r0:'Скажи себе что-нибудь на год вперёд. Роза сохранит и отдаст {d}.',vx_rs:'Писем под куполом: {n}. Откроются {d}.',vx_rd:'Роза хранила твоё письмо целый год. Пора его открыть.',vx_rw:'Наговорить письмо',vx_rm:'Письма под куполом',vx_ro:'Открыть письмо',vx_t:'Личный дневник',vx_a:'Открыть личный дневник',vx_p:'Нажми на микрофон и говори, что на душе. Голос сохранится, а слова сами станут текстом.',vx_rec:'Говорить',vx_wait:'Включаю микрофон…',vx_stop:'Закончить и сохранить',vx_on:'Слушаю. Красная кнопка сохранит запись.',vx_drop:'Не сохранять',vx_lang:'На каком языке говоришь',vx_ph:'Или напиши здесь',vx_save:'Сохранить',vx_no:'Отмена',vx_l:'Записи',vx_more:'Показать ещё',vx_play:'Прослушать',vx_pause:'Остановить',vx_edit:'Исправить',vx_del:'Удалить',vx_del_q:'Удалить запись вместе с голосом? Вернуть её не получится.',vx_del_ok:'Удалить навсегда',vx_txt:'Превратить в текст',vx_in:'Войти в аккаунт',vx_busy:'Превращаю голос в текст…',vx_empty:'Слов не слышно, но голос сохранён.',vx_priv:'Записи видны только тебе. Чтобы голос стал текстом, звук уходит на сервер Cloudflare. Он не хранит его и не учит на нём ИИ.',
      vx_e_no:'Этот браузер не умеет записывать звук. Открой сайт в Chrome.',vx_e_deny:'Микрофон запрещён. Нажми на значок слева от адреса сайта, разреши микрофон и попробуй снова.',vx_e_none:'Микрофон не найден.',vx_e_mic:'Микрофон не включился. Может быть, его занимает другое приложение.',vx_e_disk:'Не получилось сохранить голос: на устройстве нет места.',vx_e_later:'Голос сохранён, текста пока нет.',vx_e_login:'Голос сохранён. Чтобы он стал текстом, войди в аккаунт.',vx_e_off:'Голос сохранён. Текст появится, когда будет интернет.',vx_e_all:'Голос сохранён. Бесплатный запас распознавания на сегодня закончился, попробуй завтра.',vx_e_busy:'Голос сохранён, но текст не получился. Попробуй ещё раз.',vx_e_bad:'Голос сохранён, но текст не получился. Попробуй ещё раз.',vx_e_gone:'Звука нет на этом устройстве. Нужен интернет и вход в аккаунт.'},
    uz:{vx_day:'Bugun',vx_voice:'Ovoz yulduzi',vx_dec:'Dekabrga xat',vx_pd:'Oʻzingizga xat aytib qoʻying. Atirgul uni gumbaz ostida saqlaydi va {d} kuni qaytaradi.',vx_phd:'Yoki xatni shu yerga yozing',vx_seal:'Muhrlash',vx_sealed:'Xat atirgul gumbazi ostida. {d} kuni ochiladi.',vx_star:'Yozuv saqlandi va osmonda yulduzga aylandi.',vx_shut:'Muhrlangan ({s}). {d} kuni ochiladi.',vx_txt1:'matn',vx_ld:'Xatlar',vx_m:'Bugungi osmon',vx_m1:'Sokin yomgʻir',vx_m2:'Bulutli',vx_m3:'Oddiy',vx_m4:'Iliq nur',vx_m5:'Oltin',vx_sky:'Yulduzini koʻrsatish',vx_tap:'Mana u, boshqalardan yorqinroq. Bosing va oʻzingizni eshiting.',vx_prev:'Oldingi',vx_next:'Keyingi',vx_none:'Bu yozuv endi yoʻq.',vx_r0:'Oʻzingizga bir yil oldinga biror narsa ayting. Atirgul saqlab, {d} kuni qaytaradi.',vx_rs:'Gumbaz ostidagi xatlar: {n}. {d} kuni ochiladi.',vx_rd:'Atirgul xatingizni yil boʻyi saqladi. Uni ochish vaqti keldi.',vx_rw:'Xat aytish',vx_rm:'Gumbaz ostidagi xatlar',vx_ro:'Xatni ochish',vx_t:'Shaxsiy kundalik',vx_a:'Shaxsiy kundalikni ochish',vx_p:'Mikrofonni bosing va koʻnglingizdagini ayting. Ovoz saqlanadi, soʻzlar esa matnga aylanadi.',vx_rec:'Gapirish',vx_wait:'Mikrofon yoqilmoqda…',vx_stop:'Tugatish va saqlash',vx_on:'Eshityapman. Qizil tugma yozuvni saqlaydi.',vx_drop:'Saqlamaslik',vx_lang:'Qaysi tilda gapirasiz',vx_ph:'Yoki shu yerga yozing',vx_save:'Saqlash',vx_no:'Bekor qilish',vx_l:'Yozuvlar',vx_more:'Yana koʻrsatish',vx_play:'Tinglash',vx_pause:'Toʻxtatish',vx_edit:'Tuzatish',vx_del:'Oʻchirish',vx_del_q:'Yozuv ovozi bilan birga oʻchirilsinmi? Uni qaytarib boʻlmaydi.',vx_del_ok:'Butunlay oʻchirish',vx_txt:'Matnga aylantirish',vx_in:'Akkauntga kirish',vx_busy:'Ovoz matnga aylanmoqda…',vx_empty:'Soʻzlar eshitilmadi, lekin ovoz saqlandi.',vx_priv:'Yozuvlar faqat sizga koʻrinadi. Ovoz matnga aylanishi uchun Cloudflare serveriga yuboriladi. U ovozni saqlamaydi va sunʼiy intellektni unda oʻqitmaydi.',
      vx_e_no:'Bu brauzer ovoz yoza olmaydi. Saytni Chrome’da oching.',vx_e_deny:'Mikrofonga ruxsat yoʻq. Sayt manzilining chap tomonidagi belgini bosib, mikrofonga ruxsat bering va qayta urinib koʻring.',vx_e_none:'Mikrofon topilmadi.',vx_e_mic:'Mikrofon yoqilmadi. Balki uni boshqa ilova band qilgandir.',vx_e_disk:'Ovoz saqlanmadi: qurilmada joy yoʻq.',vx_e_later:'Ovoz saqlandi, matn hali yoʻq.',vx_e_login:'Ovoz saqlandi. U matnga aylanishi uchun akkauntga kiring.',vx_e_off:'Ovoz saqlandi. Matn internet paydo boʻlganda chiqadi.',vx_e_all:'Ovoz saqlandi. Bugungi bepul tanib olish zaxirasi tugadi, ertaga urinib koʻring.',vx_e_busy:'Ovoz saqlandi, lekin matn chiqmadi. Qayta urinib koʻring.',vx_e_bad:'Ovoz saqlandi, lekin matn chiqmadi. Qayta urinib koʻring.',vx_e_gone:'Ovoz bu qurilmada yoʻq. Internet va akkauntga kirish kerak.'}}});
})(self.M27);
