/* Мой 2027 · что летает вокруг планеты и новые вещи для неё: облака, луна, звёздная пыль, бабочки; вулкан, роза, барашек, колодец, баобаб, воздушный шар, маяк.
   goal.pl.a — что в небе планеты: сумма 1 облака, 2 луна, 4 пыль, 8 бабочки. Рисует m/world.js, выбирают в m/bench.js. */
(function(A){
const{sin,cos,PI,abs,max,min,hypot,sqrt,pow}=Math,TAU=PI*2,KEY=['vol','rosa','well','baob','bal','light','lof','lon','acl','amo','abw','abb','afn','afw'];
function mesh(k){const kit=A.MOD.intro.kit,{mesh,surf,globe,vert,mc,ns,rn}=kit,m=mesh(),
  blob=(p,r,c,f,n)=>{const b=m.n,s=rn()*50;globe(m,[0,0,0],1,d=>(ns(d[0]*2.4+s,d[1]*2.4,d[2]*2.4)-.5)*(f||0),typeof c==='function'?c:()=>c,n||12,((n||12)*.75)|0,1);for(let i=b;i<m.n;i++){const o=i*10;for(let j=0;j<3;j++)m.v[o+j]=p[j]+m.v[o+j]*r[j]}},
  tube=(a,b,r0,r1,c,n)=>{const d=kit.nm(kit.sb(b,a)),x=kit.nm(kit.cx(d,[.31,.2,.93])),y=kit.cx(d,x),L=v=>a.map((q,i)=>q+(b[i]-q)*v);surf(m,(u,v)=>{const q=u*TAU,r=r0+(r1-r0)*v,o=L(v);return o.map((z,i)=>z+x[i]*cos(q)*r+y[i]*sin(q)*r)},n||8,3,c,(u,v)=>L(v))},
  lathe=(f,nu,nv,c,j)=>surf(m,(u,v)=>{const[r,y]=f(v,u),a=u*TAU,q=1+(j?j(u,v):0);return[sin(a)*r*q,y,cos(a)*r*q]},nu,nv,c,(u,v)=>{const q=f(v,u);return[0,q[1]-.12,0]}),
  wood=(u,v)=>mc([.36,.21,.12],[.66,.43,.26],ns(u*9,v*14,3)*.8+.1),stone=(u,v)=>mc([.36,.33,.40],[.70,.65,.70],ns(u*16,v*9,5));
  if(k==='vol'){const lava=(u,v)=>{const s=abs(((u*5+.10*sin(v*9))%1)-.5);return s<.075+.05*v&&v>.30&&(u*5|0)%2===0};
    lathe(v=>v<.86?[1.45*pow(1-v/.86,1.35)+.42,-.12+1.95*v/.86]:[.42-.30*(v-.86)/.14,1.83-.42*(v-.86)/.14],54,30,(u,v)=>v>.88?mc([1.4,.42,.08],[1.6,1.0,.30],(v-.88)*8):lava(u,v)?mc([1.0,.24,.05],[1.5,.70,.16],v):mc(mc([.22,.17,.20],[.44,.35,.36],ns(u*14,v*8,2)),[.60,.26,.16],max(0,v-.62)*1.6),(u,v)=>v>.86?0:(ns(sin(u*TAU)*2+7,v*4,cos(u*TAU)*2)-.5)*.42*(1-v*.7));}
  if(k==='rosa'){tube([0,-.05,0],[.03,.62,.02],.045,.035,[.22,.42,.16]);for(const s of[-1,1])surf(m,(u,v)=>[s*(.03+v*.36),.28+.16*v+.05*sin(u*PI),(u-.5)*.24*sin(v*PI)],4,6,(u,v)=>mc([.18,.36,.14],[.34,.58,.22],v),(u,v)=>[s*v*.36,0,0]);
    for(let i=0;i<4;i++){const R=[.07,.14,.215,.29][i],H=[.50,.48,.42,.32][i],w=u=>abs(sin(u*PI*(i?3+(i>2?2:0):2)+i*1.1));lathe((v,u)=>[R*(.20+.80*pow(v,.45))*(1+.06*w(u)+.16*max(0,v-.8)*i),.58+H*v*(.88+.12*w(u))],36,9,(u,v)=>mc([.36,.0,.05],[.98,.12,.20],v*v*.8+.2*w(u)*v))}
    blob([.02,.94,.02],[.12,.15,.12],[.62,.03,.09],.3,9);lathe(v=>[.60-.05*v,-.02+.07*v],28,2,[.92,.68,.28]);lathe(v=>[.56*(1-v),.05],28,2,(u,v)=>mc([.24,.42,.16],[.36,.55,.22],ns(u*20,v*9,1)));}
  if(k==='well'){for(let j=0;j<3;j++)for(let i=0;i<11;i++){const a=(i+(j%2)*.5)/11*TAU;blob([sin(a)*.56,.10+j*.20,cos(a)*.56],[.17,.115,.15],d=>mc([.40,.36,.44],[.76,.70,.74],ns(d[0]*3+i+j*3,d[1]*3,d[2]*3)),.3,8)}lathe(v=>[.48*(1-v),.48],24,2,[.14,.42,.56]);
    for(const s of[-1,1])tube([s*.60,.0,0],[s*.60,1.42,0],.06,.05,wood);tube([-.66,1.18,0],[.66,1.18,0],.055,.055,wood);tube([0,1.18,0],[0,.72,0],.014,.014,[.80,.68,.46]);lathe(v=>[.11+.035*v,.52+.20*v].map((q,i)=>q),12,3,wood);
    for(const s of[-1,1])surf(m,(u,v)=>[(u-.5)*1.72,1.88-v*.56,s*(.02+v*.62)],16,7,(u,v)=>mc([.46,.10,.12],[.80,.26,.20],((u*16|0)*7+(v*7|0)*5)%4/4),()=>[0,1.2,0])}
  if(k==='baob'){const F=v=>[.50-.10*sin(v*PI)-.10*v+.30*pow(1-v,6),-.10+1.75*v];lathe(F,28,14,(u,v)=>mc([.40,.28,.22],[.70,.54,.42],ns(u*22,v*4,2)*.8+.1),u=>.07*sin(u*TAU*7));
    for(let i=0;i<7;i++){const a=i*2.4,t=1.45+.12*(i%3),q=.60+.12*(i%2),e=[sin(a)*q,t+.62+.12*(i%3),cos(a)*q];tube([sin(a)*.22,t,cos(a)*.22],e,.13,.05,(u,v)=>mc([.42,.30,.23],[.66,.50,.38],v));blob([e[0]*1.12,e[1]+.12,e[2]*1.12],[.40,.20,.40],d=>mc([.16,.34,.12],[.46,.64,.22],.5+d[1]*.5),.5,11)}blob([0,2.28,0],[.46,.22,.46],d=>mc([.18,.36,.13],[.50,.68,.24],.5+d[1]*.5),.5,12)}
  if(k==='bal'){const C=[[.95,.30,.30],[1,.93,.80],[.98,.72,.25],[1,.93,.80]];lathe(v=>[max(.10,sin(min(1,v*1.02)*PI*.94+.10)*.92*(v<.35?.72+.8*v:1)),1.55+1.95*v],48,20,(u,v)=>mc(C[(u*12|0)%4],[.5,.2,.2],v<.05?.4:0));blob([0,3.44,0],[.32,.07,.32],[.95,.30,.30],0,12);
    for(let i=0;i<4;i++){const a=(i+.5)/4*TAU;tube([sin(a)*.20,1.12,cos(a)*.20],[sin(a)*.26,1.75,cos(a)*.26],.014,.014,[.55,.38,.22],5)}lathe(v=>[.20+.07*v,.80+.34*v],16,4,wood);lathe(v=>[.27*(1-v),1.0],16,2,[.30,.18,.10]);tube([0,.82,0],[.10,-.05,.06],.014,.014,[.80,.68,.46],5)}
  if(k==='light'){lathe(v=>[.50-.20*v+.12*pow(1-v,8),-.08+2.1*v],32,30,(u,v)=>((v*5+u*0)|0)%2?[1,.95,.88]:mc([.72,.10,.12],[.92,.22,.18],ns(u*9,v*9,1)));lathe(v=>[.44*(1-abs(v-.5)*.12),2.0+.09*v],26,3,[.36,.32,.42]);lathe(v=>[.20,2.08+.42*v],14,3,[1.6,1.25,.55]);
    for(let i=0;i<6;i++){const a=i/6*TAU;tube([sin(a)*.27,2.06,cos(a)*.27],[sin(a)*.27,2.52,cos(a)*.27],.02,.02,[.28,.24,.32],5)}lathe(v=>[.38*(1-v)+.01,2.50+.36*v],22,5,[.72,.12,.14]);blob([0,2.90,0],[.05,.06,.05],[1,.78,.30],0,7);
    surf(m,(u,v)=>{const s=(u-.5)*.62;return[sin(s)*(.62-.06*v),v*.56*(1-pow(abs(u-.5)*2,3)*.3)-.02,cos(s)*(.62-.06*v)]},8,5,[.34,.20,.14],()=>[0,.2,0])}
  /* фонарь шага: lof ждёт, lon горит */
  if(k==='lof'||k==='lon'){const on=k==='lon',ir=[.20,.19,.30],au=[.86,.62,.24];lathe(v=>[.17*(1-v)+.045,-.05+.16*v],16,3,ir);tube([0,.05,0],[0,1.02,0],.032,.026,ir);lathe(v=>[.055,.52+.05*v],12,2,au);lathe(v=>[.03+.11*v,1.0+.07*v],14,2,au);
    lathe(v=>[.105+.035*sin(v*PI),1.08+.27*v],14,5,on?[1.9,1.42,.55]:[.30,.40,.62]);for(let i=0;i<4;i++){const a=(i+.5)/4*TAU;tube([sin(a)*.125,1.07,cos(a)*.125],[sin(a)*.115,1.36,cos(a)*.115],.012,.012,ir,5)}lathe(v=>[.19*pow(1-v,.8)+.008,1.35+.16*v],16,4,ir);blob([0,1.53,0],[.03,.035,.03],au,0,7)}
  if(k==='acl')for(const[x,y,z,r]of[[0,0,0,.52],[.52,-.06,.05,.38],[-.50,-.05,-.04,.40],[.20,.20,-.10,.38],[-.22,.16,.12,.34],[.88,-.12,0,.22],[-.86,-.12,.03,.24]])blob([x,y,z],[r,r*.72,r*.86],d=>mc([.74,.80,.94],[1.08,1.07,1.05],.5+d[1]*.6),.22,12);
  if(k==='amo'){const Q=Array.from({length:14},(_,i)=>{const y=1-2*(i+.5)/14,a=i*2.4,r=sqrt(1-y*y);return[sin(a)*r,y,cos(a)*r,.93+.05*(i%3)/3]}),dn=d=>{let h=0;for(const q of Q){const e=q[0]*d[0]+q[1]*d[1]+q[2]*d[2];if(e>q[3])h=max(h,min(1,(e-q[3])/(1-q[3])*3))}return h};globe(m,[0,0,0],1,d=>-.07*dn(d),d=>mc([.98,.92,.76],[.60,.56,.58],dn(d)*.75+.2*ns(d[0]*5,d[1]*5,d[2]*5)),40,30,1)}
  if(k==='abw'){/* крылья бабочки: переднее и заднее, тёмная кайма с белыми точками, жилки. Красим одной сеткой в разные цвета (w<0: берёт C1) */
    const wing=(A0,A1,L,pw,y0)=>surf(m,(u,v)=>{const a=A0+(A1-A0)*v,r=u*L*pow(max(0,sin(PI*(.10+.80*v))),pw)*(1+.03*cos(v*22)*u);return[sin(a)*r+.03,y0+.03*u*(1-u),cos(a)*r]},9,18,(u,v)=>{const e=u>.80||v<.04,d=u>.86&&u<.95&&abs(((v*6)%1)-.5)<.17,g=abs(((v*5)%1)-.5)>.44&&u>.25;return d?[1.05,1.02,.96]:e?[.13,.09,.14]:g?[.50,.36,.34]:mc([1.0,.98,.90],[.86,.74,.70],pow(u,1.6))},{up:[0,1,0]},()=>.0021);
    wing(.18,1.62,1.02,.42,.004);wing(1.45,2.95,.80,.55,-.004);return m}
  if(k==='abb'){/* тельце: грудка, брюшко, голова, усики с булавками */
    const c=(u,v)=>mc([.16,.11,.12],[.42,.30,.24],.5+.5*sin(v*26));blob([0,0,.10],[.060,.060,.13],[.22,.15,.15],0,10);surf(m,(u,v)=>{const a=u*TAU,r=.046*sin(PI*(.12+.86*v));return[sin(a)*r,cos(a)*r-.03*v,-v*.48]},8,14,c,(u,v)=>[0,-.03*v,-v*.48]);blob([0,.015,.26],[.050,.050,.05],[.18,.12,.13],0,9);
    for(const e of[-1,1]){tube([e*.02,.04,.29],[e*.15,.17,.56],.007,.005,[.12,.08,.10],4);blob([e*.155,.175,.57],[.017,.017,.022],[.9,.62,.25],0,6)}return m}
  if(k==='afn'){/* снегирь */
    globe(m,[0,.105,0],.1,d=>.10*max(0,-d[2])*(1-abs(d[1])),d=>{const f=d[2],h=d[1];return h>.62||(h>.28&&f>.62)?[.10,.10,.16]:f>-.25&&h<.62?mc([.86,.26,.20],[.98,.42,.30],ns(d[0]*7,h*7,f*7)):f<-.55&&h>.1?[.95,.95,.97]:[.50,.55,.64]},20,16,1);
    lathe(v=>[.016*(1-v),v*.035],7,2,[.16,.15,.18]);const n=m.v.length/10-24;for(let i=n;i<m.v.length/10;i++){const o=i*10,y=m.v[o+1];m.v[o+1]=.142-y*.25;m.v[o+2]=.082+y+m.v[o+2]*.3;m.v[o+3]=0;m.v[o+4]=.6;m.v[o+5]=.8}
    surf(m,(u,v)=>[(u-.5)*(.045+.02*v),.085-.035*v,-.09-.11*v],3,3,[.12,.12,.18],{up:[0,1,0]});
    for(const e of[-1,1]){blob([e*.040,.152,.078],[.0095,.0095,.0095],[.03,.03,.04],0,6);blob([e*.042,.156,.085],[.003,.003,.003],[1.6,1.6,1.6],0,4);tube([e*.035,.015,.005],[e*.035,-.045,.015],.006,.005,[.32,.20,.18],4);
      /* сложенное крыло лежит на боку */
      surf(m,(u,v)=>{const a=(u-.5)*PI,z=.055-.235*v,y=.122-.040*v+sin(a)*.052*pow(sin(PI*(.06+.90*pow(v,.75))),.8),k=(y-.105)/.1,l=z/(z<0?.19:.1);return[e*(.1*sqrt(max(.01,1-k*k-l*l))+.013*cos(a)*sin(PI*min(1,v+.1))),y,z]},6,10,(u,v)=>v>.36&&v<.47?[.93,.94,.97]:v>.47?[.12,.12,.18]:[.44,.49,.58],{up:[e,.2,0]})}return m}
  if(k==='afw'){/* крыло снегиря */surf(m,(u,v)=>{const w=.062*sin(PI*(.12+.80*v));return[u*.16*(1-.15*v),.012*sin(u*PI),.045-w*.2-v*.13*(1-.25*u)]},6,8,(u,v)=>v>.32&&v<.45?[.92,.93,.96]:v>.45?[.13,.13,.19]:[.50,.55,.64],{up:[0,1,0]},()=>.0021);return m}
  return m}
/* q: {c, r, R (оси планеты), a, d (расстояние), id} ; D: O, draw, need, B, t, dl */
const CLD=[[0,.05,0,.72],[.55,-.05,.15,.56],[-.55,-.04,-.1,.58],[.22,.26,-.12,.54],[-.24,.22,.1,.50],[.98,-.14,0,.36],[-.98,-.14,.05,.38],[0,-.16,.2,.55]];
const at=(q,v,k)=>{const R=q.R;return[0,1,2].map(i=>q.c[i]+(R[0][i]*v[0]+R[1][i]*v[1]+R[2][i]*v[2])*q.r*k)},dir=(q,v)=>{const R=q.R;return[0,1,2].map(i=>R[0][i]*v[0]+R[1][i]*v[1]+R[2][i]*v[2])};
const frame=(n,f)=>{const l=v=>{const m=hypot(...v)||1;return v.map(x=>x/m)},x=l([f[1]*n[2]-f[2]*n[1],f[2]*n[0]-f[0]*n[2],f[0]*n[1]-f[1]*n[0]]);return[x,n,[x[1]*n[2]-x[2]*n[1],x[2]*n[0]-x[0]*n[2],x[0]*n[1]-x[1]*n[0]]]};
/* одна бабочка: p место, F оси (вбок, вверх, вперёд), z размер, w подъём крыльев, c цвет */
const PAL=[[1.05,.62,.20],[.46,.66,1.12],[1.10,.56,.74],[1.08,.92,.42],[.80,.60,1.10],[1.05,1.02,.96]];
const fly=(D,p,F,z,w,c)=>{D.O(...p,z,F);D.draw('abb',p[0],p[2]);const e=sin(w),k=cos(w);for(const s of[1,-1]){D.O(...p,z,[F[0].map((v,j)=>s*v*k+F[1][j]*e),F[1].map((v,j)=>v*k-s*F[0][j]*e),F[2]],c);D.draw('abw',p[0],p[2])}};
/* взмах: быстро вниз, медленнее вверх, с короткими паузами планирования */
const flap=(t,i)=>{const g=max(0,sin(t*.8+i*2.3)-.55)*2;return(.42+.80*sin(t*(13+i%3)+i))*(1-g)+.28*g};
/* бабочки поля: у каждой свой цветок-хозяин, облетает, присаживается; если стоишь тихо, одна сядет на руку */
let FL=null,BF=null,lt=0,quiet=0,sit=null;
const turnTo=(o,v,d)=>{const h=hypot(v[0],v[2]);if(h>.05){const a=Math.atan2(v[0],v[2]);o.yw+=Math.atan2(sin(a-o.yw),cos(a-o.yw))*(1-Math.exp(-d*5))}};
const axes=(a,p)=>{const s=sin(a),c=cos(a),q=cos(p),e=sin(p);return[[c,0,-s],[-s*e,q,-c*e],[s*q,e,c*q]]};
function field(D,q){const d=min(.05,max(0,D.t-lt));lt=D.t;const P=q.P;
  if(q.SEA===4){FL=sit=null;return finches(D,q,d)}BF=null;if(D.dl<.3||P.on){sit=null;return}
  if(!FL)FL=Array.from({length:11},(_,i)=>({i,p:[P.x+sin(i*2.4)*(3+i*.8),0,P.z+cos(i*2.4)*(3+i*.8)],v:[0,0,0],yw:i,tm:i*1.3,m:0,g:null,on:0}));
  quiet=q.still?quiet+d:0;D.need('abw');D.need('abb');D.B(.16);
  for(const o of FL){const gy=D.gnd(o.p[0],o.p[2]);if(!o.p[1])o.p[1]=gy+1;
    if(hypot(o.p[0]-P.x,o.p[2]-P.z)>19){const a=Math.random()*TAU;o.p=[P.x+sin(a)*13,0,P.z+cos(a)*13];o.p[1]=D.gnd(o.p[0],o.p[2])+1.2;o.g=null;o.tm=0;o.on=0;o.m=0}
    const hand=o.i===0&&quiet>7&&q.h&&!q.cam3;
    if((o.tm-=d)<0||!o.g){o.on=0;const b=q.HB.filter(h=>h.sz>.3&&h.op>.5&&hypot(h.x-P.x,h.z-P.z)<16);
      if(o.i<5&&b.length&&o.m===0){const h=b[(o.i+(Math.random()*b.length|0))%b.length];o.g=[h.x+.05,h.y+.08+h.sz*1.06,h.z];o.m=1;o.tm=9+Math.random()*7}
      else{const a=Math.random()*TAU,r=2+Math.random()*7,x=P.x+sin(P.yaw)*3.5+sin(a)*r,z=P.z-cos(P.yaw)*3.5+cos(a)*r;o.m=Math.random()<.35?2:0;o.g=[x,D.gnd(x,z)+(o.m===2?.46:.8+Math.random()*1.1),z];o.tm=o.m===2?7+Math.random()*4:2.5+Math.random()*3}}
    let g=o.g;const c=q.C;if(hand&&c){g=[0,1,2].map(i=>c.E[i]+c.f[i]*q.h[2]+c.r[i]*q.h[0]+c.u[i]*q.h[1])}
    const v=g.map((x,i)=>x-o.p[i]),l=hypot(...v),land=(o.m||hand)&&l<.10;o.on+=((land?1:0)-o.on)*(1-Math.exp(-d*6));
    if(land&&(hand||l<.03)){o.p=g.slice()}else{const sp=min(1.7,.35+l*1.2),w=min(1,l*1.4);for(let i=0;i<3;i++){const n=(i===1?.75*sin(D.t*3.1+o.i*5)+.5*sin(D.t*7.3+o.i):.9*sin(D.t*(1.9+i*.4)+o.i*3+i*2))*w;o.v[i]+=(v[i]/(l||1)*sp+n-o.v[i])*(1-Math.exp(-d*3.5));o.p[i]+=o.v[i]*d}turnTo(o,o.v,d);const y=D.gnd(o.p[0],o.p[2])+.30;if(o.p[1]<y)o.p[1]=y}
    if(o.i===0){sit=hand&&(sit||land)?{yw:o.yw,w:.75+.62*sin(D.t*1.6)}:null;if(sit)continue}
    if(!D.seen(o.p[0],o.p[1],o.p[2],.3))continue;const w=o.on>.5?.75+.62*sin(D.t*1.6+o.i):flap(D.t,o.i);
    fly(D,[o.p[0],o.p[1]-(o.on>.5?0:.03*sin(D.t*13+o.i)),o.p[2]],axes(o.yw,o.on>.5?.12:.38),hand&&l<.5?.034+l*.16:.115+.018*(o.i%3),w,PAL[o.i%6])}}
/* снегири зимой: прыгают по снегу у ёлки, подойдёшь близко, перепархивают */
function finches(D,q,d){const c=q.NY?q.NY.XT:[-3.2,-6.5];if(!BF||BF.x!==c[0])BF=Object.assign(Array.from({length:7},(_,i)=>{const a=i*2.4+.8,r=2.3+.42*i;return{i,a:[c[0]+sin(a)*r,0,c[1]+cos(a)*r],b:null,k:1,yw:i*2,tm:i*.6,h:0}}),{x:c[0]});
  if(hypot(c[0]-q.P.x,c[1]-q.P.z)>42)return;D.need('afn');D.need('afw');D.B(.10);
  for(const o of BF){if(o.k<1){o.k=min(1,o.k+d/(o.h>.5?1.5:.24));if(o.k===1)o.a=o.b}else if((o.tm-=d)<0||hypot(o.a[0]-q.P.x,o.a[2]-q.P.z)<1.7){const n=hypot(o.a[0]-q.P.x,o.a[2]-q.P.z)<1.7,a=n?Math.atan2(c[0]-q.P.x,c[1]-q.P.z)+(o.i-3)*.35:Math.random()*TAU,r=n?2.6+(o.i%3)*.6:0;
      o.b=n?[c[0]+sin(a)*r,0,c[1]+cos(a)*r]:[o.a[0]+sin(a)*.22,0,o.a[2]+cos(a)*.22];const w=hypot(o.b[0]-c[0],o.b[2]-c[1]);if(w<2||w>6)o.b=[c[0]+(o.b[0]-c[0])/w*3,0,c[1]+(o.b[2]-c[1])/w*3];o.k=0;o.h=n?1.3:.07;o.tm=Math.random()<.6?.3:2+Math.random()*3}
    const b=o.b||o.a,k=o.k,x=o.a[0]+(b[0]-o.a[0])*k,z=o.a[2]+(b[2]-o.a[2])*k,y=D.gnd(x,z)+.06+o.h*4*k*(1-k)*(k<1?1:0);if(k<1)turnTo(o,[b[0]-o.a[0],0,b[2]-o.a[2]],d*2);if(!D.seen(x,y,z,.4))continue;
    const f=k<1&&o.h>.5,pk=!f&&k===1?max(0,sin(D.t*1.1+o.i*1.9)-.6)*2:0,F=axes(o.yw,f?.25:-pk*.8);D.O(x,y,z,1.55,F);D.draw('afn',x,z);
    if(f)for(const s of[1,-1]){const w=sin(D.t*26+o.i)*.95,e=sin(w),g=cos(w),M=[F[0].map((v,j)=>s*v*g+F[1][j]*e),F[1].map((v,j)=>v*g-s*F[0][j]*e),F[2]],u=.045,h=.14;D.O(x+(F[0][0]*s*u+F[1][0]*h)*1.55,y+(F[0][1]*s*u+F[1][1]*h)*1.55,z+(F[0][2]*s*u+F[1][2]*h)*1.55,1.55,M);D.draw('afw',x,z)}}}
const orb=(i,t,w,y)=>{const a=i*2.399+t*w,k=sqrt(1-y*y);return{v:[sin(a)*k,y,cos(a)*k],f:[cos(a),0,-sin(a)]}};
A.reg('air',{KEY,mesh,field,sits:()=>sit,palm(D,p){D.B(.16);fly(D,p,axes(sit.yw,.12),.026,sit.w,PAL[0])},
  draw(D,q){if(!q.a)return;const t=D.t;
    if(q.a&1){/* облака мягкие, их рисует pts */}
    if(q.a&2){D.need('amo');D.B(.20);const a=t*.12+.9,p=at(q,[sin(a)*.97,.24*cos(a*1.0),cos(a)*.97],1.86);D.O(...p,q.r*.21,q.R);D.draw('amo')}
    if(q.a&8&&q.d<34){D.need('abw');D.need('abb');D.B(.22);for(let i=0;i<7;i++){const o=orb(i,t,.16+.03*(i%3),.62*sin(i*1.7+t*.21)),p=at(q,o.v,1.30+.07*sin(t*1.9+i*2)),F=frame(dir(q,o.v),dir(q,o.f)),c=cos(.35),e=sin(.35);fly(D,p,[F[0],F[1].map((v,j)=>v*c-F[2][j]*e),F[2].map((v,j)=>v*c+F[1][j]*e)],max(q.r*.052,.004),flap(t,i),PAL[i%6])}}},
  /* огоньки: пыль, искры вулкана, свет маяка */
  pts(add,l,q,t,dl){if(q.a&1)for(let i=0;i<6;i++){const o=orb(i,t,.045,sin(i*2.1+.6)*.52),k=1.50+.06*sin(i*3+t*.3),z=q.r*(.19+.05*(i%3)),b=.30+.70*(dl==null?1:dl);for(const[x,y,e,s]of CLD)add(l,at(q,o.v.map((v,j)=>v+o.f[j]*x*z/q.r),k+y*z/q.r).map((v,j)=>v+e*z*(j===1?0:.5)),-s*z*1.35,1,[...[.80+.20*(y+.3),.84+.17*(y+.3),.95+.08*(y+.3)].map(v=>Math.min(1,v*b)),.62])}
    if(q.a&4)for(let i=0;i<70;i++){const a=i*2.399+t*(.10+.03*(i%4)),k=1.44+.34*((i*.618)%1),y=.34*sin(a+.7)+.05*sin(i*5);add(l,at(q,[sin(a),y,cos(a)],k),q.r*(.010+.008*(i%3)),0,[...[[1,.86,.52],[.72,.86,1],[1,.70,.86]][i%3],.55+.45*sin(t*2+i*1.9)])}
    if(q.D&&q.d<40)for(const o of q.D.P||[]){if(o.m!=='vol'&&o.m!=='light')continue;const n=dir(q,o.R[1]),b=at(q,o.p,1),h=o.s*q.r;if(o.m==='vol'){add(l,b.map((v,i)=>v+n[i]*h*1.75),-h*.95,0,[1,.42,.12,.42+.10*sin(t*3)]);for(let i=0;i<9;i++){const k=(t*.42+i/9)%1,w=i*2.4;add(l,b.map((v,j)=>v+n[j]*h*(1.7+1.5*k-1.1*k*k)+(j===0?sin(w):j===2?cos(w):0)*h*.55*k),h*.055*(1-k*.6),0,[1,.62-.3*k,.20,1-k])}}
      else add(l,b.map((v,i)=>v+n[i]*h*2.3),-h*1.5,0,[1,.82,.42,.16+.5*(1-dl)])}},
  i18n:{ru:{ai_1:'Облака',ai_2:'Луна',ai_4:'Звёздная пыль',ai_8:'Бабочки',be_o_vol:'Вулкан',be_o_rosa:'Роза',be_o_sheep:'Барашек',be_o_well:'Колодец',be_o_baob:'Баобаб',be_o_bal:'Воздушный шар',be_o_light:'Маяк',be_o_fence:'Заборчик'},uz:{ai_1:'Bulutlar',ai_2:'Oy',ai_4:'Yulduz changi',ai_8:'Kapalaklar',be_o_vol:'Vulqon',be_o_rosa:'Atirgul',be_o_sheep:'Qoʻzichoq',be_o_well:'Quduq',be_o_baob:'Baobab',be_o_bal:'Havo shari',be_o_light:'Mayoq',be_o_fence:'Panjara'}}});
})(self.M27);
