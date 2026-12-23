/* Мой 2027 · модуль «Аккаунт»: вход по ссылке на почту и синхронизация через Supabase.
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
function signOut(){
  const rt=ses&&ses.rt,at=ses&&ses.at;
  if(at)fetch(B()+'/auth/v1/logout',{method:'POST',headers:{apikey:A.SB.key,Authorization:'Bearer '+at}}).catch(()=>{});
  ses=null;saveSes();const c=A.cloud;c.ready=false;c.db=null;A.setSync('','s_local');A.toast(t('cl_out'),false);paint();void rt;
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
async function sync(first){
  if(!ses||syncing)return;syncing=true;
  const S=A.S,c=A.cloud;
  try{
    A.setSync('','s_saving');
    const r=await api('/rest/v1/sections?select=name,ts');if(!r.ok)throw new Error('list '+r.status);
    const heads=await r.json(),rem={};heads.forEach(h=>{rem[h.name]=+h.ts||0});
    const firstHere=!S.meta.sbLinked||S.meta.sbLinked!==ses.id;
    /* первый вход: всё, что тут накоплено без отметки времени, тоже уходит в аккаунт (но любая правка с другого устройства новее) */
    if(firstHere&&!S.meta.sample)A.SECTIONS.forEach(s=>{if(!S.stamp[s]&&S[s]!=null)S.stamp[s]=1});
    const want=A.SECTIONS.filter(s=>rem[s]&&(firstHere||rem[s]>(S.stamp[s]||0)));
    let changed=false;
    if(want.length){
      const d=await api('/rest/v1/sections?select=name,ts,data&name=in.('+want.join(',')+')');if(!d.ok)throw new Error('get '+d.status);
      const sample=!!S.meta.sample;
      if(firstHere&&!sample)await backup();
      for(const row of await d.json()){const s=row.name,rts=+row.ts||0;if(!okType(s,row.data))continue;
        const loc=S[s],lts=S.stamp[s]||0;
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
    ses.last=Date.now();saveSes();
    if(A.dirty.size)await A.flush();else A.setSync('ok','s_ok');
    err='';paint();photos();
  }catch(e){if(ses)A.setSync('err','s_err');}
  finally{syncing=false}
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
  if(!ses||phBusy||!navigator.onLine)return;phBusy=true;let got=0;
  try{
    const loc=new Set((await idb('readonly',st=>st.getAllKeys())||[]).filter(okId)),rem=await listRemote();
    for(const id of loc)if(!rem.has(id)){const b=await idb('readonly',st=>st.get(id));if(b)await up(id,b)}
    for(const id of rem)if(!loc.has(id)&&okId(id)){const r=await api('/storage/v1/object/authenticated/photos/'+ses.id+'/'+id);if(r.ok){const blob=new Blob([await r.arrayBuffer()],{type:r.headers.get('content-type')||''});await idb('readwrite',st=>st.put(blob,id));got++}}
  }catch(e){}
  phBusy=false;if(got)A.render();
}
/* новое фото сразу уходит в облако */
const I=A.IMG;if(I&&!I._sb){const put=I.put.bind(I);I.put=(id,b)=>put(id,b).then(r=>{if(ses&&okId(id)&&b)up(id,b).catch(()=>{});return r});I._sb=1}

/* ---------- экран ---------- */
const ago=ts=>{if(!ts)return '—';const m=Math.round((Date.now()-ts)/6e4);return m<1?t('cl_now'):m<60?t('cl_min',{n:m}):new Date(ts).toLocaleString(A.LANG==='uz'?'uz-Latn':'ru',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})};
function acct(){
  const e=err?`<p class="clerr" role="alert">${esc(t(err))}</p>`:'';
  if(ses)return `<h3>${esc(t('cl_t'))}</h3><p class="hint"><strong>${esc(ses.email||'')}</strong><br>${esc(t('cl_last',{t:ago(ses.last)}))}</p>${e}
    <div class="acts"><button type="button" class="btn" data-act="clSync">${esc(t('cl_sync'))}</button><button type="button" class="btn ghost" data-act="clOut">${esc(t('cl_signout'))}</button></div>`;
  return `<h3>${esc(t('cl_t'))}</h3><p class="hint">${esc(t('cl_h'))}</p>
    ${sent&&Date.now()-sent.at<36e5?`<p class="clok" role="status">${esc(t('cl_sent',{e:sent.e}))}</p>`:''}${e}
    <label class="fl">${esc(t('cl_mail'))}<input id="clMail" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="name@gmail.com" value="${esc(sent?sent.e:'')}"></label>
    <div class="acts"><button type="button" class="btn" data-act="clLink"${busy?' disabled':''}>${esc(busy?t('cl_sending'):sent?t('cl_again'):t('cl_link'))}</button></div>`;
}
function paint(){const el=document.getElementById('acct');if(el){const f=document.activeElement&&document.activeElement.id;el.innerHTML=acct();if(f==='clMail'){const i=document.getElementById('clMail');if(i)i.focus()}}}
function openAcct(){setTimeout(()=>{const b=document.querySelector('[data-act="settings"]');if(b)b.click();setTimeout(()=>{const el=document.getElementById('acct');if(el)el.scrollIntoView({block:'center'})},60)},300)}

A.reg('cloud',{
  acct,hash:fromHash,
  act(a){
    if(a==='clLink'){const i=document.getElementById('clMail');sendLink(i&&i.value);return true}
    if(a==='clSync'){err='';sync().then(paint);return true}
    if(a==='clOut'){signOut();return true}
  },
  submit(f,e){if(document.activeElement&&document.activeElement.id==='clMail'){e.preventDefault();sendLink(document.activeElement.value);return true}},
  css:`.clerr{color:#c0392b;font-weight:600;margin:8px 0 0}.clok{margin:8px 0 0;padding:10px 12px;border-radius:10px;background:var(--soft,#0000000d);color:var(--softink,var(--ink));line-height:1.4}`,
  i18n:{
    ru:{cl_t:'Аккаунт',cl_h:'Войди по почте, и цели, привычки, дни и фото станут одинаковыми на телефоне и на компьютере. Без входа всё хранится только в этом браузере.',
      cl_mail:'Почта',cl_link:'Прислать ссылку для входа',cl_again:'Прислать ещё раз',cl_sending:'Отправляю…',
      cl_sent:'Письмо ушло на {e}. Открой ссылку из него на устройстве, где хочешь войти. Нет письма — загляни в «Спам».',
      cl_bad:'Похоже, в почте опечатка.',cl_off:'Нет интернета. Попробуй, когда появится связь.',cl_rate:'Писем было слишком много. Подожди минут 20 и попробуй снова.',cl_fail:'Не получилось. Попробуй ещё раз чуть позже.',
      cl_stale:'Ссылка устарела или уже открыта. Запроси новую.',cl_expired:'Вход истёк. Войди снова, данные на месте.',
      cl_in:'Вход выполнен. Синхронизирую…',cl_out:'Аккаунт на этом устройстве закрыт. Данные остались здесь.',cl_merged:'Данные этого устройства и аккаунта объединены.',
      cl_last:'Последняя синхронизация: {t}',cl_now:'только что',cl_min:'{n} мин назад',cl_sync:'Синхронизировать',cl_signout:'Выйти'},
    uz:{cl_t:'Akkaunt',cl_h:'Pochta orqali kiring — maqsadlar, odatlar, kunlar va rasmlar telefonda ham, kompyuterda ham bir xil boʻladi. Kirmasangiz, hammasi faqat shu brauzerda saqlanadi.',
      cl_mail:'Pochta',cl_link:'Kirish havolasini yuborish',cl_again:'Yana yuborish',cl_sending:'Yuborilmoqda…',
      cl_sent:'Xat {e} manziliga yuborildi. Qaysi qurilmada kirmoqchi boʻlsangiz, havolani oʻsha yerda oching. Xat kelmasa, «Spam»ni tekshiring.',
      cl_bad:'Pochtada xato borga oʻxshaydi.',cl_off:'Internet yoʻq. Aloqa paydo boʻlganda urinib koʻring.',cl_rate:'Xatlar juda koʻp boʻldi. 20 daqiqacha kutib, qayta urinib koʻring.',cl_fail:'Boʻlmadi. Birozdan keyin yana urinib koʻring.',
      cl_stale:'Havola eskirgan yoki allaqachon ochilgan. Yangisini soʻrang.',cl_expired:'Kirish muddati tugadi. Qayta kiring, maʼlumotlar joyida.',
      cl_in:'Kirdingiz. Sinxronlanmoqda…',cl_out:'Bu qurilmada akkauntdan chiqdingiz. Maʼlumotlar shu yerda qoldi.',cl_merged:'Bu qurilma va akkaunt maʼlumotlari birlashtirildi.',
      cl_last:'Oxirgi sinxronlash: {t}',cl_now:'hozirgina',cl_min:'{n} daqiqa oldin',cl_sync:'Sinxronlash',cl_signout:'Chiqish'}
  }
});

/* старт: ссылка из письма или сохранённая сессия */
if(A.SBH)fromHash(A.SBH);else if(ses)sync();
addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&ses)schedulePull(200)});
addEventListener('online',()=>{if(ses)schedulePull(200)});
setInterval(()=>{if(ses&&document.visibilityState==='visible')sync()},120000);
})(self.M27);
