/* Мой 2027 · модуль «Цели: год → месяц → день» (18.12). Грузится лениво на экране «Цели».
   Данные прежние: цель года = goal, шаг месяца = goal.ms[{m 1..12}], дело дня = task{goal,date}.
   Новое (всё необязательное): prefs.lb — блоки экрана ['table','prog',...]; goal.nosplit — не предлагать «разложить»;
   goal.nofc — не предлагать прогноз; habit.goal — привычка, созданная из плана цели. */
(function(A){
const {t,esc,key,parse,addDays,todayK,uid,fmtDay,commit,render,sheet,closeSheet,field,toast,find,cat,ck,pad}=A;
const S=()=>A.S,V=()=>A.V,D=()=>A.D(),Y=A.YEAR;
const BL=['table','prog','months','pace','ring','days','mood','habits'];
const blocks=()=>{const b=S().prefs.lb;return Array.isArray(b)?b.filter(x=>BL.includes(x)):['table']};
const setBlocks=b=>commit(['prefs'],()=>{S().prefs.lb=b});
const goals=()=>S().goals.filter(g=>g.st!=='dream');
const now=()=>new Date(),curM=()=>{const n=now();return n.getFullYear()===Y?n.getMonth()+1:n.getFullYear()<Y?1:12};
const ym=m=>Y+'-'+pad(m);
const gTasks=g=>S().tasks.filter(x=>x.goal===g.id);
const pc=x=>Math.round(x*100);
const svgI=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC={sort:'<path d="M10 6h11M10 12h11M10 18h11M5 19V5M3 7l2-2 2 2"/>',plus:'<path d="M12 5v14M5 12h14"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M17.5 14v7M14 17.5h7"/>',bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',up:'<path d="M15 18l-6-6 6-6"/>'};

/* ---------- расчёты ---------- */
function monthStat(g,m){const ms=g.ms.filter(x=>x.m===m),tk=gTasks(g).filter(x=>(x.date||'').slice(0,7)===ym(m));
  return{n:ms.length,d:ms.filter(x=>x.done).length,tn:tk.length,td:tk.filter(x=>x.done).length}}
function perMonth(){const r=[];for(let m=1;m<=12;m++){let n=0,d=0,td=0;goals().forEach(g=>{const s=monthStat(g,m);n+=s.n;d+=s.d;td+=s.td});r.push({m,n,d,td})}return r}
/* сколько «отметок» по цели в день: сделанные дела + привычки из плана */
function marks(g){const by={};gTasks(g).forEach(x=>{if(x.done){const k=x.doneAt||x.date;if(k)by[k]=(by[k]||0)+1}});
  S().habits.filter(h=>h.goal===g.id).forEach(h=>Object.keys(h.log).forEach(k=>{if(h.log[k])by[k]=(by[k]||0)+1}));return by}
function forecast(g){const by=marks(g),ks=Object.keys(by).sort(),tk=todayK(),end=new Date(Y,11,31),t0=parse(tk);
  const yStart=new Date(Y,0,1),first=ks.length?parse(ks[0]):t0,from=first>yStart?first:(t0>yStart?yStart:first);
  const n=ks.filter(k=>k<=tk&&k>=key(from)).reduce((a,k)=>a+by[k],0),past=Math.max(1,Math.round((t0-from)/864e5)+1);
  const st=t0<yStart?yStart:t0,left=Math.max(0,Math.round((end-st)/864e5)+(t0<yStart?1:0)),rate=t0<yStart?0:n/past;
  return{n,past,left,rate,pace:Math.round(n+rate*left),daily:n+left,wk:Math.round(rate*7*10)/10,by,from}}

/* ---------- блоки ---------- */
const head=(id,title,sub)=>`<div class="lbh"><div><h2>${esc(title)}</h2>${sub?`<p class="hint">${esc(sub)}</p>`:''}</div><div class="lbc">${blocks().indexOf(id)>0?`<button type="button" class="icon" data-act="lbUp" data-b="${id}" aria-label="${esc(t('lb_up'))}" title="${esc(t('lb_up'))}">${svgI(IC.up)}</button>`:''}${id!=='table'||blocks().length>1?`<button type="button" class="icon" data-act="lbDel" data-b="${id}" aria-label="${esc(t('lb_del'))}" title="${esc(t('lb_del'))}">${svgI(IC.x)}</button>`:''}</div></div>`;
const emptyB=()=>`<p class="empty">${esc(t('lb_noG'))}</p>`;
function bTable(){const M=D(),G=goals(),cm=curM();
  if(!G.length)return `<section class="card lb lb-table">${head('table',t('lb_table'),t('lb_table_s'))}${emptyB()}<div class="acts"><button type="button" class="btn" data-act="lGoal">${esc(t('l_add'))}</button></div></section>`;
  const th=M.mshort.map((s,i)=>`<th scope="col"${i+1===cm?' class="cur"':''}>${esc(s)}</th>`).join('');
  const rows=G.map(g=>{const c=cat(g.cat).color;let cells='';for(let m=1;m<=12;m++){const s=monthStat(g,m),all=s.n+s.tn,dn=s.d+s.td,r=all?dn/all:0,lv=!all?'e':r>=1?'f':r>0?'h':m<cm?'m':'p';
      cells+=`<td${m===cm?' class="cur"':''}><button type="button" class="lc lc-${lv}" data-act="lMonth" data-id="${g.id}" data-m="${m}" aria-label="${esc(g.title+' · '+M.months[m-1]+': '+dn+'/'+all)}">${all?`<b>${dn}/${all}</b>`:'<i>+</i>'}</button></td>`}
    return `<tr><th scope="row"><button type="button" class="lg" data-act="lEdit" data-id="${g.id}"><i class="dot" style="background:${esc(c)}"></i><span>${esc(g.title)}</span></button></th>${cells}<td class="lp"><b>${pc(A.gProg(g))}%</b></td></tr>`}).join('');
  return `<section class="card lb lb-table">${head('table',t('lb_table'),t('lb_table_s'))}
  <div class="ltw scroll"><table class="lt"><thead><tr><th scope="col" class="lgh">${esc(t('l_goal'))}</th>${th}<th scope="col">%</th></tr></thead><tbody>${rows}</tbody></table></div>
  <p class="lleg"><span><i class="lc-f"></i>${esc(t('lg_f'))}</span><span><i class="lc-h"></i>${esc(t('lg_h'))}</span><span><i class="lc-m"></i>${esc(t('lg_m'))}</span><span><i class="lc-e"></i>${esc(t('lg_e'))}</span></p></section>`}
function bProg(){const G=goals();
  return `<section class="card lb">${head('prog',t('lb_prog'),t('lb_prog_s'))}${G.length?`<ul class="lbars">${G.map(g=>{const p=pc(A.gProg(g));return `<li><span>${esc(g.title)}</span><div class="lbar"><i style="width:${p}%"></i></div><b>${p}%</b></li>`}).join('')}</ul>`:emptyB()}</section>`}
function bMonths(){const M=D(),P=perMonth(),cm=curM(),mx=Math.max(1,...P.map(x=>Math.max(x.n,x.d+x.td)));
  const past=P.filter(x=>x.m<cm&&x.n),best=past.slice().sort((a,b)=>(b.d+b.td)-(a.d+a.td))[0],worst=past.slice().sort((a,b)=>(a.n?a.d/a.n:1)-(b.n?b.d/b.n:1))[0];
  const W=12*28,H=120,bars=P.map((x,i)=>{const hp=x.n/mx*H,hd=(x.d+x.td)/mx*H,X=i*28+5;return `<g><title>${esc(M.months[i]+': '+(x.d+x.td)+' / '+x.n)}</title><rect x="${X}" y="${H-hp}" width="18" height="${hp}" rx="3" class="cpl"/><rect x="${X}" y="${H-hd}" width="18" height="${hd}" rx="3" class="cdn${x.m===cm?' cur':''}"/><text x="${X+9}" y="${H+14}" text-anchor="middle">${esc(M.mshort[i])}</text></g>`}).join('');
  const note=best&&worst&&best!==worst?t('lb_months_n',{b:M.months[best.m-1],w:M.months[worst.m-1]}):'';
  return `<section class="card lb">${head('months',t('lb_months'),t('lb_months_s'))}<svg class="lch" viewBox="0 -4 ${W} ${H+22}" role="img" aria-label="${esc(t('lb_months'))}">${bars}</svg><p class="lleg"><span><i class="cdn"></i>${esc(t('lg_done'))}</span><span><i class="cpl"></i>${esc(t('lg_plan'))}</span></p>${note?`<p class="hint">${esc(note)}</p>`:''}</section>`}
function bPace(){const tot=goals().reduce((a,g)=>a+g.ms.length,0),pts=[],W=300,H=110,M=D();let cum=0;
  const doneBy={};goals().forEach(g=>g.ms.forEach(x=>{if(x.done)doneBy[x.m]=(doneBy[x.m]||0)+1}));
  const cm=curM();for(let m=1;m<=cm;m++){cum+=doneBy[m]||0;pts.push([m,cum])}
  const mx=Math.max(1,tot),X=m=>(m-.5)/12*W,Yv=v=>H-v/mx*H;
  const ideal=`M${X(.5)} ${H}L${X(12.5)} ${Yv(tot)}`,line=pts.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Yv(p[1]).toFixed(1)).join('');
  const exp=Math.round(tot*cm/12),fact=cum;
  return `<section class="card lb">${head('pace',t('lb_pace'),t('lb_pace_s'))}${tot?`<svg class="lch" viewBox="0 -6 ${W} ${H+24}" role="img" aria-label="${esc(t('lb_pace'))}"><path d="${ideal}" class="lid"/><path d="${line}" class="lln"/>${pts.length?`<circle cx="${X(pts[pts.length-1][0])}" cy="${Yv(fact)}" r="4" class="lpt"/>`:''}<text x="0" y="${H+18}">${esc(M.mshort[0])}</text><text x="${W}" y="${H+18}" text-anchor="end">${esc(M.mshort[11])}</text></svg><p class="hint">${esc(fact>=exp?t('lb_pace_ok',{f:fact,e:exp}):t('lb_pace_lag',{f:fact,e:exp}))}</p>`:emptyB()}</section>`}
function bRing(){let n=0,d=0;goals().forEach(g=>{n+=g.ms.length;d+=g.ms.filter(x=>x.done).length});const tk=S().tasks.filter(x=>x.goal&&(x.date||'').slice(0,4)===String(Y)),td=tk.filter(x=>x.done).length;
  const p=n?d/n:0,C=2*Math.PI*40;
  return `<section class="card lb">${head('ring',t('lb_ring'),t('lb_ring_s'))}<div class="lring"><svg viewBox="0 0 100 100" role="img" aria-label="${pc(p)}%"><circle cx="50" cy="50" r="40" fill="none" stroke="var(--line)" stroke-width="12"/><circle cx="50" cy="50" r="40" fill="none" stroke="var(--fill)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${(C*p).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 50 50)"/><text x="50" y="56" text-anchor="middle">${pc(p)}%</text></svg><dl><dt>${esc(t('lr_ms'))}</dt><dd>${d} / ${n}</dd><dt>${esc(t('lr_tk'))}</dt><dd>${td} / ${tk.length}</dd></dl></div></section>`}
function bDays(){const tt=now(),end=tt.getFullYear()===Y||tt.getFullYear()>Y?(tt.getFullYear()>Y?new Date(Y,11,31):tt):new Date(Y,0,1);const start=addDays(A.weekStart(end),-11*7),M=D();
  const cnt={};S().tasks.forEach(x=>{if(x.done){const k=x.doneAt||x.date;cnt[k]=(cnt[k]||0)+1}});S().habits.forEach(h=>Object.keys(h.log).forEach(k=>{if(h.log[k])cnt[k]=(cnt[k]||0)+1}));goals().forEach(g=>g.ms.forEach(x=>{if(x.done&&x.at)cnt[x.at]=(cnt[x.at]||0)+1}));
  let cells='',tot=0,act=0;for(let w=0;w<12;w++)for(let d=0;d<7;d++){const dt=addDays(start,w*7+d),k=key(dt),c=dt>end?-1:cnt[k]||0;if(c>0){tot+=c;act++}const l=c<0?'f':c>5?3:c>2?2:c>0?1:0;cells+=`<i class="lh${l}" style="grid-column:${w+1};grid-row:${d+1}" title="${esc(fmtDay(dt))}: ${Math.max(0,c)}"></i>`}
  return `<section class="card lb">${head('days',t('lb_days'),t('lb_days_s'))}<div class="lheat" role="img" aria-label="${esc(t('lb_days_n',{a:act,n:tot}))}">${cells}</div><p class="hint">${esc(t('lb_days_n',{a:act,n:tot}))}</p></section>`}
function bMood(){const tk=todayK(),W=300,H=90,pts=[];for(let i=29;i>=0;i--){const k=key(addDays(now(),-i)),m=(S().days[k]||{}).mood;if(m)pts.push([29-i,m])}
  const X=i=>i/29*W,Yv=m=>H-(m-1)/4*H,line=pts.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Yv(p[1]).toFixed(1)).join(''),avg=pts.length?pts.reduce((a,p)=>a+p[1],0)/pts.length:0;
  const pick=A.moodH?A.moodH(tk).replace('<section class="card mood">','<div class="mood lmood">').replace(/<h2>.*?<\/h2>/,'').replace(/<\/section>$/,'</div>'):'';
  return `<section class="card lb">${head('mood',t('lb_mood'),t('lb_mood_s'))}${pick}${pts.length>1?`<svg class="lch" viewBox="-4 -6 ${W+8} ${H+12}" role="img" aria-label="${esc(t('lb_mood'))}"><path d="M0 ${Yv(3)}H${W}" class="lid"/><path d="${line}" class="lln"/>${pts.map(p=>`<circle cx="${X(p[0]).toFixed(1)}" cy="${Yv(p[1]).toFixed(1)}" r="3" class="lpt"/>`).join('')}</svg><p class="hint">${esc(t('lb_mood_n',{n:pts.length,a:avg.toFixed(1)}))}</p>`:`<p class="hint">${esc(t('lb_mood_e'))}</p>`}</section>`}
function bHabits(){const H=S().habits,tt=now(),m0=new Date(tt.getFullYear(),tt.getMonth(),1),days=Math.round((tt-m0)/864e5)+1;
  return `<section class="card lb">${head('habits',t('lb_hab'),t('lb_hab_s'))}${H.length?`<ul class="lbars">${H.map(h=>{let n=0;for(let i=0;i<days;i++)if(h.log[key(addDays(m0,i))])n++;const p=Math.round(n/days*100);return `<li><span>${esc(h.title)}</span><div class="lbar"><i style="width:${p}%"></i></div><b>${n}/${days}</b></li>`}).join('')}</ul>`:`<p class="empty">${esc(t('lb_hab_e'))}</p>`}</section>`}
const BF={table:bTable,prog:bProg,months:bMonths,pace:bPace,ring:bRing,days:bDays,mood:bMood,habits:bHabits};

/* ---------- подсказки ---------- */
function askCard(){const g=goals().filter(g=>!g.ms.length&&!g.nosplit&&!A.goalDone(g)).slice(-1)[0];if(!g)return '';
  return `<div class="lask"><img src="assets/ui/star.webp" alt="" width="44" height="44"><div><p><b>${esc(t('ask_t',{g:g.title}))}</b><br>${esc(t('ask_p'))}</p><div class="nb"><button type="button" class="btn" data-act="lSplit" data-id="${g.id}">${esc(t('ask_yes'))}</button><button type="button" class="btn ghost" data-act="lSelf" data-id="${g.id}">${esc(t('ask_no'))}</button></div></div></div>`}
/* цели в картинках: первое, что видно на экране */
function gallery(G){return G.length?`<section class="card lgal"><h2>${esc(t('lg_t'))}</h2><ul>${G.map(g=>`<li>${A.phH('goal',g.id,g.im,'lgp',g.title,A.cat(g.cat).color,(g.ims||[]).length)}<button type="button" class="lgo" data-act="lOpen" data-id="${g.id}"><b>${esc(g.title)}</b><small>${pc(A.gProg(g))}%</small></button></li>`).join('')}</ul></section>`:''}
function view(){const M=D(),G=goals(),bl=blocks();
  return `<section class="hero"><div class="wrap"><h1>${esc(t('l_t',{y:Y}))}</h1><p class="sub">${esc(t('l_sub'))}</p></div></section>
  <div class="wrap"><div class="ltool"><button type="button" class="btn" data-act="lGoal">${svgI(IC.plus)}${esc(t('l_add'))}</button>${G.length>1?`<button type="button" class="btn ghost" data-act="goalOrder">${svgI(IC.sort)}${esc(t('l_order'))}</button>`:''}<button type="button" class="btn ghost" data-act="lBlocks">${svgI(IC.grid)}${esc(t('l_blocks'))}</button><button type="button" class="btn ghost" data-act="lHelp">${svgI(IC.bulb)}${esc(t('l_help'))}</button><a class="btn ghost" href="#goals" data-act="lList">${svgI(IC.list)}${esc(t('l_list'))}</a></div>
  ${gallery(G)}
  ${askCard()}
  <div class="lgrid">${bl.map(b=>BF[b]()).join('')}</div></div>`}

/* ---------- окна ---------- */
function blocksSheet(){const bl=blocks();
  sheet(t('l_blocks'),`<p class="hint">${esc(t('lb_pick'))}</p><div class="lpick">${BL.map(b=>{const on=bl.includes(b);return `<button type="button" class="lpk${on?' on':''}" data-act="lbTog" data-b="${b}" aria-pressed="${on}"><b>${on?'✓ ':'+ '}${esc(t('lb_'+(b==='habits'?'hab':b)))}</b><small>${esc(t('lb_'+(b==='habits'?'hab':b)+'_s'))}</small></button>`}).join('')}</div>`,null)}
function helpSheet(g){V().lhelp=g?g.id:'';
  const pick=goals().filter(x=>!A.goalDone(x));
  sheet(t('h_t'),`<ol class="lhow"><li><b>${esc(t('h1'))}</b><span>${esc(t('h1p'))}</span></li><li><b>${esc(t('h2'))}</b><span>${esc(t('h2p'))}</span></li><li><b>${esc(t('h3'))}</b><span>${esc(t('h3p'))}</span></li><li><b>${esc(t('h4'))}</b><span>${esc(t('h4p'))}</span></li></ol>
   ${pick.length?`<div class="lask in"><div><p><b>${esc(t('h_auto'))}</b><br>${esc(t('h_auto_p'))}</p><div class="chips light">${pick.map(x=>`<button type="button" class="chip" data-act="lSplit" data-id="${x.id}">${esc(x.title)}</button>`).join('')}</div></div></div>`:''}`,null)}
/* план: шаги на оставшиеся месяцы + ежедневное действие */
const PH=['ph1','ph2','ph3','ph4','ph4','ph6','ph7','ph7','ph9','ph10','ph10','ph12'];
function plan(g){const M=D(),m0=curM(),ms=[];const n=13-m0;
  if(g.mt&&+g.mt.t>0){const left=Math.max(0,+g.mt.t-(+g.mt.c||0)),per=Math.ceil(left/n);let cum=+g.mt.c||0;
    for(let m=m0;m<=12;m++){const k=Math.min(per,Math.max(0,+g.mt.t-cum));cum+=k;ms.push([m,t('pl_num',{k,u:g.mt.u||'',c:cum,t:g.mt.t})])}
    const pd=left/Math.max(1,Math.round((new Date(Y,11,31)-new Date(Math.max(+now(),+new Date(Y,0,1))))/864e5));
    return{ms,daily:pd>=1?t('pl_dnum',{k:Math.round(pd*10)/10,u:g.mt.u||'',g:g.title}):t('pl_wnum',{k:Math.max(1,Math.round(pd*7*10)/10),u:g.mt.u||'',g:g.title}),fq:pd>=1?'day':'w3'}}
  for(let m=m0;m<=12;m++){const i=Math.round((m-m0)/Math.max(1,12-m0)*11);ms.push([m,t(PH[Math.min(11,i)],{g:g.title})])}
  return{ms,daily:t('pl_daily',{g:g.title}),fq:'w5'}}
function splitSheet(g){const M=D(),p=plan(g);V().lsplit=g.id;
  sheet(t('sp_t'),`<p class="hint">${esc(t('sp_p',{g:g.title}))}</p>
   ${field(t('sp_ms'),`<textarea name="ms" id="spMs" rows="${Math.min(12,p.ms.length)+1}">${esc(p.ms.map(([m,x])=>M.months[m-1]+': '+x).join('\n'))}</textarea>`)}
   <label class="fl lchk"><input type="checkbox" name="hd" checked> ${esc(t('sp_hd'))}</label>
   ${field(t('sp_daily'),`<input name="daily" value="${esc(p.daily)}" autocomplete="off">`)}
   ${field(t('sp_fq'),`<select name="fq">${['day','w5','w3'].map(k=>`<option value="${k}"${k===p.fq?' selected':''}>${esc(t('fq_'+k))}</option>`).join('')}</select>`)}
   <div class="acts"><button type="button" class="btn ghost" data-act="lSelf" data-id="${g.id}">${esc(t('ask_no'))}</button></div>`,
   fd=>{const lines=String(fd.get('ms')||'').split('\n').map(l=>l.trim()).filter(Boolean);
     const items=lines.map(l=>{const mm=l.match(/^([^:]+):\s*(.+)$/);let mi=0,tx=l;if(mm){const i=A.monthIdx(mm[1].trim());if(i>=0){mi=i+1;tx=mm[2]}}return{id:uid(),m:mi,title:tx,done:false}});
     const hd=fd.get('hd'),dl=String(fd.get('daily')||'').trim(),fq=String(fd.get('fq')||'day');
     commit(['goals','habits'],()=>{const x=find(S().goals,g.id);if(!x)return;x.ms.push(...items);x.nosplit=1;
       if(hd&&dl)S().habits.push({id:uid(),title:dl,cat:x.cat,log:{},created:todayK(),goal:x.id,fq:fq==='day'?{k:'day'}:{k:'week',n:fq==='w5'?5:3}})},'t_split');
     V().lsplit='';},t('ask_ok'))}
function monthSheet(g,m){const M=D(),s=g.ms.filter(x=>x.m===m),tk=gTasks(g).filter(x=>(x.date||'').slice(0,7)===ym(m)).sort((a,b)=>a.date<b.date?-1:1);
  V().lm={g:g.id,m};const tkd=todayK(),def=tkd.slice(0,7)===ym(m)?tkd:ym(m)+'-01';
  const showFc=!g.nofc&&gTasks(g).length+S().habits.filter(h=>h.goal===g.id).length>0;
  sheet(g.title+' · '+M.months[m-1],`
  <h3 class="lsh">${esc(t('ms_m'))}</h3>${s.length?`<ul class="list">${s.map(x=>`<li class="it${x.done?' done':''}">${ck(x.done,`data-act="ms" data-id="${x.id}" data-g="${g.id}"`,x.title)}<div class="t">${esc(x.title)}</div><button type="button" class="mini" data-act="delMs" data-id="${x.id}" data-g="${g.id}" aria-label="${esc(t('del'))}">✕</button></li>`).join('')}</ul>`:`<p class="hint">${esc(t('ms_m_e'))}</p>`}
  <div class="add lmadd" data-g="${g.id}" data-m="${m}"><input name="title" placeholder="${esc(t('ms_m_ph'))}" autocomplete="off" aria-label="${esc(t('ms_m_ph'))}"><button class="btn" type="button" data-act="lAddRow">${esc(t('add'))}</button></div>
  <h3 class="lsh">${esc(t('ms_d'))}</h3>${tk.length?`<ul class="list">${tk.map(x=>`<li class="it${x.done?' done':''}">${ck(x.done,`data-act="task" data-id="${x.id}"`,x.title)}<div class="t">${esc(x.title)}<br><span class="tag">${esc(fmtDay(parse(x.date)))}</span></div></li>`).join('')}</ul>`:`<p class="hint">${esc(t('ms_d_e'))}</p>`}
  <div class="add ldadd" data-g="${g.id}"><input name="title" placeholder="${esc(t('ms_d_ph'))}" autocomplete="off" aria-label="${esc(t('ms_d_ph'))}"><input type="date" name="date" value="${def}" min="${ym(m)}-01" max="${key(new Date(Y,m,0))}" aria-label="${esc(t('date_l'))}"><button class="btn" type="button" data-act="lAddRow">${esc(t('add'))}</button></div>
  ${showFc?`<div class="lask in"><div><p><b>${esc(t('fc_q'))}</b><br>${esc(t('fc_qp'))}</p><div class="nb"><button type="button" class="btn" data-act="lFc" data-id="${g.id}">${esc(t('fc_yes'))}</button><button type="button" class="btn ghost" data-act="lNoFc" data-id="${g.id}">${esc(t('fc_no'))}</button></div></div></div>`:''}`,null)}
function fcSheet(g){const f=forecast(g),M=D(),W=520,H=180,tk=todayK();
  /* накопленные отметки по неделям + две линии вперёд: в текущем темпе и «каждый день» */
  const s=new Date(Y,0,1),end=new Date(Y,11,31),T=d=>(d-s)/(end-s)*W,mx=Math.max(1,f.daily,f.pace);const Yv=v=>H-v/mx*H;
  let cum=0,pts=[];const ks=Object.keys(f.by).sort();let i=0;for(let d=new Date(s);d<=parse(tk)&&d<=end;d=addDays(d,7)){const lim=key(addDays(d,6));while(i<ks.length&&ks[i]<=lim){if(ks[i]>=key(s))cum+=f.by[ks[i]];i++}pts.push([T(addDays(d,6)>parse(tk)?parse(tk):addDays(d,6)),cum])}
  const t0=Math.min(W,Math.max(0,T(parse(tk)))),line=pts.length?pts.map((p,j)=>(j?'L':'M')+p[0].toFixed(1)+' '+Yv(p[1]).toFixed(1)).join(''):`M0 ${H}`;
  sheet(t('fc_t',{g:g.title}),`<svg class="lch" viewBox="-4 -8 ${W+8} ${H+28}" role="img" aria-label="${esc(t('fc_pace',{n:f.pace}))}"><path d="M${t0} ${Yv(f.n)}L${W} ${Yv(f.daily)}" class="lid"/><path d="M${t0} ${Yv(f.n)}L${W} ${Yv(f.pace)}" class="lfc"/><path d="${line}" class="lln"/><circle cx="${t0}" cy="${Yv(f.n)}" r="4" class="lpt"/><text x="${W}" y="${Yv(f.daily)-6}" text-anchor="end">${f.daily}</text>${f.pace&&f.pace!==f.daily?`<text x="${W}" y="${Yv(f.pace)-6}" text-anchor="end">${f.pace}</text>`:''}<text x="0" y="${H+20}">${esc(M.mshort[0])}</text><text x="${W}" y="${H+20}" text-anchor="end">${esc(M.mshort[11])}</text></svg>
  <ul class="lfcl"><li><i class="lln"></i>${esc(t('fc_now',{n:f.n}))}</li><li><i class="lfc"></i>${esc(t('fc_pace',{n:f.pace,w:f.wk}))}</li><li><i class="lid"></i>${esc(t('fc_daily',{n:f.daily}))}</li></ul>
  <p class="hint">${esc(f.n?t('fc_tip'):t('fc_tip0'))}</p>`,null)}
const reopen=()=>{const v=V();if($s())return;if(v.lm){const g=find(S().goals,v.lm.g);if(g)monthSheet(g,v.lm.m)}};
const $s=()=>document.getElementById('sheet').hidden;

function act(a,b){const id=b.dataset.id,v=V();
  switch(a){
    case 'lGoal':A.goalSheet();return true;
    case 'lEdit':{const g=find(S().goals,id);if(g)A.goalSheet(g);return true}
    case 'lBlocks':blocksSheet();return true;
    case 'lHelp':helpSheet();return true;
    case 'lList':v.lv='list';render();return true;
    case 'lOpen':v.lv='list';v.gst='';v.cf='';v.gq='';v.gopen=v.gopen||{};v.gopen[id]=1;v.newGoal=id;render();return true;
    case 'lLadder':v.lv='';render();return true;
    case 'lbTog':{const bl=blocks(),k=b.dataset.b,on=bl.includes(k);if(on&&bl.length===1)return true;setBlocks(on?bl.filter(x=>x!==k):bl.concat(k));blocksSheet();return true}
    case 'lbDel':setBlocks(blocks().filter(x=>x!==b.dataset.b));return true;
    case 'lbUp':{const bl=blocks(),i=bl.indexOf(b.dataset.b);if(i>0){bl.splice(i-1,0,bl.splice(i,1)[0]);setBlocks(bl)}return true}
    case 'lMonth':{const g=find(S().goals,id);if(g)monthSheet(g,+b.dataset.m);return true}
    case 'lSplit':{const g=find(S().goals,id);if(g)splitSheet(g);return true}
    case 'lSelf':commit(['goals'],()=>{const g=find(S().goals,id);if(g)g.nosplit=1});helpSheet(find(S().goals,id));return true;
    case 'lFc':{const g=find(S().goals,id);if(g){v.lm=null;fcSheet(g)}return true}
    case 'lAddRow':addRow(b.closest('.lmadd,.ldadd'));return true;
    case 'lNoFc':commit(['goals'],()=>{const g=find(S().goals,id);if(g)g.nofc=1});return true;
  }return false}
function addRow(f){const I=n=>f.querySelector(`[name=${n}]`);
  if(f.classList.contains('lmadd')){const title=I('title').value.trim();if(!title){I('title').focus();return}
    commit(['goals'],()=>{const g=find(S().goals,f.dataset.g);if(g)g.ms.push({id:uid(),m:+f.dataset.m,title,done:false})});setTimeout(()=>{const i=document.querySelector('.lmadd input');if(i)i.focus()},40);return}
  const title=I('title').value.trim(),date=I('date').value;if(!title||!date){I('title').focus();return}
  const g=find(S().goals,f.dataset.g);commit(['tasks'],()=>S().tasks.push({id:uid(),title,cat:g?g.cat:'',date,done:false,doneAt:null,goal:f.dataset.g}));setTimeout(()=>{const i=document.querySelector('.ldadd input');if(i)i.focus()},40)}
/* в окне нет вложенных форм: Enter в поле отправляет общую форму окна, ловим строку по фокусу */
function submit(f,e){if(f.id!=='shF')return false;const ae=document.activeElement,row=ae&&ae.closest&&ae.closest('.lmadd,.ldadd');if(!row)return false;e.preventDefault();addRow(row);return true}
function after(v){if(v==='goals')reopen();else V().lm=null}

A.reg('ladder',{view,act,submit,after,
i18n:{ru:{l_t:'Цели {y}',l_sub:'Год → месяц → день. Отмечай шаги и дела, проценты и графики посчитаются сами.',l_add:'Цель',l_order:'Порядок целей',l_blocks:'Добавить блок',l_help:'Подсказка',l_list:'Карточки целей',l_goal:'Цель',lg_t:'Мои цели в фото',
  lb_table:'Карта года',lb_table_s:'Нажми на месяц напротив цели, чтобы записать шаг месяца и дела на дни.',lb_noG:'Целей пока нет. Начни с одной: чего ты хочешь к декабрю?',
  lg_f:'всё сделано',lg_h:'в процессе',lg_m:'месяц прошёл, не сделано',lg_e:'пусто',lg_done:'сделано',lg_plan:'запланировано',
  lb_prog:'Прогресс целей',lb_prog_s:'Сколько процентов каждой цели уже пройдено.',lb_months:'Месяцы: где двигаюсь, где стою',lb_months_s:'Сделанные шаги и дела по месяцам на фоне плана.',lb_months_n:'Лучше всего шло в месяце «{b}», меньше всего сделано в «{w}».',
  lb_pace:'Темп года',lb_pace_s:'Сделанные шаги месяцев против ровного темпа до декабря.',lb_pace_ok:'Сделано {f} шагов, по ровному темпу нужно {e}. Идёшь в графике.',lb_pace_lag:'Сделано {f} шагов, по ровному темпу нужно {e}. Есть что догнать.',
  lb_ring:'Сделано из запланированного',lb_ring_s:'Доля закрытых шагов месяцев за год.',lr_ms:'Шаги месяцев',lr_tk:'Дела по целям',
  lb_days:'Дни',lb_days_s:'Последние 12 недель: чем темнее клетка, тем больше сделано за день.',lb_days_n:'Активных дней: {a}, отметок: {n}.',
  lb_mood:'Настроение',lb_mood_s:'Отмечай настроение, а график за 30 дней покажет, как оно связано с делами.',lb_mood_n:'Отмечено дней: {n}, в среднем {a} из 5.',lb_mood_e:'Отметь настроение пару дней, и здесь появится график.',
  lb_hab:'Привычки за месяц',lb_hab_s:'Сколько дней этого месяца привычка была отмечена.',lb_hab_e:'Привычек пока нет.',
  lb_pick:'Выбери, что показывать на экране целей. Всё считается само из твоих отметок.',lb_up:'Переместить выше',lb_del:'Убрать блок',
  ask_t:'Разложить «{g}» на месяцы и дни?',ask_p:'Я предложу шаг на каждый месяц и одно ежедневное действие. Перед сохранением всё можно поправить.',ask_yes:'Да, предложи план',ask_no:'Нет, сделаю сама',ask_ok:'Одобрить',t_split:'План добавлен: шаги по месяцам и привычка',
  h_t:'Как разложить цель',h1:'Год',h1p:'Нажми «Цель» и напиши, чего хочешь к декабрю. Если есть число (24 книги, 1000 $), укажи его в форме цели.',h2:'Месяц',h2p:'В «Карте года» нажми клетку месяца напротив цели и запиши шаг на этот месяц.',h3:'День',h3p:'В том же окне добавь дело на конкретную дату. Оно появится на «Главной» в этот день.',h4:'Итоги',h4p:'Отмечай шаги и дела. Таблица, проценты и графики посчитаются сами, а через «Добавить блок» можно вывести нужные диаграммы.',
  h_auto:'Или пусть разложу я',h_auto_p:'Выбери цель, и я предложу план по месяцам.',
  sp_t:'План по месяцам',sp_p:'Черновик для «{g}». По строке на месяц, меняй текст как хочешь.',sp_ms:'Шаги месяцев',sp_hd:'Добавить ежедневное действие в привычки',sp_daily:'Ежедневное действие',sp_fq:'Как часто',fq_day:'Каждый день',fq_w5:'5 раз в неделю',fq_w3:'3 раза в неделю',
  ph1:'Решить, как выглядит результат «{g}» к декабрю, и сделать первый шаг',ph2:'Первый заметный шаг к «{g}»',ph3:'Итог квартала: что получилось, что поправить',ph4:'Работать над «{g}» по плану, 2–3 раза в неделю',ph6:'Полгода: проверить, где я, и поправить план',ph7:'Самая трудная часть «{g}»',ph9:'Итог третьего квартала',ph10:'Довести «{g}» до результата',ph12:'Финиш: закрыть «{g}» и отметить победу',
  pl_num:'+{k} {u} (всего {c} из {t})',pl_dnum:'{k} {u} в день для «{g}»',pl_wnum:'{k} {u} в неделю для «{g}»',pl_daily:'15 минут на «{g}»',
  ms_m:'Шаги месяца',ms_m_e:'На этот месяц шагов нет.',ms_m_ph:'Шаг на этот месяц',ms_d:'Дела на дни',ms_d_e:'Дел на дни пока нет.',ms_d_ph:'Дело на день',
  fc_q:'Показать прогноз до конца года?',fc_qp:'Посчитаю, что получится, если идти в таком темпе или отмечать эту цель каждый день.',fc_yes:'Да, покажи',fc_no:'Не для этой цели',
  fc_t:'Прогноз: {g}',fc_now:'Сейчас отметок: {n}',fc_pace:'В твоём темпе ({w} в неделю) к 31 декабря: ≈{n}',fc_daily:'Если отмечать каждый день: {n}',fc_tip:'Прогноз пересчитывается от каждой новой галочки.',fc_tip0:'Пока отметок нет: отметь первое дело по цели, и линия темпа оживёт.'},
 uz:{l_t:'{y}-yil maqsadlari',l_sub:'Yil → oy → kun. Qadam va ishlarni belgila, foiz va grafiklar oʻzi hisoblanadi.',l_add:'Maqsad',l_order:'Maqsadlar tartibi',l_blocks:'Blok qoʻshish',l_help:'Yordam',l_list:'Maqsad kartalari',l_goal:'Maqsad',lg_t:'Maqsadlarim rasmlarda',
  lb_table:'Yil xaritasi',lb_table_s:'Oy qadami va kunlik ishlarni yozish uchun maqsad qarshisidagi oyni bos.',lb_noG:'Hozircha maqsad yoʻq. Bittasidan boshla: dekabrgacha nimani xohlaysan?',
  lg_f:'hammasi bajarildi',lg_h:'jarayonda',lg_m:'oy oʻtdi, bajarilmagan',lg_e:'boʻsh',lg_done:'bajarildi',lg_plan:'rejalashtirilgan',
  lb_prog:'Maqsadlar progressi',lb_prog_s:'Har bir maqsadning necha foizi bosib oʻtildi.',lb_months:'Oylar: qayerda olgʻa, qayerda toʻxtadim',lb_months_s:'Oylar boʻyicha bajarilgan qadam va ishlar rejaga nisbatan.',lb_months_n:'Eng yaxshi oy: «{b}», eng kam bajarilgan: «{w}».',
  lb_pace:'Yil sur’ati',lb_pace_s:'Bajarilgan oy qadamlari dekabrgacha tekis sur’atga nisbatan.',lb_pace_ok:'{f} qadam bajarildi, tekis sur’atda {e} kerak. Jadvaldasan.',lb_pace_lag:'{f} qadam bajarildi, tekis sur’atda {e} kerak. Quvib yetish kerak.',
  lb_ring:'Rejadan bajarilgani',lb_ring_s:'Yil davomida yopilgan oy qadamlari ulushi.',lr_ms:'Oy qadamlari',lr_tk:'Maqsad ishlari',
  lb_days:'Kunlar',lb_days_s:'Oxirgi 12 hafta: katak qanchalik toʻq boʻlsa, kun shunchalik samarali.',lb_days_n:'Faol kunlar: {a}, belgilar: {n}.',
  lb_mood:'Kayfiyat',lb_mood_s:'Kayfiyatni belgila, 30 kunlik grafik uning ishlar bilan bogʻliqligini koʻrsatadi.',lb_mood_n:'Belgilangan kunlar: {n}, oʻrtacha 5 dan {a}.',lb_mood_e:'Bir necha kun kayfiyatni belgila, bu yerda grafik paydo boʻladi.',
  lb_hab:'Oy davomida odatlar',lb_hab_s:'Bu oyning necha kunida odat belgilandi.',lb_hab_e:'Hozircha odat yoʻq.',
  lb_pick:'Maqsadlar ekranida nimani koʻrsatishni tanla. Hammasi belgilaringdan oʻzi hisoblanadi.',lb_up:'Yuqoriga',lb_del:'Blokni olib tashlash',
  ask_t:'«{g}»ni oylar va kunlarga boʻlaylikmi?',ask_p:'Har oyga bitta qadam va bitta kundalik ish taklif qilaman. Saqlashdan oldin hammasini tuzatish mumkin.',ask_yes:'Ha, reja taklif qil',ask_no:'Yoʻq, oʻzim qilaman',ask_ok:'Tasdiqlash',t_split:'Reja qoʻshildi: oy qadamlari va odat',
  h_t:'Maqsadni qanday boʻlish kerak',h1:'Yil',h1p:'«Maqsad»ni bos va dekabrgacha nimani xohlashingni yoz. Son boʻlsa (24 kitob, 1000 $), uni maqsad shaklida koʻrsat.',h2:'Oy',h2p:'«Yil xaritasi»da maqsad qarshisidagi oy katagini bos va shu oy qadamini yoz.',h3:'Kun',h3p:'Oʻsha oynada aniq sanaga ish qoʻsh. U oʻsha kuni «Bosh sahifa»da chiqadi.',h4:'Natijalar',h4p:'Qadam va ishlarni belgila. Jadval, foiz va grafiklar oʻzi hisoblanadi, «Blok qoʻshish» orqali kerakli diagrammalarni chiqarish mumkin.',
  h_auto:'Yoki men boʻlib beray',h_auto_p:'Maqsadni tanla, men oylar boʻyicha reja taklif qilaman.',
  sp_t:'Oylar boʻyicha reja',sp_p:'«{g}» uchun qoralama. Har oyga bir qator, matnni xohlagancha oʻzgartir.',sp_ms:'Oy qadamlari',sp_hd:'Kundalik ishni odatlarga qoʻshish',sp_daily:'Kundalik ish',sp_fq:'Qanchalik tez-tez',fq_day:'Har kuni',fq_w5:'Haftasiga 5 marta',fq_w3:'Haftasiga 3 marta',
  ph1:'Dekabrgacha «{g}» natijasi qanday boʻlishini aniqlash va birinchi qadamni qoʻyish',ph2:'«{g}» sari birinchi sezilarli qadam',ph3:'Chorak yakuni: nima chiqdi, nimani tuzatish kerak',ph4:'«{g}» ustida reja boʻyicha haftasiga 2–3 marta ishlash',ph6:'Yarim yil: qayerdaligimni tekshirish va rejani tuzatish',ph7:'«{g}»ning eng qiyin qismi',ph9:'Uchinchi chorak yakuni',ph10:'«{g}»ni natijaga yetkazish',ph12:'Marra: «{g}»ni yopish va gʻalabani nishonlash',
  pl_num:'+{k} {u} (jami {t} dan {c})',pl_dnum:'«{g}» uchun kuniga {k} {u}',pl_wnum:'«{g}» uchun haftasiga {k} {u}',pl_daily:'«{g}» uchun 15 daqiqa',
  ms_m:'Oy qadamlari',ms_m_e:'Bu oyga qadam yoʻq.',ms_m_ph:'Shu oy uchun qadam',ms_d:'Kunlik ishlar',ms_d_e:'Hozircha kunlik ish yoʻq.',ms_d_ph:'Kun uchun ish',
  fc_q:'Yil oxirigacha prognozni koʻrsataymi?',fc_qp:'Shu sur’atda yoki bu maqsadni har kuni belgilasang, nima chiqishini hisoblayman.',fc_yes:'Ha, koʻrsat',fc_no:'Bu maqsad uchun emas',
  fc_t:'Prognoz: {g}',fc_now:'Hozir belgilar: {n}',fc_pace:'Sening sur’atingda (haftasiga {w}) 31-dekabrgacha: ≈{n}',fc_daily:'Har kuni belgilasang: {n}',fc_tip:'Prognoz har yangi belgidan keyin qayta hisoblanadi.',fc_tip0:'Hozircha belgi yoʻq: maqsad boʻyicha birinchi ishni belgila, sur’at chizigʻi jonlanadi.'}},
css:`.lgal{margin:0 0 16px}.lgal ul{list-style:none;margin:0;padding:2px;display:grid;gap:16px 12px;grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}.lgal li{min-width:0}.lgp{width:100%;aspect-ratio:4/3}.lgo{display:block;width:100%;min-height:44px;padding:8px 2px 0;text-align:left;color:var(--ink)}.lgo b{display:block;font-size:14px;line-height:1.3;font-weight:600;overflow-wrap:anywhere}.lgo small{color:var(--mute);font-size:13px}
@media(max-width:600px){.lgal ul{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:44%;overflow-x:auto;scroll-snap-type:x proximity;padding-bottom:8px}.lgal li{scroll-snap-align:start}}
.ltool{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 16px}.ltool .btn{display:inline-flex;align-items:center;gap:8px;text-decoration:none}.ltool .btn.ghost{background:var(--card)}.ltool svg{width:18px;height:18px;flex:none}
.lgrid{display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(min(100%,360px),1fr));align-items:start}
.lgrid .lb-table{grid-column:1/-1}
.lbh{display:flex;justify-content:space-between;gap:10px;align-items:flex-start;margin-bottom:12px}.lbh h2{margin:0}.lbh .hint{margin-top:4px}.lbc{display:flex;flex:none;margin:-8px -8px 0 0}.lbc .icon{color:var(--mute)}.lbc svg{width:18px;height:18px}
.ltw{margin:0 -6px;padding:0 6px}.lt{border-collapse:separate;border-spacing:3px;width:100%;min-width:720px;font-size:13px}
.lt th{font-weight:600;color:var(--mute);text-align:center;padding:2px}.lt th.cur{color:var(--ink);font-weight:700}.lt .lgh{text-align:left}
.lt tbody th{text-align:left;max-width:220px}.lg{display:flex;align-items:center;gap:8px;min-height:44px;padding:0 6px;text-align:left;color:var(--ink);font-weight:600;font-size:14px;line-height:1.25;width:100%}.lg .dot{width:9px;height:9px;border-radius:50%;flex:none}
.lc{width:100%;min-width:40px;min-height:44px;border-radius:10px;display:grid;place-items:center;font-variant-numeric:tabular-nums;color:var(--ink)}.lc b{font-weight:600;font-size:12px}.lc i{font-style:normal;color:var(--mute);opacity:.6}
.lc-e,.lleg .lc-e{background:color-mix(in srgb,var(--line) 45%,transparent)}.lc-p{background:color-mix(in srgb,var(--line) 70%,transparent)}.lc-h,.lleg .lc-h{background:color-mix(in srgb,var(--gold,var(--fill)) 40%,var(--card))}.lc-f,.lleg .lc-f{background:var(--fill);color:var(--onf)}.lc-m,.lleg .lc-m{background:color-mix(in srgb,var(--acc) 35%,var(--card));box-shadow:inset 0 0 0 1.5px var(--acc)}
td.cur .lc{outline:2px solid var(--fill);outline-offset:1px}.lp{text-align:right;padding-left:6px;font-variant-numeric:tabular-nums}
.lleg{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:10px;font-size:13px;color:var(--mute)}.lleg span{display:inline-flex;align-items:center;gap:6px}.lleg i{width:12px;height:12px;border-radius:4px;display:inline-block}
.lbars{list-style:none;margin:0;padding:0;display:grid;gap:10px}.lbars li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 10px;font-size:14px}.lbars span{overflow-wrap:anywhere}.lbars b{font-variant-numeric:tabular-nums}.lbar{grid-column:1/-1;grid-row:2;height:10px;border-radius:99px;background:color-mix(in srgb,var(--line) 70%,transparent);overflow:hidden}.lbar i{display:block;height:100%;border-radius:99px;background:var(--fill)}
.lch{width:100%;height:auto;display:block;overflow:visible}.lch text{font:12px var(--fb);fill:var(--mute)}
.cpl,.lleg i.cpl{fill:color-mix(in srgb,var(--line) 80%,transparent);background:color-mix(in srgb,var(--line) 80%,transparent)}.cdn,.lleg i.cdn{fill:var(--fill);background:var(--fill)}.cdn.cur{fill:var(--acc)}
.lid{fill:none;stroke:var(--mute);stroke-width:1.5;stroke-dasharray:4 4;opacity:.7}.lln{fill:none;stroke:var(--fill);stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round}.lfc{fill:none;stroke:var(--acc);stroke-width:2;stroke-dasharray:6 4}.lpt{fill:var(--card);stroke:var(--fill);stroke-width:2}
.lring{display:flex;align-items:center;gap:18px}.lring svg{width:120px;height:120px;flex:none}.lring text{font:700 18px var(--fb);fill:var(--ink)}.lring dl{display:grid;grid-template-columns:auto auto;gap:6px 14px;margin:0;font-size:14px}.lring dt{color:var(--mute)}.lring dd{margin:0;font-weight:700;font-variant-numeric:tabular-nums}
.lheat{max-width:440px;display:grid;grid-template-columns:repeat(12,1fr);grid-template-rows:repeat(7,auto);gap:3px}.lheat i{aspect-ratio:1;border-radius:3px;background:color-mix(in srgb,var(--line) 60%,transparent)}.lheat .lh1{background:color-mix(in srgb,var(--fill) 30%,var(--card))}.lheat .lh2{background:color-mix(in srgb,var(--fill) 60%,var(--card))}.lheat .lh3{background:var(--fill)}.lheat .lhf{background:none;box-shadow:inset 0 0 0 1px var(--line)}
.lmood{margin-bottom:10px}
.lask{display:flex;gap:14px;align-items:flex-start;padding:16px 18px;margin:0 0 16px;border-radius:16px;background:var(--card);color:var(--ink);box-shadow:inset 0 0 0 1.5px var(--gold,var(--fill))}.lask>svg{width:30px;height:30px;flex:none}.lask p{margin:0}.lask .nb,.lask .chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.lask.in{margin:16px 0 0}
.lpick{display:grid;gap:8px;margin-top:10px}.lpk{display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;padding:12px 14px;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}.lpk small{color:var(--mute);font-size:13px;line-height:1.3}.lpk.on{border-color:var(--fill);background:color-mix(in srgb,var(--fill) 8%,var(--card))}
.lhow{margin:0;padding:0;list-style:none;counter-reset:h;display:grid;gap:12px}.lhow li{counter-increment:h;display:grid;grid-template-columns:34px 1fr;gap:2px 10px}.lhow li::before{content:counter(h);grid-row:span 2;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:var(--fill);color:var(--onf);font-weight:700}.lhow span{color:var(--mute);font-size:15px}
.lsh{margin:18px 0 6px;font-size:15px}.lsh:first-child{margin-top:0}.ldadd input[type=date]{flex:0 0 auto;width:auto}.lchk{display:flex;align-items:center;gap:10px;flex-direction:row}.lchk input{width:22px;min-height:22px;flex:none}
.lfcl{list-style:none;padding:0;margin:10px 0 0;display:grid;gap:6px;font-size:14px}.lfcl li{display:flex;align-items:center;gap:10px}.lfcl i{width:22px;height:0;flex:none;border-top:3px solid var(--fill)}.lfcl i.lfc{border-top:3px dashed var(--acc)}.lfcl i.lid{border-top:2px dashed var(--mute)}
@media(max-width:520px){.lring{flex-direction:column;align-items:flex-start}.ltool .btn{flex:1 1 calc(50% - 8px);justify-content:center}}@media(max-width:400px){.ltool .btn{padding-inline:8px;font-size:14.5px;gap:6px}}`});
})(self.M27);
