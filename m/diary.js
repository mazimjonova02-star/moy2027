/* Мой 2027 · модуль «Дневник»: календарь воспоминаний (#mem), капсула времени (#capsule), письма в будущее (#letters).
   Данные: день — S.days[ГГГГ-ММ-ДД] += {mood 1..5, note, ev, grat, ph:[id фото]} (рядом с фокусом дня);
   S.diary = {caps:[{id,date,cat,title,text,ph:[],vid}], letters:[{id,title,body,created,open,lock,sign,ph:[],opened}]}.
   Фото и видео лежат в IndexedDB moy2027-img (как фото карты желаний), фото копируются в папку photos/. */
(function(A){
const {t,esc,key,parse,addDays,todayK,uid,fmtDay,fmtDate,commit,render,sheet,closeSheet,field,toast,find}=A;
const S=()=>A.S,V=()=>A.V,D=()=>A.D();
const MOODS=['😞','😕','😐','🙂','😊'];
const CATS=['moment','event','thought','win','grat','photo'];
const CI={moment:'✨',event:'📍',thought:'💭',win:'🏆',grat:'🙏',photo:'📷'};
const dg=()=>{const d=S().diary;if(!A.isObj(d))S().diary={};const x=S().diary;if(!Array.isArray(x.caps))x.caps=[];if(!Array.isArray(x.letters))x.letters=[];return x};
const day=k=>S().days[k]||{};
/* записи голосового дневника (m/voice.js) за день */
const vox=k=>(dg().vox||[]).filter(x=>x&&x.d===k&&!(x.open&&todayK()<x.open));
const hasMem=d=>!!(d.mood||d.note||d.ev||d.grat||(d.ph&&d.ph.length));

/* ---------- медиа ---------- */
async function shrinkImg(file){const bm=await createImageBitmap(file),k=Math.min(1,1200/Math.max(bm.width,bm.height)),c=document.createElement('canvas');
  c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);c.getContext('2d').drawImage(bm,0,0,c.width,c.height);const w=await new Promise(r=>c.toBlob(r,'image/webp',.85));return w&&w.type==='image/webp'?w:await new Promise(r=>c.toBlob(r,/png|webp|gif|svg/.test(file.type||'')?'image/png':'image/jpeg',.85))}
async function saveMedia(file){const I=A.IMG;if(!I)throw 0;const vid=file.type.startsWith('video/');if(vid&&file.size>25e6)throw 'big';
  const blob=vid?file:await shrinkImg(file),id=(vid?'v':'d')+uid();await I.put(id,blob);
  if(!vid)try{const F=A.FS;if(F&&F.ok&&F.h){const d=await F.h.getDirectoryHandle('photos',{create:true});const fh=await d.getFileHandle(id+'.webp',{create:true});const w=await fh.createWritable();await w.write(blob);await w.close()}}catch(e){}
  return id}
function loadMedia(){document.querySelectorAll('[data-im]:not([src])').forEach(async el=>{try{const u=await A.IMG.url(el.dataset.im);if(u)el.src=u}catch(e){}})}
const phH=(ids,cls='')=>ids&&ids.length?`<div class="dph ${cls}">${ids.map(id=>id[0]==='v'?`<video data-im="${esc(id)}" controls preload="metadata" playsinline></video>`:`<img data-im="${esc(id)}" alt="" loading="lazy">`).join('')}</div>`:'';
/* поле загрузки внутри листа: id копятся в скрытом input */
const upH=(ids,vid)=>`<div class="dup" id="dUp">${(ids||[]).map(id=>`<span class="dth" data-id="${esc(id)}">${id[0]==='v'?'🎬':`<img data-im="${esc(id)}" alt="">`}<button type="button" class="mini" data-act="dUpDel" data-id="${esc(id)}" aria-label="${esc(t('del'))}">✕</button></span>`).join('')}<label class="btn ghost">${esc(vid?t('dy_add_m'):t('dy_add_p'))}<input type="file" accept="image/*${vid?',video/*':''}" multiple data-ch="dUp" hidden></label><input type="hidden" name="ph" id="dPh" value="${esc((ids||[]).join(','))}"></div>`;
const idsOf=fd=>String(fd.get('ph')||'').split(',').filter(Boolean);

/* ---------- календарь воспоминаний ---------- */
const MODES=['day','week','month','year'];
function cell(k,small){const d=day(k),m=d.mood?MOODS[d.mood-1]:'';const ph=d.ph&&d.ph[0];
  return `<button type="button" class="dc${k===todayK()?' now':''}${hasMem(d)||vox(k).length?' has':''}" data-act="dOpen" data-k="${k}" aria-label="${esc(fmtDay(parse(k)))}${hasMem(d)||vox(k).length?' · '+esc(t('dy_has')):''}">${ph&&!small&&ph[0]!=='v'?`<img data-im="${esc(ph)}" alt="">`:''}<b>${+k.slice(8)}</b>${m?`<i>${m}</i>`:''}</button>`}
function monthGrid(y,m,small){const first=new Date(y,m,1),n=new Date(y,m+1,0).getDate(),ws=(A.S.prefs.ws?1:0),off=ws?first.getDay():(first.getDay()+6)%7,M=D();let h='';
  for(let i=0;i<off;i++)h+='<span></span>';for(let d=1;d<=n;d++)h+=cell(key(new Date(y,m,d)),small);
  return `<div class="dmw">${(ws?[0,1,2,3,4,5,6]:[1,2,3,4,5,6,0]).map(i=>`<span class="wd">${esc(M.wd[i])}</span>`).join('')}${h}</div>`}
function digest(y,m){const M=D(),n=new Date(y,m+1,0).getDate(),ks=Array.from({length:n},(_,i)=>key(new Date(y,m,i+1)));
  const ds=ks.map(k=>[k,day(k)]).filter(([,d])=>hasMem(d)||d.win);const moods=ds.map(([,d])=>d.mood).filter(Boolean);
  const avg=moods.length?moods.reduce((a,b)=>a+b,0)/moods.length:0;const phs=[].concat(...ds.map(([,d])=>d.ph||[])).filter(id=>id[0]!=='v').slice(0,6);
  const grats=ds.filter(([,d])=>d.grat).slice(-3),evs=ds.filter(([,d])=>d.ev),wins=ds.filter(([,d])=>d.win).slice(-3);
  const caps=dg().caps.filter(c=>c.date.slice(0,7)===ks[0].slice(0,7));
  if(!ds.length&&!caps.length)return `<p class="hint">${esc(t('dy_dg_e'))}</p>`;
  return `<div class="dgst">${phs.length?`<div class="dcol">${phs.map(id=>`<img data-im="${esc(id)}" alt="">`).join('')}</div>`:''}
    <p class="dgl">${esc(t('dy_dg_n',{a:ds.length,b:caps.length}))}${avg?` · ${MOODS[Math.round(avg)-1]} ${esc(t('dy_dg_mood'))}`:''}</p>
    ${evs.length?`<p class="fk">${esc(t('dy_ev'))}</p><ul class="list">${evs.map(([k,d])=>`<li class="it"><span class="evd"><b>${+k.slice(8)}</b></span><div class="t">${esc(d.ev)}</div></li>`).join('')}</ul>`:''}
    ${grats.length?`<p class="fk">${esc(t('dy_grat'))}</p>${grats.map(([,d])=>`<p class="hand">${esc(d.grat)}</p>`).join('')}`:''}
    ${wins.length?`<p class="fk">${esc(t('fc_win'))}</p>${wins.map(([,d])=>`<p class="hand">${esc(d.win)}</p>`).join('')}`:''}</div>`}
function vMem(){const v=V(),M=D(),mode=v.dm||'month',k=v.dk||todayK(),d0=parse(k),y=d0.getFullYear(),m=d0.getMonth();
  const tabs=`<div class="chips scroll">${MODES.map(x=>`<button type="button" class="chip${mode===x?' on':''}" data-act="dMode" data-m="${x}">${esc(t('dy_m_'+x))}</button>`).join('')}</div>`;
  const nav=(lab)=>`<div class="wnav"><button type="button" class="btn ghost" data-act="dNav" data-d="-1" aria-label="${esc(t('pl_prev'))}">←</button><b class="dnl">${esc(lab)}</b><button type="button" class="btn ghost" data-act="dNav" data-d="1" aria-label="${esc(t('pl_next'))}">→</button></div>`;
  let body='';
  if(mode==='day'){const d=day(k),tk=S().tasks.filter(x=>x.done&&(x.doneAt||x.date)===k),cp=dg().caps.filter(c=>c.date===k);
    body=nav(fmtDate(k))+`<div class="grid g2"><section class="card"><h2>${d.mood?MOODS[d.mood-1]+' ':''}${esc(fmtDay(d0))}</h2>${hasMem(d)?`${d.ev?`<p class="fk">${esc(t('dy_ev'))}</p><p>${esc(d.ev)}</p>`:''}${d.note?`<p class="fk">${esc(t('dy_note'))}</p><p class="hand">${esc(d.note)}</p>`:''}${d.grat?`<p class="fk">${esc(t('dy_grat'))}</p><p class="hand">${esc(d.grat)}</p>`:''}${phH(d.ph)}`:`<p class="hint">${esc(t('dy_empty'))}</p>`}
      <div class="acts" style="margin-top:12px"><button type="button" class="btn" data-act="dOpen" data-k="${k}">${esc(hasMem(d)?t('edit'):t('dy_write'))}</button></div></section>
      <section class="card"><h2>${esc(t('dy_also'))}</h2>${d.win?`<p class="hand">🏅 ${esc(d.win)}</p>`:''}${tk.length?`<ul class="list">${tk.map(x=>`<li class="it"><div class="t">✓ ${esc(x.title)}</div></li>`).join('')}</ul>`:''}${cp.map(c=>`<p>${CI[c.cat]||''} ${esc(c.title||c.text)}</p>`).join('')}${vox(k).map(x=>`<button type="button" class="tb dvx" data-act="dVox"><b>${esc(t('dy_vox'))}</b><span class="hand">${esc(x.t||t('dy_vox_a'))}</span></button>`).join('')}${!vox(k).length&&!d.win&&!tk.length&&!cp.length?`<p class="hint">${esc(t('dy_also_e'))}</p>`:''}</section></div>`}
  else if(mode==='week'){const ws=A.weekStart(d0),days=Array.from({length:7},(_,i)=>addDays(ws,i));
    body=nav(fmtDay(days[0])+' — '+fmtDay(days[6]))+`<div class="card"><ul class="list">${days.map(dd=>{const kk=key(dd),d=day(kk);return `<li class="it"><button type="button" class="tb dwr" data-act="dOpen" data-k="${kk}"><span class="dwd"><b>${dd.getDate()}</b>${esc(M.wd[dd.getDay()])}</span><span>${d.mood?MOODS[d.mood-1]+' ':''}${esc(d.ev||d.note||d.grat||(vox(kk)[0]||{}).t||(vox(kk).length?t('dy_vox_a'):t('dy_tap')))}</span></button></li>`}).join('')}</ul></div>`}
  else if(mode==='year'){body=nav(String(y))+`<div class="dyr">${M.months.map((mn,i)=>`<section class="card dmy"><h2><button type="button" class="tb" data-act="dMon" data-m="${i}">${esc(mn)}</button></h2>${monthGrid(y,i,true)}</section>`).join('')}</div>`}
  else body=nav(M.months[m]+' '+y)+`<div class="grid g2"><section class="card">${monthGrid(y,m,false)}</section><section class="card"><h2>${esc(t('dy_dg',{m:M.months[m]}))}</h2>${digest(y,m)}</section></div>`;
  return `<section class="hero"><div class="wrap"><h1>${esc(t('dy_t'))}</h1><p class="sub">${esc(t('dy_sub'))}</p><div class="acts"><button type="button" class="btn wh" data-act="dVox">${esc(t('dy_vox_b'))}</button></div>${tabs}</div></section><div class="wrap">${body}</div>`}
function daySheet(k){const d=day(k);
  sheet(fmtDate(k),`<fieldset class="fl"><legend>${esc(t('dy_mood'))}</legend><div class="rbs">${MOODS.map((e,i)=>`<label class="rb"><input type="radio" name="mood" value="${i+1}"${d.mood===i+1?' checked':''}><span aria-label="${i+1}">${e}</span></label>`).join('')}</div></fieldset>`+
    field(t('dy_ev'),`<input name="ev" value="${esc(d.ev||'')}" placeholder="${esc(t('dy_ev_ph'))}" maxlength="140" autocomplete="off">`)+
    field(t('dy_note'),`<textarea name="note" rows="4" maxlength="2000" placeholder="${esc(t('dy_note_ph'))}">${esc(d.note||'')}</textarea>`)+
    field(t('dy_grat'),`<input name="grat" value="${esc(d.grat||'')}" placeholder="${esc(t('dy_grat_ph'))}" maxlength="200" autocomplete="off">`)+upH(d.ph,false),
    fd=>{const p={mood:+fd.get('mood')||0,ev:String(fd.get('ev')||'').trim(),note:String(fd.get('note')||'').trim(),grat:String(fd.get('grat')||'').trim(),ph:idsOf(fd)};
      commit(['days'],()=>{const x=S().days[k]||(S().days[k]={});for(const n in p){const v=p[n];if(!v||(Array.isArray(v)&&!v.length))delete x[n];else x[n]=v}},'t_saved')});loadMedia()}

/* ---------- капсула времени ---------- */
function vCap(){const v=V(),M=D(),L=dg().caps,q=(v.cq||'').toLowerCase(),cf=v.cc||'',mf=v.cm||'';
  const list=L.filter(c=>(!cf||c.cat===cf)&&(!mf||c.date.slice(5,7)===mf)).sort((a,b)=>a.date<b.date?1:-1);
  const yr=new Date().getFullYear();
  return `<section class="hero"><div class="wrap"><h1>${esc(t('cp_t'))}</h1><p class="sub">${esc(t('cp_sub'))}</p>
    <div class="acts"><button type="button" class="btn wh" data-act="cAdd">${esc(t('cp_add'))}</button></div>${L.length?`<button type="button" class="chip cbest" data-act="cBest">✨ ${esc(t('cp_best',{y:yr}))}</button>`:''}
    ${L.length?`<div class="chips scroll"><button type="button" class="chip${!cf?' on':''}" data-act="cCat" data-c="">${esc(t('cp_all'))}</button>${CATS.filter(c=>L.some(x=>x.cat===c)).map(c=>`<button type="button" class="chip${cf===c?' on':''}" data-act="cCat" data-c="${c}">${CI[c]} ${esc(t('cc_'+c))}</button>`).join('')}</div>`:''}
  </div></section>
  <div class="wrap">${L.length?`<div class="gtool"><input type="search" id="cQ" placeholder="${esc(t('cp_find'))}" aria-label="${esc(t('cp_find'))}" value="${esc(v.cq||'')}" autocomplete="off"><select data-ch="cMon" aria-label="${esc(t('month'))}"><option value="">${esc(t('all_year'))}</option>${M.months.map((x,i)=>`<option value="${String(i+1).padStart(2,'0')}"${mf===String(i+1).padStart(2,'0')?' selected':''}>${esc(x)}</option>`).join('')}</select></div>`:''}
  ${list.length?`<div class="cgrid">${list.map(c=>`<article class="card cpi" data-q="${esc(((c.title||'')+' '+(c.text||'')).toLowerCase())}">${phH((c.ph||[]).concat(c.vid?[c.vid]:[]))}<p class="k">${CI[c.cat]||''} ${esc(t('cc_'+c.cat))} · ${esc(fmtDate(c.date))}</p>${c.title?`<h3>${esc(c.title)}</h3>`:''}${c.text?`<p class="hand">${esc(c.text)}</p>`:''}<div class="gacts"><button type="button" class="mini" data-act="cEdit" data-id="${c.id}">${esc(t('edit'))}</button><button type="button" class="mini" data-act="cDelAsk" data-id="${c.id}">${esc(t('del'))}</button></div></article>`).join('')}</div><p class="hint gnone" hidden>${esc(t('g_nofind'))}</p>`:
   `<div class="card" style="margin-top:20px"><p class="es1">⏳</p><p><b>${esc(L.length?t('g_nofind'):t('cp_e'))}</b></p><p class="hint">${esc(t('cp_e_h'))}</p></div>`}</div>`}
function capSheet(c){const x=c||{};const vid=x.vid?[x.vid]:[];
  sheet(c?t('edit'):t('cp_add'),`<div class="two">${field(t('date_l'),`<input type="date" name="date" value="${esc(x.date||todayK())}" required>`)}${field(t('cp_cat'),`<select name="cat">${CATS.map(k=>`<option value="${k}"${(x.cat||'moment')===k?' selected':''}>${CI[k]} ${esc(t('cc_'+k))}</option>`).join('')}</select>`)}</div>`+
    field(t('cp_title'),`<input name="title" value="${esc(x.title||'')}" maxlength="120" autocomplete="off" placeholder="${esc(t('cp_title_ph'))}">`)+
    field(t('cp_text'),`<textarea name="text" rows="5" maxlength="4000" placeholder="${esc(t('cp_text_ph'))}">${esc(x.text||'')}</textarea>`)+upH((x.ph||[]).concat(vid),true),
    fd=>{const ids=idsOf(fd),title=String(fd.get('title')||'').trim(),text=String(fd.get('text')||'').trim();if(!title&&!text&&!ids.length){toast(t('cp_need'),false);return false}
      const p={date:String(fd.get('date')||todayK()),cat:String(fd.get('cat')||'moment'),title,text,ph:ids.filter(i=>i[0]!=='v'),vid:ids.find(i=>i[0]==='v')||''};
      commit(['diary'],()=>{const L=dg().caps;let y=c&&L.find(q=>q.id===c.id);if(!y){y={id:uid()};L.push(y)}for(const n in p){if(!p[n]||(Array.isArray(p[n])&&!p[n].length))delete y[n];else y[n]=p[n]}},'t_saved')});loadMedia()}
function bestOf(){const M=D(),y=new Date().getFullYear(),L=dg().caps;
  const by=M.months.map((mn,i)=>{const mm=String(i+1).padStart(2,'0'),cs=L.filter(c=>c.date.slice(0,4)===String(y)&&c.date.slice(5,7)===mm);
    const ds=Object.keys(S().days).filter(k=>k.slice(0,7)===y+'-'+mm&&hasMem(day(k)));return[mn,cs,ds]}).filter(x=>x[1].length||x[2].length);
  sheet(t('cp_best',{y}),by.length?by.map(([mn,cs,ds])=>{const ph=[].concat(...cs.map(c=>c.ph||[]),...ds.map(k=>day(k).ph||[])).filter(i=>i[0]!=='v').slice(0,4);
    return `<section class="bst"><h3>${esc(mn)}</h3>${ph.length?`<div class="dcol">${ph.map(id=>`<img data-im="${esc(id)}" alt="">`).join('')}</div>`:''}${cs.slice(0,3).map(c=>`<p>${CI[c.cat]||''} ${esc(c.title||c.text)}</p>`).join('')}${ds.length?`<p class="hint">${esc(t('cp_best_d',{n:ds.length}))}</p>`:''}</section>`}).join(''):`<p class="hint">${esc(t('cp_best_e',{y}))}</p>`);loadMedia()}

/* ---------- письма в будущее ---------- */
const isOpen=l=>l.opened||todayK()>=l.open;
function vLet(){const L=dg().letters.slice().sort((a,b)=>a.open<b.open?-1:1),tk=todayK(),v=V();
  if(v.lo){const l=L.find(x=>x.id===v.lo);if(l&&(isOpen(l)||!l.lock&&l.early))return readLetter(l)}
  return `<section class="hero"><div class="wrap"><h1>${esc(t('lt_t'))}</h1><p class="sub">${esc(t('lt_sub'))}</p><div class="acts"><button type="button" class="btn wh" data-act="lAdd">${esc(t('lt_add'))}</button></div></div></section>
  <div class="wrap">${L.length?`<div class="cgrid">${L.map(l=>{const op=isOpen(l),n=Math.round((parse(l.open)-parse(tk))/864e5);
    return `<article class="env${op?' ready':''}"><div class="envb" aria-hidden="true"><i class="flap"></i><i class="seal">${op?'✉':'🔒'}</i></div><div class="envt"><h3>${esc(l.title||t('lt_untitled'))}</h3><p class="hint">${esc(t('lt_from',{d:fmtDate(l.created)}))}</p>
      <p>${op?esc(t('lt_ready')):esc(t('lt_wait',{d:fmtDate(l.open),n}))}${!op&&l.lock?' · '+esc(t('lt_locked')):''}</p>
      <div class="gacts">${op?`<button type="button" class="btn" data-act="lRead" data-id="${l.id}">${esc(t('lt_open'))}</button>`:l.lock?'':`<button type="button" class="mini" data-act="lEarly" data-id="${l.id}">${esc(t('lt_early'))}</button>`}${!op?`<button type="button" class="mini" data-act="lEdit" data-id="${l.id}">${esc(t('lt_date'))}</button>`:''}<button type="button" class="mini" data-act="lDelAsk" data-id="${l.id}">${esc(t('del'))}</button></div></div></article>`}).join('')}</div>`:
   `<div class="card" style="margin-top:20px"><p class="es1">✉️</p><p><b>${esc(t('lt_e'))}</b></p><p class="hint">${esc(t('lt_e_h'))}</p></div>`}</div>`}
function readLetter(l){return `<section class="hero"><div class="wrap"><button type="button" class="chip" data-act="lBack">← ${esc(t('lt_t'))}</button></div></section>
  <div class="wrap"><article class="paper"><p class="hint">${esc(t('lt_from',{d:fmtDate(l.created)}))} · ${esc(t('lt_opened',{d:fmtDate(l.open)}))}</p><h2>${esc(l.title||t('lt_untitled'))}</h2><div class="hand body">${esc(l.body||'')}</div>${phH(l.ph)}${l.sign?`<p class="sign">${esc(l.sign)}</p>`:''}</article></div>`}
function letterSheet(l){const x=l||{},tk=todayK(),def=x.open||'2027-12-31';
  if(l){sheet(t('lt_date'),field(t('lt_open_d'),`<input type="date" name="open" value="${esc(def)}" min="${tk}">`),fd=>{const o=String(fd.get('open')||def);commit(['diary'],()=>{const y=dg().letters.find(q=>q.id===l.id);if(y)y.open=o},'t_saved')});return}
  sheet(t('lt_add'),field(t('lt_title'),`<input name="title" maxlength="120" placeholder="${esc(t('lt_title_ph'))}" autocomplete="off">`)+
    field(t('lt_body'),`<textarea name="body" id="lBody" rows="9" maxlength="20000" placeholder="${esc(t('lt_body_ph'))}"></textarea>`)+upH([],false)+
    field(t('lt_sign'),`<input name="sign" maxlength="80" placeholder="${esc(t('lt_sign_ph'))}" autocomplete="off">`)+
    field(t('lt_open_d'),`<input type="date" name="open" value="${esc(def)}" min="${tk}">`)+
    `<label class="chk"><input type="checkbox" name="lock" checked> ${esc(t('lt_lock'))}</label><p class="hint">${esc(t('lt_lock_h'))}</p>`,
    fd=>{const body=String(fd.get('body')||'').trim();if(!body){document.getElementById('lBody').focus();return false}
      const nl={id:uid(),title:String(fd.get('title')||'').trim(),body,created:tk,open:String(fd.get('open')||def),lock:!!fd.get('lock'),sign:String(fd.get('sign')||'').trim(),ph:idsOf(fd)};
      if(nl.open<=tk)nl.open=key(addDays(new Date(),1));
      commit(['diary'],()=>dg().letters.push(nl),'lt_saved')},t('lt_seal'))}

/* ---------- обработчики ---------- */
function confirmDel(text,act,id){sheet(t('del')+'?',`<p>${esc(text)}</p><div class="acts" style="margin-top:16px"><button type="button" class="btn ghost" data-act="close">${esc(t('cancel'))}</button><button type="button" class="btn danger" data-act="${act}" data-id="${id}">${esc(t('del'))}</button></div>`)}
function act(a,b){const v=V(),id=b.dataset.id;
  switch(a){
    case 'dMode':v.dm=b.dataset.m;render();return true;
    case 'dNav':{const d=parse(v.dk||todayK()),s=+b.dataset.d,m=v.dm||'month';v.dk=key(m==='day'?addDays(d,s):m==='week'?addDays(d,7*s):m==='year'?new Date(d.getFullYear()+s,0,1):new Date(d.getFullYear(),d.getMonth()+s,1));render();return true}
    case 'dMon':{const d=parse(v.dk||todayK());v.dk=key(new Date(d.getFullYear(),+b.dataset.m,1));v.dm='month';render();return true}
    case 'dVox':{const f=()=>A.MOD.voice.open();A.MOD.voice?f():A.need('voice',f);return true}
    case 'dOpen':daySheet(b.dataset.k);return true;
    case 'dUpDel':{const h=document.getElementById('dPh');h.value=h.value.split(',').filter(x=>x&&x!==id).join(',');const s=b.closest('.dth');if(s)s.remove();return true}
    case 'cAdd':capSheet();return true;
    case 'cEdit':capSheet(dg().caps.find(c=>c.id===id));return true;
    case 'cDelAsk':confirmDel(t('cp_del'),'cDel',id);return true;
    case 'cDel':closeSheet();commit(['diary'],()=>{dg().caps=dg().caps.filter(c=>c.id!==id)},'t_saved');return true;
    case 'cCat':v.cc=b.dataset.c;render();return true;
    case 'cBest':bestOf();return true;
    case 'lAdd':letterSheet();return true;
    case 'lEdit':letterSheet(dg().letters.find(l=>l.id===id));return true;
    case 'lRead':v.lo=id;commit(['diary'],()=>{const l=dg().letters.find(q=>q.id===id);if(l&&!l.opened)l.opened=todayK()});scrollTo(0,0);return true;
    case 'lEarly':sheet(t('lt_early'),`<p>${esc(t('lt_early_p'))}</p><div class="acts" style="margin-top:16px"><button type="button" class="btn ghost" data-act="close">${esc(t('lt_wait_b'))}</button><button type="button" class="btn" data-act="lEarlyOk" data-id="${id}">${esc(t('lt_open'))}</button></div>`);return true;
    case 'lEarlyOk':closeSheet();v.lo=id;commit(['diary'],()=>{const l=dg().letters.find(q=>q.id===id);if(l&&!l.lock)l.opened=todayK()});return true;
    case 'lBack':v.lo='';render();return true;
    case 'lDelAsk':confirmDel(t('lt_del'),'lDel',id);return true;
    case 'lDel':closeSheet();commit(['diary'],()=>{dg().letters=dg().letters.filter(l=>l.id!==id)},'t_saved');return true;
  }return false}
function change(el){const ch=el.dataset.ch;
  if(ch==='cMon'){V().cm=el.value;render();return true}
  if(ch==='dUp'&&el.files){const fs=[...el.files];(async()=>{for(const f of fs){try{const id=await saveMedia(f);const h=document.getElementById('dPh');if(!h)return;h.value=(h.value?h.value+',':'')+id;
      const s=document.createElement('span');s.className='dth';s.dataset.id=id;s.innerHTML=id[0]==='v'?'🎬':`<img alt="">`;const b=document.createElement('button');b.type='button';b.className='mini';b.dataset.act='dUpDel';b.dataset.id=id;b.textContent='✕';s.append(b);
      document.getElementById('dUp').insertBefore(s,el.closest('label'));if(id[0]!=='v')s.querySelector('img').src=await A.IMG.url(id)}catch(e){toast(e==='big'?t('dy_big'):t('g_ph_err'),false)}}})();return true}
  return false}
function input(el){if(el.id!=='cQ')return false;const q=el.value.trim().toLowerCase();V().cq=q;let n=0;document.querySelectorAll('#app .cpi').forEach(c=>{const ok=!q||c.dataset.q.includes(q);c.hidden=!ok;if(ok)n++});const e=document.querySelector('.gnone');if(e)e.hidden=n>0;return true}
function after(v){loadMedia();if(v==='capsule'){const q=document.getElementById('cQ');if(q&&q.value)input(q)}}

A.reg('diary',{views:{mem:vMem,capsule:vCap,letters:vLet},act,change,input,after,
css:`.dvx{display:block;width:100%;min-height:44px;padding:8px 0;text-align:left;color:inherit}.dvx b,.dvx span{display:block}.dvx span{white-space:pre-line;overflow-wrap:anywhere}.dmw{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}.dmw .wd{font-size:11px;color:var(--mute);text-align:center;padding-bottom:2px}
.dc{position:relative;aspect-ratio:1;min-height:40px;border-radius:10px;padding:0;overflow:hidden;background:color-mix(in srgb,var(--line) 35%,transparent);display:grid;place-items:center;color:var(--ink)}
.dc img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.55}.dc b{position:relative;font-size:13px;font-weight:600}.dc i{position:absolute;right:2px;bottom:0;font-size:12px;font-style:normal}
.dc.has{background:color-mix(in srgb,var(--fill) 22%,transparent)}.dc.now{box-shadow:inset 0 0 0 2px var(--acc)}
.dyr{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(min(100%,230px),1fr));margin-top:16px}.dmy .dc{min-height:28px;border-radius:6px}.dmy .dc b{font-size:10px}.dmy .dc i{font-size:9px}
.dnl{flex:1;text-align:center;align-self:center;font:600 16px var(--fh);color:var(--ib,var(--on))}
.wnav{display:flex;gap:8px;margin:16px 0}
.dwr{display:flex;gap:12px;align-items:center}.dwd{width:40px;flex:none;display:flex;flex-direction:column;align-items:center;font-size:12px;color:var(--mute)}.dwd b{font:600 18px var(--fh);color:var(--ink)}
.hand{font-family:var(--fn);font-size:calc(18px*var(--fns));line-height:1.4;white-space:pre-line;margin:4px 0}
.dph{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px;margin:10px 0}.dph img,.dph video{width:100%;aspect-ratio:1;object-fit:cover;border-radius:8px;background:transparent}
.dph.pol img{padding:6px 6px 22px;background:#fffdf6;border-radius:2px;box-shadow:0 2px 8px #0003;aspect-ratio:.86}.dph.pol img:nth-child(odd){transform:rotate(-1.5deg)}.dph.pol img:nth-child(even){transform:rotate(1.2deg)}
.dph video{aspect-ratio:16/10}
.dup{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:4px 0 12px}.dup label.btn{display:inline-grid;place-items:center;min-height:44px;cursor:pointer}
.dth{position:relative;width:64px;height:64px;border-radius:10px;overflow:hidden;background:var(--line);display:grid;place-items:center;font-size:24px}.dth img{width:100%;height:100%;object-fit:cover}.dth .mini{position:absolute;top:0;right:0;min-width:28px;min-height:28px;padding:0;background:#000a;color:#fff;border-radius:0 0 0 8px}
.dgst .dcol,.bst .dcol{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-bottom:10px}.dcol img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:6px;background:var(--line)}
.dgl{font-weight:600}.bst{padding:10px 0;border-top:1px solid var(--line)}.bst h3{font-family:var(--fh);font-size:calc(18px*var(--hs));margin-bottom:6px}
.cgrid{display:grid;gap:14px;margin-top:16px;grid-template-columns:repeat(auto-fill,minmax(min(100%,280px),1fr));align-items:start}
.cpi .k{font-size:12px;font-weight:600;color:var(--mute)}.cpi h3{margin:4px 0}
.cbest{margin-top:12px}.es1{font-size:40px;margin:0 0 8px}
.env{display:flex;flex-direction:column;background:var(--card);border-radius:var(--r);overflow:hidden}
.envb{position:relative;height:110px;background:linear-gradient(160deg,#f6e8c5,#e8d3a4);overflow:hidden}
.envb .flap{position:absolute;left:0;right:0;top:0;height:70px;background:linear-gradient(180deg,#efdcb0,#e2c78f);clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:top;transition:transform .6s cubic-bezier(.2,.8,.2,1)}
.envb .seal{position:absolute;left:50%;top:52px;transform:translate(-50%,-50%);width:44px;height:44px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#d4574e,#9e2a2b);display:grid;place-items:center;font-style:normal;font-size:18px;color:#f6e8c5;box-shadow:0 2px 4px #0004}
.env.ready .envb .flap{transform:rotateX(160deg)}.env.ready .envb .seal{background:radial-gradient(circle at 35% 30%,#f5bd4c,#b98a2a)}
@media(prefers-reduced-motion:reduce){.envb .flap{transition:none}}
.envt{padding:14px 16px}.envt h3{font:var(--dw) calc(19px*var(--hs))/1.2 var(--fh)}
.paper{background:#fff9ec;color:#2b2b45;border-radius:6px;padding:26px 22px 30px;margin-top:8px;box-shadow:0 10px 30px #0004;background-image:repeating-linear-gradient(transparent 0 31px,#e7dcc2 31px 32px)}
.paper h2{font-family:var(--fh);margin:8px 0 12px;color:#182957}.paper .hint{color:#7a6c58}.paper .body{font-size:calc(20px*var(--fns));line-height:32px}
.paper .sign{text-align:right;font-family:var(--fn);font-size:calc(20px*var(--fns));margin-top:16px}`,
i18n:{
ru:{dy_vox:'Личный дневник',dy_vox_a:'Голосовая запись',dy_vox_b:'Записать голосом',dy_t:'Календарь воспоминаний',dy_sub:'Каждый день может хранить настроение, заметку, событие, благодарность и фото. Нажми на день, чтобы записать.',
 dy_m_day:'День',dy_m_week:'Неделя',dy_m_month:'Месяц',dy_m_year:'Весь год',dy_has:'есть запись',dy_mood:'Настроение',dy_ev:'Важное событие',dy_ev_ph:'Что сегодня случилось важного',
 dy_note:'Заметка',dy_note_ph:'Пара строк об этом дне',dy_grat:'Благодарность дня',dy_grat_ph:'За что ты сегодня благодарна или благодарен',dy_add_p:'Добавить фото',dy_add_m:'Фото или видео',
 dy_empty:'В этот день пока нет записи.',dy_write:'Записать день',dy_also:'Ещё в этот день',dy_also_e:'Задачи, победы и моменты капсулы этого дня появятся здесь.',dy_tap:'нажми, чтобы записать',
 dy_dg:'Подборка: {m}',dy_dg_e:'Записей за месяц пока нет. Подборка соберётся сама из твоих дней.',dy_dg_n:'Дней с записями: {a} · моментов в капсуле: {b}',dy_dg_mood:'чаще всего',dy_big:'Видео больше 25 МБ. Выбери покороче.',
 cp_all:'Все',cp_t:'Капсула времени',cp_sub:'Архив важных моментов года: фото, события, мысли, маленькие победы и благодарности.',cp_add:'Новый момент',cp_best:'Мой {y} в воспоминаниях',cp_find:'Найти воспоминание',
 cp_e:'Капсула пока пустая',cp_e_h:'Положи сюда первый момент. В конце года из них соберётся подборка.',cp_cat:'Категория',cp_title:'Заголовок',cp_title_ph:'Например: первый снег',cp_text:'Текст',cp_text_ph:'Что хочется запомнить',
 cp_need:'Добавь текст или фото.',cp_del:'Воспоминание исчезнет вместе с подписью. Отменить можно кнопкой «Вернуть» сразу после удаления.',cp_best_d:'дней с записями в календаре: {n}',cp_best_e:'В {y} году пока нет моментов. Подборка появится, когда они будут.',
 cc_moment:'Момент',cc_event:'Событие',cc_thought:'Мысль',cc_win:'Победа',cc_grat:'Благодарность',cc_photo:'Фото',
 lt_t:'Письма в будущее',lt_sub:'Напиши себе письмо и выбери день, когда его можно открыть. До этого дня оно лежит запечатанным.',lt_add:'Написать письмо',lt_untitled:'Письмо без названия',
 lt_from:'написано {d}',lt_ready:'Пора открыть.',lt_wait:'Откроется {d} · через {n} дн.',lt_locked:'запечатано',lt_open:'Открыть',lt_early:'Открыть раньше',lt_date:'Изменить дату',lt_opened:'дата открытия {d}',
 lt_e:'Писем пока нет',lt_e_h:'Например: «Дорогая я, сегодня 31 декабря 2027 года. Я хочу рассказать тебе, каким был этот год…»',lt_title:'Заголовок',lt_title_ph:'Себе в конце 2027',lt_body:'Письмо',lt_body_ph:'Дорогая я…',
 lt_sign:'Подпись',lt_sign_ph:'Твоя я из декабря 2026',lt_open_d:'Дата открытия',lt_lock:'Запечатать до этой даты',lt_lock_h:'Запечатанное письмо нельзя прочитать раньше срока. Можно только перенести дату.',lt_seal:'Запечатать',
 lt_saved:'Письмо запечатано',lt_early_p:'Письмо ещё не дошло до своей даты. Открыть его сейчас?',lt_wait_b:'Подождать',lt_del:'Письмо исчезнет навсегда, даже если ещё не открыто. Отменить можно кнопкой «Вернуть» сразу после удаления.'},
uz:{dy_vox:'Shaxsiy kundalik',dy_vox_a:'Ovozli yozuv',dy_vox_b:'Ovoz bilan yozish',dy_t:'Xotiralar kalendari',dy_sub:'Har bir kun kayfiyat, eslatma, voqea, minnatdorlik va rasmni saqlay oladi. Yozish uchun kunni bosing.',
 dy_m_day:'Kun',dy_m_week:'Hafta',dy_m_month:'Oy',dy_m_year:'Butun yil',dy_has:'yozuv bor',dy_mood:'Kayfiyat',dy_ev:'Muhim voqea',dy_ev_ph:'Bugun qanday muhim voqea boʻldi',
 dy_note:'Eslatma',dy_note_ph:'Bu kun haqida bir-ikki qator',dy_grat:'Kunning minnatdorligi',dy_grat_ph:'Bugun nimadan minnatdorsiz',dy_add_p:'Rasm qoʻshish',dy_add_m:'Rasm yoki video',
 dy_empty:'Bu kunda hozircha yozuv yoʻq.',dy_write:'Kunni yozish',dy_also:'Shu kunda yana',dy_also_e:'Shu kungi vazifalar, gʻalabalar va kapsula lahzalari shu yerda chiqadi.',dy_tap:'yozish uchun bosing',
 dy_dg:'Toʻplam: {m}',dy_dg_e:'Bu oyda hali yozuvlar yoʻq. Toʻplam kunlaringizdan oʻzi yigʻiladi.',dy_dg_n:'Yozuvli kunlar: {a} · kapsuladagi lahzalar: {b}',dy_dg_mood:'koʻpincha',dy_big:'Video 25 MB dan katta. Qisqaroq tanlang.',
 cp_all:'Hammasi',cp_t:'Vaqt kapsulasi',cp_sub:'Yilning muhim lahzalari arxivi: rasmlar, voqealar, fikrlar, kichik gʻalabalar va minnatdorliklar.',cp_add:'Yangi lahza',cp_best:'Xotiralardagi {y}-yilim',cp_find:'Xotirani topish',
 cp_e:'Kapsula hozircha boʻsh',cp_e_h:'Birinchi lahzani shu yerga qoʻying. Yil oxirida ulardan toʻplam yigʻiladi.',cp_cat:'Turkum',cp_title:'Sarlavha',cp_title_ph:'Masalan: birinchi qor',cp_text:'Matn',cp_text_ph:'Nimani eslab qolmoqchisiz',
 cp_need:'Matn yoki rasm qoʻshing.',cp_del:'Xotira imzosi bilan birga yoʻqoladi. Oʻchirgandan keyin «Qaytarish» tugmasi bilan bekor qilish mumkin.',cp_best_d:'kalendarda yozuvli kunlar: {n}',cp_best_e:'{y}-yilda hali lahzalar yoʻq. Ular paydo boʻlganda toʻplam chiqadi.',
 cc_moment:'Lahza',cc_event:'Voqea',cc_thought:'Fikr',cc_win:'Gʻalaba',cc_grat:'Minnatdorlik',cc_photo:'Rasm',
 lt_t:'Kelajakka maktublar',lt_sub:'Oʻzingizga maktub yozing va uni ochish mumkin boʻlgan kunni tanlang. Shu kungacha u muhrlangan turadi.',lt_add:'Maktub yozish',lt_untitled:'Nomsiz maktub',
 lt_from:'{d} da yozilgan',lt_ready:'Ochish vaqti keldi.',lt_wait:'{d} da ochiladi · {n} kundan keyin',lt_locked:'muhrlangan',lt_open:'Ochish',lt_early:'Ertaroq ochish',lt_date:'Sanani oʻzgartirish',lt_opened:'ochilish sanasi {d}',
 lt_e:'Hozircha maktublar yoʻq',lt_e_h:'Masalan: «Aziz men, bugun 2027-yil 31-dekabr. Senga bu yil qanday oʻtganini aytib bermoqchiman…»',lt_title:'Sarlavha',lt_title_ph:'2027 oxiridagi oʻzimga',lt_body:'Maktub',lt_body_ph:'Aziz men…',
 lt_sign:'Imzo',lt_sign_ph:'2026-yil dekabridagi sen',lt_open_d:'Ochilish sanasi',lt_lock:'Shu sanagacha muhrlash',lt_lock_h:'Muhrlangan maktubni muddatidan oldin oʻqib boʻlmaydi. Faqat sanani surish mumkin.',lt_seal:'Muhrlash',
 lt_saved:'Maktub muhrlandi',lt_early_p:'Maktub hali oʻz sanasiga yetmagan. Hozir ochilsinmi?',lt_wait_b:'Kutish',lt_del:'Maktub hali ochilmagan boʻlsa ham butunlay yoʻqoladi. Oʻchirgandan keyin «Qaytarish» tugmasi bilan bekor qilish mumkin.'}
}});
})(self.M27);
