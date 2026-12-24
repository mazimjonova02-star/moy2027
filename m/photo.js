/* Фото для любого места на сайте: шапка, цель, привычка, победа, планета.
   Кнопка с data-act="ph" data-p="место" data-id открывает одно и то же окно: файл с устройства или ссылка.
   Файл сжимается на устройстве, лежит в IndexedDB и уходит в личное хранилище аккаунта (m/cloud.js). */
(A=>{
const{esc,t,uid,find,sheet,commit,toast}=A,S=()=>A.S;
const P={
  hero:['year',()=>S().year,()=>t('ph_hero')],
  goal:['goals',id=>find(S().goals,id),x=>x.title],
  hab:['habits',id=>find(S().habits,id),x=>x.title],
  win:['wins',id=>find(S().wins,id),x=>x.title],
  planet:['board',id=>(S().board.ps||[]).find(p=>p.id===id),()=>t('ph_planet')]};
let cur=null,busy=false;
/* обложка в x.im, остальные фото того же места в x.ims */
const all=x=>[x.im,...(x.ims||[])].filter(Boolean),put=(x,L)=>{L=[...new Set(L)].slice(0,12);if(L.length)x.im=L[0];else delete x.im;if(L.length>1)x.ims=L.slice(1);else delete x.ims};
const code=e=>Object.assign(new Error(e),{ph:e});
const small=b=>A.shrink(b).then(r=>r.b).catch(()=>{throw code('file')});

/* картинка по ссылке: Pinterest через свой сервер, остальное напрямую, если сайт разрешает */
async function fromUrl(u){
  u=(String(u||'').match(/https?:\/\/[^\s<>"']+/)||[''])[0];if(!u)throw code('link');
  let h='';try{h=new URL(u).hostname}catch(e){throw code('link')}
  if(/(^|\.)(pin\.it|pinimg\.com|pinterest\.[a-z.]+)$/.test(h)){
    let at='';try{const c=A.MOD.cloud||await new Promise((ok,no)=>{const z=A.need('cloud',()=>ok(A.MOD.cloud),no);if(z)ok(z)});at=await c.token()}catch(e){}
    if(!at)throw code('login');
    let r;try{r=await fetch('/api/photo',{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+at},body:JSON.stringify({u:u.replace(/^http:/,'https:')})})}catch(e){throw code('net')}
    if(!r.ok)throw code(r.status===401?'login':'none');
    const b=await r.blob();if(!b.type.startsWith('image/'))throw code('none');return b}
  try{const r=await fetch(u,{mode:'cors'}),b=await r.blob();if(r.ok&&b.type.startsWith('image/'))return b}catch(e){}
  throw code('none')}

const fyOf=i=>{const y=(S().lib.fy||{})[i];return y==null?14:+y};
function open(k,id,sel){const d=P[k],x=d&&d[1](id);if(!x)return;const L=all(x),on=L.includes(sel)?sel:L[0];cur={k,id,on};busy=false;
  sheet(L.length?t('ph_ch'):t('ph_add'),`<p class="phn">${esc(d[2](x))}</p>
   ${on?`<div class="phv"><img data-im="${esc(on)}" alt=""></div>${L.length>1?`<div class="phl">${L.map((i,n)=>`<button type="button" data-act="phSel" data-im="${esc(i)}" class="${i===on?'on':''}" aria-pressed="${i===on}" aria-label="${esc(t('ph_n',{n:n+1}))}"><img data-im="${esc(i)}" alt=""></button>`).join('')}</div>`:''}<div class="phz"><div><img data-im="${esc(on)}" alt="" id="phP"></div><label class="fl">${esc(t('ph_fr'))}<input type="range" min="0" max="100" step="1" value="${fyOf(on)}" data-ch="phFy" id="phFy"></label></div><div class="phr">${on!==x.im?`<button type="button" class="btn ghost" data-act="phCov">${esc(t('ph_cov'))}</button>`:''}<button type="button" class="btn ghost" data-act="phDel">${esc(t('ph_del'))}</button></div>`:''}
   <label class="btn phf">${esc(t(on?'ph_file2':'ph_file'))}<input type="file" accept="image/*" data-ch="phFile" class="vh"></label>
   <label class="fl">${esc(t('ph_link'))}<input id="phU" type="url" inputmode="url" placeholder="https://pin.it/…" autocomplete="off"></label>
   <button type="button" class="btn ghost phg" data-act="phUrl">${esc(t('ph_go'))}</button>
   <p class="hint" id="phM" role="status">${esc(t('ph_hint'))}</p>`,null);
  A.loadBoardImgs()}
const say=(m,bad)=>{const e=document.getElementById('phM');if(e){e.textContent=m;e.classList.toggle('bad',!!bad)}};
async function run(getBlob){if(busy||!cur)return;busy=true;const c=cur,f=document.getElementById('shB');f.classList.add('phb');say(t('ph_run'));
  try{const b=await small(await getBlob()),im='g'+uid();await A.IMG.put(im,b);const d=P[c.k];
    if(cur===c)A.closeSheet();
    commit([d[0]],()=>{const x=d[1](c.id);if(x)put(x,[im,...all(x)])},'ph_ok');
  }catch(e){if(cur===c)say(t('ph_e_'+(e&&e.ph||'file')),true)}
  f.classList.remove('phb');busy=false}
function act(a,b){
  if(a==='phSel'){open(cur.k,cur.id,b.dataset.im);return true}
  if(a==='phCov'){const c=cur,d=P[c.k];commit([d[0]],()=>{const x=d[1](c.id);if(x)put(x,[c.on,...all(x)])},'ph_covd');open(c.k,c.id);return true}
  if(a==='phUrl'){const v=document.getElementById('phU').value;run(()=>fromUrl(v));return true}
  if(a==='phDel'){const c=cur,d=P[c.k];A.closeSheet();commit([d[0]],()=>{const x=d[1](c.id);if(x)put(x,all(x).filter(i=>i!==c.on))},'ph_rm');return true}
  return false}
function input(el){if(el.id!=='phFy')return false;const i=document.getElementById('phP');if(i)i.style.objectPosition='50% '+el.value+'%';return true}
function change(el){if(el.dataset.ch==='phFy'&&cur){const c=cur,y=+el.value;commit(['lib'],()=>{const L=S().lib;if(!A.isObj(L.fy))L.fy={};L.fy[c.on]=y});return true}
  if(el.dataset.ch!=='phFile')return false;const f=el.files&&el.files[0];if(f)run(async()=>f);return true}
/* Enter в поле ссылки */
function submit(f,e){if(f.id!=='shF'||!document.activeElement||document.activeElement.id!=='phU')return false;e.preventDefault();act('phUrl');return true}

A.reg('photo',{open,fromUrl,act,input,change,submit,
i18n:{ru:{ph_ch:'Фото',ph_hero:'Фото твоего 2027 года, на «Главной»',ph_planet:'Обложка планеты желаний',ph_file:'Выбрать с устройства',ph_file2:'Добавить ещё с устройства',ph_n:'Фото {n}',ph_fr:'Что видно на обложке: выше или ниже',ph_cov:'Сделать обложкой',ph_covd:'Обложка поменялась',ph_link:'Или ссылка из Pinterest',ph_go:'Вставить по ссылке',ph_hint:'В Pinterest открой пин, нажми «Поделиться», потом «Скопировать ссылку».',ph_run:'Загружаю фото…',ph_ok:'Фото добавлено',ph_rm:'Фото убрано',ph_del:'Убрать фото',
  ph_e_link:'Вставь ссылку целиком, она начинается с https://',ph_e_login:'Чтобы добавлять по ссылке, войди в аккаунт. Файл с устройства можно добавить и без входа.',ph_e_none:'По этой ссылке картинку забрать не получилось. Сохрани её на устройство и нажми «Выбрать с устройства».',ph_e_net:'Нет связи. Проверь интернет и попробуй ещё раз.',ph_e_file:'Этот файл не открылся как фото. Попробуй JPG или PNG.'},
 uz:{ph_ch:'Rasmlar',ph_hero:'2027-yiling rasmi, «Bosh sahifa»da',ph_planet:'Orzular sayyorasi muqovasi',ph_file:'Qurilmadan tanlash',ph_file2:'Qurilmadan yana qoʻshish',ph_n:'{n}-rasm',ph_fr:'Muqovada koʻrinadigan joy: yuqoriroq yoki pastroq',ph_cov:'Muqova qilish',ph_covd:'Muqova almashdi',ph_link:'Yoki Pinterest havolasi',ph_go:'Havola orqali qoʻshish',ph_hint:'Pinterestda pinni och, «Ulashish», keyin «Havolani nusxalash»ni bos.',ph_run:'Rasm yuklanmoqda…',ph_ok:'Rasm qoʻshildi',ph_rm:'Rasm olib tashlandi',ph_del:'Rasmni olib tashlash',
  ph_e_link:'Havolani toʻliq qoʻy, u https:// bilan boshlanadi',ph_e_login:'Havola orqali qoʻshish uchun akkauntga kir. Qurilmadagi faylni kirmasdan ham qoʻshsa boʻladi.',ph_e_none:'Bu havoladan rasmni olib boʻlmadi. Uni qurilmaga saqlab, «Qurilmadan tanlash»ni bos.',ph_e_net:'Aloqa yoʻq. Internetni tekshirib, yana urinib koʻr.',ph_e_file:'Bu fayl rasm sifatida ochilmadi. JPG yoki PNG bilan urinib koʻr.'}},
css:`.phn{margin:0 0 12px;font-weight:600}.phv{border-radius:14px;overflow:hidden;margin:0 0 14px;background:var(--line)}.phv img{display:block;width:100%;max-height:44vh;object-fit:contain}
.phl{display:flex;gap:8px;overflow-x:auto;padding:3px;margin:0 0 12px}.phl button{padding:0;flex:none;width:64px;height:80px;border-radius:10px;overflow:hidden;background:var(--line)}.phl .on{box-shadow:0 0 0 3px var(--acc)}.phl img{width:100%;height:100%;object-fit:cover;object-position:50% 14%;display:block}.phz{display:flex;gap:14px;align-items:center;margin:0 0 14px}.phz>div{flex:none;width:116px;aspect-ratio:4/3;border-radius:10px;overflow:hidden;background:var(--line)}.phz img{width:100%;height:100%;object-fit:cover;object-position:50% 14%;display:block}.phz .fl{flex:1;margin:0}.phz input{width:100%;padding:0;accent-color:var(--fill)}
.phr{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}.phr .btn{flex:1}
.phf{display:grid;place-items:center;min-height:48px;cursor:pointer;margin-bottom:14px;position:relative;border-radius:12px}.phf:focus-within{outline:3px solid var(--acc);outline-offset:2px}.vh{position:absolute;opacity:0;width:1px;height:1px;min-height:0;padding:0;pointer-events:none}
.phg{width:100%;margin-top:8px}#phM.bad{color:var(--bad,#b3261e);font-weight:600}.phb{opacity:.65;pointer-events:none}`});
})(self.M27);
