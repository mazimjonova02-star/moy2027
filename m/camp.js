/* Мой 2027 · костёр у озера: вечером сесть, посмотреть, что сделано за день, записать хорошее (улетает фонариком) и одно дело на завтра.
   Своих данных нет: поленья — закрытые сегодня дела и привычки, записи идут в S.wins через m/lantern.js и в S.tasks. */
(function(A){
const{sin,cos,PI,min,max,hypot,atan2}=Math,TAU=PI*2,T=(k,o)=>A.t(k,o),esc=A.esc,KEY=['clog','cwood'];
/* между розой и водопадом, на берегу; сидим лицом к воде */
const L=hypot(20,70),DX=-20/L,DZ=70/L,PX=20+DX*14,PZ=-70+DZ*14,AT=[PX+DX*17.6,PZ+DZ*17.6],YAW=atan2(-DX,DZ),SEAT=[AT[0]+DX*2.9,AT[1]+DZ*2.9,YAW,-.13],SX=cos(YAW),SZ=sin(YAW);
let draft='';
const tom=()=>A.key(A.addDays(A.parse(A.todayK()),1)),done=()=>{const k=A.todayK(),S=A.S;return[...S.tasks.filter(x=>x.date===k&&x.done),...S.habits.filter(h=>h.log[k])].map(x=>x.title)},said=()=>A.S.wins.some(w=>w&&w.date===A.todayK());
let nk='',nn=0;const n_=()=>nn;
function mesh(k){const kit=A.MOD.intro.kit,{mesh,surf,vert,mc,ns}=kit,m=mesh(),big=k==='clog',H=big?1.05:.34,R=big?.27:.085,N=big?18:9;
  /* бревно вдоль x: кора с продольными бороздами, на срезах годовые кольца */
  surf(m,(u,v)=>{const a=u*TAU,r=R*(1+.07*sin(a*5+v*3)+.05*(ns(u*14,v*5,2)-.5));return[(v*2-1)*H,cos(a)*r,sin(a)*r]},N,big?14:4,(u,v)=>{const a=u*TAU,g=ns(sin(a)*6,v*(big?5:2),cos(a)*6),c=mc([.24,.15,.10],[.56,.38,.25],g*.8+.2*Math.abs(sin(a*9+v*4)));return big&&cos(a)>.55&&ns(v*6,u*3,7)>.55?mc(c,[.30,.46,.18],.7):c},(u,v)=>[(v*2-1)*H,0,0]);
  for(const s of[-1,1]){const n=[s,0,0],c0=m.n;vert(m,[s*(H+.012),0,0],n,[.94,.72,.46],0);for(let j=1;j<=4;j++)for(let i=0;i<=N;i++){const a=i/N*TAU,r=R*j/4*1.01;vert(m,[s*(H+.01*(1-j/4)),cos(a)*r,sin(a)*r],n,j===4?[.34,.21,.13]:j%2?[.80,.57,.35]:[.93,.72,.47],0);if(i){const q=c0+1+(j-1)*(N+1)+i;if(j===1)m.i.push(c0,q-1,q);else m.i.push(q-1,q-N-2,q,q,q-N-2,q-N-1)}}}
  return m}
A.reg('camp',{AT,SEAT,KEY,mesh,wall:[[AT[0],AT[1],.95]],light:()=>[AT[0],AT[1],3.6+min(6,n_())*.35,1],
  draw(D){const[x,z]=AT;if(!D.seen(x,D.gnd(x,z)+1,z,4))return;const k=A.todayK()+A.S.tasks.length;if(nk!==k||!(D.t%1>.03)){nk=k;nn=done().length}
    const nt=1-D.dl,o=(m,a,b,s,yaw,y,B)=>{const X=x+SX*a+DX*b,Z=z+SZ*a+DZ*b;D.B(B);D.O(X,D.gnd(X,Z)+y,Z,s,yaw);D.draw(m,X,Z)};
    if(A.MOD.yard){D.need('fire');o('fire',0,0,1.12,.4,-.03,.02+.1*nt)}D.need('clog');D.need('cwood');
    o('clog',0,3.05,1,-YAW,.18,.02+.10*nt);o('clog',-2.6,.7,.82,-YAW+1.35,.15,.02+.10*nt);
    /* поленница рядом: полено за каждое закрытое дело */
    for(let i=0,r=0,c=0;i<min(10,nn);i++){o('cwood',1.55+(c+r*.5)*.17,.25,1,-YAW+PI/2,.07+r*.148,.02+.12*nt);if(++c>=4-r){c=0;r++}}},
  pts(add,a,D){const[x,z]=AT,y=D.gnd(x,z),t=D.t,nt=1-D.dl;if(!D.seen(x,y+1,z,4))return;const p=.82+min(6,nn)*.10;
    add(a,[x,y+.45*p,z],-1.7*p,0,[1,.55,.18,.40+.38*nt+.08*sin(t*11)+.05*sin(t*17)]);
    for(let i=0;i<20;i++){const k=(t*(.85+.1*(i%4))+i*.377)%1,b=i*2.4+t*.6,r=.24*p*(1-k)*(.5+.5*(i%3)/2);add(a,[x+sin(b)*r+.07*sin(t*5+i)*k,y+.18+k*p*(.85+.28*(i%3)),z+cos(b)*r],.29*p*(1-k*.75),0,[1,.64-.40*k,.20-.16*k,.75*(1-k)*min(1,k*8)])}
    for(let i=0;i<9;i++){const k=(t*.24+i*.117)%1,q=i*2.1;add(a,[x+(.25+.7*k)*sin(q+t*.9)*k,y+.7+k*(3.2+i%3),z+(.25+.7*k)*cos(q*1.3+t*.7)*k],.034,0,[1,.70-.3*k,.28,(1-k)*(.35+.65*nt)])}},
  up:g=>[AT[0],g.world.gnd(...AT)+1.5,AT[1]],keep(v){draft=v},clear(){draft=''},
  body(){const N=done(),k=tom(),X=A.S.tasks.filter(x=>x.date===k);return`<h2>${esc(T('cm_h'))}</h2><p>${esc(T(N.length?'cm_n':'cm_0',{n:N.length}))}</p>${N.length?`<ul class="cml">${N.slice(0,6).map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}
    <h3>${esc(T(said()?'cm_g2':'cm_g'))}</h3><form data-w="lant" class="cmf"><input name="t" maxlength="300" autocomplete="off" value="${esc(draft)}" aria-label="${esc(T('cm_g'))}" placeholder="${esc(T('cm_gp'))}"><button class="wb go">${esc(T('ln_go'))}</button></form>
    <h3>${esc(T('cm_t'))}</h3>${X.length?`<ul class="cml">${X.map(x=>`<li>${esc(x.title)}</li>`).join('')}</ul>`:''}<form data-w="addT" data-d="${k}"><input name="t" maxlength="120" autocomplete="off" aria-label="${esc(T('cm_t'))}" placeholder="${esc(T('cm_tp'))}"><button class="wb" aria-label="${esc(T('w_add'))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button></form>`},
  /* вечером один раз позвать, если за день ещё ничего не записано */
  call:()=>new Date().getHours()>=18&&!said()&&!A.S.meta.sample,
  css:`#wrld .wp .cml{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:6px}#wrld .wp .cml li{display:block;min-height:0;padding:9px 14px;border-radius:10px;background:#fff8e6;box-shadow:inset 0 0 0 1px #d9c493;color:#2c2740;font:500 16px/1.35 var(--fb);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`,
  i18n:{ru:{cm_l:'Костёр у озера',cm_a:'Посидеть у костра',cm_h:'Вечер у костра',cm_n:'Сделано сегодня: {n}. Каждое дело подкинуло полено, и огонь выше.',cm_0:'Сегодня без отмеченных дел. Костёр всё равно горит.',cm_g:'Что хорошего было сегодня?',cm_g2:'Ещё что-то хорошее?',cm_gp:'Например, долгая прогулка',cm_t:'Одно дело на завтра',cm_tp:'Самое важное',cm_call:'Вечер. У озера горит костёр, приходи посидеть.'},
    uz:{cm_l:'Koʻl boʻyidagi gulxan',cm_a:'Gulxan yonida oʻtirish',cm_h:'Gulxan yonidagi oqshom',cm_n:'Bugun bajarildi: {n}. Har bir ish oʻtin tashladi, olov balandroq.',cm_0:'Bugun belgilangan ish yoʻq. Gulxan baribir yonib turibdi.',cm_g:'Bugun qanday yaxshilik boʻldi?',cm_g2:'Yana biror yaxshi narsa?',cm_gp:'Masalan, uzoq sayr',cm_t:'Ertaga uchun bitta ish',cm_tp:'Eng muhimi',cm_call:'Oqshom. Koʻl boʻyida gulxan yonyapti, keling.'}}});
})(self.M27);
