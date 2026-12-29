/* Мой 2027 · парад планет: камера облетает все цели по очереди, вечер сменяется ночью, в конце салют и итог года. Кадры рисует m/world.js (eng.film). */
(function(A){
const{sin,cos,PI,min,max,hypot}=Math,T=(k,v)=>A.t(k,v),esc=A.esc,ez=q=>q<0?0:q>1?1:q*q*(3-2*q);
let e=null,E=null,t0=0,L=[],on=0,cur=-2,done=0,bye=0;
const IN=3.4,ST=4.6,TR=1.5;
/* где камера и куда смотрит у планеты i в момент u 0…1 */
const at=(i,u)=>{const p=L[i],a=p.a+(u-.5)*.75,D=p.r*(4.5-.6*u),c=p.c;return{E:[c[0]+sin(a)*D,max(E.world.gnd(c[0]+sin(a)*D,c[2]+cos(a)*D)+1,c[1]+p.r*(-.25+.5*u)),c[2]+cos(a)*D],P:[c[0],c[1]+p.r*.12,c[2]]}};
const mixv=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
function cam(t){const{nm,sb,cx}=A.MOD.intro.kit,n=L.length,u=t-t0,end=IN+n*ST;let q;
  const wide=k=>{const a=.5+k*.5;return{E:[sin(a)*(70+10*k),30+16*k,cos(a)*(70+10*k)],P:[0,4,-6]}};
  if(u<IN)q=wide(u/IN*.4);else if(u>=end)q=wide(.6+min(1.6,(u-end)*.10));else{const i=min(n-1,(u-IN)/ST|0);q=at(i,(u-IN-i*ST)/ST)}
  /* перелёт: последние полторы секунды кадра переходят в следующий по дуге */
  const seg=u<IN?0:u>=end?-1:((u-IN)/ST|0)+1,b=seg<0?0:seg*ST+IN-u;if(seg>=0&&b<TR){const k=ez(1-b/TR)*.5,o=seg>=n?wide(.6):at(seg,0),m=hypot(o.E[0]-q.E[0],o.E[2]-q.E[2]);q={E:mixv(q.E,o.E,k),P:mixv(q.P,o.P,k)};q.E[1]+=sin(k*PI)*min(14,m*.16)}
  else if(seg!==0){const s=seg<0?u-end:u-IN-(seg-1)*ST;if(s<TR){const k=.5+ez(s/TR)*.5,o=seg<0?at(n-1,1):seg===1?wide(.4):at(seg-2,1),m=hypot(o.E[0]-q.E[0],o.E[2]-q.E[2]);q={E:mixv(o.E,q.E,k),P:mixv(o.P,q.P,k)};q.E[1]+=sin(k*PI)*min(14,m*.16)}}
  q.E[1]=max(q.E[1],E.world.gnd(q.E[0],q.E[2])+.8);
  const f=nm(sb(q.P,q.E)),r=nm(cx(f,[0,1,0])),as=innerWidth/innerHeight;
  step(u,seg,end);return{E:q.E,f,r,u:cx(r,f),h:Math.tan(as<.8?.52:.42),as}}
function step(u,seg,end){if(!e||u<0)return;E.tod=.40+.20*min(1,u/end);const i=u<IN?-1:u>=end?L.length:seg-1;if(i!==cur){cur=i;const c=e.querySelector('.pdc');c.classList.remove('in');const p=L[i];
    setTimeout(()=>{if(!e||cur!==i)return;c.innerHTML=i<0?`<b>${esc(T('pd_in',{y:A.YEAR}))}</b><span>${esc(T('pd_n',{n:L.length}))}</span>`:p?`<b>${esc(p.t)}</b><span>${esc(p.d?T('w_done'):p.m?T('pd_s',{p:p.p,n:p.md,a:p.m}):T('pd_p',{p:p.p}))}</span>`:'';if(i<L.length)c.classList.add('in')},i<0?60:420);
    if(p&&p.d)setTimeout(()=>{if(e&&cur===i){E.salute(4,[p.c[0],p.c[1]+p.r,p.c[2]],.3)}},1300);if(i>=0&&i<L.length)E.say('go')}
  if(u>=end&&!done){done=1;E.P.yaw=-.1;E.salute(18,null,.45);E.say('open');bye=setTimeout(card,6500)}}
function card(){if(!e)return;const S=A.S,G=S.goals.filter(g=>g.st!=='dream'),n=G.length,d=G.filter(g=>A.goalDone(g)).length,m=G.reduce((k,g)=>k+g.ms.filter(x=>x.done).length,0),h=S.habits.reduce((k,x)=>k+Object.keys(x.log||{}).length,0),s=+((S.year||{}).sb)||0;
  const x=document.createElement('section');x.className='wp pdx';x.setAttribute('role','dialog');x.setAttribute('aria-label',T('pd_t',{y:A.YEAR}));x.innerHTML=`<h2>${esc(T('pd_t',{y:A.YEAR}))}</h2><dl>${[[n,'pd_a'],[d,'pd_b'],[m,'pd_c'],[h,'pd_d'],[S.tasks.filter(t=>t.done).length,'pd_e'],[s,'pd_f']].map(([v,k])=>`<div><dd>${v}</dd><dt>${esc(T(k))}</dt></div>`).join('')}</dl><div class="wrow"><button type="button" class="wb go" data-p="again">${esc(T('pd_again'))}</button><button type="button" class="wb pr" data-p="x">${esc(T('pd_back'))}</button></div>`;
  e.querySelector('.pdk').hidden=true;e.appendChild(x);x.querySelector('button').focus({preventScroll:true})}
/* какие планеты и с какой стороны их видно */
const list=()=>E.PS.slice().sort((a,b)=>a.done-b.done||a.i-b.i).slice(0,12).map(p=>({t:p.g.title,c:p.c,r:p.r,a:E.view(p),d:p.done,m:p.ms,md:p.md,p:Math.round(p.p*100)}));
function open(){const w=A.MOD.world.w;if(!w||e)return;E=w.eng;L=list();if(!L.length){w.ui.tell(T('pd_no'),4000);return}
  w.host.classList.add('inpd');e=document.createElement('div');e.className='pd';e.innerHTML=`<i></i><i></i><p class="pdc" role="status"></p><button type="button" class="wb pdk" data-p="x">${esc(T('w_skip'))}</button>`;w.host.appendChild(e);w.nohand=1;done=0;cur=-2;t0=E.tm;on=1;E.film=cam;
  e.addEventListener('click',q=>{const b=q.target.closest('[data-p]');if(!b)return;if(b.dataset.p==='again'){const x=e.querySelector('.pdx');if(x)x.remove();e.querySelector('.pdk').hidden=false;done=0;cur=-2;t0=E.tm}else shut()});
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){card();e.querySelector('.pdc').textContent=''}e.querySelector('.pdk').focus({preventScroll:true})}
function shut(){if(!e)return;clearTimeout(bye);e.remove();e=null;on=0;if(E)E.film=null;const w=A.MOD.world.w;if(w){w.nohand=0;w.host.classList.remove('inpd');w.eng.cv.focus({preventScroll:true})}}
A.reg('parade',{open,shut,get on(){return!!e},css:`#wrld.inpd .wtop>*:not(.vol),#wrld.inpd .wl,#wrld.inpd .wbd,#wrld.inpd .wjp,#wrld.inpd .wact,#wrld.inpd .whint,#wrld.inpd .wpar{display:none!important}#wrld .pd{position:absolute;inset:0;z-index:2}#wrld .pd>i{position:absolute;left:0;right:0;height:9vh;background:#0d1024;animation:pdB .7s cubic-bezier(.2,.8,.3,1)}#wrld .pd>i:first-child{top:0}#wrld .pd>i:nth-child(2){bottom:0}#wrld.inpd .wtop .vol{flex:0 0 auto;min-width:62px}@keyframes pdB{from{height:0}}
#wrld .pdc{position:absolute;left:0;right:0;bottom:13vh;margin:0 auto;padding:0 20px;max-width:900px;text-align:center;color:#fff6e0;text-shadow:0 2px 14px #0a0c22,0 0 3px #0a0c22;opacity:0;transform:translateY(14px);transition:opacity .5s,transform .6s cubic-bezier(.2,.8,.3,1)}#wrld .pdc.in{opacity:1;transform:none}#wrld .pdc b{display:block;font:400 clamp(34px,5.6vw,68px)/1.08 var(--fn);text-wrap:balance;overflow-wrap:anywhere}#wrld .pdc span{display:block;margin-top:8px;font:600 clamp(15px,1.6vw,20px)/1.3 var(--fb);color:#ffd982}
#wrld .pdk{position:absolute;right:16px;bottom:calc(1.6vh + env(safe-area-inset-bottom,0px))}#wrld .pdk[hidden]{display:none}#wrld .pdx{left:50%;right:auto;top:50%;translate:-50% -50%;width:min(460px,calc(100vw - 28px));bottom:auto}#wrld .pdx dl{display:grid;grid-template-columns:repeat(3,1fr);gap:14px 10px;margin:14px 0 20px}#wrld .pdx dd{margin:0;font:400 40px/1 var(--fn);color:#a5341f}#wrld .pdx dt{margin-top:4px;font:600 13px/1.25 var(--fb);color:#5d5570}@media(max-height:440px){#wrld .pdx{width:min(640px,calc(100vw - 150px))}#wrld .pdx dl{grid-template-columns:repeat(6,1fr);margin:8px 0 12px}#wrld .pdx dt{font-size:12px;hyphens:auto}#wrld .pdx dd{font-size:32px}}`,
  i18n:{ru:{pd_in:'Твой {y}',pd_n:'Планет в твоём небе: {n}',pd_s:'Пройдено {p}%, шагов {n} из {a}',pd_p:'Пройдено {p}%',pd_t:'Твой {y} год',pd_a:'всего планет',pd_b:'целей достигнуто',pd_c:'шагов сделано',pd_d:'отметок привычек',pd_e:'дел закрыто',pd_f:'звёзд найдено',pd_again:'Ещё раз',pd_back:'На землю',pd_no:'Пока ни одной планеты. Слепи первую, и парад начнётся.'},uz:{pd_in:'Sizning {y}',pd_n:'Osmoningizdagi sayyoralar: {n}',pd_s:'{p}% bosib oʻtildi, {a} qadamdan {n} tasi',pd_p:'{p}% bosib oʻtildi',pd_t:'Sizning {y}-yilingiz',pd_a:'sayyora',pd_b:'maqsadga erishildi',pd_c:'qadam qoʻyildi',pd_d:'odat belgisi',pd_e:'ish yopildi',pd_f:'yulduz topildi',pd_again:'Yana bir bor',pd_back:'Yerga',pd_no:'Hali sayyora yoʻq. Birinchisini yasang, parad boshlanadi.'}}});
})(self.M27);
