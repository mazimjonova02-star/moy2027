/* Мой 2027 · модуль «Год»: кварталы, месяцы, недели.
   Грузится лениво при первом заходе на «Год», работает через мост self.M27.
   Данные: S.plan = {q:{1..4:{name,theme,g:[id,id,id],todo:[{id,t,done}],res,sum}},
                     m:{1..12:{focus,ev:[{id,d,t}],todo:[{id,t,done}],sum}},
                     w:{<ключ понедельника>:{p0,p1,p2,note}}}
   Задачи недели — обычные S.tasks с датой (видны и на «Сегодня»), у задачи есть goal и p (важная). */
(function(A){
const {t,esc,key,parse,addDays,todayK,weekStart,fmtDay,commit,quiet,render,ck,find,goalTag,taskTxt}=A;
const Y=A.YEAR,D=()=>A.D(),S=()=>A.S,V=()=>A.V;
const now=()=>new Date();
const curQ=()=>{const n=now();return n.getFullYear()===Y?Math.floor(n.getMonth()/3)+1:1};
const curM=()=>{const n=now();return n.getFullYear()===Y?n.getMonth()+1:1};
const qd=q=>S().plan.q[q]||{},md=m=>S().plan.m[m]||{};
const mKey=(m,d)=>key(new Date(Y,m-1,d));
const dim=m=>new Date(Y,m,0).getDate();
const qRange=q=>[mKey(q*3-2,1),mKey(q*3,dim(q*3))];
const inR=(k,[a,b])=>k>=a&&k<=b;
const mRange=m=>[mKey(m,1),mKey(m,dim(m))];
const pct=x=>Math.round(x*100)+'%';
const bar=(p,c)=>`<div class="pbar"><i style="width:${Math.round(p*100)}%${c?';background:'+esc(c):''}"></i></div>`;

function setP(path,v){const ks=path.split('.');let o=S().plan;for(let i=0;i<ks.length-1;i++)o=o[ks[i]]||(o[ks[i]]={});const k=ks[ks.length-1];if(v)o[k]=v;else delete o[k]}
function arrP(path){const ks=path.split('.');let o=S().plan;for(let i=0;i<ks.length-1;i++)o=o[ks[i]]||(o[ks[i]]={});const k=ks[ks.length-1];if(!Array.isArray(o[k]))o[k]=[];return o[k]}
function getP(path){return path.split('.').reduce((o,k)=>o&&o[k],S().plan)}

function qProg(q){const d=qd(q),parts=[],r=qRange(q);
  const gs=(d.g||[]).map(id=>S().goals.find(g=>g.id===id)).filter(Boolean);if(gs.length)parts.push(gs.reduce((a,g)=>a+A.gProg(g),0)/gs.length);
  const td=d.todo||[];if(td.length)parts.push(td.filter(x=>x.done).length/td.length);
  const ts=S().tasks.filter(x=>inR(x.date,r));if(ts.length)parts.push(ts.filter(x=>x.done).length/ts.length);
  return parts.length?parts.reduce((a,b)=>a+b,0)/parts.length:0}

const inp=(path,ph,lab,extra='')=>`<input class="pli" data-ch="pl" data-p="${path}" id="pl_${path.replace(/\./g,'_')}" value="${esc(getP(path)||'')}" placeholder="${esc(ph)}" aria-label="${esc(lab)}" autocomplete="off" maxlength="120"${extra}>`;
const area=(path,ph,lab)=>`<textarea class="pta" data-ch="pl" data-p="${path}" rows="4" placeholder="${esc(ph)}" aria-label="${esc(lab)}" maxlength="3000">${esc(getP(path)||'')}</textarea>`;
function todoH(path,ph){const L=getP(path)||[],dn=L.filter(x=>x.done).length;
  return `<form class="add pladd" data-p="${path}"><input name="t" placeholder="${esc(ph)}" aria-label="${esc(ph)}" autocomplete="off" maxlength="140"><button class="btn" type="submit">${esc(t('add'))}</button></form>
  ${L.length?`<ul class="list">${L.map(x=>`<li class="it${x.done?' done':''}">${ck(x.done,`data-act="plTodo" data-p="${path}" data-id="${x.id}"`,x.t)}<div class="t">${esc(x.t)}</div><button type="button" class="mini" data-act="plDel" data-p="${path}" data-id="${x.id}" aria-label="${esc(t('del'))}">✕</button></li>`).join('')}</ul><p class="hint" style="margin-top:6px">${dn}/${L.length}</p>`:''}`}
const hero=(k,h,sub,p,tabs)=>`<section class="hero"><div class="wrap"><p class="sub" style="margin:0">${esc(k)}</p><h1>${esc(h)}</h1>${sub?`<p class="sub">${esc(sub)}</p>`:''}${p!=null?`<div class="yb" aria-hidden="true"><i style="width:${Math.round(p*100)}%"></i></div>`:''}</div></section>${tabs}`;
const goalOpts=sel=>`<option value="">${esc(t('pl_pick'))}</option>`+S().goals.map(g=>`<option value="${esc(g.id)}"${g.id===sel?' selected':''}>${esc(g.title)}</option>`).join('');

/* ---------- кварталы ---------- */
function vQ(tabs){const v=V(),q=v.yq||curQ(),d=qd(q),M=D(),ms=[q*3-2,q*3-1,q*3],p=qProg(q),r=qRange(q);
  const chips=`<div class="chips light scroll">${[1,2,3,4].map(i=>`<button type="button" class="chip${i===q?' on':''}" data-act="plQ" data-q="${i}">Q${i}${qd(i).name?' · '+esc(qd(i).name):''}</button>`).join('')}</div>`;
  const g3=[0,1,2].map(i=>{const id=(d.g||[])[i],g=id&&S().goals.find(x=>x.id===id);
    return `<li class="it pgr"><span class="pn">${i+1}</span><div class="t"><select data-ch="plg" data-q="${q}" data-i="${i}" aria-label="${esc(t('pl_goals3'))} ${i+1}">${goalOpts(g?id:'')}</select>${g?bar(A.gProg(g),A.cat(g.cat).color):''}</div>${g?`<b class="pp">${pct(A.gProg(g))}</b>`:''}</li>`}).join('');
  const ts=S().tasks.filter(x=>inR(x.date,r));
  return hero('Q'+q+' · '+M.months[ms[0]-1]+' — '+M.months[ms[2]-1],d.name||t('pl_q_def',{q}),d.theme||'',p,tabs)+`<div class="wrap">${chips}
  <div class="grid g2">
    <section class="card"><h2>${esc(t('pl_name'))}<span>${esc(t('pl_prog'))} ${pct(p)}</span></h2>
      <label class="fl">${esc(t('pl_name'))}${inp(`q.${q}.name`,t('pl_name_ph'),t('pl_name'))}</label>
      <label class="fl">${esc(t('pl_theme'))}${inp(`q.${q}.theme`,t('pl_theme_ph'),t('pl_theme'))}</label></section>
    <section class="card"><h2>${esc(t('pl_goals3'))}</h2><ul class="list">${g3}</ul>
      <div class="acts" style="margin-top:10px"><button type="button" class="btn ghost" data-act="addGoal">${esc(t('pl_newg'))}</button></div></section>
    <section class="card"><h2>${esc(t('pl_todo'))}</h2>${todoH(`q.${q}.todo`,t('pl_todo_q'))}
      ${ts.length?`<p class="hint">${esc(t('pl_cal',{a:ts.filter(x=>x.done).length,b:ts.length}))}</p>`:''}</section>
    <section class="card"><h2>${esc(t('pl_res'))}</h2>${area(`q.${q}.res`,t('pl_res_ph'),t('pl_res'))}</section>
    <section class="card"><h2>${esc(t('pl_mons'))}</h2><div class="qms">${ms.map(m=>{const md_=md(m);return `<button type="button" class="qm" data-act="plMo" data-m="${m}"><b>${esc(M.months[m-1])}</b><small>${esc(md_.focus||t('pl_nofocus'))}</small></button>`}).join('')}</div></section>
    <section class="card"><h2>${esc(t('pl_sum'))}</h2>${area(`q.${q}.sum`,t('pl_sum_ph'),t('pl_sum'))}</section>
  </div></div>`}

/* ---------- месяц ---------- */
function vM(tabs){const v=V(),m=v.ym||curM(),d=md(m),M=D(),r=mRange(m),tk=todayK();
  const chips=`<div class="chips light scroll" id="plMs">${M.mshort.map((x,i)=>`<button type="button" class="chip${i+1===m?' on':''}" data-act="plMo" data-m="${i+1}">${esc(x)}</button>`).join('')}</div>`;
  const steps=[];S().goals.forEach(g=>g.ms.filter(s=>s.m===m).forEach(s=>steps.push([g,s])));
  const ev=(d.ev||[]).slice().sort((a,b)=>a.d-b.d);
  const ts=S().tasks.filter(x=>inR(x.date,r));
  const first=new Date(Y,m-1,1),last=new Date(Y,m-1,dim(m)),td=parse(tk);
  const el=td<first?0:td>last?dim(m):td.getDate();
  const habs=S().habits.map(h=>{let n=0;for(let i=1;i<=dim(m);i++)if(h.log[mKey(m,i)])n++;return[h,n]});
  const dayOpts=Array.from({length:dim(m)},(_,i)=>`<option value="${i+1}">${i+1}</option>`).join('');
  const mq=Math.ceil(m/3);
  return hero(M.months[m-1]+' '+Y+' · Q'+mq,d.focus||M.months[m-1],d.focus?'':t('pl_focus_e'),null,tabs)+`<div class="wrap">${chips}
  <div class="grid g2">
    <section class="card"><h2>${esc(t('pl_focus'))}</h2>${inp(`m.${m}.focus`,t('pl_focus_ph'),t('pl_focus'))}</section>
    <section class="card"><h2>${esc(t('pl_mgoals'))}<span>${steps.filter(x=>x[1].done).length}/${steps.length}</span></h2>
      ${steps.length?`<ul class="list">${steps.map(([g,s])=>`<li class="it${s.done?' done':''}">${ck(s.done,`data-act="ms" data-g="${g.id}" data-id="${s.id}"`,s.title)}<div class="t">${esc(s.title)}<br>${goalTag(g.id)}</div></li>`).join('')}</ul>`:`<p class="hint">${esc(t('pl_mgoals_e'))}</p><div class="acts" style="margin-top:10px"><a class="btn ghost" href="#goals">${esc(t('nav_goals'))}</a></div>`}</section>
    <section class="card"><h2>${esc(t('pl_ev'))}</h2>
      <form class="add plev" data-m="${m}"><select name="d" aria-label="${esc(t('pl_day'))}" style="flex:0 0 76px">${dayOpts}</select><input name="t" placeholder="${esc(t('pl_ev_ph'))}" aria-label="${esc(t('pl_ev'))}" autocomplete="off" maxlength="120"><button class="btn" type="submit">${esc(t('add'))}</button></form>
      ${ev.length?`<ul class="list">${ev.map(x=>`<li class="it"><span class="evd"><b>${x.d}</b>${esc(M.mshort[m-1])}</span><div class="t">${esc(x.t)}</div><button type="button" class="mini" data-act="plEvDel" data-m="${m}" data-id="${x.id}" aria-label="${esc(t('del'))}">✕</button></li>`).join('')}</ul>`:''}</section>
    <section class="card"><h2>${esc(t('pl_todo'))}</h2>${todoH(`m.${m}.todo`,t('pl_todo_m'))}
      <p class="hint">${esc(t('pl_cal',{a:ts.filter(x=>x.done).length,b:ts.length}))}</p></section>
    <section class="card bars"><h2>${esc(t('pl_hab'))}</h2>${habs.length?habs.map(([h,n])=>`<div class="br"><span>${esc(h.title)}</span><b>${esc(t('pl_hab_n',{a:n,b:el||dim(m)}))}</b><div class="track"><i style="width:${el?Math.min(100,n/el*100):0}%;background:${esc(A.cat(h.cat).color)}"></i></div></div>`).join(''):`<p class="hint">${esc(t('habits_none'))}</p>`}</section>
    <section class="card"><h2>${esc(t('pl_msum'))}</h2>${area(`m.${m}.sum`,t('pl_sum_ph'),t('pl_msum'))}</section>
  </div></div>`}

/* ---------- неделя ---------- */
function vW(tabs){const v=V(),M=D(),tk=todayK(),ws=v.yw?parse(v.yw):weekStart(now()),wk=key(ws),d=S().plan.w[wk]||{};
  const days=Array.from({length:7},(_,i)=>addDays(ws,i)),ks=days.map(key),we=ks[6];
  const all=S().tasks.filter(x=>x.date>=ks[0]&&x.date<=we),dn=all.filter(x=>x.done).length;
  const over=all.filter(x=>!x.done&&x.date<tk);
  const label=`${fmtDay(days[0])} — ${fmtDay(days[6])}`;
  const goals=S().goals.filter(g=>!A.goalDone(g));
  const isNow=wk===key(weekStart(now()));
  const dayH=(dd,k)=>{const ts=all.filter(x=>x.date===k).sort((a,b)=>(b.p||0)-(a.p||0)||a.done-b.done);
    return `<section class="card dy${k===tk?' now':''}"><h2><button type="button" class="dyh" data-act="moGo" data-k="${k}">${esc(M.wdl[dd.getDay()])}<small>${esc(fmtDay(dd))}</small></button><span>${ts.filter(x=>x.done).length}/${ts.length}</span></h2>
    ${ts.length?`<ul class="list">${ts.map(x=>`<li class="it${x.done?' done':''}">${ck(x.done,`data-act="task" data-id="${x.id}"`,x.title)}${taskTxt(x)}</li>`).join('')}</ul>`:`<p class="hint">${esc(t('pl_free'))}</p>`}</section>`};
  return hero(t('yt_w'),label,t('pl_wdone',{a:dn,b:all.length}),all.length?dn/all.length:null,tabs)+`<div class="wrap">
  <div class="wnav"><button type="button" class="btn ghost" data-act="plWk" data-d="-1" aria-label="${esc(t('pl_prev'))}">←</button><button type="button" class="btn ghost"${isNow?' disabled':''} data-act="plWk" data-d="0">${esc(t('pl_now'))}</button><button type="button" class="btn ghost" data-act="plWk" data-d="1" aria-label="${esc(t('pl_next'))}">→</button></div>
  <div class="grid g2">
    <section class="card"><h2>${esc(t('pl_pri'))}</h2>${[0,1,2].map(i=>`<div class="it pgr"><span class="pn">${i+1}</span>${inp(`w.${wk}.p${i}`,t('pl_pri_ph',{n:i+1}),t('pl_pri')+' '+(i+1))}</div>`).join('')}</section>
    <section class="card"><h2>${esc(t('pl_wadd'))}</h2>
      <form class="plwk" data-w="${wk}"><input name="t" id="plWkT" placeholder="${esc(t('task_ph'))}" aria-label="${esc(t('task_l'))}" autocomplete="off" maxlength="140">
      <div class="add" style="margin:8px 0 0"><select name="d" aria-label="${esc(t('pl_day'))}">${days.map((dd,i)=>`<option value="${ks[i]}"${ks[i]===tk?' selected':''}>${esc(M.wd[dd.getDay()])} ${dd.getDate()}</option>`).join('')}</select><select name="g" aria-label="${esc(t('goal_l2'))}"><option value="">${esc(t('no_goal'))}</option>${goals.map(g=>`<option value="${esc(g.id)}">${esc(g.title)}</option>`).join('')}</select></div>
      <div class="add" style="margin:8px 0 0;align-items:center"><label class="chk"><input type="checkbox" name="p"> ${esc(t('prio_l'))}</label><button class="btn" type="submit" style="margin-left:auto">${esc(t('add'))}</button></div></form></section>
  </div>
  <div class="wk">${days.map((dd,i)=>dayH(dd,ks[i])).join('')}</div>
  <div class="grid g2">
    ${over.length?`<section class="card"><h2>${esc(t('pl_undone'))}<span>${over.length}</span></h2><ul class="list">${over.map(x=>`<li class="it"><div class="t">${esc(x.title)}<br><span class="tag">${esc(fmtDay(parse(x.date)))}</span> ${goalTag(x.goal)}</div></li>`).join('')}</ul><button type="button" class="btn ghost long" style="margin-top:10px;width:100%" data-act="plPull" data-w="${wk}">${esc(t('pl_pull'))}</button></section>`:''}
    <section class="card"><h2>${esc(t('pl_note'))}</h2>${area(`w.${wk}.note`,t('pl_note_ph'),t('pl_note'))}</section>
  </div></div>`}

/* ---------- обзор года (над прежней картой) ---------- */
function overview(){const M=D(),tk=todayK(),cq=curQ();
  const qs=[1,2,3,4].map(q=>{const d=qd(q),p=qProg(q),gs=(d.g||[]).filter(id=>S().goals.some(g=>g.id===id)).length;
    return `<button type="button" class="qc${q===cq&&now().getFullYear()===Y?' cur':''}" data-act="plQ" data-q="${q}"><span class="k">Q${q} · ${esc(M.mshort[q*3-3])}–${esc(M.mshort[q*3-1])}</span><b>${esc(d.name||t('pl_q_def',{q}))}</b><small>${esc(d.theme||t('pl_q_e'))}</small>${bar(p)}<small>${pct(p)}${gs?' · '+esc(t('pl_qg',{n:gs})):''}</small></button>`}).join('');
  const evs=[];for(let m=1;m<=12;m++)(md(m).ev||[]).forEach(x=>evs.push([mKey(m,x.d),x.t,m,x.d]));evs.sort((a,b)=>a[0]<b[0]?-1:1);
  const up=evs.filter(x=>x[0]>=tk).slice(0,5),shown=up.length?up:evs.slice(-5);
  const top=S().goals.filter(g=>!A.goalDone(g)).sort((a,b)=>A.gProg(b)-A.gProg(a)).slice(0,5);
  const wm=Array(12).fill(0);S().wins.forEach(w=>{const d=parse(w.date);if(d.getFullYear()===Y)wm[d.getMonth()]++});const wx=Math.max(1,...wm);
  return `<div class="wrap"><section class="sec"><h2>${esc(t('pl_qs'))}</h2><div class="qs">${qs}</div></section>
  <div class="grid">
    <section class="card bars"><h2>${esc(t('pl_mg'))}<span>${S().goals.length}</span></h2>${top.length?top.map(g=>`<div class="br"><span>${esc(g.title)}</span><b>${pct(A.gProg(g))}</b><div class="track"><i style="width:${Math.round(A.gProg(g)*100)}%;background:${esc(A.cat(g.cat).color)}"></i></div></div>`).join(''):`<p class="hint">${esc(t('no_goals'))}</p>`}</section>
    <section class="card"><h2>${esc(t('pl_evy'))}</h2>${shown.length?`<ul class="list">${shown.map(([k,tx,m,d])=>`<li class="it"><span class="evd"><b>${d}</b>${esc(M.mshort[m-1])}</span><div class="t">${esc(tx)}</div></li>`).join('')}</ul>`:`<p class="hint">${esc(t('pl_noev'))}</p>`}</section>
    <section class="card"><h2>${esc(t('pl_wins'))}<span>${wm.reduce((a,b)=>a+b,0)}</span></h2>${wm.some(Boolean)?`<div class="wm" role="img" aria-label="${esc(t('pl_wins'))}">${wm.map((n,i)=>`<div><i style="height:${n/wx*100}%"></i><b>${n||''}</b><span>${esc(M.mshort[i].slice(0,3))}</span></div>`).join('')}</div>`:`<p class="hint">${esc(t('pl_nowins'))}</p>`}</section>
  </div></div>`}

function view(tab,tabs){return tab==='q'?vQ(tabs):tab==='m'?vM(tabs):vW(tabs)}

function act(a,b){const id=b.dataset.id,v=V();
  switch(a){
    case 'plQ':v.yq=+b.dataset.q;v.yt='q';render();scrollTo(0,0);return true;
    case 'plMo':v.ym=+b.dataset.m;v.yt='m';render();return true;
    case 'plWk':{const d=+b.dataset.d,base=v.yw?parse(v.yw):weekStart(now());v.yw=d?key(addDays(base,7*d)):key(weekStart(now()));render();return true}
    case 'plTodo':v.pop=id;commit(['plan'],()=>{const x=arrP(b.dataset.p).find(y=>y.id===id);if(x)x.done=!x.done});return true;
    case 'plDel':commit(['plan'],()=>{const L=arrP(b.dataset.p),i=L.findIndex(y=>y.id===id);if(i>=0)L.splice(i,1)},'t_saved');return true;
    case 'plEvDel':commit(['plan'],()=>{const L=arrP('m.'+b.dataset.m+'.ev'),i=L.findIndex(y=>y.id===id);if(i>=0)L.splice(i,1)});return true;
    case 'plPull':{const tk=todayK(),ws=b.dataset.w,we=key(addDays(parse(ws),6));commit(['tasks'],()=>S().tasks.forEach(x=>{if(!x.done&&x.date>=ws&&x.date<=we&&x.date<tk)x.date=tk}),'t_pulled');return true}
  }
  return false}

function change(el){const ch=el.dataset.ch;
  if(ch==='pl'){const v=el.value.trim();quiet(['plan'],()=>setP(el.dataset.p,v));return true}
  if(ch==='plg'){const q=el.dataset.q,i=+el.dataset.i;commit(['plan'],()=>{const g=arrP('q.'+q+'.g');while(g.length<3)g.push(null);g[i]=el.value||null});return true}
  return false}

function submit(f,e){const F=n=>f.elements.namedItem(n);
  if(f.classList.contains('pladd')){e.preventDefault();const tx=F('t').value.trim();if(!tx){F('t').focus();return true}
    commit(['plan'],()=>arrP(f.dataset.p).push({id:A.uid(),t:tx,done:false}));const i=document.querySelector(`form.pladd[data-p="${f.dataset.p}"] input`);if(i)i.focus();return true}
  if(f.classList.contains('plev')){e.preventDefault();const tx=F('t').value.trim();if(!tx){F('t').focus();return true}
    commit(['plan'],()=>arrP('m.'+f.dataset.m+'.ev').push({id:A.uid(),d:+F('d').value||1,t:tx}),'t_saved');return true}
  if(f.classList.contains('plwk')){e.preventDefault();const tx=F('t').value.trim();if(!tx){F('t').focus();return true}
    const c=(S().goals.find(g=>g.id===F('g').value)||{}).cat||(S().cats[0]&&S().cats[0].id)||'';
    commit(['tasks'],()=>S().tasks.push({id:A.uid(),title:tx,cat:c,date:F('d').value,done:false,doneAt:null,goal:F('g').value||null,p:F('p').checked?1:0}));
    const i=document.getElementById('plWkT');if(i)i.focus();return true}
  return false}

A.reg('plan',{view,overview,act,change,submit,
css:`.qs{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr))}
.qc{display:flex;flex-direction:column;align-items:stretch;gap:4px;text-align:left;background:var(--card);color:var(--ink);border-radius:var(--r);padding:12px 14px;min-height:0}
.qc .k{font-size:12px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;color:var(--mute)}
.qc b{font:var(--dw) calc(19px*var(--hs))/1.15 var(--fh)}.qc small{color:var(--mute);font-size:13px;line-height:1.3}
.qc .pbar{margin:6px 0 2px}.qc.cur{box-shadow:inset 0 0 0 2px var(--acc)}
.pli{border:0;border-bottom:1.5px solid var(--line);border-radius:0;background:none;padding:8px 0}
.pli:focus-visible{outline:0;border-bottom-color:var(--fill)}
.pta{min-height:110px;resize:vertical;line-height:1.5;font-family:var(--fn);font-size:calc(17px*var(--fns));background:color-mix(in srgb,var(--line) 25%,var(--card));border-color:transparent}
.pgr{align-items:center}.pgr .pn{width:28px;height:28px;flex:none;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:13px;background:var(--line);color:var(--ink)}
.pgr .t select{margin-bottom:6px}.pgr .pp{font-size:14px;min-width:42px;text-align:right}
.qms{display:grid;gap:8px}.qm{display:flex;flex-direction:column;align-items:flex-start;text-align:left;padding:10px 14px;border-radius:14px;box-shadow:inset 0 0 0 1.5px var(--line)}
.qm small{color:var(--mute);font-size:13px}
.evd{flex:none;width:46px;display:flex;flex-direction:column;align-items:center;line-height:1.1;font-size:12px;color:var(--mute);text-transform:lowercase}.evd b{font:600 20px var(--fh);color:var(--ink)}
.wnav{display:flex;gap:8px;margin-top:16px}.wnav .btn{min-width:52px;background:var(--card)}.wnav .btn[disabled]{opacity:.5}
.wk{display:grid;gap:12px;margin-top:16px;grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr))}
.dy h2{margin-bottom:6px}.dy.now{box-shadow:inset 0 0 0 2px var(--acc)}
.dyh{display:flex;flex-direction:column;align-items:flex-start;text-align:left;font:inherit;padding:0;min-height:44px;color:inherit}.dyh small{font:600 13px var(--fb);color:var(--mute)}
.chk{display:inline-flex;align-items:center;gap:8px;font-size:14px;min-height:44px;cursor:pointer}.chk input{width:22px;min-height:22px;flex:none}
.wm{display:grid;grid-template-columns:repeat(12,1fr);gap:4px;height:120px;align-items:end}
.wm div{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:3px}
.wm i{display:block;width:100%;min-height:3px;border-radius:5px 5px 2px 2px;background:var(--fill)}
.wm b{font-size:11px;color:var(--mute);min-height:14px}.wm span{font-size:10px;color:var(--mute)}`,
i18n:{
ru:{pl_q_def:'Квартал {q}',pl_q_e:'Тема ещё не выбрана',pl_qg:'целей: {n}',pl_name:'Название и тема',pl_theme:'Тема',pl_name_ph:'Например: квартал здоровья',pl_theme_ph:'О чём эти три месяца?',
 pl_goals3:'Три главные цели',pl_pick:'Выбрать цель',pl_newg:'Новая цель',pl_todo:'Задачи',pl_todo_q:'Что сделать за квартал',pl_todo_m:'Что сделать за месяц',
 pl_res:'Желаемые результаты',pl_res_ph:'Что изменится, если всё получится?',pl_sum:'Итоги квартала',pl_msum:'Итоги месяца',pl_sum_ph:'Что получилось, что было трудно, что берёшь с собой дальше',
 pl_prog:'прогресс',pl_mons:'Месяцы квартала',pl_nofocus:'фокус не задан',pl_focus:'Главный фокус',pl_focus_ph:'Одна мысль на весь месяц',pl_focus_e:'Задай главный фокус месяца, и он будет здесь.',
 pl_mgoals:'Шаги целей на месяц',pl_mgoals_e:'Здесь появятся шаги целей, привязанные к этому месяцу.',pl_ev:'Важные события',pl_ev_ph:'День рождения, поездка, экзамен',pl_day:'День',
 pl_cal:'В календаре: {a} из {b} задач выполнено',pl_hab:'Привычки за месяц',pl_hab_n:'{a} / {b}',pl_prev:'Предыдущая неделя',pl_next:'Следующая неделя',pl_now:'Эта неделя',
 pl_pri:'Приоритеты недели',pl_pri_ph:'Приоритет {n}',pl_wadd:'Задача на неделю',pl_undone:'Не выполнено',pl_pull:'Перенести на сегодня',pl_note:'Заметки',pl_note_ph:'Мысли и идеи недели',
 pl_wdone:'Выполнено {a} из {b}',pl_free:'Свободный день',pl_qs:'Кварталы',pl_evy:'Ближайшие события',pl_mg:'Главные цели',pl_wins:'Победы по месяцам',pl_nowins:'Побед в 2027 пока нет. Записывай их в «Саду», и здесь вырастет график.',pl_noev:'Событий пока нет. Добавь их во вкладке «Месяц».'},
uz:{pl_q_def:'{q}-chorak',pl_q_e:'Mavzu hali tanlanmagan',pl_qg:'maqsadlar: {n}',pl_name:'Nomi va mavzusi',pl_theme:'Mavzu',pl_name_ph:'Masalan: salomatlik choragi',pl_theme_ph:'Bu uch oy nima haqida?',
 pl_goals3:'Uchta asosiy maqsad',pl_pick:'Maqsadni tanlang',pl_newg:'Yangi maqsad',pl_todo:'Vazifalar',pl_todo_q:'Chorakda nima qilish kerak',pl_todo_m:'Oyda nima qilish kerak',
 pl_res:'Kutilgan natijalar',pl_res_ph:'Hammasi chiqsa, nima oʻzgaradi?',pl_sum:'Chorak yakunlari',pl_msum:'Oy yakunlari',pl_sum_ph:'Nima chiqdi, nima qiyin boʻldi, keyinga nimani olasiz',
 pl_prog:'progress',pl_mons:'Chorak oylari',pl_nofocus:'diqqat belgilanmagan',pl_focus:'Asosiy diqqat',pl_focus_ph:'Butun oy uchun bitta fikr',pl_focus_e:'Oyning asosiy diqqatini yozing, u shu yerda turadi.',
 pl_mgoals:'Oy uchun maqsad qadamlari',pl_mgoals_e:'Bu yerda shu oyga bogʻlangan maqsad qadamlari chiqadi.',pl_ev:'Muhim voqealar',pl_ev_ph:'Tugʻilgan kun, safar, imtihon',pl_day:'Kun',
 pl_cal:'Kalendarda: {b} tadan {a} ta vazifa bajarildi',pl_hab:'Oy davomidagi odatlar',pl_hab_n:'{a} / {b}',pl_prev:'Oldingi hafta',pl_next:'Keyingi hafta',pl_now:'Shu hafta',
 pl_pri:'Hafta ustuvorliklari',pl_pri_ph:'{n}-ustuvorlik',pl_wadd:'Haftaga vazifa',pl_undone:'Bajarilmagan',pl_pull:'Bugunga koʻchirish',pl_note:'Eslatmalar',pl_note_ph:'Hafta fikrlari va gʻoyalari',
 pl_wdone:'{b} tadan {a} ta bajarildi',pl_free:'Boʻsh kun',pl_qs:'Choraklar',pl_evy:'Yaqin voqealar',pl_mg:'Asosiy maqsadlar',pl_wins:'Oylar boʻyicha gʻalabalar',pl_nowins:'2027-yilda hali gʻalabalar yoʻq. Ularni «Bogʻ»da yozing, bu yerda grafik paydo boʻladi.',pl_noev:'Hozircha voqealar yoʻq. Ularni «Oy» boʻlimida qoʻshing.'}
}});
})(self.M27);
