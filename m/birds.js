/* Мой 2027 · дикие птицы: стая сидит в траве, время от времени делает круг, а если подойти, берёт с собой в полёт над планетами,
   как в книжке. Данных нет. Рисует и зовёт шаг m/world.js. */
(function(A){
const{sin,cos,PI,abs,max,min,hypot,atan2,exp,sqrt}=Math,TAU=PI*2,T=k=>A.t(k),N=9;
let g=null,B=[],AT=null,st='home',ride=0,Q=null,h=0,tk=0,wait=26,tip=45,hint=0,vis=0;
const eng=()=>{const w=A.MOD.world.w;return w&&w.eng&&w.eng.ready?w.eng:null};
/* где живёт стая: первое место, которое не занято своей землёй */
const PL=[[-3.4,10.6],[4.6,9.8],[-10.5,8.6],[10.8,7],[0,15]];
const place=()=>{const L=((A.S.year||{}).land||[]).filter(Array.isArray);return PL.find(p=>!L.some(o=>hypot(o[2]-p[0],o[3]-p[1])<3.6))||PL[0]};
const wrap=a=>atan2(sin(a),cos(a));
function init(e){g=e;AT=place();st='home';ride=0;wait=26;B=[];for(let i=0;i<N;i++){const a=i*2.4,r=.55+.62*sqrt(i),x=AT[0]+sin(a)*r,z=AT[1]+cos(a)*r;B.push({i,x,z,y:e.world.gnd(x,z)+.30,hx:x,hz:z,v:[0,0,0],yw:i*1.9,f:i*.7,up:0,pe:i*1.3})}Q={x:AT[0],y:e.world.gnd(...AT),z:AT[1]};h=0;tk=0}
/* место в клине: вбок, вверх, вперёд от того, кого несут */
const slot=i=>{const k=(i+1)>>1,s=i%2?1:-1;return[s*k*1.28,2.45+k*.17,6.9-k*1.05]};
/* сами держатся круга между ближними и средними планетами, рука игрока сильнее */
function steer(d,mx,my,y0){const r=hypot(Q.x,Q.z)||1,gn=g.world.gnd(Q.x,Q.z),tan=atan2(Q.x,-Q.z)+PI/2,want=tan+max(-1.2,min(1.2,(r-35)*.05)),out=r>92;
  let w=out||!mx?max(-.75,min(.75,wrap(want-h)*.9)):mx*.95;tk=tk+(w-tk)*(1-exp(-d*2.6));h=wrap(h+tk*d);
  const vy=my?my*4.6:max(-2.4,min(3.4,(y0+gn*.4+2.2*sin(g.tm*.23)-Q.y)*.7)),sp=8.4*Q.k;Q.k=min(1,Q.k+d*.45);Q.vy+=(vy-Q.vy)*(1-exp(-d*2.2));
  Q.x+=sin(h)*sp*d;Q.z-=cos(h)*sp*d;Q.y=max(gn+1.6+2.6*Q.k,min(36,Q.y+Q.vy*d));
  for(const p of g.AP||g.PS){const a=Q.x-p.c[0],b=Q.y+1-p.c[1],c=Q.z-p.c[2],q=hypot(a,b,c)||1,R=p.r+3.1;if(q<R){const m=(R-q)*(1-exp(-d*5))/q;Q.x+=a*m;Q.y+=abs(b)*m;Q.z+=c*m}}return tk*d}
/* один раз подсказать, что с птицами можно летать */
const flown=v=>{try{if(v)localStorage.setItem('moy2027.bd','1');return localStorage.getItem('moy2027.bd')}catch(q){return 1}};
function step(d){const e=eng();if(!e)return;if(g!==e)init(e);const P=e.P;
  if(tip>0&&!ride&&!e.sky&&!e.bn&&(tip-=d)<=0){const w=A.MOD.world.w;if(flown());else if(w.ui.pn||w.host.querySelector('.wst')||!w.host.querySelector('.whint').hidden)tip=6;else{flown(1);w.ui.tell(T('bd_tip'),9000)}}
  if(ride){const mx=(e.key.KeyD||e.key.ArrowRight?1:0)-(e.key.KeyA||e.key.ArrowLeft?1:0)+e.joy.x,my=(e.key.KeyW||e.key.ArrowUp?1:0)-(e.key.KeyS||e.key.ArrowDown?1:0)+e.joy.y,o=h;
    steer(d,max(-1,min(1,mx)),max(-1,min(1,my)),13);const k=1-exp(-d*3.2);P.x+=(Q.x-P.x)*k;P.y+=(Q.y-P.y)*k;P.z+=(Q.z-P.z)*k;P.yaw+=wrap(h-o)+wrap(h-P.yaw)*(1-exp(-d*(ride<3?1.6:.22)));if(ride<3)P.pit+=(-.05-P.pit)*(1-exp(-d*1.4));
    P.on=null;P.air=1;P.jumps=0;P.vx=P.vz=P.vy=0;P.spd=0;P.glide+=(.75-(P.glide||0))*k;ride+=d}
  else if(st==='fly'){steer(d,0,0,17);if((wait-=d)<0&&hypot(Q.x-AT[0],Q.z-AT[1])<30){st='home';wait=70+Math.random()*50}}
  else if((wait-=d)<0&&!e.sky&&e.dl>.25&&hypot(P.x-AT[0],P.z-AT[1])>7)off(24);
  const air=ride||st==='fly',R=[cos(h),sin(h)],F=[sin(h),-cos(h)];
  for(const b of B){let t;b.f+=d*(b.up>.5?9.2+sin(b.i*3)*.9-max(0,-b.v[1])*.6:0);if(air){const s=slot(b.i),q=.22*sin(e.tm*.9+b.i*2);t=[Q.x+R[0]*s[0]+F[0]*s[2],Q.y+s[1]+q,Q.z+R[1]*s[0]+F[1]*s[2]]}else t=[b.hx,e.world.gnd(b.hx,b.hz)+.30,b.hz];
    const a=[t[0]-b.x,t[1]-b.y,t[2]-b.z],l=hypot(...a),far=l>.12,cap=air?17:min(12,1.2+l*1.1),K=min(cap,l*(air?2.6:2))/(l||1);if(!air&&l>5)a[1]+=l*.32;
    b.v=b.v.map((v,i)=>v+(a[i]*K-v)*(1-exp(-d*(air?4:3))));
    b.x+=b.v[0]*d;b.y+=b.v[1]*d;b.z+=b.v[2]*d;const gy=e.world.gnd(b.x,b.z)+.28;if(b.y<gy)b.y=gy;
    const s=hypot(b.v[0],b.v[2]);if(s>.8)b.yw+=wrap(atan2(b.v[0],b.v[2])-b.yw)*(1-exp(-d*5));b.up+=((air||far&&l>.35?1:0)-b.up)*(1-exp(-d*7));b.pi=max(-.5,min(.6,atan2(b.v[1],max(3,s))))}}
const off=t=>{st='fly';wait=t;Q={x:AT[0],y:g.world.gnd(...AT)+.5,z:AT[1],vy:0,k:.25};h=atan2(-AT[1]*.2+1,-AT[0]*.2+.6);tk=0};
/* ---- сетки: тело с шеей и хвостом, крыло из двух частей ---- */
function mesh(k){const kit=A.MOD.intro.kit,m=kit.mesh(),mc=kit.mc,W=[.95,.93,.90],G=[.50,.55,.68],D=[.15,.18,.30];
  if(k==='bstr'){kit.surf(m,(u,v)=>[sin(u*TAU),v,cos(u*TAU)],5,1,[1,.80,.42],(u,v)=>[0,v,0]);return m}
  if(k==='bbod'){const P=[[-.50,.012,.02],[-.40,.05,.01],[-.22,.115,0],[0,.135,0],[.18,.10,.03],[.30,.055,.07],[.44,.042,.10],[.50,.056,.115],[.56,.046,.115],[.60,.018,.105]],f=v=>{const q=v*(P.length-1),i=min(P.length-2,q|0),t=q-i,s=t*t*(3-2*t);return P[i].map((a,j)=>a+(P[i+1][j]-a)*(j?s:t))};
    kit.surf(m,(u,v)=>{const[z,r,y]=f(v),a=u*TAU;return[sin(a)*r,y+cos(a)*r*.92,z]},14,26,(u,v)=>mc(W,mc(G,D,v<.2?.7:0),max(0,cos(u*TAU))*(v<.62?.85:.35)),(u,v)=>{const q=f(v);return[0,q[2],q[0]]});
    kit.surf(m,(u,v)=>{const a=u*TAU,r=.020*(1-v)+.002;return[sin(a)*r,.110+cos(a)*r*.8-v*.012,.585+v*.105]},7,2,[1.05,.52,.14],(u,v)=>[0,.106,.58+v*.1]);
    for(const s of[-1,1])kit.surf(m,(u,v)=>{const a=u*TAU,b=v*PI;return[s*.047+sin(b)*cos(a)*.009,.128+cos(b)*.011,.525+sin(b)*sin(a)*.011]},6,4,[.03,.03,.05],[s*.047,.128,.525]);
    kit.surf(m,(u,v)=>{const a=(u-.5)*1.25,r=.10+v*.20;return[sin(a)*r,.02-abs(a)*.02,-.40-cos(a)*r+.08]},8,2,(u,v)=>mc(W,D,v*.9),(u,v)=>[0,-1,-.5]);return m}
  if(k==='bfol'){/* сложенное крыло: капля вдоль бока, острым концом к хвосту */
    kit.surf(m,(u,v)=>{const z=.21-.70*v,t=sin(min(1,v*2.2)*PI/2)*(1-max(0,v-.45)/.55*.96),a=1.02+(u-.5)*1.75*t,r=.150*(1-max(0,v-.4)*.95)+.012*sin(u*PI);return[sin(a)*r,.012+cos(a)*r*.92+v*.035,z]},10,18,(u,v)=>mc(mc(W,G,.25+.5*v+.12*(sin(v*34+u*5)>.3?1:0)),D,max(0,v-.62)*2.2),(u,v)=>[0,0,.2-.7*v]);return m}
  const a=k==='bwA',X=a?.46:.56;/* перо у задней кромки, тёмные кончики */
  kit.surf(m,(u,v)=>{const c0=a?.17-.02*u:.15-.10*u*u-.05*u,c1=a?-.17-.03*sin(u*PI):-.20+.17*u*u,z=c0+(c1-c0)*v;return[u*X,.05*sin(v*PI*.85)*(1-u*.6)+(a?0:-.03*u*u),z-(a?0:.16*u*u)+(v>.8&&!a?.018*cos(u*38):0)]},a?6:14,6,(u,v)=>mc(mc(W,G,v*.55),D,a?max(0,v-.7)*2:min(1,max(0,u*1.5-.55)+max(0,v-.62)*1.8)),(u,v)=>[u*X,-1,0]);return m}
/* матрица из трёх осей: вбок, вверх, вперёд */
const ax=(yw,pi)=>{const s=sin(yw),c=cos(yw),p=sin(pi),q=cos(pi);return[[c,0,-s],[-s*p,q,-c*p],[s*q,p,c*q]]},rot=(R,a)=>{const c=cos(a),s=sin(a);return[R[0].map((v,i)=>v*c+R[1][i]*s),R[1].map((v,i)=>v*c-R[0][i]*s),R[2]]},S=1.35;
/* куда привязаны нити: к твоим ладоням, а со стороны — к рукам принца */
const palm=s=>{const c=g.C,P=g.P;return g.cam3?[P.x+cos(P.yaw)*.22*s,P.y+1.15,P.z+sin(P.yaw)*.22*s]:[0,1,2].map(i=>c.E[i]+c.f[i]*.62+c.r[i]*.30*s-c.u[i]*.27)};
A.reg('birds',{mesh,step,get at(){return AT||(AT=place())},get ride(){return ride},
  go(){const e=eng();if(!e||ride)return;if(g!==e)init(e);const P=e.P;if(st==='home'||!Q)off(9e9);Q.x=P.x;Q.z=P.z;Q.y=P.y;Q.k=.12;Q.vy=1;h=P.yaw;tk=0;st='fly';ride=.01;flown(1);e.still();e.say('open');e.puff([P.x,P.y+.4,P.z],40);if(!hint){hint=1;const u=A.MOD.world.w.ui;setTimeout(()=>{if(ride&&A.MOD.world.w)A.MOD.world.w.ui.tell(T(matchMedia('(pointer:coarse)').matches?'bd_ht':'bd_h'),8000)},1800)}},
  drop(){if(!ride)return;ride=0;st='home';wait=60;const P=g.P;P.vx=sin(h)*5;P.vz=-cos(h)*5;P.vy=1.2;P.air=1;P.jumps=1;g.say('drop');g.puff([P.x,P.y+1.6,P.z],30)},
  /* для звука: насколько близко стая, летит ли она и с какой стороны */
  ear(){if(!g||!B.length)return null;const P=g.P,b=B[0],a=b.x-P.x,c=b.z-P.z,d=hypot(a,b.y-P.y,c);return{d,air:b.up>.5,ride:ride>0,pan:max(-.7,min(.7,(a*cos(P.yaw)+c*sin(P.yaw))/max(d,4)))}},
  shut(){g=null;ride=0;st='home'},
  draw(D){if(!B.length||!g||g.bn)return;vis=0;for(const k of['bbod','bwA','bwB','bfol'])D.need(k);D.B(.13);
    for(const b of B){if(!D.seen(b.x,b.y,b.z,1.4))continue;vis++;const rest=1-b.up,S_=S*(1-.24*rest),pk=rest>.6?max(0,sin(D.t*.6+b.pe*2.7)-.55)*1.5:0,R=ax(b.yw,(b.pi||0)*b.up-pk*.9+rest*.20),fl=sin(b.f),y=b.y-fl*.05*b.up;D.O(b.x,y,b.z,S_,R);D.draw('bbod',b.x,b.z);
      for(const s of[1,-1]){const M=[R[0].map(v=>v*s),R[1],R[2]];if(rest>.5){D.O(b.x,y,b.z,S_,M);D.draw('bfol',b.x,b.z);continue}const I=rot(M,.10+.62*fl),w=.10*S_,o=[0,1,2].map(i=>[b.x,y,b.z][i]+M[0][i]*w+R[1][i]*.05*S_);D.O(o[0],o[1],o[2],S_,I);D.draw('bwA',b.x,b.z);
        const O_=rot(I,-.12+.55*sin(b.f-.9)),q=.455*S_;D.O(o[0]+I[0][0]*q,o[1]+I[0][1]*q,o[2]+I[0][2]*q,S_,O_);D.draw('bwB',b.x,b.z)}}
    if(ride){D.need('bstr');D.B(.9);const H=[palm(-1),palm(1)],r=g.cam3?.006:.0028,ap=min(1,ride*.8);for(const b of B){const p=H[slot(b.i)[0]>0?1:0],v=[b.x-p[0],b.y-.10-p[1],b.z-p[2]].map(q=>q*ap),l=hypot(...v)||1,n=v.map(q=>q/l),a=(q=>{const m=hypot(...q)||1;return q.map(x=>x/m)})([n[2],0,-n[0]]),c=[n[1]*a[2]-n[2]*a[1],n[2]*a[0]-n[0]*a[2],n[0]*a[1]-n[1]*a[0]];D.O(p[0],p[1],p[2],1,[a.map(q=>q*r),v,c.map(q=>q*r)]);D.draw('bstr',p[0],p[2])}}},
  pts(add,a,D){if(!ride||!g||g.bn)return;for(const b of B)for(let i=0;i<4;i++){const k=(D.t*.55+i/4+b.i*.13)%1,s=ax(b.yw,0)[2];add(a,[b.x-s[0]*(.6+k*3.4)+sin(b.i*9+i*5)*.18,b.y-.1-k*.5+cos(i*7+b.i)*.14,b.z-s[2]*(.6+k*3.4)],.035,0,[1,.86,.5,(1-k)*.75])}},
  i18n:{ru:{bd_t:'Дикие птицы',bd_a:'Улететь с птицами',bd_x:'Отпустить',bd_tip:'Рядом в траве сидят дикие птицы. Подойди, и они возьмут тебя в полёт.',bd_h:'A и D поворачивают стаю, W и S ведут выше и ниже. Отпустить можно пробелом.',bd_ht:'Веди пальцем слева: стая повернёт туда. Прыжок отпускает нити.'},uz:{bd_t:'Yovvoyi qushlar',bd_a:'Qushlar bilan uchish',bd_x:'Qoʻyib yuborish',bd_tip:'Yaqinda, oʻtda yovvoyi qushlar oʻtiribdi. Yaqinlashing, ular sizni parvozga olib ketadi.',bd_h:'A va D galani buradi, W va S balandga va pastga olib boradi. Probel iplarni qoʻyib yuboradi.',bd_ht:'Chap tomonda barmogʻingizni suring: gala oʻsha yoqqa buriladi. Sakrash iplarni qoʻyib yuboradi.'}}});
})(self.M27);
