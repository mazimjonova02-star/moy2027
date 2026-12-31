/* Мой 2027 · модуль «Цели и привычки». Грузится лениво при заходе на «Цели»/«Привычки» или при открытии формы.
   Цель: {id,title,cat,ms:[{id,m 0..12,title,done,at}], desc, st, prio 0..2, res, mt:{u,t,c}, start, due, im, wish}
     st: dream | plan | active | pause | done | later; без st = active (старые цели). im = id фото в IndexedDB (IMG), wish = {p,i} из карты желаний.
   Привычка: {id,title,cat,log,created, ic, col, fq, tg, rm}  fq — см. fqOf в ядре; tg — цель в днях; rm — напоминание «ЧЧ:ММ». */
(function(A){
const {t,esc,key,parse,addDays,todayK,uid,fmtDay,commit,render,sheet,closeSheet,field,toast,find,catOpts,tagH,ck,es,CHECK,goalTag}=A;
const S=()=>A.S,V=()=>A.V,D=()=>A.D(),Y=A.YEAR;
const STS=['dream','plan','active','pause','done','later'];
const stOf=g=>A.goalDone(g)?'done':g.st||'active';
const pct=x=>Math.round(x*100)+'%';
const daysTo=k=>Math.round((parse(k)-parse(todayK()))/864e5);
const ICONS=['💧','📚','🏃','🧘','🍎','😴','✍️','🎧','💊','🌿','🧹','💰','🗣️','🎨','🙏','📵'];
const COLS=['#e9a93b','#e2483d','#d44c8a','#8a73c9','#3d6fd1','#3aa6a0','#6f9b54','#b69a79'];
const hCol=h=>h.col||A.cat(h.cat).color||'#e9a93b';

/* ---------- фото цели: сжатие до WebP ≤1200px, хранение в IndexedDB moy2027-img и копия в папку photos/ ---------- */
async function shrinkImg(file){const bm=await createImageBitmap(file),k=Math.min(1,1200/Math.max(bm.width,bm.height)),c=document.createElement('canvas');
  c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);c.getContext('2d').drawImage(bm,0,0,c.width,c.height);
  return await new Promise(r=>c.toBlob(r,'image/webp',.85))}
async function savePhoto(blob){const I=A.IMG;if(!I||!I.put)throw new Error('no img store');const id='g'+uid();await I.put(id,blob);
  try{const F=A.FS;if(F&&F.ok&&F.h){const d=await F.h.getDirectoryHandle('photos',{create:true});const fh=await d.getFileHandle(id+'.webp',{create:true});const w=await fh.createWritable();await w.write(blob);await w.close()}}catch(e){}
  return id}

/* ---------- цели ---------- */
function goalCard(g){const M=D(),p=A.gProg(g),st=stOf(g),c=A.cat(g.cat),v=V();
  const steps=g.ms.slice().sort((a,b)=>(a.m||13)-(b.m||13));
  const tk=S().tasks.filter(x=>x.goal===g.id),tkd=tk.filter(x=>x.done).length;
  const due=g.due?daysTo(g.due):null;
  const dueTx=g.due?(st==='done'?fmtDay(parse(g.due)):due<0?t('g_late',{d:fmtDay(parse(g.due))}):t('g_due',{d:fmtDay(parse(g.due)),n:due})):'';
  const open=!!(v.gopen&&v.gopen[g.id])||v.gadd===g.id||v.gcel===g.id,nx=steps.find(m=>!m.done);
  if(!open)return `<article class="goal gx gmin st-${st}" data-q="${esc((g.title+' '+(g.desc||'')).toLowerCase())}" id="g_${g.id}">
    ${A.phH('goal',g.id,g.im,'phw',g.title,c.color,(g.ims||[]).length)}
    <h2 class="gtt"><button type="button" class="gtog" data-act="gTog" data-id="${g.id}" aria-expanded="false"><span class="gh"><span class="gn">${esc(g.title)}</span><span class="pct">${pct(p)}</span></span><span class="gmeta"><span class="sp">${esc(t('gs_'+st))}</span>${dueTx?`<span class="tag${due!=null&&due<0&&st!=='done'?' late':''}">${esc(dueTx)}</span>`:''}</span></button></h2>
    <div class="pbar"><i style="width:${p*100}%;background:${esc(c.color)}"></i></div>
    ${nx?`<ul class="list ms gnx"><li class="it">${ck(false,`data-act="ms" data-g="${g.id}" data-id="${nx.id}"`,nx.title)}<div class="t"><small>${esc(t('g_next'))}</small>${esc(nx.title)}</div></li></ul>`:''}
    <button type="button" class="mini gmore" data-act="gTog" data-id="${g.id}" aria-expanded="false">${esc(t('g_more'))} ▾</button>
  </article>`;
  return `<article class="goal gx st-${st}${v.gcel===g.id?' cel':''}" data-q="${esc((g.title+' '+(g.desc||'')).toLowerCase())}" id="g_${g.id}">
    ${A.phH('goal',g.id,g.im,'phw',g.title,c.color)}${(g.ims||[]).length?`<div class="gims">${g.ims.map(i=>`<button type="button" data-act="ph" data-p="goal" data-id="${g.id}" aria-label="${esc(t('ph_ed'))}"><img data-im="${esc(i)}" alt=""></button>`).join('')}</div>`:''}
    <h2 class="gtt"><button type="button" class="gtog" data-act="gTog" data-id="${g.id}" aria-expanded="true"><span class="gh"><span class="gn">${esc(g.title)}</span><span class="pct">${pct(p)}</span></span></button></h2>
    <div class="gmeta"><span class="sp">${esc(t('gs_'+st))}</span>${tagH(g.cat)}${g.prio?`<span class="tag pr${g.prio}">${'★'.repeat(g.prio)} ${esc(t('gp_'+g.prio))}</span>`:''}${dueTx?`<span class="tag${due!=null&&due<0&&st!=='done'?' late':''}">${esc(dueTx)}</span>`:''}</div>
    ${g.desc?`<p class="gd">${esc(g.desc)}</p>`:''}
    ${g.res?`<p class="gres"><span>${esc(t('g_res'))}</span>${esc(g.res)}</p>`:''}
    <div class="pbar"><i style="width:${p*100}%;background:${esc(c.color)}"></i></div>
    ${g.mt&&+g.mt.t>0?`<div class="gmt"><button type="button" class="mini" data-act="gMt" data-id="${g.id}" data-d="-1" aria-label="−1">−</button><b>${+g.mt.c||0} / ${+g.mt.t} ${esc(g.mt.u||'')}</b><button type="button" class="mini" data-act="gMt" data-id="${g.id}" data-d="1" aria-label="+1">+</button></div>`:''}
    ${steps.length?`<p class="fk">${esc(t('g_steps'))} · ${g.ms.filter(m=>m.done).length}/${g.ms.length}</p><ul class="list ms">${steps.map(m=>`<li class="it${m.done?' done':''}">${ck(m.done,`data-act="ms" data-g="${g.id}" data-id="${m.id}"`,m.title)}${m.m?`<span class="m">${esc(M.mshort[m.m-1])}</span>`:''}<div class="t">${esc(m.title)}</div><button type="button" class="mini" data-act="delMs" data-g="${g.id}" data-id="${m.id}" aria-label="${esc(t('del'))}">✕</button></li>`).join('')}</ul>`:''}
    ${v.gadd===g.id?`<form class="add gsadd" data-g="${g.id}"><input name="title" placeholder="${esc(t('g_step_ph'))}" aria-label="${esc(t('g_step_ph'))}" autocomplete="off" maxlength="140"><select name="m" aria-label="${esc(t('month'))}"><option value="0">${esc(t('g_nom'))}</option>${M.mshort.map((x,i)=>`<option value="${i+1}">${esc(x)}</option>`).join('')}</select><button class="btn" type="submit">${esc(t('add'))}</button></form>`:''}
    ${tk.length?`<p class="hint">${esc(t('g_tasks',{a:tkd,b:tk.length}))}</p>`:''}
    <div class="gacts">${v.gadd===g.id?'':`<button type="button" class="mini" data-act="gAdd" data-id="${g.id}">+ ${esc(t('g_step'))}</button>`}<select data-ch="gSt" data-id="${g.id}" aria-label="${esc(t('g_st'))}">${STS.map(s=>`<option value="${s}"${s===st?' selected':''}>${esc(t('gs_'+s))}</option>`).join('')}</select><button type="button" class="mini" data-act="editGoal" data-id="${g.id}">${esc(t('edit'))}</button><a class="mini gmap" href="#board/pin/${esc(g.id)}">${esc(t('g_map'))}</a><button type="button" class="mini" data-act="gDelAsk" data-id="${g.id}">${esc(t('del'))}</button><button type="button" class="mini" data-act="gTog" data-id="${g.id}" aria-expanded="true">${esc(t('g_less'))} ▴</button></div>
  </article>`}

const SORTS=['own','due','prog','prio','new'];
function sorted(list){const k=V().gsort||'own';const L=list.slice();if(k==='own')return L;
  if(k==='due')L.sort((a,b)=>(a.due||'9')<(b.due||'9')?-1:(a.due||'9')>(b.due||'9')?1:0);
  else if(k==='prog')L.sort((a,b)=>A.gProg(b)-A.gProg(a));
  else if(k==='prio')L.sort((a,b)=>(b.prio||0)-(a.prio||0));
  else{const a=S().goals,k_=g=>(g.n||1e6)+a.indexOf(g)/1e4;L.sort((x,y)=>k_(y)-k_(x))}
  return L}

function goals(){const v=V(),M=D(),all=S().goals,fs=v.gst||'',cf=v.cf||'';
  checkDone();
  const cnt=s=>all.filter(g=>stOf(g)===s).length;
  const list=sorted(all.filter(g=>(!fs||stOf(g)===fs)&&(!cf||g.cat===cf)));
  const msTot=all.reduce((a,g)=>a+g.ms.length,0);
  const body=!all.length?`<div class="card" style="margin-top:20px">${es('goals',t('e_goals'),t('e_goals_h'),`<button type="button" class="btn" data-act="addGoal">${esc(t('add_goal'))}</button>`)}</div>`:
    list.length?`<div class="grid">${list.map(goalCard).join('')}</div><p class="hint gnone" hidden>${esc(t('g_nofind'))}</p>`:`<div class="card" style="margin-top:20px">${es('goals',t('no_goals_cat'),t('g_nost'))}</div>`;
  return `<section class="hero"><div class="wrap">
    <h1>${esc(t('goals_t'))}</h1>
    <p class="sub">${esc(t('goals_sum',{g:all.length+' '+A.pw(all.length,'goal'),m:msTot+' '+A.pw(msTot,'ms'),p:Math.round((all.length?all.reduce((a,g)=>a+A.gProg(g),0)/all.length:0)*100)}))}</p>
    <div class="acts"><button type="button" class="btn wh" data-act="addGoal">${esc(t('add_goal'))}</button></div>
    ${all.length?`<div class="chips scroll"><button type="button" class="chip${!fs?' on':''}" data-act="gSt" data-s="">${esc(t('g_all'))} · ${all.length}</button>${STS.filter(cnt).map(s=>`<button type="button" class="chip${fs===s?' on':''}" data-act="gSt" data-s="${s}">${esc(t('gs_'+s))} · ${cnt(s)}</button>`).join('')}</div>`:''}
  </div></section>
  <div class="wrap">${all.length?`<div class="gtool"><input type="search" id="gQ" placeholder="${esc(t('g_find'))}" aria-label="${esc(t('g_find'))}" autocomplete="off" value="${esc(v.gq||'')}">
    <select data-ch="gCf" aria-label="${esc(t('sphere'))}"><option value="">${esc(t('all_cats'))}</option>${S().cats.map(c=>`<option value="${esc(c.id)}"${cf===c.id?' selected':''}>${esc(A.catName(c))}</option>`).join('')}</select>
    <select data-ch="gSort" aria-label="${esc(t('g_sort'))}">${SORTS.map(k=>`<option value="${k}"${(v.gsort||'own')===k?' selected':''}>${esc(t('gso_'+k))}</option>`).join('')}</select><button type="button" class="btn ghost gord" data-act="goalOrder">${esc(t('g_order'))}</button></div>`:''}
    ${body}</div>`}

/* празднование: цель стала выполненной — карточка светится, искры, тост про дерево в саду */
let doneSet=null;
function checkDone(){const now=new Set(S().goals.filter(A.goalDone).map(g=>g.id));
  if(doneSet){for(const id of now)if(!doneSet.has(id)){V().gcel=id;setTimeout(()=>{const el=document.getElementById('g_'+id);if(el){A.burst(el.querySelector('.pct')||el);el.classList.add('cel')}toast(t('g_yay'),false)},60);setTimeout(()=>{V().gcel=''},2500)}}
  doneSet=now}

function sheetG(g,preset){const M=D(),pr=preset||{},x=g||{};let im=x.im||pr.im||'';
  const mt=x.mt||{};
  sheet(g?t('edit_goal'):t('new_goal'),
    field(t('goal_l'),`<input name="title" id="gTitle" value="${esc(x.title||pr.title||'')}" placeholder="${esc(t('goal_ph'))}" autocomplete="off" maxlength="120">`)+
    `<div class="gph2" id="gPh">${im?`<img data-im="${esc(im)}" alt="">`:''}<label class="btn ghost">${esc(im?t('g_ph_ch'):t('g_ph_add'))}<input type="file" accept="image/*" id="gFile" data-ch="gFile" hidden></label>${im?`<button type="button" class="mini" data-act="gPhDel">${esc(t('del'))}</button>`:''}<input type="hidden" name="im" id="gIm" value="${esc(im)}"></div>`+
    field(t('g_desc'),`<textarea name="desc" rows="3" maxlength="1000" placeholder="${esc(t('g_desc_ph'))}">${esc(x.desc||'')}</textarea>`)+
    `<div class="two">${field(t('sphere'),`<select name="cat" id="gCat">${catOpts(x.cat||pr.cat||(V().cf||S().cats[0]&&S().cats[0].id))}</select>`)}${field(t('g_st'),`<select name="st">${STS.map(s=>`<option value="${s}"${s===(x.st||(pr.wish?'dream':'active'))?' selected':''}>${esc(t('gs_'+s))}</option>`).join('')}</select>`)}</div>`+
    field(t('g_res'),`<input name="res" value="${esc(x.res||'')}" placeholder="${esc(t('g_res_ph'))}" autocomplete="off" maxlength="200">`)+
    `<fieldset class="fl"><legend>${esc(t('g_mt'))}</legend><div class="three"><input name="mtc" type="number" inputmode="decimal" value="${esc(mt.c??'')}" placeholder="${esc(t('g_mt_c'))}" aria-label="${esc(t('g_mt_c'))}"><input name="mtt" type="number" inputmode="decimal" value="${esc(mt.t??'')}" placeholder="${esc(t('g_mt_t'))}" aria-label="${esc(t('g_mt_t'))}"><input name="mtu" value="${esc(mt.u||'')}" placeholder="${esc(t('g_mt_u'))}" aria-label="${esc(t('g_mt_u'))}" maxlength="20"></div></fieldset>`+
    `<div class="two">${field(t('g_start'),`<input type="date" name="start" value="${esc(x.start||'')}">`)}${field(t('g_dl'),`<input type="date" name="due" value="${esc(x.due||'')}">`)}</div>`+
    field(t('g_prio'),`<select name="prio">${[0,1,2].map(i=>`<option value="${i}"${(x.prio||0)===i?' selected':''}>${esc(t('gp_'+i))}</option>`).join('')}</select>`)+
    (g?'':field(t('ms_l'),`<textarea name="ms" id="gMs" rows="4" placeholder="${esc(t('ms_ph'))}"></textarea>`)),
    fd=>{const title=String(fd.get('title')||'').trim();if(!title){document.getElementById('gTitle').focus();return false}
      const num=k=>{const v=String(fd.get(k)||'').trim();return v===''?null:+v};
      const patch={title,cat:String(fd.get('cat')||''),desc:String(fd.get('desc')||'').trim(),st:String(fd.get('st')||'active'),res:String(fd.get('res')||'').trim(),
        start:String(fd.get('start')||''),due:String(fd.get('due')||''),prio:+fd.get('prio')||0,im:String(fd.get('im')||'')};
      const mtt=num('mtt');patch.mt=mtt>0?{t:mtt,c:num('mtc')||0,u:String(fd.get('mtu')||'').trim()}:null;
      for(const k of Object.keys(patch))if(patch[k]===''||patch[k]==null)patch[k]=undefined;
      if(g)commit(['goals'],()=>{const y=find(S().goals,g.id);if(!y)return;Object.assign(y,patch);for(const k in patch)if(patch[k]===undefined)delete y[k]},'t_saved');
      else{const ms=String(fd.get('ms')||'').split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const m=l.match(/^([^\s:\-—]+)\s*[:\-—]\s*(.+)$/);let mi=0,tx=l;if(m){const i=A.monthIdx(m[1]);if(i>=0){mi=i+1;tx=m[2]}}return{id:uid(),m:mi,title:tx,done:false}});
        const ng={id:uid(),ms};Object.assign(ng,patch);for(const k in ng)if(ng[k]===undefined)delete ng[k];
        if(pr.wish)ng.wish=pr.wish;if(pr.g)ng.g=pr.g;
        commit(['goals'],()=>S().goals.push(ng),'t_goal_add');V().newGoal=ng.id}
    });
  A.loadImgs&&A.loadImgs();loadImgs()}
function loadImgs(){document.querySelectorAll('#shB img[data-im]').forEach(async el=>{if(el.src)return;try{const u=await A.IMG.url(el.dataset.im);if(u)el.src=u}catch(e){}})}

/* ---------- привычки ---------- */
function fqTx(h){const f=A.fqOf(h),M=D();
  if(f.k==='week')return t('hf_week_n',{n:f.n||1});
  if(f.k==='days')return (f.d||[]).length?[1,2,3,4,5,6,0].filter(i=>f.d.includes(i)).map(i=>M.wd[i]).join(', '):t('hf_days');
  if(f.k==='every')return t('hf_every_n',{n:f.n||2});
  return t('hf_day')}
const icH=h=>`<span class="hico" style="--hc:${esc(hCol(h))}" aria-hidden="true">${h.ic?esc(h.ic):esc((h.title||'?').trim()[0]||'?')}</span>`;
function cntRange(h,a,b){let n=0;for(let d=new Date(a);d<=b;d=addDays(d,1))if(h.log[key(d)])n++;return n}
function dueRange(h,a,b){const f=A.fqOf(h),st=A.hStart(h);let n=0;if(f.k==='week'){const days=Math.round((b-a)/864e5)+1;return Math.max(1,Math.round(days/7*(f.n||1)))}
  for(let d=new Date(a);d<=b;d=addDays(d,1))if(d>=st&&A.isDue(h,d,st))n++;return n}

function habCard(h){const M=D(),tt=new Date(),tk=key(tt),st=A.hStart(h),s=A.streak(h),b=A.best(h),wk=A.fqOf(h).k==='week';
  const r=[];for(let i=6;i>=0;i--){const d=addDays(tt,-i),k=key(d),on=!!h.log[k],due=A.isDue(h,d,st);
    r.push(`<button type="button" class="hd${on?' on':''}${k===tk?' today':''}${due?'':' off'}" data-act="hab" data-id="${h.id}" data-k="${k}" aria-pressed="${on}" aria-label="${esc(h.title)}, ${esc(fmtDay(d))}">${esc(M.wd[d.getDay()])}<span>${on?CHECK:''}</span>${on&&k===tk?`<img class="hfl${A.V.pop===h.id?' gr':''}" src="assets/ui/flower.webp" alt="">`:''}<small>${d.getDate()}</small></button>`)}
  const tot=Object.keys(h.log).filter(k=>h.log[k]).length;
  return `<article class="card hab hx" style="--hc:${esc(hCol(h))}">${A.phH('hab',h.id,h.im,'phw',h.title,hCol(h))}<div class="gh">${icH(h)}<button type="button" class="hti" data-act="hOpen" data-id="${h.id}"><b>${esc(h.title)}</b><small>${esc(fqTx(h))}</small></button><button type="button" class="mini" data-act="editHab" data-id="${h.id}">${esc(t('edit'))}</button></div>
    <div class="row7 scroll">${r.join('')}</div>
    <div class="stk"><div><b>${s}</b>${esc(wk?t('h_streak_w'):t('streak'))}</div><div><b>${b}</b>${esc(t('record'))}</div><div><b>${Math.round(A.rate(h)*100)}%</b>${esc(t('d30'))}</div></div>
    ${h.tg?`<div class="htg"><span>${esc(t('h_tg',{a:Math.min(tot,h.tg),b:h.tg}))}</span><div class="pbar"><i style="width:${Math.min(100,tot/h.tg*100)}%;background:var(--hc)"></i></div></div>`:''}
    <button type="button" class="btn ghost hcal" data-act="hOpen" data-id="${h.id}">${esc(t('h_cal'))}</button></article>`}

function habits(){const v=V();if(v.hd&&S().habits.some(h=>h.id===v.hd))return habDetail(find(S().habits,v.hd));
  const tk=todayK(),due=A.dueHabits(tk),hs=v.hf==='today'?due:S().habits;
  const avg=S().habits.length?S().habits.reduce((a,h)=>a+A.rate(h),0)/S().habits.length:0;
  return `<section class="hero"><div class="wrap">
    <h1>${esc(t('habits_t'))}</h1>
    <p class="sub">${esc(S().habits.length?t('habits_sub',{p:Math.round(avg*100)}):t('habits_none'))}</p>
    <div class="acts"><button type="button" class="btn wh" data-act="addHab">${esc(t('add_hab2'))}</button></div>
    ${S().habits.length?`<div class="chips scroll"><button type="button" class="chip${v.hf!=='today'?' on':''}" data-act="hF" data-f="">${esc(t('h_all'))} · ${S().habits.length}</button><button type="button" class="chip${v.hf==='today'?' on':''}" data-act="hF" data-f="today">${esc(t('h_today'))} · ${due.filter(h=>h.log[tk]).length}/${due.length}</button></div>`:''}
  </div></section>
  <div class="wrap">${S().habits.length?`<p class="hint hsoft">${esc(t('h_soft'))}</p>`:''}<div class="grid">${hs.map(habCard).join('')||`<div class="card">${es('habits',t('e_habits'),t('e_habits_h'),`<button type="button" class="btn" data-act="addHab">${esc(t('add_hab'))}</button>`)}</div>`}</div></div>`}

/* календарь привычки за 365 дней: недели столбцами, как граф активности, но в цвете привычки и без «красных» пропусков */
function graph(h){const M=D(),tt=new Date(),start=addDays(A.weekStart(tt),-52*7),st=A.hStart(h);const cells=[],mons=[];let lm=-1;
  for(let w=0;w<53;w++){const d0=addDays(start,w*7),m=addDays(d0,6).getMonth();mons.push(m!==lm&&w<51?`<span>${esc(M.mshort[m])}</span>`:'<span></span>');lm=m;
    for(let i=0;i<7;i++){const d=addDays(d0,i),k=key(d);
      if(d>tt){cells.push('<i class="fut"></i>');continue}
      const on=!!h.log[k],due=d>=st&&A.isDue(h,d,st);
      cells.push(`<i class="${on?'on':due?'mi':''}" title="${esc(fmtDay(d))}${on?' ✓':''}"></i>`)}}
  return `<div class="hwrap"><div class="hwd">${[0,1,2,3,4,5,6].map(i=>`<span>${i%2?'':esc(M.wd[A.S.prefs.ws?i:(i+1)%7])}</span>`).join('')}</div><div class="scroll" id="heatS"><div class="hm">${mons.join('')}</div><div class="heat hg" role="img" aria-label="${esc(t('h_cal'))}">${cells.join('')}</div></div></div>
  <div class="legend hlg"><span><i class="on"></i>${esc(t('h_l_on'))}</span><span><i class="mi"></i>${esc(t('h_l_mi'))}</span><span><i></i>${esc(t('h_l_rest'))}</span></div>`}

function habDetail(h){const tt=new Date(),ws=A.weekStart(tt),ms=new Date(tt.getFullYear(),tt.getMonth(),1),ys=new Date(tt.getFullYear(),0,1);
  const box=(n,b,lab)=>`<div class="hsb"><b>${n}${b!=null?`<small> / ${b}</small>`:''}</b><span>${esc(lab)}</span></div>`;
  const wD=dueRange(h,ws,tt),mD=dueRange(h,ms,tt),yD=dueRange(h,ys,tt),yN=cntRange(h,ys,tt);
  const tot=Object.keys(h.log).filter(k=>h.log[k]).length;
  return `<section class="hero"><div class="wrap">
    <button type="button" class="chip" data-act="hBack">← ${esc(t('habits_t'))}</button>
    <div class="hdh" style="--hc:${esc(hCol(h))}">${icH(h)}<div><h1>${esc(h.title)}</h1><p class="sub">${esc(fqTx(h))}${h.rm?' · ⏰ '+esc(h.rm):''}</p></div></div>
  </div></section>
  <div class="wrap" style="--hc:${esc(hCol(h))}">
    <div class="hstats">${box(cntRange(h,ws,tt),wD,t('h_w'))}${box(cntRange(h,ms,tt),mD,t('h_m'))}${box(yN,yD,t('h_y'))}${box(Math.round((yD?Math.min(1,yN/yD):0)*100)+'%',null,t('h_reg'))}${box(A.streak(h),null,A.fqOf(h).k==='week'?t('h_streak_w'):t('streak'))}${box(A.best(h),null,t('h_best'))}${box(tot,null,t('h_tot'))}${h.tg?box(Math.min(tot,h.tg),h.tg,t('h_tg_s')):''}</div>
    <section class="sec"><h2>${esc(t('h_cal'))}</h2><p>${esc(t('h_cal_p'))}</p><div class="card hcard">${graph(h)}</div></section>
    <div class="acts" style="margin-top:16px"><button type="button" class="btn ghost" data-act="editHab" data-id="${h.id}">${esc(t('edit'))}</button></div>
  </div>`}

function sheetH(h){const x=h||{},f=x.fq&&x.fq.k?x.fq:{k:'day'},M=D(),ic=x.ic||'',col=x.col||'';
  const rad=(name,val,on,inner,lab)=>`<label class="rb"><input type="radio" name="${name}" value="${esc(val)}"${on?' checked':''}><span${lab?` aria-label="${esc(lab)}"`:''}>${inner}</span></label>`;
  const nOpts=(a,b,sel)=>Array.from({length:b-a+1},(_,i)=>`<option value="${a+i}"${a+i===+sel?' selected':''}>${a+i}</option>`).join('');
  sheet(h?t('edit_hab'):t('new_hab'),
    field(t('hab_l'),`<input name="title" id="hTitle" value="${esc(x.title||'')}" placeholder="${esc(t('hab_ph'))}" autocomplete="off" maxlength="80">`)+
    `<fieldset class="fl"><legend>${esc(t('h_icon'))}</legend><div class="rbs">${rad('ic','',!ic,'—',t('h_noicon'))}${ICONS.map(i=>rad('ic',i,ic===i,i)).join('')}</div></fieldset>`+
    `<fieldset class="fl"><legend>${esc(t('h_color'))}</legend><div class="rbs">${rad('col','',!col,'<i class="sw auto"></i>',t('h_col_auto'))}${COLS.map(c=>rad('col',c,col===c,`<i class="sw" style="background:${c}"></i>`,c)).join('')}</div></fieldset>`+
    field(t('sphere'),`<select name="cat" id="hCat">${catOpts(x.cat||S().cats[0]&&S().cats[0].id)}</select>`)+
    `<fieldset class="fl"><legend>${esc(t('h_fq'))}</legend><div class="fqs">
      <label class="chk"><input type="radio" name="fk" value="day"${f.k==='day'?' checked':''}> ${esc(t('hf_day'))}</label>
      <label class="chk"><input type="radio" name="fk" value="week"${f.k==='week'?' checked':''}> ${esc(t('hf_week'))} <select name="fwn" aria-label="${esc(t('hf_week'))}" style="width:auto">${nOpts(1,6,f.k==='week'?f.n:3)}</select></label>
      <label class="chk"><input type="radio" name="fk" value="days"${f.k==='days'?' checked':''}> ${esc(t('hf_days'))}</label>
      <div class="rbs wdays">${[1,2,3,4,5,6,0].map(i=>`<label class="rb"><input type="checkbox" name="fd" value="${i}"${f.k==='days'&&(f.d||[]).includes(i)?' checked':''}><span>${esc(M.wd[i])}</span></label>`).join('')}</div>
      <label class="chk"><input type="radio" name="fk" value="every"${f.k==='every'?' checked':''}> ${esc(t('hf_every'))} <select name="fen" aria-label="${esc(t('hf_every'))}" style="width:auto">${nOpts(2,14,f.k==='every'?f.n:2)}</select> ${esc(t('hf_every_d'))}</label>
    </div></fieldset>`+
    `<div class="two">${field(t('h_tg_l'),`<select name="tg"><option value="">${esc(t('h_tg_no'))}</option>${[21,30,66,100,200,365].map(n=>`<option value="${n}"${+x.tg===n?' selected':''}>${n}</option>`).join('')}</select>`)}${field(t('h_rm'),`<input type="time" name="rm" value="${esc(x.rm||'')}">`)}</div>`+
    `<p class="hint">${esc(t('h_rm_h'))}</p>`+
    (h?`<div class="acts"><button type="button" class="btn danger" data-act="hDelAsk" data-id="${h.id}">${esc(t('del_hab'))}</button></div>`:''),
    fd=>{const title=String(fd.get('title')||'').trim();if(!title){document.getElementById('hTitle').focus();return false}
      const fk=String(fd.get('fk')||'day');let fq={k:fk};
      if(fk==='week')fq.n=+fd.get('fwn')||3;
      if(fk==='days'){fq.d=fd.getAll('fd').map(Number);if(!fq.d.length)fq={k:'day'}}
      if(fk==='every')fq.n=+fd.get('fen')||2;
      const patch={title,cat:String(fd.get('cat')||''),ic:String(fd.get('ic')||''),col:String(fd.get('col')||''),fq:fq.k==='day'?null:fq,tg:+fd.get('tg')||null,rm:String(fd.get('rm')||'')};
      if(patch.rm&&'Notification' in window&&Notification.permission==='default')try{Notification.requestPermission()}catch(e){}
      const apply=y=>{for(const k in patch){if(patch[k]===''||patch[k]==null)delete y[k];else y[k]=patch[k]}};
      if(h)commit(['habits'],()=>{const y=find(S().habits,h.id);if(y)apply(y)},'t_saved');
      else commit(['habits'],()=>{const y={id:uid(),title,cat:patch.cat,log:{},created:todayK()};apply(y);S().habits.push(y)},'t_hab_add')});
  const set=()=>{const fk=(document.querySelector('#shB input[name=fk]:checked')||{}).value;document.querySelectorAll('#shB .wdays input').forEach(i=>i.disabled=fk!=='days')};set();
  document.querySelectorAll('#shB input[name=fk]').forEach(i=>i.addEventListener('change',set))}

/* напоминания: только пока сайт открыт (без сервера пуш-уведомления невозможны) */
let rmT=0;
function remind(){const now=new Date(),hm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0'),tk=todayK();
  if(!('Notification' in window)||Notification.permission!=='granted')return;
  S().habits.forEach(h=>{if(h.rm!==hm||h.log[tk]||!A.isDue(h,now))return;const k='moy2027.rm.'+h.id;try{if(localStorage.getItem(k)===tk)return;localStorage.setItem(k,tk)}catch(e){}
    try{new Notification(h.title,{body:t('h_rm_body'),icon:'icon-192.png',tag:'h'+h.id})}catch(e){}})}
function startRemind(){if(rmT)return;rmT=setInterval(remind,30000);remind()}

/* ---------- обработчики ---------- */
function confirmDel(title,text,okAct,id){sheet(title,`<p>${esc(text)}</p><div class="acts" style="margin-top:16px"><button type="button" class="btn ghost" data-act="close">${esc(t('cancel'))}</button><button type="button" class="btn danger" data-act="${okAct}" data-id="${id}">${esc(t('del'))}</button></div>`)}
function act(a,b){const id=b.dataset.id,v=V();
  switch(a){
    case 'gSt':v.gst=b.dataset.s;render();return true;
    case 'gTog':v.gopen=v.gopen||{};if(v.gopen[id])delete v.gopen[id];else v.gopen[id]=1;if(v.gadd===id)v.gadd='';render();{const e=document.getElementById('g_'+id);if(e&&e.getBoundingClientRect().top<0)e.scrollIntoView({block:'start'})}return true;
    case 'gAdd':v.gadd=id;render();{const i=document.querySelector(`form.gsadd[data-g="${id}"] input`);if(i)i.focus()}return true;
    case 'gMt':commit(['goals'],()=>{const g=find(S().goals,id);if(g&&g.mt)g.mt.c=Math.max(0,(+g.mt.c||0)+ +b.dataset.d)});return true;
    case 'gDelAsk':{const g=find(S().goals,id);if(g)confirmDel(t('g_del_t'),t('g_del_p',{g:g.title}),'gDel',id);return true}
    case 'gDel':closeSheet();commit(['goals','tasks'],()=>{S().goals=S().goals.filter(g=>g.id!==id);S().tasks.forEach(x=>{if(x.goal===id)x.goal=null})},'t_goal_del');return true;
    case 'gPhDel':{const i=document.getElementById('gIm');if(i)i.value='';const p=document.getElementById('gPh');if(p){const im=p.querySelector('img');if(im)im.remove();b.remove()}return true}
    case 'hOpen':v.hd=id;render();scrollTo(0,0);return true;
    case 'hBack':v.hd='';render();return true;
    case 'hF':v.hf=b.dataset.f;render();return true;
    case 'hDelAsk':{const h=find(S().habits,id);if(h)confirmDel(t('h_del_t'),t('h_del_p',{h:h.title}),'hDel',id);return true}
    case 'hDel':closeSheet();v.hd='';commit(['habits'],()=>{S().habits=S().habits.filter(h=>h.id!==id)},'t_hab_del');return true;
  }return false}
function change(el){const ch=el.dataset.ch,v=V();
  if(ch==='gSt'){const id=el.dataset.id;commit(['goals'],()=>{const g=find(S().goals,id);if(g)g.st=el.value});return true}
  if(ch==='gCf'){v.cf=el.value;render();return true}
  if(ch==='gSort'){v.gsort=el.value;render();return true}
  if(ch==="gFile"&&el.files&&el.files[0]){const f=el.files[0];(async()=>{try{const id=await savePhoto(await shrinkImg(f));document.getElementById('gIm').value=id;const p=document.getElementById('gPh');let im=p.querySelector('img');if(!im){im=document.createElement('img');p.prepend(im)}im.src=await A.IMG.url(id)}catch(e){toast(t('g_ph_err'),false)}})();return true}
  return false}
function input(el){if(el.id!=='gQ')return false;const q=el.value.trim().toLowerCase();V().gq=q;let n=0;
  document.querySelectorAll('#app .gx').forEach(c=>{const ok=!q||c.dataset.q.includes(q);c.hidden=!ok;if(ok)n++});const e=document.querySelector('.gnone');if(e)e.hidden=n>0;return true}
function submit(f,e){if(!f.classList.contains('gsadd'))return false;e.preventDefault();const F=n=>f.elements.namedItem(n),title=F('title').value.trim();if(!title){F('title').focus();return true}
  const g=f.dataset.g;commit(['goals'],()=>{const x=find(S().goals,g);if(x)x.ms.push({id:uid(),m:+F('m').value||0,title,done:false})});const i=document.querySelector(`form.gsadd[data-g="${g}"] input`);if(i)i.focus();return true}
function after(v){loadImgs();if(v==='goals'){const q=document.getElementById('gQ');if(q&&q.value)input(q);const ng=V().newGoal;if(ng){V().newGoal='';const el=document.getElementById('g_'+ng);if(el)el.scrollIntoView({block:'center'})}}
  if(v==='habits')document.querySelectorAll('.row7.scroll').forEach(r=>r.scrollLeft=r.scrollWidth);
  if(S().habits.some(h=>h.rm))startRemind()}

A.reg('goals',{goals,habits,sheet:sheetG,hsheet:sheetH,act,change,input,submit,after,
css:`.gtt{margin:0;font:inherit}.gtog{display:block;width:100%;text-align:left;background:none;border:0;padding:0;margin:0;color:inherit;font:inherit;cursor:pointer;min-height:44px;border-radius:10px}.gtog .gmeta{display:flex}.gtog .gn{flex:1;color:var(--ink);font:600 18px/1.2 var(--fb);overflow-wrap:anywhere}.gtog:focus-visible{outline:2px solid var(--acc);outline-offset:3px}.gnx{margin-top:8px}.gnx .t small{display:block;font-size:12px;opacity:.7;font-weight:500}.gmore{margin-top:6px}.gmin .pbar{margin-top:8px}.gtool{display:flex;gap:8px;margin-top:16px;flex-wrap:wrap}.gtool input{flex:1 1 200px}.gtool select{flex:0 1 170px;width:auto}
.gims{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:-4px 0 12px}.gims button{padding:0;aspect-ratio:3/4;border-radius:12px;overflow:hidden;background:var(--line)}.gims img{width:100%;height:100%;object-fit:cover;object-position:50% 14%;display:block}
.gx{position:relative}.gx .phw,.hx .phw{margin:0 0 12px}
.gmeta{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:6px 0 2px}
.gmeta .sp{font-size:12px;font-weight:700;padding:3px 10px;border-radius:99px;background:color-mix(in srgb,var(--fill) 18%,transparent);color:var(--ink)}
.st-dream .gmeta .sp{background:color-mix(in srgb,#8a73c9 25%,transparent)}.st-done .gmeta .sp{background:color-mix(in srgb,#6f9b54 30%,transparent)}
.st-pause .gmeta .sp,.st-later .gmeta .sp{background:var(--line)}.st-pause,.st-later{opacity:.85}
.tag.late{color:var(--acc)}.tag.pr2{color:var(--acc)}
.gd{margin:8px 0 0;color:var(--mute);font-size:15px;white-space:pre-line}
.gres{margin:8px 0 0;font-family:var(--fn);font-size:calc(17px*var(--fns))}.gres span{display:block;font:600 12px var(--fb);color:var(--mute);text-transform:uppercase;letter-spacing:.04em}
.gmt{display:flex;align-items:center;gap:8px;margin-top:8px}.gmt b{flex:1;text-align:center;font:600 17px var(--fh)}.gmt .mini{font-size:20px;box-shadow:inset 0 0 0 1.5px var(--line)}
.gx .ms .m{width:auto;min-width:34px}
.gsadd{margin:10px 0 0}.gsadd select{flex:0 0 92px}
.gmap{display:inline-grid;place-items:center;text-decoration:none}.gacts{display:flex;gap:4px;align-items:center;margin-top:10px;flex-wrap:wrap}.gacts select{width:auto;flex:1 1 140px;min-height:44px}
.gx.cel{animation:gcel 1.6s ease-out}@keyframes gcel{0%{box-shadow:0 0 0 0 var(--acc)}30%{box-shadow:0 0 0 6px color-mix(in srgb,var(--acc) 60%,transparent)}100%{box-shadow:0 0 0 18px transparent}}
@media(prefers-reduced-motion:reduce){.gx.cel{animation:none}}
.gph2{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:4px 0 12px}.gph2 img{width:96px;height:72px;object-fit:cover;border-radius:10px}.gph2 label.btn{display:inline-grid;place-items:center;min-height:44px;cursor:pointer}
.two{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:0 10px}
.three{display:grid;grid-template-columns:1fr 1fr 1.2fr;gap:8px}
fieldset.fl{border:0;padding:0;margin:0 0 12px}fieldset.fl legend{padding:0;margin-bottom:6px}
.hx .gh{align-items:center;gap:10px}.hti{flex:1;display:flex;flex-direction:column;align-items:flex-start;text-align:left;padding:0;color:inherit}.hti b{font:var(--dw) calc(19px*var(--hs))/1.15 var(--fh)}.hti small{color:var(--mute);font-size:13px}
.hico{width:44px;height:44px;flex:none;border-radius:14px;display:grid;place-items:center;font-size:22px;font-weight:700;background:color-mix(in srgb,var(--hc) 22%,transparent);color:var(--hc);box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--hc) 45%,transparent)}
.hx .hd.on span{background:var(--hc);border-color:var(--hc)}.hx .hd.off{opacity:.55}
.row7.scroll{display:flex;gap:6px}.row7.scroll .hd{flex:1 1 0;min-width:36px}@media(max-width:400px){.row7.scroll .hd:first-child{display:none}}@media(max-width:350px){.row7.scroll .hd:nth-child(2){display:none}}
.htg{margin-top:10px;font-size:13px;color:var(--mute)}.htg .pbar{margin-top:4px}
.hcal{width:100%;margin-top:12px}.hsoft{width:max-content;max-width:100%;margin:14px 0;padding:8px 14px;border-radius:12px;background:#1b2350cc;color:#fff6e0}
.hdh{display:flex;align-items:center;gap:14px;margin-top:14px}.hdh .hico{width:60px;height:60px;font-size:30px;border-radius:18px}
.hstats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,130px),1fr));gap:10px;margin-top:16px}
.hsb{background:var(--card);border-radius:16px;padding:12px 14px;display:flex;flex-direction:column;gap:4px}.hsb b{font:600 24px/1 var(--fh)}.hsb b small{font:600 14px var(--fb);color:var(--mute)}.hsb span{font-size:13px;color:var(--mute)}
.heat.hg i{background:color-mix(in srgb,var(--line) 60%,transparent)}.heat.hg i.on{background:var(--hc)}.heat.hg i.mi{background:transparent;box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--hc) 40%,transparent)}.heat.hg i.fut{opacity:.25}
.hlg{display:flex;gap:14px;flex-wrap:wrap}.hlg span{display:inline-flex;align-items:center;gap:6px}.hlg i{width:12px;height:12px;border-radius:3px;display:inline-block;background:color-mix(in srgb,var(--line) 60%,transparent)}.hlg i.on{background:var(--hc)}.hlg i.mi{background:transparent;box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--hc) 40%,transparent)}
.rbs{display:flex;flex-wrap:wrap;gap:6px}.rb{position:relative}.rb input{position:absolute;opacity:0;width:1px;height:1px}
.rb span{min-width:44px;height:44px;padding:0 8px;display:grid;place-items:center;border-radius:12px;box-shadow:inset 0 0 0 1.5px var(--line);font-size:20px;cursor:pointer}
.rb input:checked+span{box-shadow:inset 0 0 0 2.5px var(--fill);background:color-mix(in srgb,var(--fill) 12%,transparent)}
.rb input:focus-visible+span{outline:3px solid var(--ink);outline-offset:2px}.rb input:disabled+span{opacity:.4}
.wdays .rb span{font-size:13px;font-weight:600}
.sw{width:22px;height:22px;border-radius:50%;display:block}.sw.auto{background:conic-gradient(#e9a93b,#d44c8a,#3d6fd1,#6f9b54,#e9a93b)}
.fqs{display:flex;flex-direction:column;gap:2px}.fqs .wdays{margin:0 0 6px 30px}`,
i18n:{
ru:{gs_dream:'Мечта',gs_plan:'Запланировано',gs_active:'В процессе',gs_pause:'На паузе',gs_done:'Выполнено',gs_later:'Отложено',g_st:'Статус',
 gp_0:'Обычный',gp_1:'Высокий',gp_2:'Главный',g_prio:'Приоритет',g_all:'Все',g_find:'Найти цель',g_nofind:'Ничего не нашлось. Попробуй другое слово.',g_nost:'В этом статусе или сфере пока пусто.',
 g_sort:'Сортировка',gso_own:'Мой порядок',g_order:'Изменить порядок',gso_due:'По дедлайну',gso_prog:'По прогрессу',gso_prio:'По приоритету',gso_new:'Сначала новые',
 g_due:'до {d} · {n} дн.',g_late:'срок был {d}',g_res:'Желаемый результат',g_next:'Следующий шаг',g_more:'Подробнее',g_less:'Свернуть',g_res_ph:'Как поймёшь, что цель достигнута?',g_steps:'Шаги',g_map:'На карту желаний',g_step:'шаг',g_step_ph:'Новый шаг',g_nom:'без месяца',
 g_tasks:'Связанные задачи: {a} из {b}',g_desc:'Описание',g_desc_ph:'Зачем тебе эта цель и что она изменит',g_mt:'Измеримый показатель',g_mt_c:'Сейчас',g_mt_t:'Цель',g_mt_u:'Ед. (км, $, книг)',
 g_start:'Начало',g_dl:'Дедлайн',g_ph_add:'Добавить фото',g_ph_ch:'Сменить фото',g_ph_err:'Не получилось сохранить фото. Попробуй другое.',
 g_del_t:'Удалить цель?',g_del_p:'«{g}» и все её шаги исчезнут. Связанные задачи останутся без цели. Отменить можно кнопкой «Вернуть» сразу после удаления.',
 g_yay:'Цель достигнута! В твоём саду выросло дерево 🌳',
 hf_day:'Каждый день',hf_week:'Раз в неделю:',hf_week_n:'{n} раз в неделю',hf_days:'По дням недели',hf_every:'Раз в',hf_every_d:'дн.',hf_every_n:'раз в {n} дн.',
 h_icon:'Иконка',h_noicon:'Без иконки',h_color:'Цвет',h_col_auto:'Цвет сферы',h_fq:'Частота',h_tg_l:'Цель в днях',h_tg_no:'Без цели',h_rm:'Напоминание',
 h_rm_h:'Напоминание приходит, только пока сайт открыт в браузере.',h_rm_body:'Время для привычки. Одна отметка, и серия растёт.',
 h_tg:'Цель: {a} из {b} дней',h_tg_s:'до цели',h_cal:'Календарь за год',h_cal_p:'Каждая клетка — день. Заливка: сделано. Рамка: день по плану, который можно было отметить.',
 h_l_on:'сделано',h_l_mi:'по плану',h_l_rest:'вне плана',h_w:'за неделю',h_m:'за месяц',h_y:'за год',h_reg:'регулярность',h_best:'самая длинная серия',h_tot:'всего отметок',h_streak_w:'серия недель',
 h_all:'Все',h_today:'По плану сегодня',h_soft:'Один пропуск серию не обнуляет. История остаётся навсегда.',
 h_del_t:'Удалить привычку?',h_del_p:'«{h}» и вся её история исчезнут. Отменить можно кнопкой «Вернуть» сразу после удаления.'},
uz:{gs_dream:'Orzu',gs_plan:'Rejada',gs_active:'Jarayonda',gs_pause:'Pauzada',gs_done:'Bajarildi',gs_later:'Keyinga qoldirildi',g_st:'Holat',
 gp_0:'Oddiy',gp_1:'Yuqori',gp_2:'Eng muhim',g_prio:'Ustuvorlik',g_all:'Hammasi',g_find:'Maqsadni topish',g_nofind:'Hech narsa topilmadi. Boshqa soʻz bilan urinib koʻring.',g_nost:'Bu holat yoki sohada hozircha boʻsh.',
 g_sort:'Saralash',gso_own:'Mening tartibim',g_order:'Tartibni oʻzgartirish',gso_due:'Muddat boʻyicha',gso_prog:'Progress boʻyicha',gso_prio:'Ustuvorlik boʻyicha',gso_new:'Avval yangilari',
 g_due:'{d} gacha · {n} kun',g_late:'muddat {d} edi',g_res:'Kutilgan natija',g_next:'Keyingi qadam',g_more:'Batafsil',g_less:'Yigʻish',g_res_ph:'Maqsadga erishganingizni qanday bilasiz?',g_steps:'Qadamlar',g_map:'Orzular xaritasiga',g_step:'qadam',g_step_ph:'Yangi qadam',g_nom:'oysiz',
 g_tasks:'Bogʻlangan vazifalar: {b} tadan {a}',g_desc:'Tavsif',g_desc_ph:'Bu maqsad sizga nima uchun kerak va nimani oʻzgartiradi',g_mt:'Oʻlchanadigan koʻrsatkich',g_mt_c:'Hozir',g_mt_t:'Maqsad',g_mt_u:'Birlik (km, $, kitob)',
 g_start:'Boshlanish',g_dl:'Muddat',g_ph_add:'Rasm qoʻshish',g_ph_ch:'Rasmni almashtirish',g_ph_err:'Rasmni saqlab boʻlmadi. Boshqasini sinab koʻring.',
 g_del_t:'Maqsad oʻchirilsinmi?',g_del_p:'«{g}» va uning barcha qadamlari yoʻqoladi. Bogʻlangan vazifalar maqsadsiz qoladi. Oʻchirgandan keyin «Qaytarish» tugmasi bilan bekor qilish mumkin.',
 g_yay:'Maqsadga erishildi! Bogʻingizda daraxt oʻsdi 🌳',
 hf_day:'Har kuni',hf_week:'Haftasiga:',hf_week_n:'haftasiga {n} marta',hf_days:'Hafta kunlari boʻyicha',hf_every:'Har',hf_every_d:'kunda',hf_every_n:'har {n} kunda',
 h_icon:'Belgi',h_noicon:'Belgisiz',h_color:'Rang',h_col_auto:'Soha rangi',h_fq:'Takrorlanish',h_tg_l:'Kunlardagi maqsad',h_tg_no:'Maqsadsiz',h_rm:'Eslatma',
 h_rm_h:'Eslatma faqat sayt brauzerda ochiq turganda keladi.',h_rm_body:'Odat vaqti. Bitta belgi va seriya oʻsadi.',
 h_tg:'Maqsad: {b} kundan {a}',h_tg_s:'maqsadgacha',h_cal:'Yillik kalendar',h_cal_p:'Har bir katak bir kun. Toʻla: bajarilgan. Ramka: reja boʻyicha belgilash mumkin boʻlgan kun.',
 h_l_on:'bajarildi',h_l_mi:'reja boʻyicha',h_l_rest:'rejadan tashqari',h_w:'hafta davomida',h_m:'oy davomida',h_y:'yil davomida',h_reg:'muntazamlik',h_best:'eng uzun seriya',h_tot:'jami belgilar',h_streak_w:'haftalar seriyasi',
 h_all:'Hammasi',h_today:'Bugun rejada',h_soft:'Bitta oʻtkazib yuborish seriyani nolga tushirmaydi. Tarix abadiy saqlanadi.',
 h_del_t:'Odat oʻchirilsinmi?',h_del_p:'«{h}» va uning butun tarixi yoʻqoladi. Oʻchirgandan keyin «Qaytarish» tugmasi bilan bekor qilish mumkin.'}
}});
})(self.M27);
