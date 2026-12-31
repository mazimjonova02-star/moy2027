/* Мой 2027 · дикие птицы: стая сидит в траве, время от времени делает круг, а если подойти, берёт с собой в полёт над планетами,
   как в книжке. Данных нет. Рисует и зовёт шаг m/world.js. */
(function(A){
const{sin,cos,PI,abs,max,min,hypot,atan2,exp,sqrt,pow}=Math,TAU=PI*2,T=k=>A.t(k),N=9;
let g=null,B=[],AT=null,st='home',ride=0,Q=null,h=0,tk=0,wait=26,tip=45,hint=0,vis=0;
const eng=()=>{const w=A.MOD.world.w;return w&&w.eng&&w.eng.ready?w.eng:null};
/* где живёт стая: первое место, которое не занято своей землёй */
const PL=[[-3.4,10.6],[4.6,9.8],[-10.5,8.6],[10.8,7],[0,15]];
const place=()=>{const L=((A.S.year||{}).land||[]).filter(Array.isArray);return PL.find(p=>!L.some(o=>hypot(o[2]-p[0],o[3]-p[1])<3.6))||PL[0]};
const wrap=a=>atan2(sin(a),cos(a));
function init(e){g=e;AT=place();st='home';ride=0;wait=26;B=[];for(let i=0;i<N;i++){const a=i*2.4,r=.7+1.12*sqrt(i),x=AT[0]+sin(a)*r,z=AT[1]+cos(a)*r;B.push({i,x,z,y:e.world.gnd(x,z)+LEG,ox:x,oz:z,hx:x,hz:z,v:[0,0,0],yw:i*1.9,f:i*.7,up:0,go:2+i*1.7,wk:0,st:0,nk:[.0,0],s:.90+.05*((i*4)%5),c:TINT[i%3]})}Q={x:AT[0],y:e.world.gnd(...AT),z:AT[1]};h=0;tk=0}
/* LEG: высота брюшка над землёй. Окрас: белые, песочные, сизые */
const LEG=.40,TINT=[[1,1,1],[.98,.90,.80],[.76,.82,.92]];
/* место в клине: вбок, вверх, вперёд от того, кого несут */
const slot=i=>{const k=(i+1)>>1,s=i%2?1:-1;return[s*k*1.72,2.45+k*.17,8.3-k*1.0]};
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
  for(const b of B){let t;b.f+=d*(b.up>.5?9.2+sin(b.i*3)*.9-max(0,-b.v[1])*.6:0);if(air){const s=slot(b.i),q=.22*sin(e.tm*.9+b.i*2);t=[Q.x+R[0]*s[0]+F[0]*s[2],Q.y+s[1]+q,Q.z+R[1]*s[0]+F[1]*s[2]]}else{/* на земле: постоять, пощипать траву, перейти на пару шагов; рядом с тобой поднимают голову */
      if((b.go-=d)<0){b.go=4+Math.random()*7;b.st=(Math.random()*4)|0;if(b.st===3){const w=Math.random()*TAU,r=.25+Math.random()*.25;b.hx=b.ox+sin(w)*r;b.hz=b.oz+cos(w)*r}}t=[b.hx,e.world.gnd(b.hx,b.hz)+LEG,b.hz];
      const px=P.x-b.x,pz=P.z-b.z,nr=hypot(px,pz)<3.6,lk=nr?max(-1.1,min(1.1,wrap(atan2(px,pz)-b.yw))):b.st===1?.9*sin(e.tm*.7+b.i):0,dn=nr?0:b.st===0?1.75+.10*sin(e.tm*7+b.i):b.st===2?.35+.1*sin(e.tm*2+b.i):0,k=1-exp(-d*3.4);b.nk[0]+=(dn-b.nk[0])*k;b.nk[1]+=(lk-b.nk[1])*k}
    const a=[t[0]-b.x,t[1]-b.y,t[2]-b.z],l=hypot(...a),far=l>.12,cap=air?17:l<.9?.42:min(12,1.2+l*1.1),K=min(cap,l*(air?2.6:2))/(l||1);if(!air&&l>5)a[1]+=l*.32;
    b.v=b.v.map((v,i)=>v+(a[i]*K-v)*(1-exp(-d*(air?4:3))));
    b.x+=b.v[0]*d;b.y+=b.v[1]*d;b.z+=b.v[2]*d;const gy=e.world.gnd(b.x,b.z)+LEG-.02;if(b.y<gy)b.y=gy;
    const s=hypot(b.v[0],b.v[2]);b.wk+=b.up<.5?s*d*9:0;b.ws=min(1,s*4);if(s>(air||l>.9?.8:.1))b.yw+=wrap(atan2(b.v[0],b.v[2])-b.yw)*(1-exp(-d*5));b.up+=((air||far&&l>.35?1:0)-b.up)*(1-exp(-d*7));b.pi=max(-.5,min(.6,atan2(b.v[1],max(3,s))))}}
const off=t=>{st='fly';wait=t;Q={x:AT[0],y:g.world.gnd(...AT)+.5,z:AT[1],vy:0,k:.25};h=atan2(-AT[1]*.2+1,-AT[0]*.2+.6);tk=0};
/* ---- сетки: тело с шеей и хвостом, крыло из двух частей ---- */
function mesh(k){const kit=A.MOD.intro.kit,m=kit.mesh(),mc=kit.mc,W=[.95,.93,.90],G=[.50,.55,.68],D=[.15,.18,.30];
  if(k==='bstr'){kit.surf(m,(u,v)=>[sin(u*TAU),v,cos(u*TAU)],5,1,[1,.80,.42],(u,v)=>[0,v,0]);return m}
  const Y=.0021;/* чуть больше нуля: перо просвечивает на солнце и берёт окрас птицы */
  /* перо: лист от точки o в сторону a (в плоскости крыла), c0 у основания, c1 на кончике */
  const fea=(o,a,L,w,c0,c1,dy)=>{const f=[sin(a),0,cos(a)],q=[f[2],0,-f[0]];kit.surf(m,(u,v)=>{const e=(u-.5)*2,z=w*(v<.12?.5+v*4.2:1)*(v>.72?sqrt(max(0,1-((v-.72)/.28)**2)):1);return[o[0]+f[0]*L*v+q[0]*e*z,o[1]+dy+.012*(1-e*e)-.05*v*v*L,o[2]+f[2]*L*v+q[2]*e*z]},4,7,(u,v)=>{const s=abs(u-.5)<.1?.90:1,c=mc(c0,c1,max(0,min(1,(v-.35)*1.7)));return c.map(x=>x*s*(.90+.10*v))},{up:[0,1,0]},()=>Y)};
  if(k==='bbod'){/* туловище яйцом, грудь круглее, к хвосту сходит на нет */
    const P=[[-.44,.012,.035],[-.36,.060,.028],[-.20,.125,.006],[-.02,.158,-.012],[.14,.150,-.004],[.25,.105,.022],[.31,.055,.040],[.33,.012,.045]],f=v=>{const q=v*(P.length-1),i=min(P.length-2,q|0),t=q-i,s=t*t*(3-2*t);return P[i].map((a,j)=>a+(P[i+1][j]-a)*(j?s:t))};
    kit.surf(m,(u,v)=>{const[z,r,y]=f(v),a=u*TAU;return[sin(a)*r*.92,y+cos(a)*r,z]},18,26,(u,v)=>{const b=cos(u*TAU),e=(((v*22)|0)%2?.5:0),s=.94+.06*cos((u*18+e)*TAU)*sin(v*22*PI)**2;return mc(W,G,max(0,b)*(v<.72?.55:.15)).map(x=>x*s)},(u,v)=>{const q=f(v);return[0,q[2],q[0]]},()=>Y);
    for(let i=-3;i<4;i++)fea([i*.012,.034-abs(i)*.004,-.34],PI+i*.17,.27-abs(i)*.018,.036,W,i%3?mc(W,D,.55):W,abs(i)*.002);return m}
  if(k==='bnkF'||k==='bnkS'){/* шея: в полёте вытянута, на земле буквой S; начало координат у груди */
    const up=k==='bnkS',N_=up?v=>[0,.02+.40*v,.02+.11*sin(v*PI*.95)-.05*v]:v=>[0,.005+.055*v+.02*sin(v*PI),.40*v],H=N_(1),h=[0,H[1]+(up?.022:.004),H[2]+(up?.035:.035)];
    kit.surf(m,(u,v)=>{const o=N_(v),e=N_(v+.01),a=u*TAU,ty=e[1]-o[1],tz=e[2]-o[2],l=hypot(ty,tz),r=.092*pow(1-v,2.2)+.038;return[sin(a)*r,o[1]+cos(a)*r*tz/l,o[2]-cos(a)*r*ty/l]},14,18,(u,v)=>mc(W,G,max(0,cos(u*TAU))*.35*(1-v)),(u,v)=>N_(v),()=>Y);
    kit.globe(m,h,1,()=>0,()=>W,16,12,1);const n0=m.v.length/10-17*13;for(let i=n0;i<m.v.length/10;i++){const o=i*10;m.v[o]=(m.v[o]-h[0])*.052;m.v[o+1]=h[1]+(m.v[o+1]-h[1])*.053;m.v[o+2]=h[2]+(m.v[o+2]-h[2])*.066;m.v[o+9]=Y}
    kit.surf(m,(u,v)=>{const a=u*TAU,r=.024*(1-v*.75);return[sin(a)*r*(1+v*.35),h[1]-.010+cos(a)*r*.72-v*.016,h[2]+.052+v*.095]},9,4,(u,v)=>v>.8?[.42,.24,.12]:[1.02,.55,.16],(u,v)=>[0,h[1]-.012,h[2]+.05+v*.09]);
    for(const s of[-1,1]){kit.surf(m,(u,v)=>{const a=u*TAU,b=v*PI;return[h[0]+s*.045+sin(b)*cos(a)*.009,h[1]+.012+cos(b)*.0125,h[2]+.026+sin(b)*sin(a)*.0125]},8,6,[.05,.04,.07],[s*.045,h[1]+.012,h[2]+.026]);kit.surf(m,(u,v)=>{const a=u*TAU,b=v*PI;return[s*.053+sin(b)*cos(a)*.0035,h[1]+.017+cos(b)*.004,h[2]+.030+sin(b)*sin(a)*.004]},5,3,[1.5,1.5,1.5],[s*.053,h[1]+.017,h[2]+.030])}return m}
  if(k==='bleg'){const O=[.96,.50,.18];kit.surf(m,(u,v)=>{const a=u*TAU,r=v<.3?.034-.05*v:.0125+.004*cos(v*20);return[sin(a)*r,-v*.30,cos(a)*r-.018*sin(v*PI)]},7,8,(u,v)=>v<.3?W:O,(u,v)=>[0,-v*.30,0]);
    kit.surf(m,(u,v)=>{const a=(u-.5)*1.5,r=v*(.105+.022*abs(cos(a*6.3)));return[sin(a)*r,-.298+.012*(1-v)+.004*cos(a*12.6),cos(a)*r-.012]},12,3,O,{up:[0,1,0]});return m}
  if(k==='bfol'){/* сложенное крыло: три ряда перьев вдоль бока, концы скрещены над хвостом */
    const sd=(o,L,w,c0,c1,j)=>{kit.surf(m,(u,v)=>{const e=(u-.5)*2,z=w*(v>.6?sqrt(max(0,1-((v-.6)/.4)**2)):.75+.42*v),q=o-L*v,a=1.05+e*z*4.2-v*.45*j,r=.158+.006*j+.006*(1-e*e)-max(0,-.10-q)*.30;return[sin(a)*r*.95,.004+cos(a)*r+max(0,-.10-q)*.10,q]},8,12,(u,v)=>mc(c0,c1,max(0,min(1,v*1.3-.2))).map(x=>x*(.88+.12*abs(sin((u*3+v*.4)*PI)))),(u,v)=>[0,0,o-L*v],()=>Y)};
    sd(.04,.62,.150,G,D,0);sd(.13,.42,.165,mc(W,G,.6),G,1);sd(.20,.26,.170,W,mc(W,G,.5),2);return m}
  const a=k==='bwA';/* плечо с рядом маховых и кроющих; кисть: веер длинных перьев */
  if(a){for(let i=0;i<8;i++)fea([.02+i*.066,-.004,-.06+.012*sin(i*.4*PI)],PI-.05-i*.022,.30-.012*abs(i-3),.050,mc(W,G,.35),mc(G,D,.25),-.0016*i);
    for(let i=0;i<7;i++)fea([.03+i*.073,.010,-.01],PI-.04,.175,.052,W,mc(W,G,.45),.004-.0012*i);
    kit.surf(m,(u,v)=>{const X=u*.53,z=.085-.02*u-.15*v,h=.034*(1-u*.35);return[X,h*sin(min(1,v*1.25+.1)*PI)*.9+.006,z+.018*sin(u*PI)]},12,8,(u,v)=>mc(W,G,v*.25),{up:[0,1,.12]},()=>Y);return m}
  for(let i=0;i<9;i++){const q=i/8;fea([.03+.20*(1-q),-.002,.030-.075*q],PI*.5+.16+1.28*q,.52-.22*q+.05*sin(q*PI),.040+.008*q,mc(W,G,.4),D,-.0022*i)}
  for(let i=0;i<6;i++){const q=i/5;fea([.02+.15*(1-q),.010,.030-.055*q],PI*.5+.22+1.22*q,.24-.06*q,.042,W,mc(W,G,.55),.004-.0014*i)}
  kit.surf(m,(u,v)=>{const X=u*.25,z=.066-.030*u-.085*v*(1-u*.5);return[X,.022*sin(min(1,v*1.25+.1)*PI)*(1-u*.7)+.007,z]},8,6,(u,v)=>mc(W,G,v*.25),{up:[0,1,.12]},()=>Y);return m}
/* матрица из трёх осей: вбок, вверх, вперёд */
const ax=(yw,pi)=>{const s=sin(yw),c=cos(yw),p=sin(pi),q=cos(pi);return[[c,0,-s],[-s*p,q,-c*p],[s*q,p,c*q]]},rot=(R,a)=>{const c=cos(a),s=sin(a);return[R[0].map((v,i)=>v*c+R[1][i]*s),R[1].map((v,i)=>v*c-R[0][i]*s),R[2]]},S=1.28,
  nod=(R,a)=>{/* наклон вперёд */const c=cos(a),s=sin(a);return[R[0],R[1].map((v,i)=>v*c+R[2][i]*s),R[2].map((v,i)=>v*c-R[1][i]*s)]},trn=(R,a)=>{const c=cos(a),s=sin(a);return[R[0].map((v,i)=>v*c-R[2][i]*s),R[1],R[2].map((v,i)=>v*c+R[0][i]*s)]};
/* куда привязаны нити: к твоим ладоням, а со стороны — к рукам принца */
const palm=s=>{const c=g.C,P=g.P,h=g.hp[s>0?1:0];if(g.cam3)return[P.x+cos(P.yaw)*.36*s,P.y+1.10,P.z+sin(P.yaw)*.36*s];const q=h||[.30*s,-.27,.62];return[0,1,2].map(i=>c.E[i]+c.f[i]*q[2]+c.r[i]*q[0]+c.u[i]*q[1])};
A.reg('birds',{mesh,step,get at(){return AT||(AT=place())},get ride(){return ride},
  go(){const e=eng();if(!e||ride)return;if(g!==e)init(e);const P=e.P;if(st==='home'||!Q)off(9e9);Q.x=P.x;Q.z=P.z;Q.y=P.y;Q.k=.12;Q.vy=1;h=P.yaw;tk=0;st='fly';ride=.01;flown(1);e.still();e.say('open');e.puff([P.x,P.y+.4,P.z],40);if(!hint){hint=1;const u=A.MOD.world.w.ui;setTimeout(()=>{if(ride&&A.MOD.world.w)A.MOD.world.w.ui.tell(T(matchMedia('(pointer:coarse)').matches?'bd_ht':'bd_h'),8000)},1800)}},
  drop(){if(!ride)return;ride=0;st='home';wait=60;const P=g.P;P.vx=sin(h)*5;P.vz=-cos(h)*5;P.vy=1.2;P.air=1;P.jumps=1;g.say('drop');g.puff([P.x,P.y+1.6,P.z],30)},
  /* для звука: насколько близко стая, летит ли она и с какой стороны */
  ear(){if(!g||!B.length)return null;const P=g.P,b=B[0],a=b.x-P.x,c=b.z-P.z,d=hypot(a,b.y-P.y,c);return{d,air:b.up>.5,ride:ride>0,pan:max(-.7,min(.7,(a*cos(P.yaw)+c*sin(P.yaw))/max(d,4)))}},
  shut(){g=null;ride=0;st='home'},
  draw(D){if(!B.length||!g||g.bn)return;vis=0;for(const k of['bbod','bwA','bwB','bfol','bnkF','bnkS','bleg'])D.need(k);D.B(.12);
    /* «Увидеть себя»: сидящая птица не встаёт между камерой и тобой */const cE=g.cam3&&!ride&&g.C&&g.C.E,cd=cE&&[g.P.x-cE[0],g.P.y+.8-cE[1],g.P.z-cE[2]],cl=cE&&hypot(...cd),shy=b=>{const v=[b.x-cE[0],b.y-cE[1],b.z-cE[2]],k=(v[0]*cd[0]+v[1]*cd[1]+v[2]*cd[2])/cl;return cl<7&&k>-1&&k<cl-.3&&hypot(...v.map((q,i)=>q-cd[i]/cl*k))<1.9};
    for(const b of B){if(!D.seen(b.x,b.y,b.z,1.6))continue;if(cE&&shy(b))continue;vis++;const Z=S*b.s,rest=1-b.up,air=b.up>.5,fl=sin(b.f),wd=(b.ws||0)*rest,Q=ax(b.yw,(b.pi||0)*b.up),R=nod(Q,-.24*rest+b.nk[0]*.13*rest+.03*wd*sin(b.wk*2)),y=b.y-fl*.045*b.up,
      put=(M,p,k)=>{const o=[0,1,2].map(i=>[b.x,y,b.z][i]+(R[0][i]*p[0]+R[1][i]*p[1]+R[2][i]*p[2])*Z);D.O(o[0],o[1],o[2],Z,M,b.c);D.draw(k,b.x,b.z);return o};
      put(R,[0,0,0],'bbod');
      if(air)put(nod(R,(b.pi||0)*.4+.05*fl),[0,.03,.25],'bnkF');else put(nod(trn(Q,b.nk[1]),b.nk[0]),[0,.05,.22],'bnkS');
      if(!air||rest>.05)for(const s of[1,-1])put(nod(Q,wd*.55*sin(b.wk+(s>0?0:PI))+b.up*1.2),[s*.062,-.085,-.02],'bleg');
      for(const s of[1,-1]){const M=[R[0].map(v=>v*s),R[1],R[2]];if(!air){put(M,[0,0,0],'bfol');continue}
        /* взмах: вниз крыло прямое, вверх кисть подбирается */
        const I=rot(M,.12+.52*fl),o=put(nod(I,-.10*cos(b.f)),[s*.085,.055,.02],'bwA'),q=.50*Z,O_=rot(I,-.10+.34*sin(b.f-1.0));D.O(o[0]+I[0][0]*q,o[1]+I[0][1]*q,o[2]+I[0][2]*q,Z,nod(O_,-.16*cos(b.f-.6)),b.c);D.draw('bwB',b.x,b.z)}}
    if(ride){D.need('bstr');D.B(.9);const H=[palm(-1),palm(1)],r=g.cam3?.006:.0028,ap=min(1,ride*.8);for(const b of B){const p=H[slot(b.i)[0]>0?1:0],v=[b.x-p[0],b.y-.18-p[1],b.z-p[2]].map(q=>q*ap),l=hypot(...v)||1,n=v.map(q=>q/l),a=(q=>{const m=hypot(...q)||1;return q.map(x=>x/m)})([n[2],0,-n[0]]),c=[n[1]*a[2]-n[2]*a[1],n[2]*a[0]-n[0]*a[2],n[0]*a[1]-n[1]*a[0]];D.O(p[0],p[1],p[2],1,[a.map(q=>q*r),v,c.map(q=>q*r)]);D.draw('bstr',p[0],p[2])}}},
  pts(add,a,D){if(!ride||!g||g.bn)return;for(const b of B)for(let i=0;i<4;i++){const k=(D.t*.55+i/4+b.i*.13)%1,s=ax(b.yw,0)[2];add(a,[b.x-s[0]*(.6+k*3.4)+sin(b.i*9+i*5)*.18,b.y-.1-k*.5+cos(i*7+b.i)*.14,b.z-s[2]*(.6+k*3.4)],.035,0,[1,.86,.5,(1-k)*.75])}},
  i18n:{ru:{bd_t:'Дикие птицы',bd_a:'Улететь с птицами',bd_x:'Отпустить',bd_tip:'Рядом в траве сидят дикие птицы. Подойди, и они возьмут тебя в полёт.',bd_h:'A и D поворачивают стаю, W и S ведут выше и ниже. Отпустить можно пробелом.',bd_ht:'Веди пальцем слева: стая повернёт туда. Прыжок отпускает нити.'},uz:{bd_t:'Yovvoyi qushlar',bd_a:'Qushlar bilan uchish',bd_x:'Qoʻyib yuborish',bd_tip:'Yaqinda, oʻtda yovvoyi qushlar oʻtiribdi. Yaqinlashing, ular sizni parvozga olib ketadi.',bd_h:'A va D galani buradi, W va S balandga va pastga olib boradi. Probel iplarni qoʻyib yuboradi.',bd_ht:'Chap tomonda barmogʻingizni suring: gala oʻsha yoqqa buriladi. Sakrash iplarni qoʻyib yuboradi.'}}});
})(self.M27);
