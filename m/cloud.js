/* Мой 2027 · модуль «Аккаунт»: вход (Google, почта с паролем, запасная ссылка на почту) и синхронизация через Supabase.
   Без SDK: только fetch к трём адресам проекта (auth, rest, storage). Таблица и правила доступа — supabase/setup.sql.
   Local-first: данные всегда живут в браузере, облако догоняет. Конфликты — last-write-wins по ts раздела,
   кроме первого входа на устройстве: там списки и словари объединяются, чтобы ничего не пропало.
   Сессия: localStorage 'moy2027.sb' {at,rt,exp,id,email,last}. Фото: бакет photos, путь <id>/<ключ фото>. */
(function(A){
const SKEY='moy2027.sb',PKEY='moy2027.sbsent';
const B=()=>A.SB.url.replace(/\/+$/,'');
let ses=null;try{ses=JSON.parse(localStorage.getItem(SKEY))}catch(e){}
const saveSes=()=>{try{ses?localStorage.setItem(SKEY,JSON.stringify(ses)):localStorage.removeItem(SKEY)}catch(e){}};
let sent=null;try{sent=JSON.parse(localStorage.getItem(PKEY))}catch(e){}
let busy=false,syncing=false,err='',pullT=0,refreshP=null;
const t=A.t,esc=A.esc;
const J=s=>JSON.parse(JSON.stringify(s));

/* ---------- auth ---------- */
async function api(path,opt={},auth=true){
  const h=Object.assign({apikey:A.SB.key},opt.headers||{});
  if(auth){const at=await token();if(!at)throw new Error('signed out');h.Authorization='Bearer '+at}
  const r=await fetch(B()+path,Object.assign({},opt,{headers:h,cache:'no-store'}));
  if(r.status===401&&auth&&!opt._retry){await refresh(true);return api(path,Object.assign({},opt,{_retry:1}),auth)}
  return r;
}
async function token(){if(!ses)return null;if(Date.now()/1000>ses.exp-90)await refresh();return ses&&ses.at}
function refresh(force){
  if(refreshP)return refreshP;
  refreshP=(async()=>{try{
    if(!ses||(!force&&Date.now()/1000<ses.exp-90))return;
    const r=await fetch(B()+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:A.SB.key,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:ses.rt}),cache:'no-store'});
    if(r.ok){const j=await r.json();Object.assign(ses,{at:j.access_token,rt:j.refresh_token,exp:j.expires_at||Math.floor(Date.now()/1000)+(j.expires_in||3600)});saveSes()}
    else if(r.status===400||r.status===401||r.status===403){ses=null;saveSes();A.setSync('','s_local');err='cl_expired';paint()}
  }finally{refreshP=null}})();
  return refreshP;
}
async function sendLink(email){
  email=(email||'').trim();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){err='cl_bad';paint();return}
  if(!navigator.onLine){err='cl_off';paint();return}
  busy=true;err='';paint();
  try{
    const back=location.origin+location.pathname;
    const r=await fetch(B()+'/auth/v1/otp?redirect_to='+encodeURIComponent(back),{method:'POST',headers:{apikey:A.SB.key,'Content-Type':'application/json'},body:JSON.stringify({email,create_user:true})});
    if(r.ok){sent={e:email,at:Date.now()};try{localStorage.setItem(PKEY,JSON.stringify(sent))}catch(e){}}
    else err=r.status===429?'cl_rate':'cl_fail';
  }catch(e){err='cl_off'}
  busy=false;paint();
}
/* что включено в Supabase: регистрация без письма (mailer_autoconfirm) и Google */
let cfg=null,cfgP=null,mode='in',see=false,setPw=false;
function loadCfg(){
  if(cfg||cfgP)return;
  cfgP=fetch(B()+'/auth/v1/settings',{headers:{apikey:A.SB.key},cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{if(j){cfg={up:!!j.mailer_autoconfirm&&!j.disable_signup,g:!!(j.external&&j.external.google)&&!!A.SB.google};paint()}}).catch(()=>{}).finally(()=>{cfgP=null});
}
/* ответ с токенами → сессия и первая синхронизация */
async function enter(j){
  ses={at:j.access_token,rt:j.refresh_token,exp:j.expires_at||Math.floor(Date.now()/1000)+(j.expires_in||3600),id:j.user&&j.user.id||jwt(j.access_token).sub||'',email:j.user&&j.user.email||jwt(j.access_token).email||'',last:0};
  if(!ses.id){ses=null;err='cl_fail';return}
  saveSes();A.acBtn();sent=null;err='';try{localStorage.removeItem(PKEY)}catch(e){}
  A.toast(t('cl_in'),false);await sync();
}
const post=(path,body)=>fetch(B()+'/auth/v1/'+path,{method:'POST',headers:{apikey:A.SB.key,'Content-Type':'application/json'},body:JSON.stringify(body),cache:'no-store'});
const why=async r=>{let j={};try{j=await r.json()}catch(e){}const c=j.error_code||j.code||j.msg||'';
  return r.status===429?'cl_busy':/user_already_exists|email_exists/.test(c)?'cl_have':/weak_password/.test(c)?'cl_weak':/invalid_credentials|invalid_grant/.test(c)?'cl_wrong':/email_address_invalid|validation_failed/.test(c)?'cl_bad':/email_not_confirmed/.test(c)?'cl_unconf':'cl_fail'};
async function byPass(email,pw){
  email=(email||'').trim();pw=pw||'';
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){err='cl_bad';paint();return}
  if(pw.length<(isUp()?8:1)){err=pw?'cl_weak':'cl_nopw';paint();return}
  if(!navigator.onLine){err='cl_off';paint();return}
  if(busy)return;busy=true;err='';paint();
  try{
    const r=isUp()?await post('signup',{email,password:pw}):await post('token?grant_type=password',{email,password:pw});
    if(r.ok){const j=await r.json();if(j.access_token){busy=false;await enter(j)}else err='cl_unconf'}
    else{err=await why(r);if(err==='cl_have')mode='in'}
  }catch(e){err='cl_off'}
  busy=false;paint();
}
const isUp=()=>mode==='up'&&!!(cfg&&cfg.up);
async function savePass(pw){
  if((pw||'').length<8){err='cl_weak';paint();return}
  busy=true;err='';paint();
  try{const r=await api('/auth/v1/user',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({password:pw})});
    if(r.ok){setPw=false;A.toast(t('cl_pwok'),false)}else{const e=await why(r);err=e==='cl_fail'?'cl_pwfail':e}}
  catch(e){err='cl_off'}
  busy=false;paint();
}
/* Google Identity Services: Google отдаёт id_token прямо сайту, секретный ключ не нужен */
let gP=null,gInit=false,gRaw='';
const gsi=()=>gP||(gP=new Promise((res,rej)=>{const x=document.createElement('script');x.src='https://accounts.google.com/gsi/client';x.async=true;x.onload=res;x.onerror=()=>{gP=null;x.remove();rej()};document.head.appendChild(x)}));
async function gBtn(){
  const el=document.getElementById('clG');if(!el||el.childElementCount)return;
  try{await gsi();
    if(!gInit){gInit=true;gRaw=[...crypto.getRandomValues(new Uint8Array(24))].map(x=>x.toString(16).padStart(2,'0')).join('');
      const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(gRaw)))].map(x=>x.toString(16).padStart(2,'0')).join('');
      google.accounts.id.initialize({client_id:A.SB.google,nonce:h,callback:byGoogle})}
    const e2=document.getElementById('clG');if(e2&&!e2.childElementCount)google.accounts.id.renderButton(e2,{type:'standard',theme:'outline',size:'large',text:'continue_with',shape:'pill',locale:A.LANG,width:Math.min(380,Math.max(220,e2.clientWidth))});
  }catch(e){const x=document.getElementById('clG');if(x)x.textContent=t('cl_goff')}
}
async function byGoogle(c){
  busy=true;err='';paint();
  try{const r=await post('token?grant_type=id_token',{provider:'google',id_token:c.credential,nonce:gRaw});
    if(r.ok){busy=false;await enter(await r.json())}else err='cl_fail'}
  catch(e){err='cl_off'}
  busy=false;paint();
}
async function fromHash(h){
  const q=new URLSearchParams(h);
  if(q.get('error')||q.get('error_description')){err=q.get('error_code')==='otp_expired'?'cl_stale':'cl_fail';openAcct();return}
  const at=q.get('access_token'),rt=q.get('refresh_token');if(!at||!rt)return;
  ses={at,rt,exp:+q.get('expires_at')||Math.floor(Date.now()/1000)+(+q.get('expires_in')||3600),id:'',email:'',last:0};
  try{const r=await api('/auth/v1/user');if(!r.ok)throw 0;const u=await r.json();ses.id=u.id;ses.email=u.email||''}
  catch(e){const p=jwt(at);ses.id=p.sub||'';ses.email=p.email||''}
  if(!ses.id){ses=null;saveSes();err='cl_fail';return}
  saveSes();sent=null;try{localStorage.removeItem(PKEY)}catch(e){}
  A.toast(t('cl_in'),false);
  await sync(true);
}
function jwt(at){try{return JSON.parse(decodeURIComponent(escape(atob(at.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')))))}catch(e){return{}}}
async function signOut(){
  if(A.cloud.ready&&A.dirty.size&&navigator.onLine)try{await A.flush()}catch(e){}
  const rt=ses&&ses.rt,at=ses&&ses.at;
  if(at)fetch(B()+'/auth/v1/logout',{method:'POST',headers:{apikey:A.SB.key,Authorization:'Bearer '+at}}).catch(()=>{});
  ses=null;saveSes();setPw=false;mode='in';const c=A.cloud;c.ready=false;c.db=null;A.setSync('','s_local');A.toast(t('cl_out'),false);paint();void rt;
}

/* ---------- разделы ---------- */
const okType=(s,d)=>A.OBJS.includes(s)?A.isObj(d):Array.isArray(d);
/* первый вход на устройстве: объединяем, а не затираем */
function mergeSec(s,loc,rem){
  if(Array.isArray(loc)&&Array.isArray(rem)){const ids=new Set(rem.map(x=>x&&x.id));return rem.concat(loc.filter(x=>x&&x.id&&!ids.has(x.id)))}
  if(A.isObj(loc)&&A.isObj(rem)){
    if(s==='prefs')return Object.assign({},loc,rem);
    const o=Object.assign({},loc);for(const k in rem){const a=o[k],b=rem[k];
      o[k]=Array.isArray(a)&&Array.isArray(b)&&b.every(x=>x&&x.id)?mergeSec(k,a,b):A.isObj(a)&&A.isObj(b)&&s!=='game'?Object.assign({},a,b):b}
    return o}
  return rem;
}
const adapter={doc(p){const name=p.split('/').pop();return{async set(o){
  const r=await api('/rest/v1/rpc/put_section',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({p_name:name,p_ts:o.ts,p_data:o.items})});
  if(!r.ok)throw new Error('put '+r.status);
  const cur=+(await r.json());if(cur>o.ts)schedulePull(300); /* в базе свежее — подтянем */
  if(ses){ses.last=Date.now();saveSes()}
}}}};
async function sync(){
  if(!ses||syncing)return false;syncing=true;let good=false;
  const S=A.S,c=A.cloud;
  try{
    A.setSync('','s_saving');
    const r=await api('/rest/v1/sections?select=name,ts');if(!r.ok)throw new Error('list '+r.status);
    const heads=await r.json(),rem={};heads.forEach(h=>{rem[h.name]=+h.ts||0});
    /* на этом устройстве записи другого аккаунта: не смешиваем. Копия остаётся в браузере, начинаем с чистого листа */
    if(S.meta.sbLinked&&S.meta.sbLinked!==ses.id){
      await backup();const f=A.fresh(),pal=S.prefs.pal,lang=S.prefs.lang;
      A.dirty.clear();clearTimeout(c.t);A.SECTIONS.forEach(s=>{S[s]=f[s]});S.stamp={};S.meta=f.meta;
      S.prefs=Object.assign(A.defPrefs(),{pal,lang});A.applyPrefs();A.render();
    }
    const firstHere=!S.meta.sbLinked||S.meta.sbLinked!==ses.id;
    /* первый вход: всё, что тут накоплено без отметки времени, тоже уходит в аккаунт (но любая правка с другого устройства новее) */
    if(firstHere&&!S.meta.sample)A.SECTIONS.forEach(s=>{if(!S.stamp[s]&&S[s]!=null)S.stamp[s]=1});
    const want=A.SECTIONS.filter(s=>rem[s]&&(firstHere||rem[s]>(S.stamp[s]||0)));
    let changed=false;
    if(want.length){
      const d=await api('/rest/v1/sections?select=name,ts,data&name=in.('+want.join(',')+')');if(!d.ok)throw new Error('get '+d.status);
      const sample=!!S.meta.sample;
      if(firstHere&&!sample)await backup();
      const rows=await d.json(),yr=rows.find(r=>r.name==='year'),gone=new Set([S.year,yr&&yr.data].flatMap(y=>(y&&y.gone||[]).flatMap(e=>(e.g||[]).map(g=>g.id))));/* удалённые цели не возвращаются с устройства, где они ещё лежат */
      for(const row of rows){const s=row.name,rts=+row.ts||0;if(!okType(s,row.data))continue;
        const loc=s==='goals'&&firstHere&&Array.isArray(S[s])?S[s].filter(g=>!gone.has(g.id)):S[s],lts=S.stamp[s]||0;
        if(firstHere){
          /* образец (демо-данные) не смешиваем с настоящими: списки, сад и настройки берём из аккаунта */
          const take=!loc||sample&&(A.LISTS.includes(s)||s==='game'||s==='prefs')||!lts;
          if(take){S[s]=row.data;S.stamp[s]=rts}
          else{S[s]=mergeSec(s,J(loc),row.data);S.stamp[s]=Math.max(Date.now(),rts+1);A.dirty.add(s)}
        }else if(rts>lts){S[s]=row.data;S.stamp[s]=rts}
        else continue;
        if(s==='prefs')S.prefs=Object.assign(A.defPrefs(),S.prefs);
        if(!A.OBJS.includes(s)&&row.data.length)S.meta.sample=false;
        changed=true}
    }
    /* то, чего в базе нет или что тут новее, — отправить */
    A.SECTIONS.forEach(s=>{if((S.stamp[s]||0)>(rem[s]||0)&&!(S.meta.sample&&!S.stamp[s]))A.dirty.add(s)});
    if(firstHere){if(changed&&A.dirty.size)A.toast(t('cl_merged'),false);S.meta.sbLinked=ses.id}
    c.db=adapter;c.base='';c.ready=true;
    if(changed){A.fixGame(S);A.applyPrefs();A.render()}
    A.Local.save(S);
    if(A.dirty.size)await A.flush();else A.setSync('ok','s_ok');
    good=!A.dirty.size&&A.cloud.ready;
    if(good&&ses){ses.last=Date.now();saveSes()}
    err='';if(ui.st!=='run')paint();photos();
  }catch(e){if(ses)A.setSync('err','s_err');}
  finally{syncing=false}
  return good;
}
/* кнопка «Синхронизировать»: крутится, пока сверка не закончена, и говорит «готово» только после повторной проверки базы */
let ui={st:'',msg:'',at:0},uiT=0;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const until=async(f,ms=20000)=>{const end=Date.now()+ms;while(f()&&Date.now()<end)await wait(80);if(f())throw new Error('slow')};
async function byHand(){
  if(!ses||ui.st==='run')return;
  clearTimeout(uiT);err='';ui={st:'run',msg:'',at:0};paint();
  const t0=Date.now();let msg='';
  try{
    if(!navigator.onLine)msg='cl_soff';
    else{
      await until(()=>syncing||A.cloud.busy);
      if(!await sync()&&ses&&!(await sync()))throw new Error('sync');
      if(!ses)throw new Error('auth');
      const r=await api('/rest/v1/sections?select=name,ts');if(!r.ok)throw new Error('check '+r.status);
      const rem={};(await r.json()).forEach(h=>{rem[h.name]=+h.ts||0});
      if(!A.S.meta.sample&&A.SECTIONS.some(n=>A.S.stamp[n]&&rem[n]!==A.S.stamp[n]))throw new Error('diff');
      await until(()=>phBusy,120000);if(!await photos())msg='cl_sph';
    }
  }catch(e){msg=navigator.onLine?'cl_serr':'cl_soff'}
  await wait(Math.max(0,700-(Date.now()-t0)));
  if(!ses){ui={st:'',msg:'',at:0};err='cl_sout';paint();return}
  ui={st:msg?'err':'ok',msg,at:Date.now()};paint();
  if(!msg)uiT=setTimeout(()=>{ui.st='';paint()},6000);
}
function schedulePull(ms){clearTimeout(pullT);pullT=setTimeout(()=>sync(),ms)}
async function backup(){try{await A.FS.idb('readwrite',st=>st.put(A.exportText(),'prelink-'+Date.now()))}catch(e){}}

/* ---------- фото и видео ---------- */
let phBusy=false;
const idb=(mode,fn)=>new Promise((res,rej)=>{const r=indexedDB.open('moy2027-img',1);r.onupgradeneeded=()=>r.result.createObjectStore('img');r.onerror=()=>rej(r.error);r.onsuccess=()=>{const tx=r.result.transaction('img',mode),q=fn(tx.objectStore('img'));tx.oncomplete=()=>res(q&&q.result);tx.onerror=()=>rej(tx.error)}});
const okId=id=>typeof id==='string'&&/^[\w-]{1,80}$/.test(id);
async function listRemote(){const out=new Set();let off=0;
  for(;;){const r=await api('/storage/v1/object/list/photos',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prefix:ses.id+'/',limit:1000,offset:off})});
    if(!r.ok)throw new Error('ls '+r.status);const a=await r.json();a.forEach(x=>x&&x.name&&out.add(x.name));if(a.length<1000)break;off+=1000}
  return out}
async function up(id,blob){const r=await api('/storage/v1/object/photos/'+ses.id+'/'+id,{method:'POST',headers:{'Content-Type':blob.type||'application/octet-stream','x-upsert':'true','cache-control':'31536000'},body:blob});if(!r.ok)throw new Error('up '+r.status)}
async function photos(){
  if(!ses||phBusy||!navigator.onLine)return false;phBusy=true;let got=0,fine=true;
  try{
    const loc=new Set((await idb('readonly',st=>st.getAllKeys())||[]).filter(okId)),rem=await listRemote();
    const mine=JSON.stringify(A.SECTIONS.map(s=>A.S[s])); /* чужие и забытые фото из этого браузера в аккаунт не отправляем */
    for(const id of loc)if(!rem.has(id)&&mine.includes(id)){const b=await idb('readonly',st=>st.get(id));if(b)await up(id,b)}
    /* голос дневника не качаем заранее: m/voice.js берёт его, когда слушают */const vx=new Set(((A.S.diary||{}).vox||[]).map(x=>x&&x.a));
    for(const id of rem)if(!loc.has(id)&&okId(id)&&!id.startsWith('vxa_')&&!vx.has(id)){const r=await api('/storage/v1/object/authenticated/photos/'+ses.id+'/'+id);if(r.ok){const blob=new Blob([await r.arrayBuffer()],{type:r.headers.get('content-type')||''});await idb('readwrite',st=>st.put(blob,id));got++}else fine=false}
  }catch(e){fine=false}
  phBusy=false;if(got)A.render();return fine;
}
/* новое фото сразу уходит в облако */
const I=A.IMG;if(I&&!I._sb){const put=I.put.bind(I);I.put=(id,b)=>put(id,b).then(r=>{if(ses&&okId(id)&&b)up(id,b).catch(()=>{});return r});I._sb=1}

/* ---------- экран ---------- */
const ago=ts=>{if(!ts)return '—';const m=Math.round((Date.now()-ts)/6e4);return m<1?t('cl_now'):m<60?t('cl_min',{n:m}):new Date(ts).toLocaleString(A.LANG==='uz'?'uz-Latn':'ru',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})};
const inp=(id,type,lab,ac,val)=>`<label class="fl">${esc(t(lab))}<input id="${id}" type="${type}" autocomplete="${ac}" autocapitalize="off" spellcheck="false"${id==='clMail'?' inputmode="email" placeholder="name@gmail.com"':''} value="${esc(val||'')}"></label>`;
const pwBox=(lab,ac,val)=>`<div class="clpw">${inp('clPass',see?'text':'password',lab,ac,val)}<button type="button" class="mini" data-act="clSee" aria-pressed="${see}">${esc(t(see?'cl_hide':'cl_show'))}</button></div>`;
const SYI={go:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.3-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14.3 4L20 15M20 20v-5h-5"/></svg>',ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="M5 12.5l4.5 4.5L19 7.5"/></svg>'};
const hm=ts=>new Date(ts).toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'});
function syncLine(){
  const day=ses.last&&new Date(ses.last).toDateString()===new Date().toDateString(),S=A.S;
  const line=ui.st==='run'?t('cl_swait'):ui.st==='err'?t(ui.msg):!ses.last?t('cl_snever'):day?t('cl_sat',{t:hm(ses.last)}):t('cl_last',{t:ago(ses.last)});
  const n=ui.st==='ok'&&!S.meta.sample?`<small>${esc(t('cl_scount',{g:S.goals.length,s:S.goals.reduce((a,g)=>a+(g.ms||[]).length,0),h:S.habits.length,w:S.wins.length}))}</small>`:'';
  return `<p class="clst ${ui.st}" role="status">${esc(line)}${n}</p>`;
}
function acct(v={}){
  const e=err?`<p class="clerr" role="alert">${esc(t(err))}</p>`:'';
  if(ses)return `<p class="hint"><strong>${esc(ses.email||'')}</strong></p>${setPw?'':syncLine()}${setPw?pwBox('cl_newpw','new-password',v.p):''}${e}
    <div class="acts">${setPw?`<button type="button" class="btn" data-act="clPwSave"${busy?' disabled':''}>${esc(t('cl_pwsave'))}</button>`:`<button type="button" class="btn clsy ${ui.st}" data-act="clSync" aria-busy="${ui.st==='run'}">${SYI[ui.st==='ok'?'ok':'go']}<span>${esc(t(ui.st==='run'?'cl_srun':ui.st==='ok'?'cl_sdone':ui.st==='err'?'cl_sagain':'cl_sync'))}</span></button><button type="button" class="btn ghost" data-act="clPw">${esc(t('cl_setpw'))}</button>`}<button type="button" class="btn ghost" data-act="clOut">${esc(t('cl_signout'))}</button></div>${setPw?`<p class="hint">${esc(t('cl_pwh'))}</p>`:''}`;
  loadCfg();const u=isUp(),mail=v.m!=null?v.m:sent?sent.e:'';
  return `<p class="hint">${esc(t('cl_h'))}</p>
    ${cfg&&cfg.g?`<div id="clG" class="clg"></div><p class="clor"><span>${esc(t('cl_or'))}</span></p>`:''}
    ${cfg&&cfg.up?`<div class="seg cltab"><button type="button" class="${u?'':'on'}" data-act="clMode" data-m="in" aria-pressed="${!u}">${esc(t('cl_login'))}</button><button type="button" class="${u?'on':''}" data-act="clMode" data-m="up" aria-pressed="${u}">${esc(t('cl_new'))}</button></div>`:''}
    ${inp('clMail','email','cl_mail','username',mail)}${pwBox(u?'cl_pwnew':'cl_pass',u?'new-password':'current-password',v.p)}${e}
    <div class="acts"><button type="button" class="btn" data-act="clGo"${busy?' disabled':''}>${esc(t(busy?'cl_wait':u?'cl_create':'cl_login'))}</button></div>
    ${sent&&Date.now()-sent.at<36e5?`<p class="clok" role="status">${esc(t('cl_sent',{e:sent.e}))}</p>`:''}
    ${u?'':`<button type="button" class="cllk" data-act="clLink"${busy?' disabled':''}>${esc(t('cl_link'))}</button>`}`;
}
const val=id=>{const i=document.getElementById(id);return i?i.value:null};
function paint(){const el=document.getElementById('acct');if(!el)return;const f=document.activeElement&&document.activeElement.id,onSy=document.activeElement&&document.activeElement.dataset.act==='clSync';
  const g=document.getElementById('clG');el.innerHTML=acct({m:val('clMail'),p:val('clPass')});
  const g2=document.getElementById('clG');if(g&&g2&&g.childElementCount)g2.replaceWith(g);else if(g2)gBtn();
  if(f==='clMail'||f==='clPass'){const i=document.getElementById(f);if(i)i.focus()}else if(onSy){const i=el.querySelector('[data-act="clSync"]');if(i)i.focus()}}
function openAcct(){setTimeout(()=>{const b=document.getElementById('acB');if(b)b.click()},300)}

A.reg('cloud',{token,/* удалить файл из аккаунта (голос дневника) */rm:id=>ses&&okId(id)?api('/storage/v1/object/photos/'+ses.id+'/'+id,{method:'DELETE'}):null,
  /* скачать один файл из аккаунта */async grab(id){if(!ses||!okId(id))return null;const r=await api('/storage/v1/object/authenticated/photos/'+ses.id+'/'+id);return r.ok?new Blob([await r.arrayBuffer()],{type:r.headers.get('content-type')||''}):null},
  acct,hash:fromHash,
  act(a,b){
    if(a==='clGo'){byPass(val('clMail'),val('clPass'));return true}
    if(a==='clMode'){mode=b&&b.dataset.m==='up'?'up':'in';err='';paint();return true}
    if(a==='clSee'){see=!see;paint();return true}
    if(a==='clPw'){setPw=true;err='';paint();const i=document.getElementById('clPass');if(i)i.focus();return true}
    if(a==='clPwSave'){savePass(val('clPass'));return true}
    if(a==='clLink'){sendLink(val('clMail'));return true}
    if(a==='clSync'){byHand();return true}
    if(a==='clOut'){signOut();return true}
  },
  submit(f,e){const id=document.activeElement&&document.activeElement.id;if(id==='clMail'||id==='clPass'){e.preventDefault();ses?savePass(val('clPass')):byPass(val('clMail'),val('clPass'));return true}},
  css:`.clsy{display:inline-flex;align-items:center;justify-content:center;gap:8px}.acts .clsy{flex:1 1 100%}.clsy svg{width:20px;height:20px;flex:none}.clsy.run svg{animation:clSpin .9s linear infinite}.clsy.ok svg path{stroke-dasharray:1;animation:clDraw .4s ease-out both}.clsy.ok{animation:clPop .4s ease-out}@keyframes clSpin{to{transform:rotate(360deg)}}@keyframes clDraw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}@keyframes clPop{40%{transform:scale(1.03)}}.clst{margin:8px 0 0;font-size:15px;line-height:1.4;color:var(--mute)}.clst small{display:block;font-size:14px}.clst.ok{color:var(--ink);font-weight:600}.clst.ok small{font-weight:400;margin-top:2px}.clst.err{color:var(--bad,#c0392b);font-weight:600}.clpw{position:relative}.clpw input{padding-right:104px}.clpw .mini{position:absolute;right:4px;bottom:0;min-height:44px;padding:0 10px;font-size:14px}.clg{min-height:44px;margin-top:14px;display:flex;justify-content:center}.clor{display:flex;align-items:center;gap:12px;margin:14px 0 0;font-size:14px;color:var(--mute)}.clor::before,.clor::after{content:"";flex:1;height:1px;background:var(--line)}.cltab button{flex:1;min-height:44px}.cllk{display:block;width:100%;min-height:44px;margin-top:6px;background:none;color:var(--ink);font-size:14px;text-decoration:underline;text-underline-offset:3px}.clerr{color:var(--bad,#c0392b);font-weight:600;margin:8px 0 0}.clok{margin:8px 0 0;padding:10px 12px;border-radius:10px;background:var(--soft,#0000000d);color:var(--softink,var(--ink));line-height:1.4}`,
  i18n:{
    ru:{cl_h:'У каждого аккаунта свои записи. Они открываются на телефоне и на компьютере.',cl_or:'или',cl_login:'Войти',cl_new:'Создать аккаунт',cl_create:'Создать аккаунт',cl_pass:'Пароль',cl_pwnew:'Придумай пароль, от 8 знаков',cl_show:'Показать',cl_hide:'Скрыть',cl_wait:'Минутку…',cl_setpw:'Задать пароль',cl_newpw:'Новый пароль, от 8 знаков',cl_pwsave:'Сохранить пароль',cl_pwh:'С ним войдёшь на другом устройстве без писем.',cl_pwok:'Пароль сохранён.',cl_pwfail:'Пароль не сохранился. Выйди, войди снова и повтори.',cl_have:'Такой аккаунт уже есть. Войди с паролем или по ссылке.',cl_weak:'Пароль слишком простой. Нужно 8 знаков или больше.',cl_nopw:'Введи пароль.',cl_wrong:'Почта или пароль не подходят.',cl_unconf:'Эта почта ещё не подтверждена. Войди по ссылке из письма.',cl_busy:'Слишком много попыток. Подожди пару минут.',cl_goff:'Кнопка Google не загрузилась. Войди по почте.',
      cl_mail:'Почта',cl_link:'Войти без пароля, по ссылке на почту',
      cl_sent:'Письмо ушло на {e}. Открой ссылку из него на устройстве, где хочешь войти. Нет письма — загляни в «Спам».',
      cl_bad:'Похоже, в почте опечатка.',cl_off:'Нет интернета. Попробуй, когда появится связь.',cl_rate:'Писем было слишком много. Подожди минут 20 и попробуй снова.',cl_fail:'Не получилось. Попробуй ещё раз чуть позже.',
      cl_stale:'Ссылка устарела или уже открыта. Запроси новую.',cl_expired:'Вход истёк. Войди снова, данные на месте.',
      cl_in:'Вход выполнен. Синхронизирую…',cl_out:'Аккаунт на этом устройстве закрыт. Данные остались здесь.',cl_merged:'Данные этого устройства и аккаунта объединены.',
      cl_last:'Последняя синхронизация: {t}',cl_now:'только что',cl_min:'{n} мин назад',cl_srun:'Синхронизирую…',cl_sdone:'Готово',cl_sagain:'Попробовать ещё раз',cl_swait:'Сверяю записи с аккаунтом',cl_sat:'Синхронизировано в {t}',cl_snever:'Ещё не синхронизировано',cl_scount:'В аккаунте: целей {g}, шагов {s}, привычек {h}, побед {w}',cl_soff:'Нет интернета. Записи сохранены в этом браузере. Когда связь появится, нажми ещё раз.',cl_serr:'Не получилось связаться с аккаунтом. Записи сохранены в этом браузере. Подожди минуту и нажми ещё раз.',cl_sph:'Записи в аккаунте, а часть фото не передалась. Нажми ещё раз.',cl_sout:'Вход устарел. Войди снова, записи в этом браузере на месте.',cl_sync:'Синхронизировать',cl_signout:'Выйти'},
    uz:{cl_h:'Har bir akkauntning oʻz yozuvlari bor. Ular telefonda ham, kompyuterda ham ochiladi.',cl_or:'yoki',cl_login:'Kirish',cl_new:'Akkaunt ochish',cl_create:'Akkaunt ochish',cl_pass:'Parol',cl_pwnew:'Parol oʻylab toping, kamida 8 belgi',cl_show:'Koʻrsatish',cl_hide:'Yashirish',cl_wait:'Bir daqiqa…',cl_setpw:'Parol qoʻyish',cl_newpw:'Yangi parol, kamida 8 belgi',cl_pwsave:'Parolni saqlash',cl_pwh:'U bilan boshqa qurilmada xatsiz kirasiz.',cl_pwok:'Parol saqlandi.',cl_pwfail:'Parol saqlanmadi. Chiqib, qayta kiring va takrorlang.',cl_have:'Bunday akkaunt bor. Parol yoki havola bilan kiring.',cl_weak:'Parol juda oddiy. Kamida 8 belgi kerak.',cl_nopw:'Parolni kiriting.',cl_wrong:'Pochta yoki parol mos emas.',cl_unconf:'Bu pochta hali tasdiqlanmagan. Xatdagi havola orqali kiring.',cl_busy:'Urinishlar juda koʻp. Bir necha daqiqa kuting.',cl_goff:'Google tugmasi yuklanmadi. Pochta orqali kiring.',
      cl_mail:'Pochta',cl_link:'Parolsiz, pochtadagi havola orqali kirish',
      cl_sent:'Xat {e} manziliga yuborildi. Qaysi qurilmada kirmoqchi boʻlsangiz, havolani oʻsha yerda oching. Xat kelmasa, «Spam»ni tekshiring.',
      cl_bad:'Pochtada xato borga oʻxshaydi.',cl_off:'Internet yoʻq. Aloqa paydo boʻlganda urinib koʻring.',cl_rate:'Xatlar juda koʻp boʻldi. 20 daqiqacha kutib, qayta urinib koʻring.',cl_fail:'Boʻlmadi. Birozdan keyin yana urinib koʻring.',
      cl_stale:'Havola eskirgan yoki allaqachon ochilgan. Yangisini soʻrang.',cl_expired:'Kirish muddati tugadi. Qayta kiring, maʼlumotlar joyida.',
      cl_in:'Kirdingiz. Sinxronlanmoqda…',cl_out:'Bu qurilmada akkauntdan chiqdingiz. Maʼlumotlar shu yerda qoldi.',cl_merged:'Bu qurilma va akkaunt maʼlumotlari birlashtirildi.',
      cl_last:'Oxirgi sinxronlash: {t}',cl_now:'hozirgina',cl_min:'{n} daqiqa oldin',cl_srun:'Sinxronlanmoqda…',cl_sdone:'Tayyor',cl_sagain:'Yana urinib koʻrish',cl_swait:'Yozuvlar akkaunt bilan solishtirilmoqda',cl_sat:'Soat {t} da sinxronlandi',cl_snever:'Hali sinxronlanmagan',cl_scount:'Akkauntda: maqsadlar {g}, qadamlar {s}, odatlar {h}, gʻalabalar {w}',cl_soff:'Internet yoʻq. Yozuvlar shu brauzerda saqlangan. Aloqa paydo boʻlganda yana bosing.',cl_serr:'Akkauntga ulanib boʻlmadi. Yozuvlar shu brauzerda saqlangan. Bir daqiqa kutib, yana bosing.',cl_sph:'Yozuvlar akkauntda, lekin baʼzi suratlar oʻtmadi. Yana bosing.',cl_sout:'Kirish muddati tugagan. Qayta kiring, yozuvlar shu brauzerda turibdi.',cl_sync:'Sinxronlash',cl_signout:'Chiqish'}
  }
});

/* старт: ссылка из письма или сохранённая сессия */
if(A.SBH)fromHash(A.SBH);else if(ses)sync();
addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&ses)schedulePull(200)});
addEventListener('online',()=>{if(ses)schedulePull(200)});
setInterval(()=>{if(ses&&document.visibilityState==='visible')sync()},120000);
})(self.M27);
