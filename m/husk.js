/* Мой 2027 · скорлупы планет и поход с Лисом к первой из них.
   Скорлупа — 24 осколка (ячейки Вороного на шаре), восемь материалов. Издали рисуется одной сеткой, в руках каждый осколок живёт сам: трескается, отходит, улетает (fresh).
   Рисует m/world.js (husk), бьёт по ней m/bench.js. Какая скорлупа у цели, нигде не хранится: считается по порядку целей.
   Хранится одно поле: S.year.first = {id, d}, первая планета, раскрытая своими руками. localStorage moy2027.hk: день, когда Лис уже звал. */
(function(A){
const{sin,cos,PI,min,max,abs,hypot,atan2,sqrt,pow,floor}=Math,TAU=PI*2,NS=24,NEED=9,T=(k,v)=>A.t(k,v),esc=A.esc;
const W=()=>A.MOD.world.w,K=()=>A.MOD.intro.kit;
/* dt мелкая фактура, gs блеск, tn сколько цвета планеты в скорлупе, gl свет изнутри, du цвет крошки, s звук удара */
const L=[
  {k:'stone',dt:4.5,gs:0,tn:1,gl:[1,1,1],du:[.80,.76,.84],s:'crack'},
  {k:'ice',dt:0,gs:1.5,tn:.22,gl:[.35,1.1,5],du:[.82,.94,1],s:'ice'},
  {k:'flow',dt:3.5,gs:0,tn:.12,gl:[1.05,1.2,1],du:[1,.66,.78],s:'clay'},
  {k:'bark',dt:6,gs:0,tn:.10,gl:[1,1.1,.8],du:[.72,.50,.32],s:'knock'},
  {k:'lava',dt:5,gs:0,tn:.06,gl:[1.2,.75,.5],du:[1,.52,.16],s:'crack'},
  {k:'pearl',dt:0,gs:1.1,tn:.16,gl:[1.1,1.1,3.2],du:[1,.88,.86],s:'ice'},
  {k:'night',dt:0,gs:.9,tn:.14,gl:[1,1.15,1.2],du:[1,.86,.45],s:'ice'},
  {k:'amber',dt:0,gs:1.6,tn:.05,gl:[1.1,1.1,.7],du:[1,.74,.28],s:'knock'}];
const tint=(k,c)=>c.map(v=>1+(v-1)*L[k].tn);
/* соседи по списку всегда в разном: шаг 5 взаимно прост с 8, а каждая восьмёрка ещё сдвинута */
const kind=id=>{const q=A.S.goals.findIndex(g=>g.id===id),pl=q<0?0:A.S.goals[q].pl,i=pl&&pl.hi!=null?+pl.hi||0:q;/* hi: место до первой перестановки, чтобы скорлупа не менялась (m/order.js) */return i<0?0:(i*5+floor(i/8)*3+1)%L.length};

/* ================= сетка ================= */
const CEN=[];/* середины осколков, общие для всех видов */
function cells(){if(CEN.length)return CEN;for(let i=0;i<NS;i++){const y=1-2*(i+.5)/NS,a=i*2.39996+.5*sin(i*7.3),r=sqrt(1-y*y);CEN.push(K().nm([sin(a)*r+.11*sin(i*3.1),y+.11*cos(i*5.7),cos(a)*r+.11*sin(i*4.3)]))}return CEN}
const HOT=[1.5,.86,.36];
/* h высота над единичным шаром, c цвет, d что растёт на осколке: at(угол, доля) даёт точку [направление, место] */
const LOOK={
  stone:{h:(d,n,e)=>1.03+(n-.5)*.10+(e-.5)*.05,c(d,n,e){const m=K().mc;return K().ss(.5,.95,d[1]+(e-.5)*.7)>.5?m([.20,.36,.13],[.42,.56,.20],n):m([.44,.42,.52],[.98,.95,1],e*.8+n*.25)}},
  ice:{flat:1,h:0,c:(d,n)=>K().mc([.30,.56,.86],[.80,.95,1.08],n*.9+d[1]*.18+.1),d(m,at,r){for(let i=0;i<3;i++){const q=at(r()*TAU,.15+r()*.55),s=.7+r()*.9;cone(m,q[1],tilt(q[0],r,.3),.072*s,.21*s,5,[.62,.86,1.08],[1.15,1.22,1.28])}}},
  flow:{h:(d,n,e)=>1.02+(n-.5)*.08+(e-.5)*.05,c:(d,n,e)=>K().mc([.12,.27,.09],[.36,.55,.18],e*.8+n*.2),d(m,at,r){const C=[[1,.50,.68],[1,.95,.90],[1,.76,.30],[.72,.54,.96],[.98,.36,.40]];for(let i=0;i<8;i++){const q=at(r()*TAU,sqrt(r())*.88);bloom(m,q[1],q[0],.060+.045*r(),C[r()*5|0],r()*TAU)}for(let i=0;i<4;i++){const q=at(r()*TAU,sqrt(r())*.9);leaf(m,q[1],tilt(q[0],r,1.1),.13,.035,[.18,.42,.14],[.50,.72,.26])}}},
  bark:{h:(d,n,e)=>1.02+.055*abs(sin(atan2(d[0],d[2])*7+n*5+d[1]*1.5))+(e-.5)*.03,c(d,n,e){const g=abs(sin(atan2(d[0],d[2])*7+n*5+d[1]*1.5));return K().mc([.30,.18,.11],[.86,.62,.40],g*.75+e*.3)},d(m,at,r){const n=r()<.55?3:1;for(let i=0;i<n;i++){const q=at(r()*TAU,r()*.7);for(let j=0;j<3;j++)leaf(m,q[1],tilt(q[0],r,1.3),.12+.07*r(),.04,[.20,.44,.12],[.62,.80,.28])}if(r()<.45){const q=at(r()*TAU,r()*.6);cone(m,q[1],q[0],.026,.10,6,[.86,.80,.70],[1,.96,.88],.6);const p=K().ad(q[1],q[0],.085);cap(m,p,q[0],.058,[.92,.26,.20])}}},
  lava:{h:(d,n,e)=>1.02+(n-.5)*.12+(e-.5)*.08,c(d,n,e){const v=abs(K().ns(d[0]*3.3+9,d[1]*3.3,d[2]*3.3)-.5),k=K().ss(.055,.012,v);return K().mc(K().mc([.13,.10,.13],[.34,.28,.32],e),[1.75,.62,.14],k)},d(m,at,r){for(let i=0;i<2;i++){const q=at(r()*TAU,r()*.7),s=.7+r()*.7;cone(m,q[1],tilt(q[0],r,.4),.075*s,.15*s,5,[.12,.10,.13],[.42,.33,.36])}}},
  pearl:{h:d=>1.0+.050*pow(abs(cos(atan2(d[0],d[2])*8)),.7)*min(1,2.2*sqrt(max(0,1-d[1]*d[1]))),c(d,n){const g=pow(abs(cos(atan2(d[0],d[2])*8)),.7);return K().mc(K().mc([.86,.52,.56],[1,.90,.84],g*.8+n*.2),[.80,.84,1.05],K().ss(.2,1,abs(d[1]))*.5)},d(m,at,r){if(r()<.6){const q=at(r()*TAU,.2+r()*.5),s=.03+r()*.025;ballAt(m,K().ad(q[1],q[0],s*.6),s,[1,.97,.95])}}},
  night:{h:(d,n)=>1.02+(n-.5)*.03,c:(d,n,e)=>K().mc([.09,.10,.32],[.32,.22,.58],n*.7+e*.4-.1),d(m,at,r){for(let i=0;i<5;i++){const q=at(r()*TAU,sqrt(r())*.86);star(m,K().ad(q[1],q[0],.012),q[0],i?.022+.03*r():.085,r()*TAU)}}},
  amber:{h:(d,n)=>1.02+(n-.5)*.09,c:(d,n,e)=>K().mc([.74,.30,.05],[1.12,.74,.22],n*1.2-.1+d[1]*.12),d(m,at,r){for(let i=0;i<2;i++){const q=at(r()*TAU,r()*.75);leaf(m,q[1],tilt(q[0],r,1.4),.17,.055,[.60,.16,.06],[.95,.42,.10])}}}};
const tilt=(n,r,k)=>K().nm([n[0]+(r()-.5)*k*2,n[1]+(r()-.5)*k*2,n[2]+(r()-.5)*k*2]);
const base=n=>{const{cx,nm}=K(),x=nm(cx(n,abs(n[1])>.9?[1,0,0]:[0,1,0]));return[x,cx(n,x)]};
const ringP=(p,x,y,r,a)=>{const{ad}=K();return ad(ad(p,x,cos(a)*r),y,sin(a)*r)};
function cone(m,p,ax,r,h,n,c0,c1,top){const{ad,nm,vert}=K(),[x,y]=base(ax),o=ad(p,ax,-r*.5),e=ad(p,ax,h);for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,q=nm(ad(ringP([0,0,0],x,y,1,(a+b)/2),ax,.25)),v=m.n;vert(m,ringP(o,x,y,r,a),q,c0);vert(m,ringP(o,x,y,r,b),q,c0);if(top){vert(m,ringP(e,x,y,r*top,b),q,c1);vert(m,ringP(e,x,y,r*top,a),q,c1);m.i.push(v,v+1,v+2,v,v+2,v+3)}else{vert(m,e,q,c1);m.i.push(v,v+1,v+2)}}}
function cap(m,p,ax,r,c){const{ad,nm,vert}=K(),[x,y]=base(ax),v=m.n,n=9;vert(m,ad(p,ax,r*.62),ax,c);for(const[s,h]of[[.72,.38],[1,0]])for(let i=0;i<n;i++)vert(m,ad(ringP(p,x,y,r*s,i/n*TAU),ax,r*h),nm(ad(ringP([0,0,0],x,y,1,i/n*TAU),ax,h*2+.2)),c);for(let i=0;i<n;i++){const j=(i+1)%n;m.i.push(v,v+1+i,v+1+j,v+1+i,v+1+n+i,v+1+n+j,v+1+i,v+1+n+j,v+1+j)}for(let i=0;i<4;i++){const a=i*1.7,q=nm(ad(ringP([0,0,0],x,y,.8,a),ax,1));ballAt(m,ad(p,q,r*.62),r*.14,[1,.96,.9])}}
function ballAt(m,p,s,c){const{globe}=K(),b=m.n;globe(m,[0,0,0],1,()=>0,()=>c,7,5,1);for(let i=b;i<m.n;i++)for(let j=0;j<3;j++)m.v[i*10+j]=p[j]+m.v[i*10+j]*s}
function bloom(m,p,ax,s,c,t){const{ad,nm,vert}=K(),[x,y]=base(ax),o=ad(p,ax,.012);for(let k=0;k<5;k++){const a=t+k*TAU/5,v=m.n;vert(m,o,ax,c.map(e=>e*.7),.01);vert(m,ad(ringP(o,x,y,s*.8,a-.42),ax,s*.22),ax,c,.02);vert(m,ad(ringP(o,x,y,s*1.1,a),ax,s*.34),ax,c,.02);vert(m,ad(ringP(o,x,y,s*.8,a+.42),ax,s*.22),ax,c,.02);m.i.push(v,v+1,v+2,v,v+2,v+3)}
  const v=m.n,q=ad(o,ax,s*.16);vert(m,ad(q,ax,s*.12),ax,[1.1,.86,.32],.01);for(let i=0;i<5;i++)vert(m,ringP(q,x,y,s*.26,i*TAU/5),nm(ad(ringP([0,0,0],x,y,1,i*TAU/5),ax)),[.95,.62,.16],.01);for(let i=0;i<5;i++)m.i.push(v,v+1+i,v+1+(i+1)%5)}
function leaf(m,p,ax,l,w,c0,c1){const{ad,cx,nm,vert}=K(),u=nm(p),s=nm(cx(ax,u)),v=m.n,n=nm(ad(u,ax,-.2)),o=ad(p,u,.004);vert(m,o,n,c0,.004);vert(m,ad(ad(ad(o,ax,l*.5),s,w),u,.012),n,c1,.012);vert(m,ad(ad(o,ax,l),u,-.01),n,c1,.024);vert(m,ad(ad(ad(o,ax,l*.5),s,-w),u,.012),n,c0.map((e,i)=>(e+c1[i])/2),.012);m.i.push(v,v+1,v+2,v,v+2,v+3)}
function star(m,p,ax,s,t){const{ad,vert}=K(),[x,y]=base(ax),v=m.n,c=[2.1,1.6,.62];vert(m,ad(p,ax,s*.22),ax,c);for(let i=0;i<10;i++)vert(m,ringP(p,x,y,i%2?s*.42:s,t+i*TAU/10),ax,c);for(let i=0;i<10;i++)m.i.push(v,v+1+i,v+1+(i+1)%10)}
/* сетка вида k: m.sh = [начало, число] индексов каждого осколка */
function mesh(k){const{mesh,vert,ns,nm,ad,cx,dt,sb,mc}=K(),C=cells(),q=LOOK[L[k].k],m=mesh(),NA=26,RG=[.36,.70,.93,1];let sd=k*977+13;const r=()=>{sd=sd*16807%2147483647;return sd/2147483647};m.sh=[];
  const wrp=q.flat?d=>d:d=>nm([d[0]+(ns(d[0]*2.7+3,d[1]*2.7,d[2]*2.7)-.5)*.34+(ns(d[0]*9,d[1]*9+5,d[2]*9)-.5)*.10,d[1]+(ns(d[0]*2.7,d[1]*2.7+8,d[2]*2.7)-.5)*.34+(ns(d[0]*9+7,d[1]*9,d[2]*9)-.5)*.10,d[2]+(ns(d[0]*2.7,d[1]*2.7,d[2]*2.7+5)-.5)*.34+(ns(d[0]*9,d[1]*9,d[2]*9+2)-.5)*.10]);
  const hot=HOT.map((v,i)=>v*L[k].gl[i]);
  C.forEach((c,ci)=>{const i0=m.i.length,[x,y]=base(c),far=[];for(let i=0;i<NA;i++){const a=i/NA*TAU,u=ringP([0,0,0],x,y,1,a);let t=1.4;for(const s of C)if(s!==c){const e=dt(u,s);if(e>.001)t=min(t,Math.atan((1-dt(c,s))/e))}far.push([u,t])}
    const dir=(i,f)=>{const[u,t]=far[(i%NA+NA)%NA];return wrp(ad(c.map(v=>v*cos(t*f)),u,sin(t*f)))},H=d=>q.flat?1.035/max(.5,dt(d,c)):q.h(d,ns(d[0]*2.6+7,d[1]*2.6,d[2]*2.6),ns(d[0]*8,d[1]*8,d[2]*8)),
      P=(d,f)=>d.map(v=>v*(H(d)-(f===1?.035:0))),N=d=>{if(q.flat)return c;const[a,b]=base(d),e=.03,p=d.map(v=>v*H(d)),g=v=>{const w=nm(ad(d,v,e));return sb(w.map(z=>z*H(w)),p)},n=nm(cx(g(a),g(b)));return dt(n,d)<0?n.map(v=>-v):n},
      col=d=>{const n=ns(d[0]*2.6+7,d[1]*2.6,d[2]*2.6),e=ns(d[0]*8,d[1]*8,d[2]*8),o=q.c(d,n,e);return q.flat?o.map(v=>v*(.80+.34*((ci*.618)%1))):o};
    /* лицо */
    const o=m.n,d0=wrp(c);vert(m,P(d0,0),N(d0),col(d0),-1);RG.forEach(f=>{for(let i=0;i<NA;i++){const d=dir(i,f*.978),n=N(d);vert(m,P(d,f),f===1?nm(ad(n,sb(d,d0),1.2)):n,col(d).map(v=>f===1?v*.72:v),-1)}});
    for(let i=0;i<NA;i++){const j=(i+1)%NA;m.i.push(o,o+1+i,o+1+j);for(let g=0;g<RG.length-1;g++){const a=o+1+g*NA;m.i.push(a+i,a+NA+i,a+NA+j,a+i,a+NA+j,a+j)}}
    /* изнанка светится, края в цвет скорлупы */
    const w=m.n;vert(m,d0.map(v=>v*.93),d0.map(v=>-v),hot);for(let i=0;i<NA;i++){const d=dir(i,.978);vert(m,d.map(v=>v*.93),d.map(v=>-v),hot)}for(let i=0;i<NA;i++)m.i.push(w,w+1+i,w+1+(i+1)%NA);
    const e=m.n;for(let i=0;i<NA;i++){const d=dir(i,.978),n=nm(sb(d,d0)),z=col(d);vert(m,P(d,1),n,z.map(v=>v*.8),-1);vert(m,d.map(v=>v*.93),n,mc(z,hot,.75),0)}for(let i=0;i<NA;i++){const a=e+i*2,b=e+(i+1)%NA*2;m.i.push(a,b,a+1,b,b+1,a+1)}
    if(q.d)q.d(m,(a,f)=>{const i=a/TAU*NA,d=dir(floor(i),f*.9);return[nm(d),P(d,f)]},r);
    m.sh.push([i0,m.i.length-i0])});return m}

/* ================= осколки в руках ================= */
/* dmg: 0 цел, до 1.5 трещины расходятся, дальше осколок летит. off и v в долях радиуса, в осях мира */
function fresh(k){const C=cells(),S=C.map(c=>({c,dmg:0,sh:0,fly:0,off:[0,0,0],v:[0,0,0],ax:K().nm([c[2]+.3,c[0],-c[1]]),a:0,w:0}));let out=0;
  const at=u=>{let b=-1,m=-2;S.forEach((s,i)=>{const q=K().dt(s.c,u);if(q>m){m=q;b=i}});return b},go=(s,R,k_)=>{if(s.fly)return;s.fly=1e-4;out++;const n=[0,1,2].map(i=>R[0][i]*s.c[0]+R[1][i]*s.c[1]+R[2][i]*s.c[2]),z=Math.random;s.v=n.map((v,i)=>v*(1.7+z()*.9)*k_+(z()-.5)*.5+(i===1?1.3:0));s.w=(z()<.5?-1:1)*(3+z()*5)};
  return{k,S,at,get out(){return out},get done(){return out>=NEED},
    /* удар: осколок под кулаком трескается сильно, соседи слабее; вернёт, сколько отлетело */
    hit(u,R){let i=at(u);const n=out;if(S[i].fly){/* по дырке: достаётся ближайшему целому */let m=-2;S.forEach((s,j)=>{const q=K().dt(s.c,u);if(!s.fly&&q>m){m=q;i=j}})}const c=S[i].c;S.forEach((s,j)=>{const q=K().dt(s.c,c);if(j===i)s.dmg+=1;else if(q>.62)s.dmg+=.5;s.sh=max(s.sh,q>.62?q:0);if(s.dmg>=1.5)go(s,R,1)});return out-n},
    burst(R){S.forEach(s=>go(s,R,1.25))},
    next(f){return S.filter(s=>!s.fly).sort((a,b)=>K().dt(b.c,f)+b.dmg*.2-K().dt(a.c,f)-a.dmg*.2)[0]},
    step(d){for(const s of S){s.sh=max(0,s.sh-d*4);if(s.fly){s.fly+=d;s.v[1]-=5.5*d;for(let i=0;i<3;i++)s.off[i]+=s.v[i]*d;s.a+=s.w*d}}},
    /* поза осколка: [сдвиг в мире, матрица поворота вокруг своей середины] или null, если улетел */
    pose(s,R){const{ad,nm,cx,dt}=K();if(s.fly>1.5)return null;const op=min(1,s.dmg)*.05+s.sh*.02,a=s.fly?s.a:min(1,s.dmg)*.07,c=cos(a),e=sin(a),x=s.ax,Q=[[1,0,0],[0,1,0],[0,0,1]].map(v=>{const q=cx(x,v),z=dt(x,v)*(1-c);return[0,1,2].map(i=>v[i]*c+q[i]*e+x[i]*z)}),rv=(M,v)=>[0,1,2].map(i=>M[0][i]*v[0]+M[1][i]*v[1]+M[2][i]*v[2]),qc=rv(Q,s.c),l=rv(R,[0,1,2].map(i=>s.c[i]*(1+op)-qc[i]));
      return[ad(l,s.off),Q.map(v=>rv(R,v)),s.fly?max(.01,1-max(0,s.fly-.9)/.6):1]}}}

/* ================= поход с Лисом ================= */
let go=null,pick=0,party=0,pt=0;
const eng=()=>{const w=W();return w&&w.eng&&w.eng.ready?w.eng:null},shut=()=>{const g=eng();return g?g.PS.filter(p=>!p.open):[]};
const target=()=>go&&eng()&&eng().PS.find(p=>p.id===go.id&&!p.open);
const lead=p=>{const g=eng();if(!g||!p)return;pick=0;go={id:p.id,at:0,t:0,far:0,hop:1.2};g.F.hop=1;g.say('joy');if(g.P.on)g.face(p);else g.face_([p.c[0],p.c[1],p.c[2]]);W().ui.tell(T('hk_run',{t:p.g.title}),7000)};
const stop=()=>{go=null;const g=eng();if(g)g.F.to=null};
/* зовёт сам, когда ни одна планета ещё не раскрыта: раз в день и только если ничем не заняты */
const day=()=>A.todayK();
function invite(ms){const w=W();setTimeout(()=>{const g=eng();if(!g||W()!==w||A.S.meta.sample||!g.PS.length||g.PS.some(p=>p.open))return;let o=1;try{o=localStorage.getItem('moy2027.hk')===day()}catch(e){}if(o||go)return;if(w.ui.busy()||w.sheet()||g.bn||g.sky||g.busy()||A.MOD.birds&&A.MOD.birds.ride){invite(5000);return}try{localStorage.setItem('moy2027.hk',day())}catch(e){}w.ui.story(5,{n:g.PS.length})},ms)}
function step(d,g){const F=g.F,P=g.P;pt+=d;
  /* праздник: Лис прыгает несколько раз подряд */
  if(party>0){const a=floor(party/.95);party-=d;if(floor(party/.95)!==a)F.hop=1}
  if(g.bn){/* сидит рядом, пока ты держишь планету, и смотрит на неё */const s=innerHeight>innerWidth,a=P.yaw+(s?.07:.52),l=s?2.6:3.1;F.to={x:P.x+sin(a)*l,z:P.z-cos(a)*l,lx:P.x,lz:P.z,k:3};return}
  const p=target();if(!p){if(go)go=null;F.to=null;return}
  if(P.on||g.sky){F.to=null;return}
  const dx=p.c[0]-P.x,dz=p.c[2]-P.z,D=hypot(dx,dz)||1,ux=dx/D,uz=dz/D,fd=hypot(F.x-P.x,F.z-P.z);
  if(!go.at){const e=p.r+1.4,tx=p.c[0]-ux*e-uz*1.7,tz=p.c[2]-uz*e+ux*1.7,l=hypot(tx-P.x,tz-P.z);
    if(fd>11&&hypot(F.x-tx,F.z-tz)<l){/* убежал вперёд: ждёт, оглядывается и подпрыгивает */F.to={x:F.x,z:F.z,lx:P.x,lz:P.z};go.far+=d;if((go.hop-=d)<0){go.hop=2.6;F.hop=1}if(go.far>40)stop()}
    else{go.far=0;const k=min(1,7/max(l,.01));F.to={x:P.x+(tx-P.x)*k,z:P.z+(tz-P.z)*k,lx:P.x,lz:P.z}}
    if(hypot(F.x-tx,F.z-tz)<1.2&&D<p.r+10){go.at=[tx,tz];go.hop=.2;W().ui.tell(T('hk_here'),8000)}}
  else{F.to={x:go.at[0],z:go.at[1],lx:p.c[0],lz:p.c[2]};if((go.hop-=d)<0){go.hop=3.4;F.hop=1}if(D>p.r+22)go.at=0}}
/* столб искр над планетой, к которой ведёт Лис: видно с другого конца поля */
function pts(add,a,Y){const p=target();if(!p)return;for(let i=0;i<34;i++){const k=(Y.t*.16+i*.0294)%1,b=i*2.4+Y.t*.7,r=(1-k)*p.r*.55+.15;add(a,[p.c[0]+cos(b)*r,p.c[1]+p.r+k*13,p.c[2]+sin(b)*r],.16+.10*(i%3),0,[1,.82,.42,sin(k*PI)*(.55+.35*sin(Y.t*3+i))])}}
/* скорлупа раскрылась */
function opened(p){const g=eng();if(!g)return false;party=5.6;g.F.joy=2.2;const y=A.S.year||{},one=!!p&&!A.S.meta.sample&&!y.first&&g.PS.every(q=>!q.open||q.id===p.id);g.salute(one?12:5,null,.4);if(p&&go&&go.id===p.id)go=null;return one}
const dayT=k=>{const[,m,d]=String(k).split('-').map(Number);return T('hk_d'+m,{d})};
A.reg('husk',{L,kind,tint,mesh,fresh,lead,stop,invite,step,pts,opened,shut,get on(){return !!target()},get aim(){const p=target();return p?p.id:''},near(P){const p=go&&go.at&&target();return p&&hypot(P.x-p.c[0],P.z-p.c[2])<p.r+9?p:null},get pick(){return pick},set pick(v){pick=v},quit(){go=null;pick=0;party=0},
  name:k=>T('hk_k_'+L[k].k),
  /* строка в карточке цели и кнопка у Лиса */
  mark:id=>{const f=(A.S.year||{}).first;return f&&f.id===id?`<p>${esc(T('hk_was',{d:dayT(f.d)}))}</p>`:''},
  html(){const n=A.S.meta.sample?0:shut().length;return n?`<h3>${esc(T('hk_t'))}</h3><p>${esc(T('hk_p',{n}))}</p><div class="wrow"><button type="button" class="wb go" data-w="hk" data-v="lead">${esc(T('hk_go'))}</button><button type="button" class="wb pr" data-w="hk" data-v="pick">${esc(T('hk_pick'))}</button></div>`:''},
i18n:{ru:Object.assign({hk_inv:'Все твои планеты ещё спят в скорлупах: {n}. Пойдём разобьём первую? С неё и начнётся твой год.',hk_go:'Веди, Лис',hk_pick:'Выберу сама',hk_pickh:'Нажми на планету, с которой начнётся твой год. Лис отведёт тебя к ней.',hk_run:'Беги за Лисом! Он ведёт к планете «{t}».',hk_here:'Пришли. Нажми на планету и разбей скорлупу.',hk_t:'Планеты в скорлупах',hk_p:'Ещё не раскрыто: {n}. Могу отвести к любой.',
  hk_h:'Стучи по скорлупе пальцем или мышью. Она треснет, а потом разлетится.',hk_b:'Стукнуть',hk_more:'Трещит! Бей ещё.',hk_soon:'Почти! Внутри уже светится.',hk_in:'Вот что было внутри. Теперь это настоящая планета, шаги к цели отмечай прямо на ней.',hk_first:'Твоя первая планета. С неё начинается год, и Лис прыгает от радости.',hk_fly:'Отпустить в небо',hk_mold:'Слепить по-своему',hk_was:'Первая планета года, раскрыта {d}.',
  hk_k_stone:'Каменная скорлупа',hk_k_ice:'Ледяная скорлупа',hk_k_flow:'Цветочная скорлупа',hk_k_bark:'Скорлупа из коры',hk_k_lava:'Скорлупа из лавы',hk_k_pearl:'Жемчужная скорлупа',hk_k_night:'Звёздная скорлупа',hk_k_amber:'Янтарная скорлупа'},Object.fromEntries('января февраля марта апреля мая июня июля августа сентября октября ноября декабря'.split(' ').map((m,i)=>['hk_d'+(i+1),'{d} '+m]))),
 uz:Object.assign({hk_inv:'Sayyoralaringiz hali qobigʻida uxlayapti: {n} ta. Birinchisini yoramizmi? Yilingiz shundan boshlanadi.',hk_go:'Boshla, Tulki',hk_pick:'Oʻzim tanlayman',hk_pickh:'Yilingiz boshlanadigan sayyorani bosing. Tulki sizni unga olib boradi.',hk_run:'Tulki ortidan yuguring! U «{t}» sayyorasiga olib boryapti.',hk_here:'Yetib keldik. Sayyorani bosing va qobigʻini yoring.',hk_t:'Qobiqdagi sayyoralar',hk_p:'Hali ochilmagan: {n} ta. Istalganiga olib boraman.',
  hk_h:'Qobiqqa barmoq yoki sichqoncha bilan uring. Avval yoriladi, keyin sochilib ketadi.',hk_b:'Urish',hk_more:'Yorilyapti! Yana uring.',hk_soon:'Oz qoldi! Ichi allaqachon yorishyapti.',hk_in:'Mana, ichida nima bor edi. Endi bu haqiqiy sayyora, qadamlarni shu yerda belgilang.',hk_first:'Birinchi sayyorangiz. Yil shundan boshlanadi, Tulki quvonchdan sakrayapti.',hk_fly:'Osmonga uchirish',hk_mold:'Oʻzimcha yasash',hk_was:'Yilning birinchi sayyorasi, {d} ochilgan.',
  hk_k_stone:'Tosh qobiq',hk_k_ice:'Muz qobiq',hk_k_flow:'Gulli qobiq',hk_k_bark:'Poʻstloq qobiq',hk_k_lava:'Lava qobiq',hk_k_pearl:'Marvarid qobiq',hk_k_night:'Yulduzli qobiq',hk_k_amber:'Qahrabo qobiq'},Object.fromEntries('yanvarda fevralda martda aprelda mayda iyunda iyulda avgustda sentabrda oktabrda noyabrda dekabrda'.split(' ').map((m,i)=>['hk_d'+(i+1),'{d}-'+m])))}});
})(self.M27);
