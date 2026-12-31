/* Мой 2027 · астероид Б-612: дом Маленького принца посреди поля.
   Стул: сесть и смотреть закат, потом подвинуть и посмотреть ещё (S.year.sun — сколько закатов). Ростки баобабов: каждый день три новых, выдернешь все — две звезды (S.year.b6={d,g}).
   Планета живёт в m/world.js рядом с планетами целей, но целью не является. */
(function(A){
const{sin,cos,PI,abs,max,min,hypot,sqrt,pow}=Math,TAU=PI*2,KEY=['bchair','bspr'],T=(k,o)=>A.t(k,o),AT=[4,-30],R=3.1;
function mesh(k){const kit=A.MOD.intro.kit,{mesh,surf,globe,mc,ns}=kit,m=mesh(),
  wood=(u,v)=>mc([.46,.27,.14],[.80,.55,.32],ns(u*9,v*14,3)*.8+.1),
  tube=(a,b,r0,r1,c,n)=>{const d=kit.nm(kit.sb(b,a)),x=kit.nm(kit.cx(d,[.31,.2,.93])),y=kit.cx(d,x),L=v=>a.map((q,i)=>q+(b[i]-q)*v);surf(m,(u,v)=>{const q=u*TAU,r=r0+(r1-r0)*v,o=L(v);return o.map((z,i)=>z+x[i]*cos(q)*r+y[i]*sin(q)*r)},n||8,3,c,(u,v)=>L(v))},
  ball=(p,r,c)=>{const b=m.n;globe(m,[0,0,0],1,()=>0,()=>c,12,8,1);for(let i=b;i<m.n;i++)for(let j=0;j<3;j++)m.v[i*10+j]=p[j]+m.v[i*10+j]*r[j]};
  if(k==='bchair'){for(const x of[-.24,.24]){tube([x,-.06,.22],[x*.94,.46,.20],.032,.036,wood);tube([x,-.06,-.22],[x*.96,1.02,-.27],.032,.028,wood)}ball([0,.48,0],[.31,.045,.28],[.72,.47,.26]);ball([0,.53,0],[.26,.055,.23],[.86,.20,.24]);
    for(const y of[.66,.80,.94])tube([-.24,y,-.245],[.24,y,-.245],.024,.024,wood);for(const x of[-.24,.24])ball([x,1.05,-.272],[.042,.05,.042],[.95,.72,.30]);tube([-.235,.20,.21],[.235,.20,.21],.018,.018,wood)}
  if(k==='bspr'){ball([0,-.01,0],[.17,.06,.17],[.42,.28,.18]);tube([0,0,0],[.02,.26,.01],.035,.022,[.50,.36,.22]);for(let i=0;i<5;i++){const a=i*TAU/5,s=sin(a),c=cos(a);surf(m,(u,v)=>{const w=(u-.5)*.15*sin(v*PI),l=.02+v*.23;return[.02+s*l+c*w,.25+.13*v-.12*v*v,c*l-s*w]},4,6,(u,v)=>mc([.26,.48,.14],[.62,.82,.28],v),()=>[0,.1,0])}ball([.02,.30,.01],[.03,.045,.03],[.75,.88,.40])}
  return m}
/* ---- планета ---- */
const K=()=>A.MOD.intro.kit,sph=(y,a)=>{const r=sqrt(1-y*y);return[sin(a)*r,y,cos(a)*r]};
function make(gnd){const Z=A.MOD.orb,D=Z.gen('b612','meadow');for(let i=0;i<D.m.length;i++)if(D.m[i]===Z.MI.sea){D.m[i]=Z.MI.grass;D.h[i]=.01}
  D.o=[['vol',sph(.58,.55),.62,0],['vol',sph(.40,-.75),.62,1],['vol',sph(.12,.0),.40,2],['bush',sph(.1,2.6),.7,0],['stone',sph(-.1,5.3),.7,0]];D.C=A.MOD.world.w.eng.PC[3];
  return{id:'b612',g:{id:'b612',title:T('b6_t'),ms:[],pl:{}},i:2,r:R,c:[AT[0],gnd(...AT)+R+2.1,AT[1]],k:3,t:0,ring:0,air:4,p:.3,pv:.3,done:false,ms:0,md:0,q:0,born:-9,open:true,D,wait:1,home:1}}
/* ---- что на ней делать ---- */
const day=()=>A.todayK(),got=()=>{const b=(A.S.year||{}).b6;return b&&b.d===day()&&Array.isArray(b.g)?b.g:[]},suns=()=>+(A.S.year||{}).sun||0;let mv=0,run=null;
const chairL=()=>sph(.995,-1.1+mv*.7),h=i=>(A.MOD.orb.hsh(day()+'b'+i)%997)/997;
const spr=()=>[0,1,2].filter(i=>!got().includes(i)).map(i=>({k:'Bs'+i,l:sph([.45,-.15,-.55][i]+.2*(h(i)-.5),.2+i*2.1+h(i+5)*.8),m:'bspr',s:1.5,t:T('b6_spr'),a:T('b6_pull'),up:.95}));
const spots=()=>[...(run?[]:[{k:'Bc',l:chairL(),m:'bchair',s:.85,t:T('b6_chair'),cnt:suns()?T('b6_n',{n:suns()}):'',a:T(mv?'b6_again':'b6_sit'),up:1.15}]),...spr()],all=()=>run?[{l:chairL(),m:'bchair',s:.85},...spr()]:spots();
/* солнце садится там, где tod = .5 */
const SUN=[-.91,0,-.42];
function act(k,w){const e=w.eng,g=e.gw,u=w.ui;if(!g||!g.p.home)return;
  if(k==='Bc'){run={t:0,a:e.tod};e.seat(chairL());const c=g.p.c;e.face_([c[0]+SUN[0]*400,c[1]+34,c[2]+SUN[2]*400],1);e.say('go');u.tell(T('b6_look'),5000);return}
  const i=+k.slice(2),s=spr().find(x=>x.k===k);if(!s)return;const G=[...got(),i],q=e.onP(g.p,s.l);e.puff(K().ad(q.p,q.n,.3),26,[.62,.82,.30]);e.say(G.length>2?'joy':'drop');
  A.commit(['year'],()=>{const y=A.S.year;y.b6={d:day(),g:G};if(G.length===3)y.sb=(+y.sb||0)+2});u.tell(T(G.length===3?'b6_all':'b6_left',{n:3-G.length}),G.length===3?7000:4000)}
/* закат длится полминуты; встал раньше — просто обычный вечер */
function step(d,w){if(!run)return;const e=w.eng;if(!e.gw||!e.gw.seat){run=null;return}run.t+=d;const t=run.t,q=min(1,t/2.6),s=q*q*(3-2*q);
  if(t<2.6){let a=run.a;while(a>.42+.5)a-=1;e.tod=((a+(.425-a)*s)%1+1)%1}else e.tod=.425+min(1,(t-2.6)/25)*.105;
  if(t>28){run=null;mv++;const n=suns()+1;A.commit(['year'],()=>{A.S.year.sun=n});e.say('open');if(n===44){e.salute(14,null,.4);w.ui.tell(T('b6_44'),9000)}else w.ui.tell(T('b6_done',{n}),7000)}}
A.reg('b612',{KEY,AT,mesh,make,spots,all,/* не act: это имя забирает общий обработчик кнопок в index.html */use:act,step,shut(){run=null},get on(){return!!run},
  i18n:{ru:{b6_t:'Астероид Б-612',b6_go:'На Б-612, твой дом',b6_chair:'Стул для закатов',b6_n:'{n} из 44',b6_sit:'Сесть и смотреть закат',b6_again:'Подвинуть стул, ещё закат',b6_look:'Просто смотри. Встать можно в любой момент.',b6_done:'Закатов на Б-612: {n}. Подвинь стул, и солнце сядет ещё раз.',b6_44:'Сорок четыре заката! Больше не видел никто.',b6_spr:'Росток баобаба',b6_pull:'Выдернуть росток',b6_left:'Есть! Осталось ростков: {n}.',b6_all:'Чисто! Плюс две звезды. Баобабы полют каждый день, пока они маленькие. С отговорками так же.'},
    uz:{b6_t:'B-612 asteroidi',b6_go:'B-612 ga, uyingizga',b6_chair:'Quyosh botishi uchun stul',b6_n:'44 dan {n}',b6_sit:'Oʻtirib quyosh botishini koʻrish',b6_again:'Stulni surib, yana koʻrish',b6_look:'Shunchaki tomosha qiling. Istagan payt tursangiz boʻladi.',b6_done:'B-612 dagi quyosh botishlari: {n}. Stulni suring, quyosh yana botadi.',b6_44:'Qirq toʻrt marta quyosh botdi! Bundan koʻpini hech kim koʻrmagan.',b6_spr:'Baobab niholi',b6_pull:'Niholni sugʻurish',b6_left:'Boʻldi! Qolgan nihollar: {n}.',b6_all:'Toza! Yana ikki yulduz. Baobablar kichikligida har kuni oʻtaladi. Bahonalar ham shunday.'}}});
})(self.M27);
