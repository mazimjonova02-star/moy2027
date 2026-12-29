/* Мой 2027 · заставка дня в 3D: падаем со звёздного неба к маленькой планете, колпак улетает, роза раскрывается прямо в камеру,
   над ней встают слова планера, «2027» и слово года, потом камера ныряет в цветок.
   Сырой WebGL без библиотек, вся геометрия считается здесь. При каждой загрузке или раз в день (Настройки), закрывается тапом или клавишей, prefs.nointro = выключена.
   Подложку #intro ставит ядро (introBoot). Нет WebGL — заставка просто не показывается. */
(function(A){
const W={ru:['Мечты','Привычки','Итоги','План дня','Цели'],uz:['Orzular','Odatlar','Yakunlar','Kun rejasi','Maqsadlar']},END=8.2,R=3.4,HEAD=1.5,NP=42;
const css=`#intro{cursor:pointer;transition:opacity .6s ease-in}#intro.out{opacity:0;pointer-events:none}#intro canvas{position:absolute;left:0;top:0;width:100%;height:100%;display:block}
#intro .inS{position:absolute;left:50%;bottom:calc(36px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);display:inline-flex;align-items:center;gap:10px;min-height:50px;padding:0 24px 0 20px;border:0;border-radius:25px;background:#fff3d6;color:#3a2350;font:600 17px/1 inherit;font-family:inherit;box-shadow:0 10px 30px -8px #0009;animation:inS .5s ease-out both;cursor:pointer}#intro .inS:focus-visible{outline:3px solid #f6c453;outline-offset:3px}#intro .inS svg{width:20px;height:20px}#intro .inK{position:absolute;left:calc(10px + env(safe-area-inset-left,0px));top:calc(12px + env(safe-area-inset-top,0px));min-height:48px;padding:0 14px;border:0;background:none;color:#fff3d6;font:600 16px/1 inherit;font-family:inherit;text-shadow:0 1px 6px #000a;cursor:pointer}#intro .inK:focus-visible{outline:3px solid #f6c453}@keyframes inS{from{opacity:0}}`;
const {sin,cos,PI,abs,max,min,sqrt,pow,exp,log,floor}=Math;
/* ---- мелочи: векторы, плавные дорожки камеры ---- */
const ad=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],sb=(a,b)=>ad(a,b,-1),dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cx=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nm=a=>{const l=sqrt(dt(a,a))||1;return[a[0]/l,a[1]/l,a[2]/l]};
const mix=(a,b,t)=>a+(b-a)*t,cl=x=>x<0?0:x>1?1:x,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mc=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
const tr=(t,k)=>{const n=k.length;if(t<=k[0][0])return k[0][1];if(t>=k[n-1][0])return k[n-1][1];let i=0;while(t>k[i+1][0])i++;
  const s=j=>(k[j+1][1]-k[j][1])/(k[j+1][0]-k[j][0]),m=j=>{if(j<1||j>n-2)return 0;const a=s(j-1),b=s(j);return a*b<=0?0:2*a*b/(a+b)},h=k[i+1][0]-k[i][0],x=(t-k[i][0])/h,x2=x*x,x3=x2*x;
  return(2*x3-3*x2+1)*k[i][1]+(x3-2*x2+x)*h*m(i)+(3*x2-2*x3)*k[i+1][1]+(x3-x2)*h*m(i+1)};
let sd=7;const rn=()=>{sd=sd*16807%2147483647;return sd/2147483647};
const hs=(x,y,z)=>{const s=sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-floor(s)},ns=(x,y,z)=>{const i=floor(x),j=floor(y),k=floor(z),f=ss(0,1,x-i),g=ss(0,1,y-j),h=ss(0,1,z-k),l=(a,b)=>mix(hs(i,j+a,k+b),hs(i+1,j+a,k+b),f);return mix(mix(l(0,0),l(1,0),g),mix(l(0,1),l(1,1),g),h)};
/* ---- геометрия: сетка по функции (u,v)→точка; нормаль от центра c наружу ---- */
const mesh=()=>({v:[],i:[],n:0});
const vert=(m,p,n,c,w)=>{m.v.push(p[0],p[1],p[2],n[0],n[1],n[2],c[0],c[1],c[2],w||0);return m.n++};
function surf(m,fn,nu,nv,col,c,w){const b=m.n,e=.002;
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,p=fn(u,v),q=min(max(v,.004),.996),o=fn(u,q);let n=nm(cx(sb(fn(u+e,q),o),sb(fn(u,q+e),o)));const k=typeof c==='function'?c(u,v):c;if(dt(n,k.up?k.up:sb(p,k))<0)n=[-n[0],-n[1],-n[2]];vert(m,p,n,typeof col==='function'?col(u,v,p):col,w?w(u,v):0)}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=b+j*(nu+1)+i;m.i.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1)}}
function globe(m,at,rad,hgt,col,nu,nv,pw){const P=(th,ph)=>{const d=[sin(th)*sin(ph),cos(th),sin(th)*cos(ph)];return[d,ad(at,d,rad*(1+hgt(d,th)))]},b=m.n;
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const th=PI*pow(j/nv,pw)*.9998+.0002,ph=i/nu*2*PI,e=.012,[d,p]=P(th,ph);let n=nm(cx(sb(P(th,ph+e/max(.05,sin(th)))[1],p),sb(P(th+e,ph)[1],p)));if(dt(n,d)<0)n=[-n[0],-n[1],-n[2]];vert(m,p,n,col(d,th),0)}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=b+j*(nu+1)+i;m.i.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1)}}
const craters=n=>{const c=[];for(let i=0;i<n;i++){const th=1.2+rn()*1.9,ph=rn()*6.28;c.push([[sin(th)*sin(ph),cos(th),sin(th)*cos(ph)],.07+rn()*.17])}return c};
const pit=(cs,d)=>{let h=0;for(const[c,r]of cs){const x=sqrt(max(0,2-2*dt(c,d)))/r;if(x<1.5)h+=r*(x<1?(x*x-1)*.42+.1:.1*(1-(x-1)*2))}return h};
/* точка на планете: полярный угол th, азимут ph (0 — к камере) */
const spot=(th,ph)=>{const d=[sin(th)*sin(ph),cos(th),sin(th)*cos(ph)];return[d,[d[0]*R,d[1]*R-R,d[2]*R]]};
const PR=[.47,-2.62];/* принц: полярный угол и азимут. Стоит за розой, лицом к ней и к камере */
const gr=d=>ss(1.32,1.1,Math.acos(min(1,d[1]))+(ns(d[0]*5,d[1]*5,d[2]*5)-.5)*.35);
/* трава: кустиками по 7, каждая травинка в два сгиба клонится по ветру и под своим весом; нормаль почти как у земли, поэтому свет ложится мягко, без иголок */
function grass(nT){const m=mesh(),pd=spot(...PR)[0];
  for(let i=0;i<nT;i++){const th0=.03+pow(rn(),.62)*1.14,ph0=rn()*6.283,g0=spot(th0,ph0)[0];if(gr(g0)<.5)continue;
    const w=ns(g0[0]*3+7,g0[1]*3,g0[2]*3),wd=nm(cx(g0,[.35+w,.25,-1+w])),tone=ns(g0[0]*6,g0[1]*6+3,g0[2]*6),tall=.6+.75*ns(g0[0]*8+2,g0[1]*8,g0[2]*8);
    for(let q=0;q<7;q++){const d=nm(ad(g0,[rn()-.5,rn()-.5,rn()-.5],.085)),p=[d[0]*R,d[1]*R-R,d[2]*R],near=dt(d,pd);
      const h=(.11+rn()*.14)*tall*(near>.997?.45:1),be=.30+rn()*.55,dir=nm(ad(ad(wd,cx(d,wd),(rn()-.5)*1.9),d,0)),s=nm(cx(d,dir)),k=.0065+rn()*.0055,l=rn(),
        c=mc(mc([.17,.40,.17],[.42,.62,.24],tone*.75+l*.35),[.66,.76,.34],l>.86?.4:0),b=m.n,o=ad(p,d,-.012),n=nm(ad(ad(d,dir,-.22),s,(l-.5)*.5)),
        a1=ad(ad(o,d,h*.55),dir,h*be*.28),a2=ad(ad(o,d,h*(1-.32*be)),dir,h*be*1.05),dk=[c[0]*.42,c[1]*.48,c[2]*.42],md=[c[0]*.82,c[1]*.84,c[2]*.8];
      vert(m,ad(o,s,k),n,dk);vert(m,ad(o,s,-k),n,dk);vert(m,ad(a1,s,k*.85),n,md,h*.07);vert(m,ad(a1,s,-k*.85),n,md,h*.07);vert(m,a2,n,c,h*.22);
      m.i.push(b,b+1,b+2,b+1,b+3,b+2,b+2,b+3,b+4)}}
  return m}
/* ---- принц: сетка из Blender (m/prince3d.js), пряди волос достраиваем здесь ---- */
const PK=.192,unb=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),und=(s,n)=>{const b=unb(s),k=b.length/2,o=new Int32Array(k);for(let i=0;i<k;i++){const z=b[i]|b[i+k]<<8;o[i]=(z>>1^-(z&1))+(i<n?0:o[i-n])}return o};
function boy(D){const v=und(D.v,3),f=und(D.f,3),c=unb(D.c),nn=new Float32Array(D.n*3),m=mesh(),at=(a,i)=>[a[i*3]/455-4,a[i*3+1]/455-4,a[i*3+2]/455-.5];
  for(let i=3;i<c.length;i++)c[i]+=c[i-3];
  for(let i=0;i<f.length;i+=3){const a=at(v,f[i]),q=cx(sb(at(v,f[i+1]),a),sb(at(v,f[i+2]),a));for(let j=0;j<3;j++)for(let k=0;k<3;k++)nn[f[i+j]*3+k]+=q[k];m.i.push(f[i],f[i+1],f[i+2])}
  let i=0;for(const[g,k]of D.g)for(let e=i+k;i<e;i++)vert(m,at(v,i),nm([nn[i*3],nn[i*3+1],nn[i*3+2]]),[c[i*3]/255,c[i*3+1]/255,c[i*3+2]/255],g);
  const h=und(D.h,3),K=D.k,C=[0,.12,6.38];
  for(let l=0;l<h.length/3/K;l++){const b=m.n,li=rn();for(let j=0;j<K;j++){const p=at(h,l*K+j),t=j/(K-1),T=nm(sb(at(h,l*K+min(K-1,j+1)),at(h,l*K+max(0,j-1)))),e=nm(sb(p,C)),B=nm(cx(T,e)),U=cx(B,T),w=.185*(1-.96*pow(t,1.5))*(.8+.5*sin(PI*min(1,t*1.1)));
      for(let q=0;q<5;q++){const a=q*1.2566+.94,x=cos(a),y=sin(a),n=nm(ad(ad(ad([0,0,0],B,x),U,y*1.3),e,.35)),up=y>.5?1:0;vert(m,ad(ad(p,B,x*w),U,y*w*.6),n,mc(mc([.52,.30,.07],[.93,.63,.20],min(1,t*1.5+.12+li*.25)),[1,.84,.45],(up*.5+t*.4)*(.4+li*.6)),1)}
      if(j)for(let q=0;q<5;q++){const a=b+(j-1)*5+q,r=b+(j-1)*5+(q+1)%5;m.i.push(a,r,a+5,r,r+5,a+5)}}}
  return m}
function world(){const m=mesh(),cs=craters(26);
  const pd=spot(...PR)[0];
  globe(m,[0,-R,0],R,(d,th)=>{const g=gr(d);return(ns(d[0]*4+9,d[1]*4,d[2]*4)-.5)*.045*(1-g*.6)*ss(0,.25,th)+pit(cs,d)*(1-g)+g*.008},(d,th)=>{const g=gr(d),n=ns(d[0]*9,d[1]*9,d[2]*9)*.6+ns(d[0]*31,d[1]*31,d[2]*31)*.4,x=pit(cs,d);let c=mc([.33,.27,.62],[.56,.46,.78],n);c=mc(c,[.2,.15,.45],cl(-x*9));let q=mc([.09,.24,.10],[.19,.38,.14],n);const sh=min(ss(0,.17,th)*.75+.25,ss(0,.1,sqrt(2-2*dt(d,pd)))*.7+.3);return mc(c,[q[0]*sh,q[1]*sh,q[2]*sh],g)},120,90,1.5);
  for(let i=0;i<64;i++){const th=.2+rn()*.68,ph=rn()*6.283,[d,p]=spot(th,ph);if(gr(d)<.6||dt(d,pd)>.993)continue;const s=nm(cx(d,[.3,.2,1])),l=cx(d,s),h=.09+rn()*.1,o=ad(p,d,h),z=.035+rn()*.03,c=[[.98,.62,.72],[1,.93,.86],[.96,.78,.45],[.85,.5,.75]][i%4];
    for(let k=0;k<5;k++){const a=k*1.2566,f=ad(ad([0,0,0],s,cos(a)),l,sin(a)),g=ad(ad([0,0,0],s,-sin(a)),l,cos(a)),b=m.n;vert(m,o,d,[c[0]*.6,c[1]*.5,c[2]*.5],.02);vert(m,ad(ad(ad(o,f,z*.75),g,z*.42),d,.012),d,c,.02);vert(m,ad(ad(o,f,z*1.25),d,.004),d,c,.02);vert(m,ad(ad(ad(o,f,z*.75),g,-z*.42),d,.012),d,c,.02);m.i.push(b,b+1,b+2,b,b+2,b+3)}
    const q=ad(o,d,.016);surf(m,(u,v)=>ad(ad(ad(q,s,z*.3*sin(v*PI)*cos(u*6.28)),l,z*.3*sin(v*PI)*sin(u*6.28)),d,z*.22*cos(v*PI)),6,4,[1,.78,.25],q,()=>.02)}
  /* стебель и листья */
  const sx=y=>[.05*sin(y*2.6),y,.04*sin(y*3.4+1)-.034],tube=(P,r,nu,nv,c,w)=>surf(m,(u,v)=>{const o=P(v),t=nm(sb(P(v+.01),o)),a=nm(cx(t,[.2,.1,1])),b=cx(t,a),k=typeof r==='function'?r(v):r;return ad(ad(o,a,cos(u*6.283)*k),b,sin(u*6.283)*k)},nu,nv,c,(u,v)=>P(v),w);
  const x0=sx(HEAD);tube(v=>{const p=sx(v*HEAD);return[p[0]-x0[0]*v,p[1],p[2]-x0[2]*v]},v=>.026-.006*v,8,24,(u,v)=>mc([.10,.25,.14],[.25,.46,.2],v));
  const leaf=(y,az,L,w,dr)=>{const f=[sin(az),0,cos(az)],s=[cos(az),0,-sin(az)];surf(m,(u,v)=>{const q=(u-.5)*2,k=w*pow(sin(PI*min(1,v*.97+.015)),.8)*(1-v*.35),o=[f[0]*L*v,y+L*(.75*v-dr*v*v)-abs(q)*-.05*k/w-.02*sin(v*22)*abs(q)*.3,f[2]*L*v];return ad(o,s,q*k)},10,14,(u,v)=>mc([.12,.32,.16],[.38,.6,.27],abs(u-.5)<.06?1:.25+.5*v),{up:[f[0]*-.3,1,f[2]*-.3]})};
  leaf(.52,1.15,.52,.15,.5);leaf(.8,-1.75,.46,.13,.55);leaf(.34,-.1,.36,.1,.6);leaf(1.04,2.9,.34,.09,.6);
  for(let i=0;i<5;i++){const a=i*1.2566+.3;surf(m,(u,v)=>{const q=(u-.5)*2,k=.055*(1-v)*(.5+v*1.5),r=.02+.17*sin(v*1.7),an=a+q*k/(r+.03);return[sin(an)*r,HEAD-.05+.02*v-.1*v*v,cos(an)*r]},6,8,[.2,.42,.2],{up:[0,1,0]})}
  return m}
const pack=m=>({v:new Float32Array(m.v),i:new Uint16Array(m.i)}),memo={},once=(k,f)=>memo[k]||(memo[k]=pack(f())),BEDS=14,bed=i=>once('g'+i,()=>grass(375));
function glass(){const m=mesh(),H=1.42,r=.6,P=(u,v)=>{const a=u*6.283,k=v<.6?[r,H*v/.6]:[r*cos((v-.6)/.4*PI/2),H+r*sin((v-.6)/.4*PI/2)];return[sin(a)*k[0],k[1]+.01,cos(a)*k[0]]};
  surf(m,P,48,40,[1,1,1],(u,v)=>[0,min(H,P(u,v)[1])-.001,0]);
  const ring=(y,q,w,c)=>surf(m,(u,v)=>{const a=u*6.283,b=v*6.283,k=q+w*cos(b);return[sin(a)*k,y+w*sin(b),cos(a)*k]},48,8,c,(u)=>[sin(u*6.283)*q,y,cos(u*6.283)*q],()=>1);
  ring(.03,.61,.028,[.95,.72,.34]);surf(m,(u,v)=>[.065*sin(v*PI)*sin(u*6.283),H+r+.07+.065*cos(v*PI),.065*sin(v*PI)*cos(u*6.283)],14,10,[1,.82,.46],[0,H+r+.07,0],()=>1);return m}
/* ---- шейдеры ---- */
const LIT=`precision highp float;const vec3 S=vec3(.52,.68,.52);
vec3 tone(vec3 c){c*=1.12;c=c*(1.+c*.12)/(1.+c*.42);return sqrt(clamp(c,0.,1.));}`;
/* цвет ночного неба по направлению взгляда: фон и дымка у горизонта (m/live.js) */
const SKY=`precision highp float;vec3 skyc(vec3 d){float y=d.y;vec3 c=mix(vec3(.030,.030,.135),vec3(.006,.010,.045),smoothstep(-.1,.75,y));c=mix(c,vec3(.23,.075,.19),smoothstep(.22,-.35,y)*.34);c=mix(c,vec3(.022,.018,.085),smoothstep(-.3,-.95,y)*.92);
float n=sin(d.x*3.1+d.y*4.)*sin(d.z*3.7-d.y*2.+1.)+.5*sin(d.x*7.3-d.z*5.);c+=vec3(.060,.022,.085)*smoothstep(.15,1.3,n)*.8;return sqrt(c)*.86;}`;
const VS={
sky:`attribute vec2 a;varying vec2 q;void main(){q=a;gl_Position=vec4(a,.9999,1.);}`,
obj:`attribute vec3 a,n,c;attribute float w;uniform mat4 M;uniform vec3 O;uniform float T,Q;varying vec3 N,C,P;varying float K;void main(){float cz=cos(Q),sz=sin(Q);mat2 r=mat2(cz,sz,-sz,cz);vec3 p=a,m=n;p.xy=r*p.xy;m.xy=r*m.xy;p+=O;if(O.y==0.&&Q==0.)p+=w*vec3(sin(T*3.+a.x*4.+a.z*3.+w*22.),sin(T*4.3+w*26.)*.7*step(.03,w),cos(T*2.6+a.z*5.));N=m;C=c;P=p;K=w;gl_Position=M*vec4(p,1.);}`,
/* принц: H — матрица тела, J — головы; w: 0 тело, 1 голова, 2 концы шарфа (машут тем сильнее, чем дальше от шеи) */
boy:`attribute vec3 a,n,c;attribute float w;uniform mat4 M,H,J;uniform float T;varying vec3 N,C,P;varying float K;void main(){vec3 p=a;if(w>1.5){float q=max(0.,-a.x-.35);p+=q*vec3(0.,.16*sin(T*4.2+a.x*1.7),.13*sin(T*5.1+a.x*2.1));}mat4 G=(w>.5&&w<1.5)?J:H;vec4 o=G*vec4(p,1.);N=mat3(G[0].xyz,G[1].xyz,G[2].xyz)*n;C=c;P=o.xyz;K=w;gl_Position=M*o;}`,
/* лепесток: a = (поперёк −1…1, вдоль 0…1, номер); форма от бутона к раскрытому, наружные раскрываются первыми */
rose:`attribute vec3 a;uniform mat4 M;uniform float B,T;varying vec3 N,P;varying vec4 D;
vec3 f(float u,float v,float i,float k,float o){float A=mix(.62,mix(.06,.98,pow(k,1.15)),o),b=mix(-1.5,mix(-.55,.62,pow(k,1.3)),o),l=mix(mix(.34,.47,k),mix(.40,1.0,pow(k,1.05)),o);if(abs(b)<.03)b=.03;
float r=mix(.012,.085,k)+l/b*(cos(A)-cos(A+b*v)),y=l/b*(sin(A+b*v)-sin(A))-k*.13*o,q=smoothstep(.66,1.,v);
r+=q*q*(.05+.10*k)*o;y-=q*q*.13*k*o;
float w=mix(.30,.84,pow(k,.8))*mix(.55,1.,o)*pow(v,.55)*pow(max(0.,1.-pow(v,9.)),.42),g=i*2.39996+u*w/(r+.05+.10*o);
y+=(sin(u*4.6+i*1.7)*.032*v*v-pow(abs(u),3.)*.07*v*k)*o;r+=cos(u*3.3+i*2.1)*.022*v*v*o+sin(T*1.4+i)*.005*v*o;
return vec3(sin(g)*r,y,cos(g)*r);}
void main(){float i=a.z,k=i/${NP-1}.,o=smoothstep(0.,1.,clamp(B*1.75-(1.-k)*.75-fract(i*.618)*.08,0.,1.)),v=.02+a.y*.965;vec3 p=f(a.x,v,i,k,o),e=f(a.x+.03,v,i,k,o)-p,h=f(a.x,v+.012,i,k,o)-p;
N=normalize(cross(h,e));p.y+=${HEAD}-.04;P=p;D=vec4(a.x,a.y,k,o);gl_Position=M*vec4(p,1.);}`,
/* спрайт: точка, угол, размер+вытягивание, цвет; V — сдвиг камеры за кадр (хвосты звёзд) */
spr:`attribute vec3 a;attribute vec4 s,c;uniform mat4 M;uniform vec3 V;uniform vec2 G;varying vec2 q;varying vec4 C;varying float H;void main(){vec4 p=M*vec4(a,1.),e=M*vec4(a+V*s.w,1.);q=s.xy;C=c;H=s.z<0.?(s.w>0.?2.:1.):0.;float z=abs(s.z);
if(p.w<.05||e.w<.05){gl_Position=vec4(2.,2.,2.,1.);return;}vec2 d=(e.xy/e.w-p.xy/p.w)*G;float l=length(d);vec2 x=l>.0001?d/l:vec2(0.,1.),y=vec2(-x.y,x.x);float r=z/p.w;if(H<.5&&s.w>0.)r=max(r,.0022);vec2 o=y*s.x*r+x*(s.y*r+(s.y>0.?l:0.));gl_Position=vec4(p.xy/p.w+o/G,p.z/p.w,1.);C.a*=smoothstep(.1,2.5,p.w);}`,
txt:`attribute vec3 a;attribute vec2 t;uniform mat4 M;varying vec2 q;void main(){q=t;gl_Position=M*vec4(a,1.);}`};
const FS={
sky:SKY+`varying vec2 q;uniform vec3 X,Y,Z;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}void main(){gl_FragColor=vec4(skyc(normalize(Z+X*q.x+Y*q.y))+(h(gl_FragCoord.xy)-.5)*.012,1.);}`,
obj:LIT+`varying vec3 N,C,P;varying float K;uniform vec3 E;uniform float B,F;void main(){vec3 n=normalize(N),v=normalize(E-P);vec3 b=C*C;b*=1.-.62*B*smoothstep(1.35,.25,length(P.xz-vec2(-.35,-.2)))*smoothstep(1.2,.5,P.y);float d=dot(n,S),l=smoothstep(-.35,1.,d);vec3 c=b*(l*vec3(1.75,1.5,1.22)+mix(vec3(.16,.10,.26),vec3(.26,.30,.62),n.y*.5+.5));
float g=exp(-dot(P-vec3(0.,1.5,0.),P-vec3(0.,1.5,0.))*.22);c+=b*g*B*vec3(1.1,.45,.42);float f=pow(1.-max(dot(n,v),0.),3.);c+=f*vec3(.30,.26,.52)*(.3+l)*F;c+=pow(max(dot(n,normalize(S+v)),0.),30.)*.10*l;gl_FragColor=vec4(tone(c),1.);}`,
rose:LIT+`varying vec3 N,P;varying vec4 D;uniform vec3 E;uniform float B;void main(){vec3 v=normalize(E-P),n=normalize(N);float s=dot(n,v);if(s<0.){n=-n;s=-s;}float u=D.x,w=D.y,k=D.z,o=D.w,e=max(smoothstep(.88,1.,w),smoothstep(.84,1.,abs(u))*smoothstep(.2,.6,w));
vec3 b=mix(vec3(.10,.0,.018),vec3(.36,.003,.028),smoothstep(.05,.7,w));b=mix(b,vec3(.56,.012,.050),smoothstep(.5,1.,w)*.75);b=mix(b,vec3(.95,.26,.30),e*.42);b*=1.-.10*smoothstep(.6,1.,sin(u*26.+sin(w*7.))*.5+.5)*(1.-e);
float a=mix(.10,1.,smoothstep(.10,.92,w))*mix(.55,1.,k),d=dot(n,S),l=smoothstep(-.25,1.,d),t=smoothstep(0.,1.,-d)*.55;
vec3 c=b*a*(l*l*vec3(1.55,1.35,1.2)+t*vec3(.9,.25,.22)+vec3(.20,.17,.36)+B*vec3(.10,.06,.05));c+=pow(1.-s,3.)*vec3(.62,.16,.26)*a*.45;c+=pow(max(dot(n,normalize(S+v)),0.),22.)*vec3(1.,.72,.72)*.20*a*l;gl_FragColor=vec4(tone(c),1.);}`,
gls:LIT+`varying vec3 N,C,P;varying float K;uniform vec3 E;uniform float A;void main(){vec3 n=normalize(N),v=normalize(E-P);float s=abs(dot(n,v)),f=pow(1.-s,2.6),h=pow(max(dot(reflect(-S,n),v),0.),60.)+pow(max(dot(reflect(-normalize(vec3(-.8,.5,.5)),n),v),0.),26.)*.55;
if(K>.5){float d=smoothstep(-.3,1.,dot(n,S));vec3 c=C*C*(d*1.7+.35)+pow(max(dot(n,normalize(S+v)),0.),24.)*.8;gl_FragColor=vec4(tone(c)*A,A);return;}
float a=(.035+.62*f+h*.8)*A;vec3 c=mix(vec3(.62,.76,1.),vec3(1.,.90,.80),h);gl_FragColor=vec4(c*a,a*.55);}`,
spr:`precision mediump float;varying vec2 q;varying vec4 C;varying float H;void main(){float r=dot(q,q);if(r>1.)discard;float a=(1.-r);a*=a;if(H>.5){float n=sin(q.x*5.+C.a*40.)*sin(q.y*6.+C.r*20.)*.25+.85;a*=a*n;}else a=a*a*.6+smoothstep(.16,.0,r);a*=C.a;gl_FragColor=vec4(C.rgb*a,H>1.5?a:H>.5?a*.35:0.);}`,
txt:`precision mediump float;varying vec2 q;uniform sampler2D I;uniform vec4 C;void main(){float a=texture2D(I,q).a*C.a;gl_FragColor=vec4(C.rgb*a,a);}`};

/* поза: наклон назад p и поворот y вокруг точки o (координаты модели: x вбок, −y вперёд, z вверх) */
const rot=(p,y,o)=>{const c=cos(p),s=sin(p),C=cos(y),S=sin(y),r=[[C,S,0],[-S*c,C*c,-s],[-S*s,C*s,c]];return{r,t:[0,1,2].map(i=>o[i]-r[0][i]*o[0]-r[1][i]*o[1]-r[2][i]*o[2])}},
  mul=(a,b)=>{const f=v=>ad(ad(ad([0,0,0],a.r[0],v[0]),a.r[1],v[1]),a.r[2],v[2]);return{r:b.r.map(f),t:ad(f(b.t),a.t)}},m4=a=>new Float32Array([...a.r[0],0,...a.r[1],0,...a.r[2],0,...a.t,1]);
const petals=()=>{const rv=[],ri=[];for(let i=0;i<NP;i++)for(let j=0;j<=15;j++)for(let k=0;k<=22;k++){rv.push(k/11-1,1-pow(1-j/15,1.6),i);if(j<15&&k<22){const a=i*368+j*23+k;ri.push(a,a+1,a+23,a+1,a+24,a+23)}}return{rv,ri}};
/* обвязка WebGL: общая для заставки и живой планеты */
function glk(g){
  const prog=(v,f)=>{const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,VS[v]||v],[g.FRAGMENT_SHADER,FS[f||v]||f]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS))throw Error(v+f+g.getShaderInfoLog(h));g.attachShader(p,h)}g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(v+g.getProgramInfoLog(p));const l={},a={};return{p,u:n=>l[n]!==undefined?l[n]:l[n]=g.getUniformLocation(p,n),a:n=>a[n]!==undefined?a[n]:a[n]=g.getAttribLocation(p,n)}};
  const buf=(d,t=g.ARRAY_BUFFER,h=g.STATIC_DRAW)=>{const b=g.createBuffer();g.bindBuffer(t,b);g.bufferData(t,d,h);return b},on=[];
  const attr=(p,b,st,l)=>{on.splice(0).forEach(i=>g.disableVertexAttribArray(i));g.bindBuffer(g.ARRAY_BUFFER,b);let o=0;for(const[n,k]of l){const i=p.a(n);if(i>=0){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,k,g.FLOAT,false,st*4,o*4);on.push(i)}o+=k}};
  const up=m=>({b:buf(m.v.buffer?m.v:new Float32Array(m.v)),i:buf(m.i.buffer?m.i:new Uint16Array(m.i),g.ELEMENT_ARRAY_BUFFER),n:m.i.length}),OB=[['a',3],['n',3],['c',3],['w',1]];
  return{prog,buf,attr,up,OB}}

function play(el,done){
  const cv=document.createElement('canvas'),g=cv.getContext('webgl',{antialias:true,alpha:false,powerPreference:'high-performance'});
  let end=0,raf=0,tm=0,t0=0;
  let hush=null,bt=null;const fin=e=>{if(end||(e&&e.type==='keydown'&&bt&&e.target===bt&&/^(Enter| |Tab)$/.test(e.key)))return;end=1;if(e&&hush)hush();clearTimeout(tm);removeEventListener('keydown',fin);removeEventListener('resize',size);el.classList.add('out');done();setTimeout(()=>{cancelAnimationFrame(raf);el.remove();if(g){const x=g.getExtension('WEBGL_lose_context');if(x)x.loseContext()}},g?620:0)};
  if(!g){fin();return}
  let W0,H0,dp=min(devicePixelRatio||1,2);function size(){W0=el.clientWidth;H0=el.clientHeight;cv.width=W0*dp;cv.height=H0*dp;g.viewport(0,0,cv.width,cv.height)}
  el.appendChild(cv);size();addEventListener('resize',size);
  const{prog,buf,attr,up,OB}=glk(g);
  let X;try{X={sky:prog('sky'),obj:prog('obj'),boy:prog('boy','obj'),rose:prog('rose'),gls:prog('obj','gls'),spr:prog('spr'),txt:prog('txt')}}catch(e){fin();return}
  const wd=up(once('w',world)),gs=[],gl=up(once('d',glass)),mo=mesh(),MO=[-16,87.5,9],mc2=craters(44).map(([c,r])=>[nm([c[0],c[1]+rn()*1.6-.6,c[2]]),r]);
  globe(mo,[0,0,0],4.2,d=>pit(mc2,d)*.15+(ns(d[0]*5,d[1]*5,d[2]*5)-.5)*.006,d=>mc([.78,.68,.58],[1,.93,.78],cl(ns(d[0]*3,d[1]*3,d[2]*3)*1.2+pit(mc2,d)*2.4)),150,100,1);const moon=up(mo);
  /* принц приезжает отдельным файлом и встаёт на место, пока камера ещё летит среди звёзд */
  let pr=0;{const f=()=>{if(!end)try{pr=up(boy(A.MOD.prince3d))}catch(e){}};if(A.need&&A.need('prince3d',f,()=>{}))f()}
  const[pu,pg]=spot(...PR),pf=nm(ad([-pu[0],0,-pu[2]],pu,pu[0]*pu[0]+pu[2]*pu[2])),
  bx=nm(cx(pu,pf)),BW={r:[bx,pf.map(q=>-q),pu].map(v=>v.map(q=>q*PK)),t:ad(pg,pu,-.01)};
  /* роза */
  const{rv,ri}=petals();
  const rb=buf(new Float32Array(rv)),rx=buf(new Uint16Array(ri),g.ELEMENT_ARRAY_BUFFER),fs=buf(new Float32Array([-1,-1,3,-1,-1,3]));
  /* спрайты: звёзды вокруг пути падения, облака, пыльца */
  const sp=[],Q=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]],add=(a,p,z,w,c)=>{for(const[x,y]of Q)a.push(p[0],p[1],p[2],x,y,z,w,c[0],c[1],c[2],c[3])};
  for(let i=0;i<1100;i++){const far=i<620,d=nm([rn()-.5,rn()-.5,rn()-.5]);let p;if(far)p=ad([0,30,0],d,150+rn()*80);else{const y=4+rn()*96,q=y/90,a=rn()*6.283,r=1.5+rn()*16*(.35+q*.6);p=[-38*q*.75+cos(a)*r,y,24*q*.75+sin(a)*r];if(sqrt(dt(p,p))<7)continue}const z=far?.32+pow(rn(),5)*1.3:.02+pow(rn(),3)*.055,c=i%5?[.85,.9,1]:[1,.82,.5];add(sp,p,z,far?.25:1,[c[0],c[1],c[2],far?.35+rn()*.65:.5+rn()*.5])}
  const ns0=sp.length/11,cs=[];for(let i=0;i<30;i++){const y=11+rn()*22,q=y/90,a=rn()*6.283,r=3+rn()*7;add(cs,[-38*q*.6+cos(a)*r,y,24*q*.8+sin(a)*r],-(3+rn()*4),0,[.62+rn()*.2,.42+rn()*.1,.72,.10+rn()*.12])}
  const sbf=buf(new Float32Array(sp)),cbf=buf(new Float32Array(cs)),dyn=g.createBuffer(),SPR=[['a',3],['s',4],['c',4]];
  /* текст: атлас на canvas, буквы набираем стопкой слоёв, поэтому у них есть толщина */
  const wo=W[A.LANG==='uz'?'uz':'ru'],yw=String((A.S.year&&A.S.year.word)||'').trim(),tc=document.createElement('canvas');tc.width=tc.height=1024;const x=tc.getContext('2d'),F='"Cormorant Garamond",Georgia,serif';x.fillStyle='#fff';x.textBaseline='middle';x.textAlign='center';
  const line=(s,y,h,f)=>{x.font=f;const w=x.measureText(s).width,k=min(1,980/w);x.save();x.translate(512,y);x.scale(k,k);x.fillText(s,0,0);x.restore();const hw=min(1000,w*k+24)/2;return{u0:(512-hw)/1024,u1:(512+hw)/1024,v0:(y-h/2)/1024,v1:(y+h/2)/1024,as:hw*2/h}};
  /* цифры в Cormorant старостильные (7 свисает), поэтому тянем каждую к одной высоте */
  const num=()=>{x.font='600 400px '+F;x.textAlign='left';x.textBaseline='alphabetic';const m=[...'2027'].map(c=>[c,x.measureText(c)]),H=230;let w=0;for(const o of m){const b=o[1];o[2]=H/(b.actualBoundingBoxAscent+b.actualBoundingBoxDescent);o[3]=(b.actualBoundingBoxLeft+b.actualBoundingBoxRight)*o[2];w+=o[3]+16}w-=16;let q=512-w/2;for(const[c,b,k,d]of m){x.save();x.translate(q+b.actualBoundingBoxLeft*k,305-b.actualBoundingBoxDescent*k);x.scale(k,k);x.fillText(c,0,0);x.restore();q+=d+16}x.textAlign='center';x.textBaseline='middle';const hw=w/2+12;return{u0:(512-hw)/1024,u1:(512+hw)/1024,v0:63/1024,v1:317/1024,as:hw*2/254}};
  const TY=num(),TW=yw?line(yw,440,120,'italic 600 92px '+F):0,TS=wo.map((s,i)=>line(s,545+i*98,96,'600 78px '+F));
  const tex=g.createTexture();g.bindTexture(g.TEXTURE_2D,tex);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,tc);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);
  g.enable(g.DEPTH_TEST);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
  /* камера: облёт вокруг точки взгляда + «перевалиться через край» в начале */
  const cam=t=>{const d2=PI/180,D=exp(tr(t,[[0,log(96)],[.9,log(84)],[3.1,log(8.2)],[4,log(6.7)],[5.3,log(4.9)],[7.5,log(4.35)],[8.7,log(.9)]])),e=tr(t,[[0,62],[1.4,74],[2.4,66],[3.3,19],[4.05,23],[5.5,72],[7.6,67],[8.6,87]])*d2,z=tr(t,[[0,-58],[3.2,-20],[5.4,0],[8.6,13]])*d2,T=[0,tr(t,[[0,0],[2.2,0],[3.3,.8],[5.4,1.5],[8.6,1.55]]),0],
    pt=tr(t,[[0,64],[.25,61],[1.15,0]])*d2,ro=tr(t,[[0,-7],[1.3,15],[2.4,-11],[3.5,0]])*d2,E=ad(T,[cos(e)*sin(z),sin(e),cos(e)*cos(z)],D);let f=nm(sb(T,E)),r=[cos(z),0,-sin(z)],u=cx(r,f);f=nm(ad(ad([0,0,0],f,cos(pt)),u,sin(pt)));u=cx(r,f);const r2=ad(ad([0,0,0],r,cos(ro)),u,sin(ro));u=cx(r2,f);
    let fv=tr(t,[[0,58],[1,62],[2.3,88],[3.4,60],[7.6,60],[8.6,92]]);const as=W0/H0;if(as>1)fv*=.78;return{E,f,r:r2,u,h:Math.tan(fv*d2/2),as}};
  const mat=c=>{const n=.06,f=420,h=1/c.h,a=h/c.as,z=(f+n)/(n-f),w=2*f*n/(n-f),{r,u,f:q,E}=c;return new Float32Array([r[0]*a,u[0]*h,-q[0]*z,q[0],r[1]*a,u[1]*h,-q[1]*z,q[1],r[2]*a,u[2]*h,-q[2]*z,q[2],-dt(r,E)*a,-dt(u,E)*h,dt(q,E)*z+w,-dt(q,E)])};
  const draw=(p,o,l)=>{attr(p,o.b,10,l);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,o.i);g.drawElements(g.TRIANGLES,o.n,g.UNSIGNED_SHORT,0)};
  const cT=cam(6.9),nT=[-cT.f[0],-cT.f[1],-cT.f[2]],HC=[0,HEAD+.12,0];
  let slow=0,last=0,fr=0;
  /* музыка: если браузер уже разрешил звук, играет сама с текущей секунды; иначе кнопка «С музыкой», и полёт начинается заново под мелодию */
  let sn=null;if(A.need){const got=()=>{if(end)return;A.MOD.sound.mount(el);el.removeAttribute('aria-hidden');if(!A.S.prefs.nomus){sn=A.MOD.sound;sn.state()}};A.MOD.sound?got():A.need('sound',got,()=>{})}
  {const q=document.createElement('button');q.type='button';q.className='inK';q.textContent=A.t('in_skip');el.appendChild(q)}
  const tune=t=>{if(!sn)return;if(sn.muted){if(bt){bt.remove();bt=null}return}if(sn.state()==='running'){hush=sn.music(t);sn=null;if(bt){bt.remove();bt=null}}
    else if(!bt&&t>.5&&t<6){el.removeAttribute('aria-hidden');cv.setAttribute('aria-hidden','true');bt=document.createElement('button');bt.type='button';bt.className='inS';bt.innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 15.5V4.6L17 2.5v10.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><ellipse cx="4.9" cy="15.6" rx="2.7" ry="2.1" fill="currentColor"/><ellipse cx="14.9" cy="13.4" rx="2.7" ry="2.1" fill="currentColor"/></svg>'+A.esc(A.t('sn_b'));
      bt.addEventListener('click',e=>{e.stopPropagation();const m=sn;if(!m)return;sn=null;m.wake().then(()=>{if(end)return;clearTimeout(tm);tm=setTimeout(fin,END*1000-300);t0=0;last=0;fr=0;hush=m.music(0)}).catch(()=>{});bt.remove();bt=null});el.appendChild(bt)}};
  function frame(now){
    if(!t0)t0=now;const t=(now-t0)/1000;raf=requestAnimationFrame(frame);
    /* траву сажаем по грядке за кадр, пока планета ещё точка: старт без задержки */
    if(gs.length<BEDS){gs.push(up(bed(gs.length)));last=0}
    tune(t);
    /* слабый телефон: сначала снижаем чёткость, а если и так меньше 9 кадров в секунду, сразу открываем сайт */
    if(last&&now-last<1e3){slow=slow*.9+(now-last)*.1;if(++fr>14&&slow>38){if(dp>1){dp=max(1,dp*.72);size();fr=0;slow=0}else if(fr>24&&slow>110){fin();return}}}last=now;
    const c=cam(t),c0=cam(t-.035),M=mat(c),V=sb(c.E,c0.E),B=ss(4.05,6.15,t),G=[c.as,1];
    const use=(p)=>{g.useProgram(p.p);g.uniformMatrix4fv(p.u('M'),false,M);return p};
    g.depthMask(true);g.clear(g.DEPTH_BUFFER_BIT);g.disable(g.BLEND);g.depthMask(false);let p=X.sky;g.useProgram(p.p);g.uniform3fv(p.u('X'),c.r.map(q=>q*c.h*c.as));g.uniform3fv(p.u('Y'),c.u.map(q=>q*c.h));g.uniform3fv(p.u('Z'),c.f);attr(p,fs,2,[['a',2]]);g.drawArrays(g.TRIANGLES,0,3);
    const spr=(b,n,v)=>{const p=use(X.spr);g.uniform3fv(p.u('V'),v||[0,0,0]);g.uniform2fv(p.u('G'),G);attr(p,b,11,SPR);g.drawArrays(g.TRIANGLES,0,n)};
    const now1=a=>{g.bindBuffer(g.ARRAY_BUFFER,dyn);g.bufferData(g.ARRAY_BUFFER,new Float32Array(a),g.DYNAMIC_DRAW);spr(dyn,a.length/11)};
    g.enable(g.BLEND);spr(sbf,620*6,V);
    now1((a=>{add(a,MO,-13,0,[1,.85,.6,.32*ss(3,1,t)]);add(a,[0,-R,0],-R*1.9,0,[.95,.5,.62,.42]);add(a,[.4,-R+.5,.3],-R*1.55,0,[1,.72,.5,.5]);return a})([]));
    g.disable(g.BLEND);g.depthMask(true);g.clear(g.DEPTH_BUFFER_BIT);
    p=use(X.obj);g.uniform3fv(p.u('E'),c.E);g.uniform1f(p.u('T'),t);g.uniform1f(p.u('B'),B);g.uniform1f(p.u('Q'),0);
    if(t<2.6){g.uniform3fv(p.u('O'),MO);g.uniform1f(p.u('F'),.4);draw(p,moon,OB)}
    g.uniform3fv(p.u('O'),[0,0,0]);g.uniform1f(p.u('F'),1);draw(p,wd,OB);g.uniform1f(p.u('F'),.25);for(const q of gs)draw(p,q,OB);
    if(pr){/* смотрит на бутон, провожает взглядом колпак, потом любуется раскрытой розой */
      const b=mul(BW,rot(.02*sin(t*1.6)+.06*ss(3.6,4.6,t),.10+.02*sin(t*1.1),[0,0,0])),h=mul(b,rot(tr(t,[[0,.05],[3.55,.10],[4.4,.62],[5.6,.42],[8,.46]])+.02*sin(t*1.3),tr(t,[[3,.10],[4.4,-.10],[6,.12]]),[0,.2,5.05]));
      p=use(X.boy);g.uniform3fv(p.u('E'),c.E);g.uniform1f(p.u('T'),t);g.uniform1f(p.u('B'),B*.5);g.uniform1f(p.u('F'),1);g.uniformMatrix4fv(p.u('H'),false,m4(b));g.uniformMatrix4fv(p.u('J'),false,m4(h));draw(p,pr,OB)}
    p=use(X.rose);g.uniform3fv(p.u('E'),c.E);g.uniform1f(p.u('B'),B);g.uniform1f(p.u('T'),t);attr(p,rb,3,[['a',3]]);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,rx);g.drawElements(g.TRIANGLES,ri.length,g.UNSIGNED_SHORT,0);
    g.enable(g.BLEND);g.depthMask(false);spr(sbf,ns0,V);if(t<4)spr(cbf,cs.length/11);
    /* колпак: качнулся и ушёл вверх, мимо камеры */
    const L=tr(t,[[3.55,0],[3.9,.12],[5.1,5.6]]);if(t<5.1){p=use(X.gls);g.uniform3fv(p.u('E'),c.E);g.uniform1f(p.u('T'),t);g.uniform3fv(p.u('O'),[L*.10,L+.0001,L*.16]);g.uniform1f(p.u('Q'),tr(t,[[3.5,0],[3.8,.05],[5.1,-.5]])+.00001);g.uniform1f(p.u('A'),ss(5.05,4.45,t));draw(p,gl,OB)}
    /* пыльца, свет из сердцевины, вспышки у слов */
    if(t>4.2){const a=[];for(let i=0;i<34;i++){const s=(t-4.5-i*.055)/2.6;if(s<0||s>1)continue;const q=i*2.4+s*1.3,r=.15+s*(.6+i%5*.22);add(a,[sin(q)*r,HEAD+.25+s*(1.1+i%7*.22),cos(q)*r],.012+i%3*.007,0,[1,.82,.5,sin(s*PI)])}
      add(a,HC,-1.2,0,[1,.55,.35,.30*ss(4.6,5.6,t)*ss(7.4,6.4,t)]);wo.forEach((s,i)=>{const q=(t-5.25-i*.13)/.8;if(q>0&&q<1)add(a,ws(i),-.5,0,[1,.75,.42,.75*sin(PI*sqrt(q))])});if(a.length){g.disable(g.DEPTH_TEST);now1(a);g.enable(g.DEPTH_TEST)}}
    if(t>5.2){g.disable(g.DEPTH_TEST);const k=ss(5.75,6.5,t);if(k>0){const a=[];add(a,ad(HC,nT,.2),-1.25,1e-9,[.05,.0,.015,.9*k]);now1(a)}
      now1(wo.flatMap((s,i)=>{const a=[];add(a,ws(i),-.34,1e-9,[.10,.0,.02,.62*ss(5.2+i*.13,5.8+i*.13,t)*ss(8.35,7.85,t)]);return a}));
      p=use(X.txt);g.bindTexture(g.TEXTURE_2D,tex);const out=ss(8.35,7.85,t),
      put=(T,o,h,al,n,z,fc,bc)=>{if(al<=0)return;const hw=h*T.as/2,hh=h/2;for(let j=n-1;j>=0;j--){const q=ad(o,nT,-j*z),P=(sx,sy)=>ad(ad(q,cT.r,sx*hw),cT.u,sy*hh),a=P(-1,1),b=P(1,1),c1=P(1,-1),d=P(-1,-1),v=(s,u,w)=>[s[0],s[1],s[2],u,w];g.bindBuffer(g.ARRAY_BUFFER,dyn);g.bufferData(g.ARRAY_BUFFER,new Float32Array([...v(a,T.u0,T.v0),...v(b,T.u1,T.v0),...v(c1,T.u1,T.v1),...v(a,T.u0,T.v0),...v(c1,T.u1,T.v1),...v(d,T.u0,T.v1)]),g.DYNAMIC_DRAW);attr(p,dyn,5,[['a',3],['t',2]]);const m=j?mc(bc,fc,.35*(1-j/n)):fc;g.uniform4f(p.u('C'),m[0],m[1],m[2],al*(j?1:1));g.drawArrays(g.TRIANGLES,0,6)}};
      wo.forEach((s,i)=>{const q=ss(5.2+i*.13,5.8+i*.13,t);put(TS[i],ad(ws(i),nT,(q-1)*.5),.185*mix(.6,1,q),q*out,5,.006,[1,.97,.92],[.42,.04,.13])});
      const q=ss(5.85,6.75,t);put(TY,ad(ad(HC,nT,mix(-.1,.62,q)),cT.u,TW?.08:.0),.40*mix(.35,1,q),ss(5.85,6.2,t)*out,16,.0085,[1,.93,.72],[.52,.27,.06]);
      if(TW){const q=ss(6.35,6.95,t);put(TW,ad(ad(HC,nT,.6),cT.u,-.26-.05*(1-q)),.21,q*out,4,.006,[1,.95,.9],[.42,.04,.13])}g.enable(g.DEPTH_TEST)}
  }
  const ws=i=>{const a=i*1.2566,h=[[0,.74],[.56,.46],[.44,-.60],[-.44,-.60],[-.58,.46]][i];return ad(ad(ad(HC,cT.r,h[0]),cT.u,h[1]),nT,.42)};
  raf=requestAnimationFrame(frame);tm=setTimeout(fin,END*1000-300);el.addEventListener('click',fin);addEventListener('keydown',fin);
}
A.reg('intro',{css,play,kit:{VS,FS,SKY,LIT,R,HEAD,PR,PK,BEDS,ad,sb,dt,cx,nm,mix,cl,ss,mc,tr,ns,rn,mesh,vert,surf,globe,craters,pit,spot,gr,boy,bed,rot,mul,m4,petals,glk,world:()=>once('w',world),glass:()=>once('d',glass)}});
})(self.M27);
