/* Мой 2027 · модуль «Аналитика». Всё считается из настоящих данных: задачи, привычки, шаги целей, победы.
   Колесо баланса: текущее S.year.wheel {сфера:[сейчас,хочу]} (рисует ядровый wheelSVG, из PR #7 после слияния),
   история S.year.wh {'ГГГГ-ММ': {сфера: 1..10}} — одна оценка на месяц, повтор в том же месяце перезаписывает.
   Оценки — самооценка, не диагностика. */
(function(A){
const {t,esc,key,parse,addDays,todayK,commit,render,sheet,field,toast}=A;
const S=()=>A.S,V=()=>A.V,D=()=>A.D();
const SPH=['health','money','work','love','rest','growth','people','spirit'];
const pct=x=>Math.round(x*100)+'%';
const ym=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');

function yearOf(){const n=new Date();return V().sy||n.getFullYear()}

/* помесячные ряды за выбранный год */
function series(Y){const tasks=Array(12).fill(0),habs=Array(12).fill(0),steps=Array(12).fill(0),wins=Array(12).fill(0),due=Array(12).fill(0);
  const inY=k=>k&&k.slice(0,4)===String(Y),mi=k=>+k.slice(5,7)-1;
  S().tasks.forEach(x=>{const k=x.done&&(x.doneAt||x.date);if(inY(k))tasks[mi(k)]++});
  S().goals.forEach(g=>g.ms.forEach(m=>{if(m.done&&inY(m.at))steps[mi(m.at)]++}));
  S().wins.forEach(w=>{if(inY(w.date))wins[mi(w.date)]++});
  const tt=new Date();
  S().habits.forEach(h=>{const st=A.hStart(h);Object.keys(h.log).forEach(k=>{if(h.log[k]&&inY(k))habs[mi(k)]++});
    for(let m=0;m<12;m++){const a=new Date(Y,m,1),b=new Date(Y,m+1,0);for(let d=new Date(Math.max(a,st));d<=b&&d<=tt;d=addDays(d,1))if(A.isDue(h,d,st))due[m]++}});
  return{tasks,habs,steps,wins,due}}

/* столбики одного ряда: тонкие, скруглённые к данным, подписи месяцев, подсказка на каждом столбике */
function bars(vals,lab,fmt,aria){if(!vals.some(Boolean))return `<p class="hint" style="margin-top:12px">${esc(t('sa_empty'))}</p>`;const M=D(),mx=Math.max(1,...vals),cm=new Date().getFullYear()===yearOf()?new Date().getMonth():-1;
  return `<div class="sbars" role="img" aria-label="${esc(aria)}">${vals.map((v,i)=>`<div class="sb${i===cm?' cur':''}" title="${esc(M.months[i])}: ${esc(fmt(v,i))}"><b>${v?esc(lab?lab(v):String(v)):''}</b><i style="height:${v?Math.max(4,v/mx*100):0}%"></i><span>${esc(M.mshort[i].slice(0,3))}</span></div>`).join('')}</div>
  <details class="tv"><summary>${esc(t('sa_table'))}</summary><table><tbody>${vals.map((v,i)=>`<tr><th scope="row">${esc(M.months[i])}</th><td>${esc(fmt(v,i))}</td></tr>`).join('')}</tbody></table></details>`}

/* ---------- колесо: оценки и история ---------- */
const hist=()=>{const y=S().year||{};return A.isObj(y.wh)?y.wh:{}};
function nowVals(){const w=(S().year||{}).wheel||{};const o={};SPH.forEach(s=>{const v=w[s];o[s]=Array.isArray(v)?+v[0]||0:0});return o}
function wheelCard(){const M=D(),w=(S().year||{}).wheel,H=hist(),ks=Object.keys(H).sort(),cur=nowVals(),has=SPH.some(s=>cur[s]);
  const avg=has?SPH.reduce((a,s)=>a+cur[s],0)/SPH.length:0;
  const srt=SPH.slice().sort((a,b)=>cur[b]-cur[a]),top=srt[0],low=srt[srt.length-1];
  const last=ks.length>1?H[ks[ks.length-2]]:null;
  const spark=s=>{const pts=ks.map(k=>+H[k][s]||0);if(pts.length<2)return '';const W=90,Hh=24,x=i=>i/(pts.length-1)*W,y=v=>Hh-2-(v-1)/9*(Hh-4);
    return `<svg class="spk" viewBox="0 0 ${W} ${Hh}" aria-hidden="true"><polyline points="${pts.map((v,i)=>x(i).toFixed(1)+','+y(v).toFixed(1)).join(' ')}"/><circle cx="${x(pts.length-1)}" cy="${y(pts[pts.length-1])}" r="3"/></svg>`};
  return `<section class="card wcard"><h2>${esc(t('y_wheel'))}<span>${esc(t('sa_self'))}</span></h2>
    ${w&&has?`<div class="wrow"><div class="wsvg">${A.wheelSVG(w)}</div><div class="wsum">
      <div class="hsb"><b>${avg.toFixed(1)}</b><span>${esc(t('sa_avg'))}</span></div>
      <div class="hsb"><b>${esc(M.sph[top])} · ${cur[top]}</b><span>${esc(t('sa_top'))}</span></div>
      <div class="hsb"><b>${esc(M.sph[low])} · ${cur[low]}</b><span>${esc(t('sa_low'))}</span></div></div></div>`:`<p class="hint">${esc(t('sa_wnone'))}</p>`}
    <div class="acts" style="margin-top:12px"><button type="button" class="btn" data-act="saRate">${esc(H[ym(new Date())]?t('sa_rerate'):t('sa_rate'))}</button></div>
    ${ks.length?`<p class="fk">${esc(t('sa_hist'))} · ${ks.length}</p><ul class="list whist">${SPH.map(s=>{const v=+(H[ks[ks.length-1]][s])||0,p=last?+last[s]||0:null,d=p==null?null:v-p;
      return `<li class="it"><div class="t">${esc(M.sph[s])}</div>${spark(s)}<b class="wv">${v}</b><span class="wd${d>0?' up':d<0?' dn':''}">${d==null||d===0?'':(d>0?'+':'')+d}</span></li>`}).join('')}</ul>
      <p class="hint">${esc(t('sa_hist_p',{a:fmtYm(ks[0]),b:fmtYm(ks[ks.length-1])}))}</p>`:''}
  </section>`}
const fmtYm=k=>{const[y,m]=k.split('-');return (A.LANG==='ru'?D().months[+m-1].toLowerCase():D().months[+m-1])+' '+y};
function rateSheet(){const M=D(),k=ym(new Date()),prev=hist()[k]||nowVals();
  sheet(t('sa_rate_t',{m:fmtYm(k)}),`<p class="hint" style="margin-bottom:12px">${esc(t('sa_rate_p'))}</p>${SPH.map(s=>{const v=+prev[s]||5;return `<label class="fl wsl">${esc(M.sph[s])} <b id="sv_${s}">${v}</b><input type="range" min="1" max="10" step="1" name="${s}" value="${v}" data-sv="${s}"></label>`}).join('')}`,
    fd=>{const o={};SPH.forEach(s=>o[s]=Math.max(1,Math.min(10,+fd.get(s)||5)));
      commit(['year'],()=>{const y=S().year;if(!A.isObj(y.wh))y.wh={};y.wh[k]=o;if(!A.isObj(y.wheel))y.wheel={};SPH.forEach(s=>{const c=y.wheel[s];y.wheel[s]=[o[s],Array.isArray(c)?c[1]:8]})},'t_saved')})}

/* ---------- страница ---------- */
function view(){const M=D(),Y=yearOf(),sr=series(Y),G=S().goals,tk=todayK();
  const done=G.filter(A.goalDone).length,act=G.filter(A.goalLive).length,ag=G.length?G.reduce((a,g)=>a+A.gProg(g),0)/G.length:0;
  const habY=sr.habs.reduce((a,b)=>a+b,0),act12=sr.tasks.map((v,i)=>v+sr.habs[i]+sr.steps[i]);
  const hPct=sr.habs.map((v,i)=>sr.due[i]?Math.min(1,v/sr.due[i]):0);
  const kpi=(v,l)=>`<div class="kpi"><b>${v}</b><small>${esc(l)}</small></div>`;
  const byCat=S().cats.map(c=>[c,G.filter(g=>g.cat===c.id).length,G.filter(g=>g.cat===c.id&&A.goalDone(g)).length]).filter(x=>x[1]);
  const yrs=[...new Set([new Date().getFullYear(),2027,...S().tasks.map(x=>+String(x.doneAt||x.date).slice(0,4)).filter(Boolean)])].sort();
  return `<section class="hero"><div class="wrap">
    <h1>${esc(t('nav_stats'))}</h1><p class="sub">${esc(t('sa_sub'))}</p>
    <div class="kpis">${kpi(G.length,t('sa_goals'))}${kpi(done,t('st_done'))}${kpi(act,t('st_act'))}${kpi(pct(ag),t('st_year'))}${kpi(habY,t('sa_habs',{y:Y}))}${kpi(S().wins.length+((S().game||{}).garden||[]).length,t('sa_ach'))}</div>
    <div class="chips scroll">${yrs.map(y=>`<button type="button" class="chip${y===Y?' on':''}" data-act="saY" data-y="${y}">${y}</button>`).join('')}</div>
  </div></section>
  <div class="wrap"><div class="grid g2 mas">
    ${wheelCard()}
    <section class="card"><h2>${esc(t('sa_act'))}<span>${act12.reduce((a,b)=>a+b,0)}</span></h2><p class="hint">${esc(t('sa_act_p'))}</p>${bars(act12,'',(v,i)=>t('sa_act_tip',{a:sr.tasks[i],b:sr.habs[i],c:sr.steps[i]}),t('sa_act'))}</section>
    <section class="card"><h2>${esc(t('sa_hab'))}</h2><p class="hint">${esc(t('sa_hab_p'))}</p>${S().habits.length?bars(hPct.map(x=>Math.round(x*100)),v=>v+'%',v=>v+'%',t('sa_hab')):`<p class="hint">${esc(t('habits_none'))}</p>`}</section>
    <section class="card"><h2>${esc(t('sa_steps'))}<span>${sr.steps.reduce((a,b)=>a+b,0)}</span></h2><p class="hint">${esc(t('sa_steps_p'))}</p>${bars(sr.steps,'',v=>String(v),t('sa_steps'))}</section>
    <section class="card bars"><h2>${esc(t('sa_cat'))}<span>${esc(t('sa_cat_s'))}</span></h2>${byCat.length?byCat.map(([c,n,d])=>`<div class="br"><span>${esc(A.catName(c))}</span><b>${d} / ${n}</b><div class="track sct" role="img" aria-label="${d} / ${n}">${d?`<i style="width:${Math.max(4,d/n*100)}%;background:${esc(c.color)}"></i>`:''}</div></div>`).join(''):`<p class="hint">${esc(t('no_goals'))}</p>`}</section>
    <section class="card"><h2>${esc(t('sa_wins'))}<span>${sr.wins.reduce((a,b)=>a+b,0)}</span></h2>${bars(sr.wins,'',v=>String(v),t('sa_wins'))}</section>
  </div>
  <section class="sec"><h2>${esc(t('heat'))}</h2><p>${esc(t('heat_sub'))}</p>
    ${S().habits.length?`<div class="chips light scroll" style="margin:0 0 12px"><button type="button" class="chip${!V().hsel?' on':''}" data-act="hsel" data-id="">${esc(t('all_habits'))}</button>${S().habits.map(h=>`<button type="button" class="chip${V().hsel===h.id?' on':''}" data-act="hsel" data-id="${h.id}">${esc(h.title)}</button>`).join('')}</div>`:''}
    <div class="card hcard">${A.heatHTML()}</div></section>
  </div>`}

function act(a,b){if(a==='saRate'){rateSheet();return true}if(a==='saY'){V().sy=+b.dataset.y;render();return true}return false}
function input(el){const s=el.dataset&&el.dataset.sv;if(!s)return false;const o=document.getElementById('sv_'+s);if(o)o.textContent=el.value;return true}

A.reg('stats',{view,act,input,
css:`.sbars{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:2px;height:150px;align-items:end;margin-top:12px}
.sb{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:3px;min-width:0}
.sb i{display:block;width:72%;max-width:22px;border-radius:4px 4px 0 0;background:var(--fill)}.sb.cur i{background:var(--acc)}
.sb b{font-size:10px;font-weight:600;color:var(--mute);min-height:13px;white-space:nowrap;max-width:100%;overflow:hidden}.sb span{font-size:10px;color:var(--mute);border-top:1px solid var(--line);width:100%;text-align:center;padding-top:3px}
.tv{margin-top:8px;font-size:13px;color:var(--mute)}.tv summary{cursor:pointer;min-height:32px;display:flex;align-items:center}.tv table{width:100%;border-collapse:collapse}.tv th,.tv td{text-align:left;padding:3px 0;border-top:1px solid var(--line);font-weight:400}.tv td{text-align:right;color:var(--ink)}
.wrow{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:12px;align-items:center}@media(max-width:520px){.wrow{grid-template-columns:1fr}}
.wsvg svg{width:100%;height:auto;display:block}.wsum{display:grid;gap:8px}.wsum .hsb{background:color-mix(in srgb,var(--line) 30%,var(--card));border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:2px}.wsum .hsb b{font:600 18px/1.15 var(--fh)}.wsum .hsb span{font-size:12px;color:var(--mute)}
.whist .it{gap:10px}.spk{width:90px;height:24px;flex:none}.spk polyline{fill:none;stroke:var(--fill);stroke-width:2;stroke-linejoin:round;stroke-linecap:round}.spk circle{fill:var(--fill)}
.wv{width:24px;text-align:right;font:600 16px var(--fh)}.wd{width:30px;font-size:13px;font-weight:600;color:var(--mute)}.wd.up{color:var(--fill)}
.wsl{display:grid;grid-template-columns:1fr auto;align-items:center}.wsl input{grid-column:1/-1;padding:0;min-height:44px;border:0;background:none;accent-color:var(--fill)}
.bars .track{position:relative}.bars .sct{background:color-mix(in srgb,var(--ink) 14%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ink) 10%,transparent)}`,
i18n:{
ru:{sa_sub:'Твой путь в цифрах. Всё считается из того, что ты отмечаешь.',sa_goals:'Целей всего',sa_habs:'Отметок привычек в {y}',sa_ach:'Побед и цветов',
 sa_self:'самооценка',sa_avg:'средняя оценка',sa_top:'самая сильная сфера',sa_low:'ждёт внимания',sa_wnone:'Колесо ещё не заполнено. Оцени восемь сфер от 1 до 10, это займёт минуту.',
 sa_rate:'Оценить этот месяц',sa_rerate:'Переоценить этот месяц',sa_rate_t:'Колесо баланса · {m}',sa_rate_p:'Оцени, как ты сейчас ощущаешь каждую сферу. Это самооценка, а не диагноз: честно и без строгости.',
 sa_hist:'История оценок',sa_hist_p:'Первая оценка: {a}. Число справа показывает изменение к прошлой.',sa_empty:'Здесь пока пусто. График появится, как только будут отметки за этот год.',
 sa_act:'Активность по месяцам',sa_act_p:'Задачи, отметки привычек и шаги целей вместе.',sa_act_tip:'задач {a} · привычек {b} · шагов {c}',
 sa_hab:'Выполнение привычек',sa_hab_p:'Доля дней по плану, которые отмечены.',sa_steps:'Прогресс целей по месяцам',sa_steps_p:'Сколько шагов целей закрыто в каждом месяце.',
 sa_cat:'Цели по сферам',sa_cat_s:'выполнено / всего',sa_wins:'Победы по месяцам',sa_table:'Показать таблицей'},
uz:{sa_sub:'Yoʻlingiz raqamlarda. Hammasi siz belgilagan narsalardan hisoblanadi.',sa_goals:'Jami maqsadlar',sa_habs:'{y}-yildagi odat belgilari',sa_ach:'Gʻalabalar va gullar',
 sa_self:'oʻz bahosi',sa_avg:'oʻrtacha baho',sa_top:'eng kuchli soha',sa_low:'eʼtibor kutmoqda',sa_wnone:'Gʻildirak hali toʻldirilmagan. Sakkiz sohani 1 dan 10 gacha baholang, bir daqiqa oladi.',
 sa_rate:'Shu oyni baholash',sa_rerate:'Shu oyni qayta baholash',sa_rate_t:'Hayot gʻildiragi · {m}',sa_rate_p:'Har bir sohani hozir qanday his qilayotganingizni baholang. Bu tashxis emas, oʻz bahongiz: halol va qattiqqoʻllarsiz.',
 sa_hist:'Baholar tarixi',sa_hist_p:'Birinchi baho: {a}. Oʻngdagi son oldingisiga nisbatan oʻzgarish.',sa_empty:'Hozircha boʻsh. Shu yil uchun belgilar paydo boʻlishi bilan grafik chiqadi.',
 sa_act:'Oylar boʻyicha faollik',sa_act_p:'Vazifalar, odat belgilari va maqsad qadamlari birga.',sa_act_tip:'vazifa {a} · odat {b} · qadam {c}',
 sa_hab:'Odatlarning bajarilishi',sa_hab_p:'Reja boʻyicha kunlarning belgilangan ulushi.',sa_steps:'Oylar boʻyicha maqsad progressi',sa_steps_p:'Har oyda nechta maqsad qadami yopilgan.',
 sa_cat:'Sohalar boʻyicha maqsadlar',sa_cat_s:'bajarildi / jami',sa_wins:'Oylar boʻyicha gʻalabalar',sa_table:'Jadval koʻrinishida'}
}});
})(self.M27);
